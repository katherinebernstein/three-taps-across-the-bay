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
var Platform=(()=>{var Hf=Object.defineProperty;var dm=Object.getOwnPropertyDescriptor;var pm=Object.getOwnPropertyNames;var mm=Object.prototype.hasOwnProperty;var Jd=(i,t)=>{for(var e in t)Hf(i,e,{get:t[e],enumerable:!0})},gm=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of pm(t))!mm.call(i,s)&&s!==e&&Hf(i,s,{get:()=>t[s],enumerable:!(n=dm(t,s))||n.enumerable});return i};var xm=i=>gm(Hf({},"__esModule",{value:!0}),i);var z_={};Jd(z_,{create:()=>O_,interior:()=>sm,loadArt:()=>Gd,loggia:()=>p1,musician:()=>Lf,streets:()=>Rd,town:()=>K1,view:()=>Df});var R0=0,Ru=1,P0=2;var Oi=1,I0=2,Qo=3,Ii=0,Jn=1,_e=2,Ls=0,Qs=1,fi=2,Pu=3,Iu=4,L0=5;var Er=100,D0=101,N0=102,U0=103,F0=104,B0=200,O0=201,z0=202,k0=203,Pl=204,Il=205,G0=206,V0=207,H0=208,W0=209,X0=210,Y0=211,q0=212,Z0=213,J0=214,Ll=0,Dl=1,Nl=2,Qr=3,Ul=4,Fl=5,Bl=6,Ol=7,dc=0,$0=1,K0=2,fs=0,Lu=1,Du=2,Nu=3,Uu=4,Fu=5,Bu=6,Ou=7;var zu=300,Dr=301,io=302,fh=303,uh=304,pc=306,bi=1e3,Ts=1001,Ln=1002,Yn=1003,j0=1004;var mc=1005;var Gn=1006,dh=1007;var Nr=1008;var wi=1009,ku=1010,Gu=1011,ta=1012,ph=1013,us=1014,Yi=1015,Ds=1016,mh=1017,gh=1018,ea=1020,Vu=35902,Hu=35899,Wu=1021,Xu=1022,qi=1023,Cs=1026,Ur=1027,xh=1028,yh=1029,Fr=1030,_h=1031;var vh=1033,gc=33776,xc=33777,yc=33778,_c=33779,Mh=35840,bh=35841,Sh=35842,wh=35843,Th=36196,Ah=37492,Eh=37496,Ch=37488,Rh=37489,vc=37490,Ph=37491,Ih=37808,Lh=37809,Dh=37810,Nh=37811,Uh=37812,Fh=37813,Bh=37814,Oh=37815,zh=37816,kh=37817,Gh=37818,Vh=37819,Hh=37820,Wh=37821,Xh=36492,Yh=36494,qh=36495,Zh=36283,Jh=36284,Mc=36285,$h=36286;var za=2300,zl=2301,Rl=2302,gu=2303,xu=2400,yu=2401,_u=2402;var Q0=3200;var na=0,tp=1,sr="",en="srgb",ka="srgb-linear",Ga="linear",Ze="srgb";var Kr=7680;var vu=519,ep=512,np=513,ip=514,Kh=515,sp=516,rp=517,jh=518,op=519,kl=35044;var Yu="300 es",as=2e3,Oo=2001;function ym(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _m(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ap(){let i=Va("canvas");return i.style.display="block",i}var $d={},zo=null;function Ha(...i){let t="THREE."+i.shift();zo?zo("log",t,...i):console.log(t,...i)}function cp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xe(...i){i=cp(i);let t="THREE."+i.shift();if(zo)zo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ge(...i){i=cp(i);let t="THREE."+i.shift();if(zo)zo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function jr(...i){let t=i.join(" ");t in $d||($d[t]=!0,xe(...i))}function lp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hp={[Ll]:Dl,[Nl]:Bl,[Ul]:Ol,[Qr]:Fl,[Dl]:Ll,[Bl]:Nl,[Ol]:Ul,[Fl]:Qr},Rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kd=1234567,Ua=Math.PI/180,ko=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[e&63|128]+ei[e>>8&255]+"-"+ei[e>>16&255]+ei[e>>24&255]+ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function qu(i,t){return(i%t+t)%t}function vm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Mm(i,t,e){return i!==t?(e-i)/(t-i):0}function Fa(i,t,e){return(1-e)*i+e*t}function bm(i,t,e,n){return Fa(i,t,1-Math.exp(-e*n))}function Sm(i,t=1){return t-Math.abs(qu(i,t*2)-t)}function wm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Tm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Am(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Em(i,t){return i+Math.random()*(t-i)}function Cm(i){return i*(.5-Math.random())}function Rm(i){i!==void 0&&(Kd=i);let t=Kd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pm(i){return i*Ua}function Im(i){return i*ko}function Lm(i){return(i&i-1)===0&&i!==0}function Dm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Um(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),l=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*f,c*d,a*h);break;case"YZY":i.set(c*d,a*u,c*f,a*h);break;case"ZXZ":i.set(c*f,c*d,a*u,a*h);break;case"XZX":i.set(a*u,c*p,c*l,a*h);break;case"YXY":i.set(c*l,a*u,c*p,a*h);break;case"ZYZ":i.set(c*p,c*l,a*u,a*h);break;default:xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function os(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ti={DEG2RAD:Ua,RAD2DEG:ko,generateUUID:Es,clamp:Ne,euclideanModulo:qu,mapLinear:vm,inverseLerp:Mm,lerp:Fa,damp:bm,pingpong:Sm,smoothstep:wm,smootherstep:Tm,randInt:Am,randFloat:Em,randFloatSpread:Cm,seededRandom:Rm,degToRad:Pm,radToDeg:Im,isPowerOfTwo:Lm,ceilPowerOfTwo:Dm,floorPowerOfTwo:Nm,setQuaternionFromProperEuler:Um,normalize:$e,denormalize:os},It=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],l=r[o+1],p=r[o+2],b=r[o+3];if(f!==b||c!==d||h!==l||u!==p){let m=c*d+h*l+u*p+f*b;m<0&&(d=-d,l=-l,p=-p,b=-b,m=-m);let y=1-a;if(m<.9995){let _=Math.acos(m),x=Math.sin(_);y=Math.sin(y*_)/x,a=Math.sin(a*_)/x,c=c*y+d*a,h=h*y+l*a,u=u*y+p*a,f=f*y+b*a}else{c=c*y+d*a,h=h*y+l*a,u=u*y+p*a,f=f*y+b*a;let _=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=_,h*=_,u*=_,f*=_}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o],d=r[o+1],l=r[o+2],p=r[o+3];return t[e]=a*p+u*f+c*l-h*d,t[e+1]=c*p+u*d+h*f-a*l,t[e+2]=h*p+u*l+a*d-c*f,t[e+3]=u*p-a*f-c*d-h*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),u=a(s/2),f=a(r/2),d=c(n/2),l=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*u*f+h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f-d*l*p;break;case"YXZ":this._x=d*u*f+h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f+d*l*p;break;case"ZXY":this._x=d*u*f-h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f-d*l*p;break;case"ZYX":this._x=d*u*f-h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f+d*l*p;break;case"YZX":this._x=d*u*f+h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f-d*l*p;break;case"XZY":this._x=d*u*f-h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f+d*l*p;break;default:xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let l=.5/Math.sqrt(d+1);this._w=.25/l,this._x=(u-c)*l,this._y=(r-h)*l,this._z=(o-s)*l}else if(n>a&&n>f){let l=2*Math.sqrt(1+n-a-f);this._w=(u-c)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+h)/l}else if(a>f){let l=2*Math.sqrt(1+a-n-f);this._w=(r-h)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(c+u)/l}else{let l=2*Math.sqrt(1+f-n-a);this._w=(o-s)/l,this._x=(r+h)/l,this._y=(c+u)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,u=e._w;return this._x=n*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-n*h,this._z=r*u+o*h+n*c-s*a,this._w=o*u-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let h=Math.acos(a),u=Math.sin(h);c=Math.sin(c*h)/u,e=Math.sin(e*h)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*h+o*f-a*u,this.y=n+c*u+a*h-r*f,this.z=s+c*f+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wf.copy(this).projectOnVector(t),this.sub(Wf)}reflect(t){return this.sub(Wf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wf=new W,jd=new Xi,Te=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],u=n[4],f=n[7],d=n[2],l=n[5],p=n[8],b=s[0],m=s[3],y=s[6],_=s[1],x=s[4],v=s[7],w=s[2],M=s[5],S=s[8];return r[0]=o*b+a*_+c*w,r[3]=o*m+a*x+c*M,r[6]=o*y+a*v+c*S,r[1]=h*b+u*_+f*w,r[4]=h*m+u*x+f*M,r[7]=h*y+u*v+f*S,r[2]=d*b+l*_+p*w,r[5]=d*m+l*x+p*M,r[8]=d*y+l*v+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-n*r*u+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=u*o-a*h,d=a*c-u*r,l=h*r-o*c,p=e*f+n*d+s*l;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return t[0]=f*b,t[1]=(s*h-u*n)*b,t[2]=(a*n-s*o)*b,t[3]=d*b,t[4]=(u*e-s*c)*b,t[5]=(s*r-a*e)*b,t[6]=l*b,t[7]=(n*c-h*e)*b,t[8]=(o*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xf.makeScale(t,e)),this}rotate(t){return jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xf.makeRotation(-t)),this}translate(t,e){return jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xf=new Te,Qd=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),t0=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){let i={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ze&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ze&&(s.r=Bo(s.r),s.g=Bo(s.g),s.b=Bo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===sr?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return jr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return jr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ka]:{primaries:t,whitePoint:n,transfer:Ga,toXYZ:Qd,fromXYZ:t0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:Ze,toXYZ:Qd,fromXYZ:t0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Be=Fm();function js(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vo,Gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vo===void 0&&(vo=Va("canvas")),vo.width=t.width,vo.height=t.height;let s=vo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Va("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=js(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(js(e[n]/255)*255):e[n]=js(e[n]);return{data:e,width:t.width,height:t.height}}else return xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bm=0,Go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yf(s[o].image)):r.push(Yf(s[o]))}else r=Yf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xe("Texture: Unable to serialize Texture."),{})}var Om=0,qf=new W,Vn=class i extends Rs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ts,s=Ts,r=Gn,o=Nr,a=qi,c=wi,h=i.DEFAULT_ANISOTROPY,u=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Es(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(qf).x}get height(){return this.source.getSize(qf).y}get depth(){return this.source.getSize(qf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){xe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case Ln:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case Ln:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=zu;Vn.DEFAULT_ANISOTROPY=1;var sn=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],u=c[4],f=c[8],d=c[1],l=c[5],p=c[9],b=c[2],m=c[6],y=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+b)<.1&&Math.abs(p+m)<.1&&Math.abs(h+l+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(h+1)/2,v=(l+1)/2,w=(y+1)/2,M=(u+d)/4,S=(f+b)/4,g=(p+m)/4;return x>v&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=S/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=g/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=S/r,s=g/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-b)*(f-b)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-b)/_,this.z=(d-u)/_,this.w=Math.acos((h+l+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vl=class extends Rs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Vn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Go(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends Vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wa=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hl=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Re=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,h,u,f,d,l,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,u,f,d,l,p,b,m)}set(t,e,n,s,r,o,a,c,h,u,f,d,l,p,b,m){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=s,y[1]=r,y[5]=o,y[9]=a,y[13]=c,y[2]=h,y[6]=u,y[10]=f,y[14]=d,y[3]=l,y[7]=p,y[11]=b,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Mo.setFromMatrixColumn(t,0).length(),r=1/Mo.setFromMatrixColumn(t,1).length(),o=1/Mo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,l=o*f,p=a*u,b=a*f;e[0]=c*u,e[4]=-c*f,e[8]=h,e[1]=l+p*h,e[5]=d-b*h,e[9]=-a*c,e[2]=b-d*h,e[6]=p+l*h,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,l=c*f,p=h*u,b=h*f;e[0]=d+b*a,e[4]=p*a-l,e[8]=o*h,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=l*a-p,e[6]=b+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,l=c*f,p=h*u,b=h*f;e[0]=d-b*a,e[4]=-o*f,e[8]=p+l*a,e[1]=l+p*a,e[5]=o*u,e[9]=b-d*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,l=o*f,p=a*u,b=a*f;e[0]=c*u,e[4]=p*h-l,e[8]=d*h+b,e[1]=c*f,e[5]=b*h+d,e[9]=l*h-p,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,l=o*h,p=a*c,b=a*h;e[0]=c*u,e[4]=b-d*f,e[8]=p*f+l,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=l*f+p,e[10]=d-b*f}else if(t.order==="XZY"){let d=o*c,l=o*h,p=a*c,b=a*h;e[0]=c*u,e[4]=-f,e[8]=h*u,e[1]=d*f+b,e[5]=o*u,e[9]=l*f-p,e[2]=p*f-l,e[6]=a*u,e[10]=b*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zm,t,km)}lookAt(t,e,n){let s=this.elements;return Ri.subVectors(t,e),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Mr.crossVectors(n,Ri),Mr.lengthSq()===0&&(Math.abs(n.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Mr.crossVectors(n,Ri)),Mr.normalize(),il.crossVectors(Ri,Mr),s[0]=Mr.x,s[4]=il.x,s[8]=Ri.x,s[1]=Mr.y,s[5]=il.y,s[9]=Ri.y,s[2]=Mr.z,s[6]=il.z,s[10]=Ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],u=n[1],f=n[5],d=n[9],l=n[13],p=n[2],b=n[6],m=n[10],y=n[14],_=n[3],x=n[7],v=n[11],w=n[15],M=s[0],S=s[4],g=s[8],T=s[12],A=s[1],C=s[5],R=s[9],D=s[13],O=s[2],U=s[6],k=s[10],F=s[14],J=s[3],ot=s[7],gt=s[11],ct=s[15];return r[0]=o*M+a*A+c*O+h*J,r[4]=o*S+a*C+c*U+h*ot,r[8]=o*g+a*R+c*k+h*gt,r[12]=o*T+a*D+c*F+h*ct,r[1]=u*M+f*A+d*O+l*J,r[5]=u*S+f*C+d*U+l*ot,r[9]=u*g+f*R+d*k+l*gt,r[13]=u*T+f*D+d*F+l*ct,r[2]=p*M+b*A+m*O+y*J,r[6]=p*S+b*C+m*U+y*ot,r[10]=p*g+b*R+m*k+y*gt,r[14]=p*T+b*D+m*F+y*ct,r[3]=_*M+x*A+v*O+w*J,r[7]=_*S+x*C+v*U+w*ot,r[11]=_*g+x*R+v*k+w*gt,r[15]=_*T+x*D+v*F+w*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],u=t[2],f=t[6],d=t[10],l=t[14],p=t[3],b=t[7],m=t[11],y=t[15],_=c*l-h*d,x=a*l-h*f,v=a*d-c*f,w=o*l-h*u,M=o*d-c*u,S=o*f-a*u;return e*(b*_-m*x+y*v)-n*(p*_-m*w+y*M)+s*(p*x-b*w+y*S)-r*(p*v-b*M+m*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],h=t[6],u=t[10];return e*(o*u-a*h)-n*(r*u-a*c)+s*(r*h-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=t[9],d=t[10],l=t[11],p=t[12],b=t[13],m=t[14],y=t[15],_=e*a-n*o,x=e*c-s*o,v=e*h-r*o,w=n*c-s*a,M=n*h-r*a,S=s*h-r*c,g=u*b-f*p,T=u*m-d*p,A=u*y-l*p,C=f*m-d*b,R=f*y-l*b,D=d*y-l*m,O=_*D-x*R+v*C+w*A-M*T+S*g;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/O;return t[0]=(a*D-c*R+h*C)*U,t[1]=(s*R-n*D-r*C)*U,t[2]=(b*S-m*M+y*w)*U,t[3]=(d*M-f*S-l*w)*U,t[4]=(c*A-o*D-h*T)*U,t[5]=(e*D-s*A+r*T)*U,t[6]=(m*v-p*S-y*x)*U,t[7]=(u*S-d*v+l*x)*U,t[8]=(o*R-a*A+h*g)*U,t[9]=(n*A-e*R-r*g)*U,t[10]=(p*M-b*v+y*_)*U,t[11]=(f*v-u*M-l*_)*U,t[12]=(a*T-o*C-c*g)*U,t[13]=(e*C-n*T+s*g)*U,t[14]=(b*x-p*w-m*_)*U,t[15]=(u*w-f*x+d*_)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+n,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,u=o+o,f=a+a,d=r*h,l=r*u,p=r*f,b=o*u,m=o*f,y=a*f,_=c*h,x=c*u,v=c*f,w=n.x,M=n.y,S=n.z;return s[0]=(1-(b+y))*w,s[1]=(l+v)*w,s[2]=(p-x)*w,s[3]=0,s[4]=(l-v)*M,s[5]=(1-(d+y))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+x)*S,s[9]=(m-_)*S,s[10]=(1-(d+b))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Mo.set(s[0],s[1],s[2]).length(),a=Mo.set(s[4],s[5],s[6]).length(),c=Mo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),is.copy(this);let h=1/o,u=1/a,f=1/c;return is.elements[0]*=h,is.elements[1]*=h,is.elements[2]*=h,is.elements[4]*=u,is.elements[5]*=u,is.elements[6]*=u,is.elements[8]*=f,is.elements[9]*=f,is.elements[10]*=f,e.setFromRotationMatrix(is),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=as,c=!1){let h=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),l=(n+s)/(n-s),p,b;if(c)p=r/(o-r),b=o*r/(o-r);else if(a===as)p=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Oo)p=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=l,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=b,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=as,c=!1){let h=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),l=-(n+s)/(n-s),p,b;if(c)p=1/(o-r),b=o/(o-r);else if(a===as)p=-2/(o-r),b=-(o+r)/(o-r);else if(a===Oo)p=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=f,h[9]=0,h[13]=l,h[2]=0,h[6]=0,h[10]=p,h[14]=b,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Mo=new W,is=new Re,zm=new W(0,0,0),km=new W(1,1,1),Mr=new W,il=new W,Ri=new W,e0=new Re,n0=new Xi,cs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],f=s[2],d=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,l),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,l),this._y=0);break;default:xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return e0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(e0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return n0.setFromEuler(this),this.setFromQuaternion(n0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gm=0,i0=new W,bo=new Xi,Ys=new Re,sl=new W,Ta=new W,Vm=new W,Hm=new Xi,s0=new W(1,0,0),r0=new W(0,1,0),o0=new W(0,0,1),a0={type:"added"},Wm={type:"removed"},So={type:"childadded",child:null},Zf={type:"childremoved",child:null},En=class i extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new cs,n=new Xi,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new Te}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bo.setFromAxisAngle(t,e),this.quaternion.multiply(bo),this}rotateOnWorldAxis(t,e){return bo.setFromAxisAngle(t,e),this.quaternion.premultiply(bo),this}rotateX(t){return this.rotateOnAxis(s0,t)}rotateY(t){return this.rotateOnAxis(r0,t)}rotateZ(t){return this.rotateOnAxis(o0,t)}translateOnAxis(t,e){return i0.copy(t).applyQuaternion(this.quaternion),this.position.add(i0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(s0,t)}translateY(t){return this.translateOnAxis(r0,t)}translateZ(t){return this.translateOnAxis(o0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ys.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sl.copy(t):sl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ys.lookAt(Ta,sl,this.up):Ys.lookAt(sl,Ta,this.up),this.quaternion.setFromRotationMatrix(Ys),s&&(Ys.extractRotation(s.matrixWorld),bo.setFromRotationMatrix(Ys),this.quaternion.premultiply(bo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(a0),So.child=t,this.dispatchEvent(So),So.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wm),Zf.child=t,this.dispatchEvent(Zf),Zf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(a0),So.child=t,this.dispatchEvent(So),So.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,t,Vm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,Hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),l=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),l.length>0&&(n.animations=l),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};En.DEFAULT_UP=new W(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qe=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xm={type:"move"},Ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),y=this._getHandJoint(h,b);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),l=.02,p=.005;h.inputState.pinching&&d>l+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=l-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Jf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Be.workingColorSpace){if(t=qu(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jf(o,r,t+1/3),this.g=Jf(o,r,t),this.b=Jf(o,r,t-1/3)}return Be.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&xe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:xe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);xe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=fp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):xe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}copyLinearToSRGB(t){return this.r=Bo(t.r),this.g=Bo(t.g),this.b=Bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Be.workingToColorSpace(ni.copy(this),t),Math.round(Ne(ni.r*255,0,255))*65536+Math.round(Ne(ni.g*255,0,255))*256+Math.round(Ne(ni.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(ni.copy(this),e);let n=ni.r,s=ni.g,r=ni.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=en){Be.workingToColorSpace(ni.copy(this),t);let e=ni.r,n=ni.g,s=ni.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(br),this.setHSL(br.h+t,br.s+e,br.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(br),t.getHSL(rl);let n=Fa(br.h,rl.h,e),s=Fa(br.s,rl.s,e),r=Fa(br.l,rl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new re;re.NAMES=fp;var Xa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ya=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Di=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ss=new W,qs=new W,$f=new W,Zs=new W,wo=new W,To=new W,c0=new W,Kf=new W,jf=new W,Qf=new W,tu=new sn,eu=new sn,nu=new sn,Ks=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ss.subVectors(t,e),s.cross(ss);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ss.subVectors(s,e),qs.subVectors(n,e),$f.subVectors(t,e);let o=ss.dot(ss),a=ss.dot(qs),c=ss.dot($f),h=qs.dot(qs),u=qs.dot($f),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,l=(h*c-a*u)*d,p=(o*u-a*c)*d;return r.set(1-l-p,p,l)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zs)===null?!1:Zs.x>=0&&Zs.y>=0&&Zs.x+Zs.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Zs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zs.x),c.addScaledVector(o,Zs.y),c.addScaledVector(a,Zs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return tu.setScalar(0),eu.setScalar(0),nu.setScalar(0),tu.fromBufferAttribute(t,e),eu.fromBufferAttribute(t,n),nu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(tu,r.x),o.addScaledVector(eu,r.y),o.addScaledVector(nu,r.z),o}static isFrontFacing(t,e,n,s){return ss.subVectors(n,e),qs.subVectors(t,e),ss.cross(qs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ss.subVectors(this.c,this.b),qs.subVectors(this.a,this.b),ss.cross(qs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;wo.subVectors(s,n),To.subVectors(r,n),Kf.subVectors(t,n);let c=wo.dot(Kf),h=To.dot(Kf);if(c<=0&&h<=0)return e.copy(n);jf.subVectors(t,s);let u=wo.dot(jf),f=To.dot(jf);if(u>=0&&f<=u)return e.copy(s);let d=c*f-u*h;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(wo,o);Qf.subVectors(t,r);let l=wo.dot(Qf),p=To.dot(Qf);if(p>=0&&l<=p)return e.copy(r);let b=l*h-c*p;if(b<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(To,a);let m=u*p-l*f;if(m<=0&&f-u>=0&&l-p>=0)return c0.subVectors(r,s),a=(f-u)/(f-u+(l-p)),e.copy(s).addScaledVector(c0,a);let y=1/(m+b+d);return o=b*y,a=d*y,e.copy(n).addScaledVector(wo,o).addScaledVector(To,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ps=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=rs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rs):rs.fromBufferAttribute(r,o),rs.applyMatrix4(t.matrixWorld),this.expandByPoint(rs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ol.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(t.matrixWorld),this.union(ol)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rs),rs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Aa),al.subVectors(this.max,Aa),Ao.subVectors(t.a,Aa),Eo.subVectors(t.b,Aa),Co.subVectors(t.c,Aa),Sr.subVectors(Eo,Ao),wr.subVectors(Co,Eo),qr.subVectors(Ao,Co);let e=[0,-Sr.z,Sr.y,0,-wr.z,wr.y,0,-qr.z,qr.y,Sr.z,0,-Sr.x,wr.z,0,-wr.x,qr.z,0,-qr.x,-Sr.y,Sr.x,0,-wr.y,wr.x,0,-qr.y,qr.x,0];return!iu(e,Ao,Eo,Co,al)||(e=[1,0,0,0,1,0,0,0,1],!iu(e,Ao,Eo,Co,al))?!1:(cl.crossVectors(Sr,wr),e=[cl.x,cl.y,cl.z],iu(e,Ao,Eo,Co,al))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Js[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Js[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Js[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Js[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Js[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Js[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Js[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Js[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Js),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Js=[new W,new W,new W,new W,new W,new W,new W,new W],rs=new W,ol=new Ps,Ao=new W,Eo=new W,Co=new W,Sr=new W,wr=new W,qr=new W,Aa=new W,al=new W,cl=new W,Zr=new W;function iu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zr.fromArray(i,r);let a=s.x*Math.abs(Zr.x)+s.y*Math.abs(Zr.y)+s.z*Math.abs(Zr.z),c=t.dot(Zr),h=e.dot(Zr),u=n.dot(Zr);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var In=new W,ll=new It,Ym=0,An=class extends Rs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ym++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kl,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ll.fromBufferAttribute(this,e),ll.applyMatrix3(t),this.setXY(e,ll.x,ll.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix3(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=os(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=os(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=os(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kl&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var qa=class extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Za=class extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}},qm=new Ps,Ea=new W,su=new W,Cr=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ea.subVectors(t,this.center);let e=Ea.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ea,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ea.copy(t.center).add(su)),this.expandByPoint(Ea.copy(t.center).sub(su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zm=0,Wi=new Re,ru=new En,Ro=new W,Pi=new Ps,Ca=new Ps,Xn=new W,cn=class i extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ym(t)?Za:qa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wi.makeRotationFromQuaternion(t),this.applyMatrix4(Wi),this}rotateX(t){return Wi.makeRotationX(t),this.applyMatrix4(Wi),this}rotateY(t){return Wi.makeRotationY(t),this.applyMatrix4(Wi),this}rotateZ(t){return Wi.makeRotationZ(t),this.applyMatrix4(Wi),this}translate(t,e,n){return Wi.makeTranslation(t,e,n),this.applyMatrix4(Wi),this}scale(t,e,n){return Wi.makeScale(t,e,n),this.applyMatrix4(Wi),this}lookAt(t){return ru.lookAt(t),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Xn.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(Xn),Xn.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Xn)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Pi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ca.setFromBufferAttribute(a),this.morphTargetsRelative?(Xn.addVectors(Pi.min,Ca.min),Pi.expandByPoint(Xn),Xn.addVectors(Pi.max,Ca.max),Pi.expandByPoint(Xn)):(Pi.expandByPoint(Ca.min),Pi.expandByPoint(Ca.max))}Pi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Xn.fromBufferAttribute(a,h),c&&(Ro.fromBufferAttribute(t,h),Xn.add(Ro)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let g=0;g<n.count;g++)a[g]=new W,c[g]=new W;let h=new W,u=new W,f=new W,d=new It,l=new It,p=new It,b=new W,m=new W;function y(g,T,A){h.fromBufferAttribute(n,g),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,g),l.fromBufferAttribute(r,T),p.fromBufferAttribute(r,A),u.sub(h),f.sub(h),l.sub(d),p.sub(d);let C=1/(l.x*p.y-p.x*l.y);isFinite(C)&&(b.copy(u).multiplyScalar(p.y).addScaledVector(f,-l.y).multiplyScalar(C),m.copy(f).multiplyScalar(l.x).addScaledVector(u,-p.x).multiplyScalar(C),a[g].add(b),a[T].add(b),a[A].add(b),c[g].add(m),c[T].add(m),c[A].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let g=0,T=_.length;g<T;++g){let A=_[g],C=A.start,R=A.count;for(let D=C,O=C+R;D<O;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let x=new W,v=new W,w=new W,M=new W;function S(g){w.fromBufferAttribute(s,g),M.copy(w);let T=a[g];x.copy(T),x.sub(w.multiplyScalar(w.dot(T))).normalize(),v.crossVectors(M,T);let C=v.dot(c[g])<0?-1:1;o.setXYZW(g,x.x,x.y,x.z,C)}for(let g=0,T=_.length;g<T;++g){let A=_[g],C=A.start,R=A.count;for(let D=C,O=C+R;D<O;D+=3)S(t.getX(D+0)),S(t.getX(D+1)),S(t.getX(D+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,l=n.count;d<l;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,h=new W,u=new W,f=new W;if(t)for(let d=0,l=t.count;d<l;d+=3){let p=t.getX(d+0),b=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,m),a.add(u),c.add(u),h.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,l=e.count;d<l;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(a,c){let h=a.array,u=a.itemSize,f=a.normalized,d=new h.constructor(c.length*u),l=0,p=0;for(let b=0,m=c.length;b<m;b++){a.isInterleavedBufferAttribute?l=c[b]*a.data.stride+a.offset:l=c[b]*u;for(let y=0;y<u;y++)d[p++]=h[l++]}return new An(d,u,f)}if(this.index===null)return xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,f=h.length;u<f;u++){let d=h[u],l=t(d,n);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,d=h.length;f<d;f++){let l=h[f];u.push(l.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,l=f.length;d<l;d++)u.push(f[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ja=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kl,this.updateRanges=[],this.version=0,this.uuid=Es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hi=new W,Wo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=os(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=os(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=os(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=os(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jm=0,ls=class extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=Qs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Il,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){xe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(n.blending=this.blending),this.side!==Ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pl&&(n.blendSrc=this.blendSrc),this.blendDst!==Il&&(n.blendDst=this.blendDst),this.blendEquation!==Er&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},tr=class extends ls{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Po,Ra=new W,Io=new W,Lo=new W,Do=new It,Pa=new It,up=new Re,hl=new W,Ia=new W,fl=new W,l0=new It,ou=new It,h0=new It,Rr=class extends En{constructor(t=new tr){if(super(),this.isSprite=!0,this.type="Sprite",Po===void 0){Po=new cn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ja(e,5);Po.setIndex([0,1,2,0,2,3]),Po.setAttribute("position",new Wo(n,3,0,!1)),Po.setAttribute("uv",new Wo(n,2,3,!1))}this.geometry=Po,this.material=t,this.center=new It(.5,.5),this.count=1}raycast(t,e){t.camera===null&&ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Io.setFromMatrixScale(this.matrixWorld),up.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Lo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Io.multiplyScalar(-Lo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ul(hl.set(-.5,-.5,0),Lo,o,Io,s,r),ul(Ia.set(.5,-.5,0),Lo,o,Io,s,r),ul(fl.set(.5,.5,0),Lo,o,Io,s,r),l0.set(0,0),ou.set(1,0),h0.set(1,1);let a=t.ray.intersectTriangle(hl,Ia,fl,!1,Ra);if(a===null&&(ul(Ia.set(-.5,.5,0),Lo,o,Io,s,r),ou.set(0,1),a=t.ray.intersectTriangle(hl,fl,Ia,!1,Ra),a===null))return;let c=t.ray.origin.distanceTo(Ra);c<t.near||c>t.far||e.push({distance:c,point:Ra.clone(),uv:Ks.getInterpolation(Ra,hl,Ia,fl,l0,ou,h0,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ul(i,t,e,n,s,r){Do.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Pa.x=r*Do.x-s*Do.y,Pa.y=s*Do.x+r*Do.y):Pa.copy(Do),i.copy(t),i.x+=Pa.x,i.y+=Pa.y,i.applyMatrix4(up)}var $s=new W,au=new W,dl=new W,Tr=new W,cu=new W,pl=new W,lu=new W,$a=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($s.copy(this.origin).addScaledVector(this.direction,e),$s.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){au.copy(t).add(e).multiplyScalar(.5),dl.copy(e).sub(t).normalize(),Tr.copy(this.origin).sub(au);let r=t.distanceTo(e)*.5,o=-this.direction.dot(dl),a=Tr.dot(this.direction),c=-Tr.dot(dl),h=Tr.lengthSq(),u=Math.abs(1-o*o),f,d,l,p;if(u>0)if(f=o*c-a,d=o*a-c,p=r*u,f>=0)if(d>=-p)if(d<=p){let b=1/u;f*=b,d*=b,l=f*(f+o*d+2*a)+d*(o*f+d+2*c)+h}else d=r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;else d=-r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),l=-f*f+d*(d+2*c)+h):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),l=d*(d+2*c)+h):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),l=-f*f+d*(d+2*c)+h);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(au).addScaledVector(dl,d),l}intersectSphere(t,e){$s.subVectors(t.center,this.origin);let n=$s.dot(this.direction),s=$s.dot($s)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$s)!==null}intersectTriangle(t,e,n,s,r){cu.subVectors(e,t),pl.subVectors(n,t),lu.crossVectors(cu,pl);let o=this.direction.dot(lu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Tr.subVectors(this.origin,t);let c=a*this.direction.dot(pl.crossVectors(Tr,pl));if(c<0)return null;let h=a*this.direction.dot(cu.cross(Tr));if(h<0||c+h>o)return null;let u=-a*Tr.dot(lu);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},f0=new Re,Jr=new $a,ml=new Cr,u0=new W,gl=new W,xl=new W,yl=new W,hu=new W,_l=new W,d0=new W,vl=new W,Ke=class extends En{constructor(t=new cn,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_l.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],f=r[c];u!==0&&(hu.fromBufferAttribute(f,t),o?_l.addScaledVector(hu,u):_l.addScaledVector(hu.sub(e),u))}e.add(_l)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(r),Jr.copy(t.ray).recast(t.near),!(ml.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(ml,u0)===null||Jr.origin.distanceToSquared(u0)>(t.far-t.near)**2))&&(f0.copy(r).invert(),Jr.copy(t.ray).applyMatrix4(f0),!(n.boundingBox!==null&&Jr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Jr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,b=d.length;p<b;p++){let m=d[p],y=o[m.materialIndex],_=Math.max(m.start,l.start),x=Math.min(a.count,Math.min(m.start+m.count,l.start+l.count));for(let v=_,w=x;v<w;v+=3){let M=a.getX(v),S=a.getX(v+1),g=a.getX(v+2);s=Ml(this,y,t,n,h,u,f,M,S,g),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),b=Math.min(a.count,l.start+l.count);for(let m=p,y=b;m<y;m+=3){let _=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=Ml(this,o,t,n,h,u,f,_,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,b=d.length;p<b;p++){let m=d[p],y=o[m.materialIndex],_=Math.max(m.start,l.start),x=Math.min(c.count,Math.min(m.start+m.count,l.start+l.count));for(let v=_,w=x;v<w;v+=3){let M=v,S=v+1,g=v+2;s=Ml(this,y,t,n,h,u,f,M,S,g),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),b=Math.min(c.count,l.start+l.count);for(let m=p,y=b;m<y;m+=3){let _=m,x=m+1,v=m+2;s=Ml(this,o,t,n,h,u,f,_,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function $m(i,t,e,n,s,r,o,a){let c;if(t.side===Jn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ii,a),c===null)return null;vl.copy(a),vl.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(vl);return h<e.near||h>e.far?null:{distance:h,point:vl.clone(),object:i}}function Ml(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,gl),i.getVertexPosition(c,xl),i.getVertexPosition(h,yl);let u=$m(i,t,e,n,gl,xl,yl,d0);if(u){let f=new W;Ks.getBarycoord(d0,gl,xl,yl,f),s&&(u.uv=Ks.getInterpolatedAttribute(s,a,c,h,f,new It)),r&&(u.uv1=Ks.getInterpolatedAttribute(r,a,c,h,f,new It)),o&&(u.normal=Ks.getInterpolatedAttribute(o,a,c,h,f,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new W,materialIndex:0};Ks.getNormal(gl,xl,yl,d.normal),u.face=d,u.barycoord=f}return u}var Ka=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,c,h=Yn,u=Yn,f,d){super(null,o,a,c,h,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xo=class extends An{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},No=new Re,p0=new Re,bl=[],m0=new Ps,Km=new Re,La=new Ke,Da=new Cr,Is=class extends Ke{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Km)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ps),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,No),m0.copy(t.boundingBox).applyMatrix4(No),this.boundingBox.union(m0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,No),Da.copy(t.boundingSphere).applyMatrix4(No),this.boundingSphere.union(Da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(n),t.ray.intersectsSphere(Da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,No),p0.multiplyMatrices(n,No),La.matrixWorld=p0,La.raycast(t,bl);for(let o=0,a=bl.length;o<a;o++){let c=bl[o];c.instanceId=r,c.object=this,e.push(c)}bl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(s*this.count),s,this.count,xh,Yi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fu=new W,jm=new W,Qm=new Te,Mi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fu.subVectors(n,e).cross(jm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(fu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qm.getNormalMatrix(t),s=this.coplanarPoint(fu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$r=new Cr,t2=new It(.5,.5),Sl=new W,Yo=class{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=as,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],h=r[3],u=r[4],f=r[5],d=r[6],l=r[7],p=r[8],b=r[9],m=r[10],y=r[11],_=r[12],x=r[13],v=r[14],w=r[15];if(s[0].setComponents(h-o,l-u,y-p,w-_).normalize(),s[1].setComponents(h+o,l+u,y+p,w+_).normalize(),s[2].setComponents(h+a,l+f,y+b,w+x).normalize(),s[3].setComponents(h-a,l-f,y-b,w-x).normalize(),n)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(h-c,l-d,y-m,w-v).normalize();else if(s[4].setComponents(h-c,l-d,y-m,w-v).normalize(),e===as)s[5].setComponents(h+c,l+d,y+m,w+v).normalize();else if(e===Oo)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(t){$r.center.set(0,0,0);let e=t2.distanceTo(t.center);return $r.radius=.7071067811865476+e,$r.applyMatrix4(t.matrixWorld),this.intersectsSphere($r)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sl.x=s.normal.x>0?t.max.x:t.min.x,Sl.y=s.normal.y>0?t.max.y:t.min.y,Sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ja=class extends Vn{constructor(t=[],e=Dr,n,s,r,o,a,c,h,u){super(t,e,n,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dn=class extends Vn{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var er=class extends Vn{constructor(t,e,n=us,s,r,o,a=Yn,c=Yn,h,u=Cs,f=1){if(u!==Cs&&u!==Ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wl=class extends er{constructor(t,e=us,n=Dr,s,r,o=Yn,a=Yn,c,h=Cs){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,c,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qa=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pe=class i extends cn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],f=[],d=0,l=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2));function p(b,m,y,_,x,v,w,M,S,g,T){let A=v/S,C=w/g,R=v/2,D=w/2,O=M/2,U=S+1,k=g+1,F=0,J=0,ot=new W;for(let gt=0;gt<k;gt++){let ct=gt*C-D;for(let Tt=0;Tt<U;Tt++){let Dt=Tt*A-R;ot[b]=Dt*_,ot[m]=ct*x,ot[y]=O,h.push(ot.x,ot.y,ot.z),ot[b]=0,ot[m]=0,ot[y]=M>0?1:-1,u.push(ot.x,ot.y,ot.z),f.push(Tt/S),f.push(1-gt/g),F+=1}}for(let gt=0;gt<g;gt++)for(let ct=0;ct<S;ct++){let Tt=d+ct+U*gt,Dt=d+ct+U*(gt+1),ee=d+(ct+1)+U*(gt+1),j=d+(ct+1)+U*gt;c.push(Tt,Dt,j),c.push(Dt,ee,j),J+=6}a.addGroup(l,J,T),l+=J,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vn=class i extends cn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new W,u=new It;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let l=n+f/e*s;h.x=t*Math.cos(l),h.y=t*Math.sin(l),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jt=class i extends cn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],l=[],p=0,b=[],m=n/2,y=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(l,2));function _(){let v=new W,w=new W,M=0,S=(e-t)/n;for(let g=0;g<=r;g++){let T=[],A=g/r,C=A*(e-t)+t;for(let R=0;R<=s;R++){let D=R/s,O=D*c+a,U=Math.sin(O),k=Math.cos(O);w.x=C*U,w.y=-A*n+m,w.z=C*k,f.push(w.x,w.y,w.z),v.set(U,S,k).normalize(),d.push(v.x,v.y,v.z),l.push(D,1-A),T.push(p++)}b.push(T)}for(let g=0;g<s;g++)for(let T=0;T<r;T++){let A=b[T][g],C=b[T+1][g],R=b[T+1][g+1],D=b[T][g+1];(t>0||T!==0)&&(u.push(A,C,D),M+=3),(e>0||T!==r-1)&&(u.push(C,R,D),M+=3)}h.addGroup(y,M,0),y+=M}function x(v){let w=p,M=new It,S=new W,g=0,T=v===!0?t:e,A=v===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,m*A,0),d.push(0,A,0),l.push(.5,.5),p++;let C=p;for(let R=0;R<=s;R++){let O=R/s*c+a,U=Math.cos(O),k=Math.sin(O);S.x=T*k,S.y=m*A,S.z=T*U,f.push(S.x,S.y,S.z),d.push(0,A,0),M.x=U*.5+.5,M.y=k*.5*A+.5,l.push(M.x,M.y),p++}for(let R=0;R<s;R++){let D=w+R,O=C+R;v===!0?u.push(O,O+1,D):u.push(O+1,O,D),g+=3}h.addGroup(y,g,v===!0?1:2),y+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ii=class i extends jt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tc=class i extends cn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),u(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let x=new W,v=new W,w=new W;for(let M=0;M<e.length;M+=3)l(e[M+0],x),l(e[M+1],v),l(e[M+2],w),c(x,v,w,_)}function c(_,x,v,w){let M=w+1,S=[];for(let g=0;g<=M;g++){S[g]=[];let T=_.clone().lerp(v,g/M),A=x.clone().lerp(v,g/M),C=M-g;for(let R=0;R<=C;R++)R===0&&g===M?S[g][R]=T:S[g][R]=T.clone().lerp(A,R/C)}for(let g=0;g<M;g++)for(let T=0;T<2*(M-g)-1;T++){let A=Math.floor(T/2);T%2===0?(d(S[g][A+1]),d(S[g+1][A]),d(S[g][A])):(d(S[g][A+1]),d(S[g+1][A+1]),d(S[g+1][A]))}}function h(_){let x=new W;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(_),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function u(){let _=new W;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let v=m(_)/2/Math.PI+.5,w=y(_)/Math.PI+.5;o.push(v,1-w)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let x=o[_+0],v=o[_+2],w=o[_+4],M=Math.max(x,v,w),S=Math.min(x,v,w);M>.9&&S<.1&&(x<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function l(_,x){let v=_*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function p(){let _=new W,x=new W,v=new W,w=new W,M=new It,S=new It,g=new It;for(let T=0,A=0;T<r.length;T+=9,A+=6){_.set(r[T+0],r[T+1],r[T+2]),x.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),M.set(o[A+0],o[A+1]),S.set(o[A+2],o[A+3]),g.set(o[A+4],o[A+5]),w.copy(_).add(x).add(v).divideScalar(3);let C=m(w);b(M,A+0,_,C),b(S,A+2,x,C),b(g,A+4,v,C)}}function b(_,x,v,w){w<0&&_.x===1&&(o[x]=_.x-1),v.x===0&&v.z===0&&(o[x]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function y(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},ec=class i extends tc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,l=(o-u)/d;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new It:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],o=[],a=new W,c=new Re;for(let l=0;l<=t;l++){let p=l/t;s[l]=this.getTangentAt(p,new W)}r[0]=new W,o[0]=new W;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ne(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(c.makeRotationAxis(a,p))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(Ne(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],l*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qo=class extends Ni{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,l=h-this.aY;c=d*u-l*f+this.aX,h=d*f+l*u+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xl=class extends qo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,u,f){let d=(o-r)/h-(a-r)/(h+u)+(a-o)/u,l=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,l*=u,s(o,a,d,l)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var g0=new W,x0=new W,uu=new Zu,du=new Zu,pu=new Zu,si=class extends Ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(x0.subVectors(s[0],s[1]).add(s[0]),h=x0);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(g0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=g0),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),l),b=Math.pow(f.distanceToSquared(d),l),m=Math.pow(d.distanceToSquared(u),l);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),uu.initNonuniformCatmullRom(h.x,f.x,d.x,u.x,p,b,m),du.initNonuniformCatmullRom(h.y,f.y,d.y,u.y,p,b,m),pu.initNonuniformCatmullRom(h.z,f.z,d.z,u.z,p,b,m)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(h.x,f.x,d.x,u.x,this.tension),du.initCatmullRom(h.y,f.y,d.y,u.y,this.tension),pu.initCatmullRom(h.z,f.z,d.z,u.z,this.tension));return n.set(uu.calc(c),du.calc(c),pu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function y0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function e2(i,t){let e=1-i;return e*e*t}function n2(i,t){return 2*(1-i)*i*t}function i2(i,t){return i*i*t}function Ba(i,t,e,n){return e2(i,t)+n2(i,e)+i2(i,n)}function s2(i,t){let e=1-i;return e*e*e*t}function r2(i,t){let e=1-i;return 3*e*e*i*t}function o2(i,t){return 3*(1-i)*i*i*t}function a2(i,t){return i*i*i*t}function Oa(i,t,e,n,s){return s2(i,t)+r2(i,e)+o2(i,n)+a2(i,s)}var nc=class extends Ni{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Oa(t,s.x,r.x,o.x,a.x),Oa(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yl=class extends Ni{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Oa(t,s.x,r.x,o.x,a.x),Oa(t,s.y,r.y,o.y,a.y),Oa(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ic=class extends Ni{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends Ni{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sc=class extends Ni{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ba(t,s.x,r.x,o.x),Ba(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends Ni{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ba(t,s.x,r.x,o.x),Ba(t,s.y,r.y,o.y),Ba(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oc=class extends Ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(y0(a,c.x,h.x,u.x,f.x),y0(a,c.y,h.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},ql=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:si,CubicBezierCurve:nc,CubicBezierCurve3:Yl,EllipseCurve:qo,LineCurve:ic,LineCurve3:Zo,QuadraticBezierCurve:sc,QuadraticBezierCurve3:rc,SplineCurve:oc}),Zl=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ql[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ql[s.type]().fromJSON(s))}return this}},ac=class extends Zl{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ic(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sc(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new nc(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new qo(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mn=class extends ac{constructor(t){super(t),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ac().fromJSON(s))}return this}};function c2(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=dp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h;if(n&&(r=d2(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let u=a,f=c;for(let d=e;d<s;d+=e){let l=i[d],p=i[d+1];l<a&&(a=l),p<c&&(c=p),l>u&&(u=l),p>f&&(f=p)}h=Math.max(u-a,f-c),h=h!==0?32767/h:0}return cc(r,o,e,a,c,h,0),o}function dp(i,t,e,n,s){let r;if(s===w2(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=_0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=_0(o/n|0,i[o],i[o+1],r);return r&&Jo(r,r.next)&&(hc(r),r=r.next),r}function to(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Jo(e,e.next)||_n(e.prev,e,e.next)===0)){if(hc(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function cc(i,t,e,n,s,r,o){if(!i)return;!o&&r&&y2(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(r?h2(i,n,s,r):l2(i)){t.push(c.i,i.i,h.i),hc(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=f2(to(i),t),cc(i,t,e,n,s,r,2)):o===2&&u2(i,t,e,n,s,r):cc(to(i),t,e,n,s,r,1);break}}}function l2(i){let t=i.prev,e=i,n=i.next;if(_n(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,u=Math.min(s,r,o),f=Math.min(a,c,h),d=Math.max(s,r,o),l=Math.max(a,c,h),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=l&&Na(s,a,r,c,o,h,p.x,p.y)&&_n(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function h2(i,t,e,n){let s=i.prev,r=i,o=i.next;if(_n(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,u=s.y,f=r.y,d=o.y,l=Math.min(a,c,h),p=Math.min(u,f,d),b=Math.max(a,c,h),m=Math.max(u,f,d),y=Mu(l,p,t,e,n),_=Mu(b,m,t,e,n),x=i.prevZ,v=i.nextZ;for(;x&&x.z>=y&&v&&v.z<=_;){if(x.x>=l&&x.x<=b&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&Na(a,u,c,f,h,d,x.x,x.y)&&_n(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=l&&v.x<=b&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Na(a,u,c,f,h,d,v.x,v.y)&&_n(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=y;){if(x.x>=l&&x.x<=b&&x.y>=p&&x.y<=m&&x!==s&&x!==o&&Na(a,u,c,f,h,d,x.x,x.y)&&_n(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=_;){if(v.x>=l&&v.x<=b&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Na(a,u,c,f,h,d,v.x,v.y)&&_n(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function f2(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Jo(n,s)&&mp(n,e,e.next,s)&&lc(n,s)&&lc(s,n)&&(t.push(n.i,e.i,s.i),hc(e),hc(e.next),e=i=s),e=e.next}while(e!==i);return to(e)}function u2(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&M2(o,a)){let c=gp(o,a);o=to(o,o.next),c=to(c,c.next),cc(o,t,e,n,s,r,0),cc(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function d2(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=dp(i,a,c,n,!1);h===h.next&&(h.steiner=!0),s.push(v2(h))}s.sort(p2);for(let r=0;r<s.length;r++)e=m2(s[r],e);return e}function p2(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function m2(i,t){let e=g2(i,t);if(!e)return t;let n=gp(e,i);return to(n,n.next),to(e,e.next)}function g2(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Jo(i,e))return e;do{if(Jo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,h=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&pp(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);lc(e,i)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&x2(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function x2(i,t){return _n(i.prev,i,t.prev)<0&&_n(t.next,i,i.next)<0}function y2(i,t,e,n){let s=i;do s.z===0&&(s.z=Mu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_2(s)}function _2(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Mu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function v2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Na(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&pp(i,t,e,n,s,r,o,a)}function M2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!b2(i,t)&&(lc(i,t)&&lc(t,i)&&S2(i,t)&&(_n(i.prev,i,t.prev)||_n(i,t.prev,t))||Jo(i,t)&&_n(i.prev,i,i.next)>0&&_n(t.prev,t,t.next)>0)}function _n(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Jo(i,t){return i.x===t.x&&i.y===t.y}function mp(i,t,e,n){let s=Tl(_n(i,t,e)),r=Tl(_n(i,t,n)),o=Tl(_n(e,n,i)),a=Tl(_n(e,n,t));return!!(s!==r&&o!==a||s===0&&wl(i,e,t)||r===0&&wl(i,n,t)||o===0&&wl(e,i,n)||a===0&&wl(e,t,n))}function wl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Tl(i){return i>0?1:i<0?-1:0}function b2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lc(i,t){return _n(i.prev,i,i.next)<0?_n(i,t,i.next)>=0&&_n(i,i.prev,t)>=0:_n(i,t,i.prev)<0||_n(i,i.next,t)<0}function S2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gp(i,t){let e=bu(i.i,i.x,i.y),n=bu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _0(i,t,e,n){let s=bu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w2(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Su=class{static triangulate(t,e,n=2){return c2(t,e,n)}},As=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];v0(t),M0(n,t);let o=t.length;e.forEach(v0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,M0(n,e[c]);let a=Su.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function v0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function M0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Nn=class i extends cn{constructor(t=new mn([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,l=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:l-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:T2,x,v=!1,w,M,S,g;if(y){x=y.getSpacedPoints(u),v=!0,d=!1;let Q=y.isCatmullRomCurve3?y.closed:!1;w=y.computeFrenetFrames(u,Q),M=new W,S=new W,g=new W}d||(m=0,l=0,p=0,b=0);let T=a.extractPoints(h),A=T.shape,C=T.holes;if(!As.isClockWise(A)){A=A.reverse();for(let Q=0,z=C.length;Q<z;Q++){let Z=C[Q];As.isClockWise(Z)&&(C[Q]=Z.reverse())}}function D(Q){let Z=10000000000000001e-36,_t=Q[0];for(let mt=1;mt<=Q.length;mt++){let Ct=mt%Q.length,at=Q[Ct],At=at.x-_t.x,Yt=at.y-_t.y,V=At*At+Yt*Yt,Kt=Math.max(Math.abs(at.x),Math.abs(at.y),Math.abs(_t.x),Math.abs(_t.y)),Wt=Z*Kt*Kt;if(V<=Wt){Q.splice(Ct,1),mt--;continue}_t=at}}D(A),C.forEach(D);let O=C.length,U=A;for(let Q=0;Q<O;Q++){let z=C[Q];A=A.concat(z)}function k(Q,z,Z){return z||ge("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(z,Z)}let F=A.length;function J(Q,z,Z){let _t,mt,Ct,at=Q.x-z.x,At=Q.y-z.y,Yt=Z.x-Q.x,V=Z.y-Q.y,Kt=at*at+At*At,Wt=at*V-At*Yt;if(Math.abs(Wt)>Number.EPSILON){let P=Math.sqrt(Kt),E=Math.sqrt(Yt*Yt+V*V),K=z.x-At/P,it=z.y+at/P,ut=Z.x-V/E,Gt=Z.y+Yt/E,Zt=((ut-K)*V-(Gt-it)*Yt)/(at*V-At*Yt);_t=K+at*Zt-Q.x,mt=it+At*Zt-Q.y;let bt=_t*_t+mt*mt;if(bt<=2)return new It(_t,mt);Ct=Math.sqrt(bt/2)}else{let P=!1;at>Number.EPSILON?Yt>Number.EPSILON&&(P=!0):at<-Number.EPSILON?Yt<-Number.EPSILON&&(P=!0):Math.sign(At)===Math.sign(V)&&(P=!0),P?(_t=-At,mt=at,Ct=Math.sqrt(Kt)):(_t=at,mt=At,Ct=Math.sqrt(Kt/2))}return new It(_t/Ct,mt/Ct)}let ot=[];for(let Q=0,z=U.length,Z=z-1,_t=Q+1;Q<z;Q++,Z++,_t++)Z===z&&(Z=0),_t===z&&(_t=0),ot[Q]=J(U[Q],U[Z],U[_t]);let gt=[],ct,Tt=ot.concat();for(let Q=0,z=O;Q<z;Q++){let Z=C[Q];ct=[];for(let _t=0,mt=Z.length,Ct=mt-1,at=_t+1;_t<mt;_t++,Ct++,at++)Ct===mt&&(Ct=0),at===mt&&(at=0),ct[_t]=J(Z[_t],Z[Ct],Z[at]);gt.push(ct),Tt=Tt.concat(ct)}let Dt;if(m===0)Dt=As.triangulateShape(U,C);else{let Q=[],z=[];for(let Z=0;Z<m;Z++){let _t=Z/m,mt=l*Math.cos(_t*Math.PI/2),Ct=p*Math.sin(_t*Math.PI/2)+b;for(let at=0,At=U.length;at<At;at++){let Yt=k(U[at],ot[at],Ct);lt(Yt.x,Yt.y,-mt),_t===0&&Q.push(Yt)}for(let at=0,At=O;at<At;at++){let Yt=C[at];ct=gt[at];let V=[];for(let Kt=0,Wt=Yt.length;Kt<Wt;Kt++){let P=k(Yt[Kt],ct[Kt],Ct);lt(P.x,P.y,-mt),_t===0&&V.push(P)}_t===0&&z.push(V)}}Dt=As.triangulateShape(Q,z)}let ee=Dt.length,j=p+b;for(let Q=0;Q<F;Q++){let z=d?k(A[Q],Tt[Q],j):A[Q];v?(S.copy(w.normals[0]).multiplyScalar(z.x),M.copy(w.binormals[0]).multiplyScalar(z.y),g.copy(x[0]).add(S).add(M),lt(g.x,g.y,g.z)):lt(z.x,z.y,0)}for(let Q=1;Q<=u;Q++)for(let z=0;z<F;z++){let Z=d?k(A[z],Tt[z],j):A[z];v?(S.copy(w.normals[Q]).multiplyScalar(Z.x),M.copy(w.binormals[Q]).multiplyScalar(Z.y),g.copy(x[Q]).add(S).add(M),lt(g.x,g.y,g.z)):lt(Z.x,Z.y,f/u*Q)}for(let Q=m-1;Q>=0;Q--){let z=Q/m,Z=l*Math.cos(z*Math.PI/2),_t=p*Math.sin(z*Math.PI/2)+b;for(let mt=0,Ct=U.length;mt<Ct;mt++){let at=k(U[mt],ot[mt],_t);lt(at.x,at.y,f+Z)}for(let mt=0,Ct=C.length;mt<Ct;mt++){let at=C[mt];ct=gt[mt];for(let At=0,Yt=at.length;At<Yt;At++){let V=k(at[At],ct[At],_t);v?lt(V.x,V.y+x[u-1].y,x[u-1].x+Z):lt(V.x,V.y,f+Z)}}}H(),tt();function H(){let Q=s.length/3;if(d){let z=0,Z=F*z;for(let _t=0;_t<ee;_t++){let mt=Dt[_t];St(mt[2]+Z,mt[1]+Z,mt[0]+Z)}z=u+m*2,Z=F*z;for(let _t=0;_t<ee;_t++){let mt=Dt[_t];St(mt[0]+Z,mt[1]+Z,mt[2]+Z)}}else{for(let z=0;z<ee;z++){let Z=Dt[z];St(Z[2],Z[1],Z[0])}for(let z=0;z<ee;z++){let Z=Dt[z];St(Z[0]+F*u,Z[1]+F*u,Z[2]+F*u)}}n.addGroup(Q,s.length/3-Q,0)}function tt(){let Q=s.length/3,z=0;$(U,z),z+=U.length;for(let Z=0,_t=C.length;Z<_t;Z++){let mt=C[Z];$(mt,z),z+=mt.length}n.addGroup(Q,s.length/3-Q,1)}function $(Q,z){let Z=Q.length;for(;--Z>=0;){let _t=Z,mt=Z-1;mt<0&&(mt=Q.length-1);for(let Ct=0,at=u+m*2;Ct<at;Ct++){let At=F*Ct,Yt=F*(Ct+1),V=z+_t+At,Kt=z+mt+At,Wt=z+mt+Yt,P=z+_t+Yt;Ut(V,Kt,Wt,P)}}}function lt(Q,z,Z){c.push(Q),c.push(z),c.push(Z)}function St(Q,z,Z){Y(Q),Y(z),Y(Z);let _t=s.length/3,mt=_.generateTopUV(n,s,_t-3,_t-2,_t-1);rt(mt[0]),rt(mt[1]),rt(mt[2])}function Ut(Q,z,Z,_t){Y(Q),Y(z),Y(_t),Y(z),Y(Z),Y(_t);let mt=s.length/3,Ct=_.generateSideWallUV(n,s,mt-6,mt-3,mt-2,mt-1);rt(Ct[0]),rt(Ct[1]),rt(Ct[3]),rt(Ct[1]),rt(Ct[2]),rt(Ct[3])}function Y(Q){s.push(c[Q*3+0]),s.push(c[Q*3+1]),s.push(c[Q*3+2])}function rt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return A2(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ql[s.type]().fromJSON(s)),new i(n,t.options)}},T2={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new It(r,o),new It(a,c),new It(h,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],l=t[s*3+1],p=t[s*3+2],b=t[r*3],m=t[r*3+1],y=t[r*3+2];return Math.abs(a-u)<Math.abs(o-h)?[new It(o,1-c),new It(h,1-f),new It(d,1-p),new It(b,1-y)]:[new It(a,1-c),new It(u,1-f),new It(l,1-p),new It(m,1-y)]}};function A2(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var eo=class i extends tc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Un=class i extends cn{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],u=1/e,f=new W,d=new It,l=new W,p=new W,b=new W,m=0,y=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,y=t[_+1].y-t[_].y,l.x=y*1,l.y=-m,l.z=y*0,b.copy(l),l.normalize(),c.push(l.x,l.y,l.z);break;case t.length-1:c.push(b.x,b.y,b.z);break;default:m=t[_+1].x-t[_].x,y=t[_+1].y-t[_].y,l.x=y*1,l.y=-m,l.z=y*0,p.copy(l),l.x+=b.x,l.y+=b.y,l.z+=b.z,l.normalize(),c.push(l.x,l.y,l.z),b.copy(p)}for(let _=0;_<=e;_++){let x=n+_*u*s,v=Math.sin(x),w=Math.cos(x);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*v,f.y=t[M].y,f.z=t[M].x*w,o.push(f.x,f.y,f.z),d.x=_/e,d.y=M/(t.length-1),a.push(d.x,d.y);let S=c[3*M+0]*v,g=c[3*M+1],T=c[3*M+0]*w;h.push(S,g,T)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){let v=x+_*t.length,w=v,M=v+t.length,S=v+t.length+1,g=v+1;r.push(w,M,g),r.push(S,g,M)}this.setIndex(r),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ne=class i extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,u=c+1,f=t/a,d=e/c,l=[],p=[],b=[],m=[];for(let y=0;y<u;y++){let _=y*d-o;for(let x=0;x<h;x++){let v=x*f-r;p.push(v,-_,0),b.push(0,0,1),m.push(x/a),m.push(1-y/c)}}for(let y=0;y<c;y++)for(let _=0;_<a;_++){let x=_+h*y,v=_+h*(y+1),w=_+1+h*(y+1),M=_+1+h*y;l.push(x,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(b,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},hs=class i extends cn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],h=[],u=[],f=t,d=(e-t)/s,l=new W,p=new It;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let y=r+m/n*o;l.x=f*Math.cos(y),l.y=f*Math.sin(y),c.push(l.x,l.y,l.z),h.push(0,0,1),p.x=(l.x/e+1)/2,p.y=(l.y/e+1)/2,u.push(p.x,p.y)}f+=d}for(let b=0;b<s;b++){let m=b*(n+1);for(let y=0;y<n;y++){let _=y+m,x=_,v=_+n+1,w=_+n+2,M=_+1;a.push(x,v,M),a.push(v,w,M)}}this.setIndex(a),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},$o=class i extends cn{constructor(t=new mn([new It(0,.5),new It(-.5,-.5),new It(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(o,2));function h(u){let f=s.length/3,d=u.extractPoints(e),l=d.shape,p=d.holes;As.isClockWise(l)===!1&&(l=l.reverse());for(let m=0,y=p.length;m<y;m++){let _=p[m];As.isClockWise(_)===!0&&(p[m]=_.reverse())}let b=As.triangulateShape(l,p);for(let m=0,y=p.length;m<y;m++){let _=p[m];l=l.concat(_)}for(let m=0,y=l.length;m<y;m++){let _=l[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,y=b.length;m<y;m++){let _=b[m],x=_[0]+f,v=_[1]+f,w=_[2]+f;n.push(x,v,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return E2(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function E2(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ve=class i extends cn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,u=[],f=new W,d=new W,l=[],p=[],b=[],m=[];for(let y=0;y<=n;y++){let _=[],x=y/n,v=o+x*a,w=t*Math.cos(v),M=Math.sqrt(t*t-w*w),S=0;y===0&&o===0?S=.5/e:y===n&&c===Math.PI&&(S=-.5/e);for(let g=0;g<=e;g++){let T=g/e,A=s+T*r;f.x=-M*Math.cos(A),f.y=w,f.z=M*Math.sin(A),p.push(f.x,f.y,f.z),d.copy(f).normalize(),b.push(d.x,d.y,d.z),m.push(T+S,1-x),_.push(h++)}u.push(_)}for(let y=0;y<n;y++)for(let _=0;_<e;_++){let x=u[y][_+1],v=u[y][_],w=u[y+1][_],M=u[y+1][_+1];(y!==0||o>0)&&l.push(x,v,M),(y!==n-1||c<Math.PI)&&l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(b,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oe=class i extends cn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],h=[],u=[],f=[],d=new W,l=new W,p=new W;for(let b=0;b<=n;b++){let m=o+b/n*a;for(let y=0;y<=s;y++){let _=y/s*r;l.x=(t+e*Math.cos(m))*Math.cos(_),l.y=(t+e*Math.cos(m))*Math.sin(_),l.z=e*Math.sin(m),h.push(l.x,l.y,l.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(l,d).normalize(),u.push(p.x,p.y,p.z),f.push(y/s),f.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let y=(s+1)*b+m-1,_=(s+1)*(b-1)+m-1,x=(s+1)*(b-1)+m,v=(s+1)*b+m;c.push(y,_,v),c.push(_,x,v)}this.setIndex(c),this.setAttribute("position",new Ee(h,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ri=class i extends cn{constructor(t=new rc(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,c=new W,h=new It,u=new W,f=[],d=[],l=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(l,2));function b(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),_(),y()}function m(x){u=t.getPointAt(x/e,u);let v=o.normals[x],w=o.binormals[x];for(let M=0;M<=s;M++){let S=M/s*Math.PI*2,g=Math.sin(S),T=-Math.cos(S);c.x=T*v.x+g*w.x,c.y=T*v.y+g*w.y,c.z=T*v.z+g*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function y(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){let w=(s+1)*(x-1)+(v-1),M=(s+1)*x+(v-1),S=(s+1)*x+v,g=(s+1)*(x-1)+v;p.push(w,M,g),p.push(M,S,g)}}function _(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)h.x=x/e,h.y=v/s,l.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ql[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function so(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(b0(s))s.isRenderTargetTexture?(xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(b0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function oi(i){let t={};for(let e=0;e<i.length;e++){let n=so(i[e]);for(let s in n)t[s]=n[s]}return t}function b0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function C2(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ju(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var xp={clone:so,merge:oi},R2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R2,this.fragmentShader=P2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=so(t.uniforms),this.uniformsGroups=C2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jl=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},no=class extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var qn=class extends ls{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new re(16777215),this.specular=new re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ui=class extends ls{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$l=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kl=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Al(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}var Pr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jl=class extends Pr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yu:r=t,a=2*e-n;break;case _u:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yu:o=t,c=2*n-e;break;case _u:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,l=this._weightNext,p=(n-e)/(s-e),b=p*p,m=b*p,y=-d*m+2*d*b-d*p,_=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*p+1,x=(-1-l)*m+(1.5+l)*b+.5*p,v=l*m-l*b;for(let w=0;w!==a;++w)r[w]=y*o[u+w]+_*o[h+w]+x*o[c+w]+v*o[f+w];return r}},Ql=class extends Pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[h+d]*f+o[c+d]*u;return r}},th=class extends Pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},eh=class extends Pr{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(s-e),b=1-p;for(let m=0;m!==a;++m)r[m]=o[h+m]*b+o[c+m]*p;return r}let d=a*2,l=t-1;for(let p=0;p!==a;++p){let b=o[h+p],m=o[c+p],y=l*d+p*2,_=f[y],x=f[y+1],v=t*d+p*2,w=u[v],M=u[v+1],S=(n-e)/(s-e),g,T,A,C,R;for(let D=0;D<8;D++){g=S*S,T=g*S,A=1-S,C=A*A,R=C*A;let U=R*e+3*C*S*_+3*A*g*w+T*s-n;if(Math.abs(U)<1e-10)break;let k=3*C*(_-e)+6*A*S*(w-_)+3*g*(s-w);if(Math.abs(k)<1e-10)break;S=S-U/k,S=Math.max(0,Math.min(1,S))}r[p]=R*b+3*C*S*x+3*A*g*M+T*m}return r}},Fi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Al(e,this.TimeBufferType),this.values=Al(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Al(t.times,Array),values:Al(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case za:e=this.InterpolantFactoryMethodDiscrete;break;case zl:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break;case gu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return gu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ge("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ge("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ge("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&_m(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){ge("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,l=f+n;for(let p=0;p!==n;++p){let b=e[f+p];if(b!==e[d+p]||b!==e[l+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let l=0;l!==n;++l)e[d+l]=e[f+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=zl;var Ir=class extends Fi{constructor(t,e,n){super(t,e,n)}};Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=za;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}};nh.prototype.ValueTypeName="color";var ih=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}};ih.prototype.ValueTypeName="number";var sh=class extends Pr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Xi.slerpFlat(r,0,o,h-a,o,h,c);return r}},fc=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sh(this.times,this.values,this.getValueSize(),t)}};fc.prototype.ValueTypeName="quaternion";fc.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends Fi{constructor(t,e,n){super(t,e,n)}};Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=za;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}};rh.prototype.ValueTypeName="vector";var oh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let l=h[f],p=h[f+1];if(l.global&&(l.lastIndex=0),l.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yp=new oh,ah=class{constructor(t){this.manager=t!==void 0?t:yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ah.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends En{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Bi=class extends Ko{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mu=new Re,S0=new W,w0=new W,ch=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yo,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;S0.setFromMatrixPosition(t.matrixWorld),e.position.copy(S0),w0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(w0),e.updateMatrixWorld(),mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mu,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Oo||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},El=new W,Cl=new Xi,ws=new W,uc=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=as,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(El,Cl,ws),ws.x===1&&ws.y===1&&ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Cl,ws.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(El,Cl,ws),ws.x===1&&ws.y===1&&ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Cl,ws.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ar=new W,T0=new It,A0=new It,an=class extends uc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ar.x,Ar.y).multiplyScalar(-t/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ar.x,Ar.y).multiplyScalar(-t/Ar.z)}getViewSize(t,e){return this.getViewBounds(t,T0,A0),e.subVectors(A0,T0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wu=class extends ch{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},nr=class extends Ko{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},jo=class extends uc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tu=class extends ch{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Si=class extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Uo=-90,Fo=1,lh=class extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Uo,Fo,t,e);s.layers=this.layers,this.add(s);let r=new an(Uo,Fo,t,e);r.layers=this.layers,this.add(r);let o=new an(Uo,Fo,t,e);o.layers=this.layers,this.add(o);let a=new an(Uo,Fo,t,e);a.layers=this.layers,this.add(a);let c=new an(Uo,Fo,t,e);c.layers=this.layers,this.add(c);let h=new an(Uo,Fo,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===as)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.generateMipmaps=b,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,l),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hh=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $u="\\[\\]\\.:\\/",I2=new RegExp("["+$u+"]","g"),Ku="[^"+$u+"]",L2="[^"+$u.replace("\\.","")+"]",D2=/((?:WC+[\/:])*)/.source.replace("WC",Ku),N2=/(WCOD+)?/.source.replace("WCOD",L2),U2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ku),F2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ku),B2=new RegExp("^"+D2+N2+U2+F2+"$"),O2=["material","materials","bones","map"],Au=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I2,"")}static parseTrackName(t){let e=B2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);O2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;ge("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=Au;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G_=new Float32Array(1);var E0=new Re,ir=class{constructor(t,e,n=0,s=1/0){this.ray=new $a(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ge("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return E0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(E0),this}intersectObject(t,e=!0,n=[]){return Eu(t,this,n,e),n.sort(C0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Eu(t[s],this,n,e);return n.sort(C0),n}};function C0(i,t){return i.distance-t.distance}function Eu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Eu(r[o],t,e,!0)}}var Cu=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ju(i,t,e,n){let s=z2(n);switch(e){case Wu:return i*t;case xh:return i*t/s.components*s.byteLength;case yh:return i*t/s.components*s.byteLength;case Fr:return i*t*2/s.components*s.byteLength;case _h:return i*t*2/s.components*s.byteLength;case Xu:return i*t*3/s.components*s.byteLength;case qi:return i*t*4/s.components*s.byteLength;case vh:return i*t*4/s.components*s.byteLength;case gc:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yc:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bh:case wh:return Math.max(i,16)*Math.max(t,8)/4;case Mh:case Sh:return Math.max(i,8)*Math.max(t,8)/2;case Th:case Ah:case Ch:case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eh:case vc:case Ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xh:case Yh:case qh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zh:case Jh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mc:case $h:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z2(i){switch(i){case wi:case ku:return{byteLength:1,components:1};case ta:case Gu:case Ds:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case us:case ph:case Yi:return{byteLength:4,components:1};case Vu:case Hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function Gp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function W2(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),a.onUploadCallback();let l;if(h instanceof Float32Array)l=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)l=i.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?l=i.HALF_FLOAT:l=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=i.SHORT;else if(h instanceof Uint32Array)l=i.UNSIGNED_INT;else if(h instanceof Int32Array)l=i.INT;else if(h instanceof Int8Array)l=i.BYTE;else if(h instanceof Uint8Array)l=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort((l,p)=>l.start-p.start);let d=0;for(let l=1;l<f.length;l++){let p=f[d],b=f[l];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++d,f[d]=b)}f.length=d+1;for(let l=0,p=f.length;l<p;l++){let b=f[l];i.bufferSubData(h,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var X2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y2=`#ifdef USE_ALPHAHASH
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
#endif`,q2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K2=`#ifdef USE_AOMAP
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
#endif`,j2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q2=`#ifdef USE_BATCHING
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
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sg=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pg=`#define PI 3.141592653589793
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
} // validated`,mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gg=`vec3 transformedNormal = objectNormal;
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
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bg=`#ifdef USE_ENVMAP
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
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vg=`PhysicalMaterial material;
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
#endif`,Hg=`uniform sampler2D dfgLUT;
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
}`,Wg=`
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e3=`#if defined( USE_POINTS_UV )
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
#endif`,n3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a3=`#ifdef USE_MORPHTARGETS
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
#endif`,c3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p3=`#ifdef USE_NORMALMAP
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
#endif`,m3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P3=`float getShadowMask() {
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
}`,I3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L3=`#ifdef USE_SKINNING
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
#endif`,D3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N3=`#ifdef USE_SKINNING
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
#endif`,U3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z3=`#ifdef USE_TRANSMISSION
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
#endif`,k3=`#ifdef USE_TRANSMISSION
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
#endif`,G3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y3=`uniform sampler2D t2D;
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
}`,q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K3=`#include <common>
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
}`,j3=`#if DEPTH_PACKING == 3200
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
}`,Q3=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,cx=`#define LAMBERT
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
}`,lx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,fx=`#define NORMAL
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
}`,ux=`#define NORMAL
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
}`,dx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,xx=`#define TOON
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
}`,yx=`#define TOON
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
}`,_x=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,Sx=`uniform float rotation;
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
}`,wx=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:X2,alphahash_pars_fragment:Y2,alphamap_fragment:q2,alphamap_pars_fragment:Z2,alphatest_fragment:J2,alphatest_pars_fragment:$2,aomap_fragment:K2,aomap_pars_fragment:j2,batching_pars_vertex:Q2,batching_vertex:tg,begin_vertex:eg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:og,clipping_planes_pars_fragment:ag,clipping_planes_pars_vertex:cg,clipping_planes_vertex:lg,color_fragment:hg,color_pars_fragment:fg,color_pars_vertex:ug,color_vertex:dg,common:pg,cube_uv_reflection_fragment:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:xg,displacementmap_vertex:yg,emissivemap_fragment:_g,emissivemap_pars_fragment:vg,colorspace_fragment:Mg,colorspace_pars_fragment:bg,envmap_fragment:Sg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Tg,envmap_pars_vertex:Ag,envmap_physical_pars_fragment:Bg,envmap_vertex:Eg,fog_vertex:Cg,fog_pars_vertex:Rg,fog_fragment:Pg,fog_pars_fragment:Ig,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ng,lights_lambert_pars_fragment:Ug,lights_pars_begin:Fg,lights_toon_fragment:Og,lights_toon_pars_fragment:zg,lights_phong_fragment:kg,lights_phong_pars_fragment:Gg,lights_physical_fragment:Vg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Wg,lights_fragment_maps:Xg,lights_fragment_end:Yg,lightprobes_pars_fragment:qg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Kg,map_fragment:jg,map_pars_fragment:Qg,map_particle_fragment:t3,map_particle_pars_fragment:e3,metalnessmap_fragment:n3,metalnessmap_pars_fragment:i3,morphinstance_vertex:s3,morphcolor_vertex:r3,morphnormal_vertex:o3,morphtarget_pars_vertex:a3,morphtarget_vertex:c3,normal_fragment_begin:l3,normal_fragment_maps:h3,normal_pars_fragment:f3,normal_pars_vertex:u3,normal_vertex:d3,normalmap_pars_fragment:p3,clearcoat_normal_fragment_begin:m3,clearcoat_normal_fragment_maps:g3,clearcoat_pars_fragment:x3,iridescence_pars_fragment:y3,opaque_fragment:_3,packing:v3,premultiplied_alpha_fragment:M3,project_vertex:b3,dithering_fragment:S3,dithering_pars_fragment:w3,roughnessmap_fragment:T3,roughnessmap_pars_fragment:A3,shadowmap_pars_fragment:E3,shadowmap_pars_vertex:C3,shadowmap_vertex:R3,shadowmask_pars_fragment:P3,skinbase_vertex:I3,skinning_pars_vertex:L3,skinning_vertex:D3,skinnormal_vertex:N3,specularmap_fragment:U3,specularmap_pars_fragment:F3,tonemapping_fragment:B3,tonemapping_pars_fragment:O3,transmission_fragment:z3,transmission_pars_fragment:k3,uv_pars_fragment:G3,uv_pars_vertex:V3,uv_vertex:H3,worldpos_vertex:W3,background_vert:X3,background_frag:Y3,backgroundCube_vert:q3,backgroundCube_frag:Z3,cube_vert:J3,cube_frag:$3,depth_vert:K3,depth_frag:j3,distance_vert:Q3,distance_frag:tx,equirect_vert:ex,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:sx,meshbasic_vert:rx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:cx,meshmatcap_vert:lx,meshmatcap_frag:hx,meshnormal_vert:fx,meshnormal_frag:ux,meshphong_vert:dx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:xx,meshtoon_frag:yx,points_vert:_x,points_frag:vx,shadow_vert:Mx,shadow_frag:bx,sprite_vert:Sx,sprite_frag:wx},he={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new W},probesMax:{value:new W},probesResolution:{value:new W}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},Us={basic:{uniforms:oi([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:oi([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:oi([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:oi([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:oi([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new re(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:oi([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:oi([he.points,he.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:oi([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:oi([he.common,he.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:oi([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:oi([he.sprite,he.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:oi([he.common,he.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:oi([he.lights,he.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Us.physical={uniforms:oi([Us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var Qh={r:0,b:0,g:0},Tx=new Re,Vp=new Te;Vp.set(-1,0,0,0,1,0,0,0,1);function Ax(i,t,e,n,s,r){let o=new re(0),a=s===!0?0:1,c,h,u=null,f=0,d=null;function l(_){let x=_.isScene===!0?_.background:null;if(x&&x.isTexture){let v=_.backgroundBlurriness>0;x=t.get(x,v)}return x}function p(_){let x=!1,v=l(_);v===null?m(o,a):v&&v.isColor&&(m(v,1),x=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(_,x){let v=l(x);v&&(v.isCubeTexture||v.mapping===pc)?(h===void 0&&(h=new Ke(new Pe(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:so(Us.backgroundCube.uniforms),vertexShader:Us.backgroundCube.vertexShader,fragmentShader:Us.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(x.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Vp),h.material.toneMapped=Be.getTransfer(v.colorSpace)!==Ze,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ke(new ne(2,2),new bn({name:"BackgroundMaterial",uniforms:so(Us.background.uniforms),vertexShader:Us.background.vertexShader,fragmentShader:Us.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Be.getTransfer(v.colorSpace)!==Ze,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,x){_.getRGB(Qh,Ju(i)),e.buffers.color.setClear(Qh.r,Qh.g,Qh.b,x,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),a=x,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:b,dispose:y}}function Ex(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(C,R,D,O,U){let k=!1,F=f(C,O,D,R);r!==F&&(r=F,h(r.object)),k=l(C,O,D,U),k&&p(C,O,D,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(C,R,D,O),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function h(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function f(C,R,D,O){let U=O.wireframe===!0,k=n[R.id];k===void 0&&(k={},n[R.id]=k);let F=C.isInstancedMesh===!0?C.id:0,J=k[F];J===void 0&&(J={},k[F]=J);let ot=J[D.id];ot===void 0&&(ot={},J[D.id]=ot);let gt=ot[U];return gt===void 0&&(gt=d(c()),ot[U]=gt),gt}function d(C){let R=[],D=[],O=[];for(let U=0;U<e;U++)R[U]=0,D[U]=0,O[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:O,object:C,attributes:{},index:null}}function l(C,R,D,O){let U=r.attributes,k=R.attributes,F=0,J=D.getAttributes();for(let ot in J)if(J[ot].location>=0){let ct=U[ot],Tt=k[ot];if(Tt===void 0&&(ot==="instanceMatrix"&&C.instanceMatrix&&(Tt=C.instanceMatrix),ot==="instanceColor"&&C.instanceColor&&(Tt=C.instanceColor)),ct===void 0||ct.attribute!==Tt||Tt&&ct.data!==Tt.data)return!0;F++}return r.attributesNum!==F||r.index!==O}function p(C,R,D,O){let U={},k=R.attributes,F=0,J=D.getAttributes();for(let ot in J)if(J[ot].location>=0){let ct=k[ot];ct===void 0&&(ot==="instanceMatrix"&&C.instanceMatrix&&(ct=C.instanceMatrix),ot==="instanceColor"&&C.instanceColor&&(ct=C.instanceColor));let Tt={};Tt.attribute=ct,ct&&ct.data&&(Tt.data=ct.data),U[ot]=Tt,F++}r.attributes=U,r.attributesNum=F,r.index=O}function b(){let C=r.newAttributes;for(let R=0,D=C.length;R<D;R++)C[R]=0}function m(C){y(C,0)}function y(C,R){let D=r.newAttributes,O=r.enabledAttributes,U=r.attributeDivisors;D[C]=1,O[C]===0&&(i.enableVertexAttribArray(C),O[C]=1),U[C]!==R&&(i.vertexAttribDivisor(C,R),U[C]=R)}function _(){let C=r.newAttributes,R=r.enabledAttributes;for(let D=0,O=R.length;D<O;D++)R[D]!==C[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function x(C,R,D,O,U,k,F){F===!0?i.vertexAttribIPointer(C,R,D,U,k):i.vertexAttribPointer(C,R,D,O,U,k)}function v(C,R,D,O){b();let U=O.attributes,k=D.getAttributes(),F=R.defaultAttributeValues;for(let J in k){let ot=k[J];if(ot.location>=0){let gt=U[J];if(gt===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(gt=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(gt=C.instanceColor)),gt!==void 0){let ct=gt.normalized,Tt=gt.itemSize,Dt=t.get(gt);if(Dt===void 0)continue;let ee=Dt.buffer,j=Dt.type,H=Dt.bytesPerElement,tt=j===i.INT||j===i.UNSIGNED_INT||gt.gpuType===ph;if(gt.isInterleavedBufferAttribute){let $=gt.data,lt=$.stride,St=gt.offset;if($.isInstancedInterleavedBuffer){for(let Ut=0;Ut<ot.locationSize;Ut++)y(ot.location+Ut,$.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ut=0;Ut<ot.locationSize;Ut++)m(ot.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Ut=0;Ut<ot.locationSize;Ut++)x(ot.location+Ut,Tt/ot.locationSize,j,ct,lt*H,(St+Tt/ot.locationSize*Ut)*H,tt)}else{if(gt.isInstancedBufferAttribute){for(let $=0;$<ot.locationSize;$++)y(ot.location+$,gt.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let $=0;$<ot.locationSize;$++)m(ot.location+$);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let $=0;$<ot.locationSize;$++)x(ot.location+$,Tt/ot.locationSize,j,ct,Tt*H,Tt/ot.locationSize*$*H,tt)}}else if(F!==void 0){let ct=F[J];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(ot.location,ct);break;case 3:i.vertexAttrib3fv(ot.location,ct);break;case 4:i.vertexAttrib4fv(ot.location,ct);break;default:i.vertexAttrib1fv(ot.location,ct)}}}}_()}function w(){T();for(let C in n){let R=n[C];for(let D in R){let O=R[D];for(let U in O){let k=O[U];for(let F in k)u(k[F].object),delete k[F];delete O[U]}}delete n[C]}}function M(C){if(n[C.id]===void 0)return;let R=n[C.id];for(let D in R){let O=R[D];for(let U in O){let k=O[U];for(let F in k)u(k[F].object),delete k[F];delete O[U]}}delete n[C.id]}function S(C){for(let R in n){let D=n[R];for(let O in D){let U=D[O];if(U[C.id]===void 0)continue;let k=U[C.id];for(let F in k)u(k[F].object),delete k[F];delete U[C.id]}}}function g(C){for(let R in n){let D=n[R],O=C.isInstancedMesh===!0?C.id:0,U=D[O];if(U!==void 0){for(let k in U){let F=U[k];for(let J in F)u(F[J].object),delete F[J];delete U[k]}delete D[O],Object.keys(D).length===0&&delete n[R]}}}function T(){A(),o=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:g,releaseStatesOfProgram:S,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function Cx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let l=0;l<u;l++)d+=h[l];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Rx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==qi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let g=S===Ds&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==wi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Yi&&!g)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(xe("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let l=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:l,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:v,maxSamples:w,samples:M}}function Px(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Mi,a=new Te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let l=f.length!==0||d||n!==0||s;return s=d,n=f.length,l},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,l){let p=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,y=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):h();else{let _=r?0:n,x=_*4,v=y.clippingState||null;c.value=v,v=u(p,d,x,l);for(let w=0;w!==x;++w)v[w]=e[w];y.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,l,p){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=c.value,p!==!0||m===null){let y=l+b*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<y)&&(m=new Float32Array(y));for(let x=0,v=l;x!==b;++x,v+=4)o.copy(f[x]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var Br=4,_p=[.125,.215,.35,.446,.526,.582],ro=20,Ix=256,bc=new jo,vp=new re,Qu=null,td=0,ed=0,nd=!1,Lx=new W,ef=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Lx}=r;Qu=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Qu,td,ed),this._renderer.xr.enabled=nd,t.scissorTest=!1,ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Dr||t.mapping===io?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qu=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Ds,format:qi,colorSpace:ka,depthBuffer:!1},s=Mp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mp(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Dx(r)),this._blurMaterial=Ux(r,t,e),this._ggxMaterial=Nx(r,t,e)}return s}_compileMaterial(t){let e=new Ke(new cn,t);this._renderer.compile(e,bc)}_sceneToCubeUV(t,e,n,s,r){let c=new an(90,1,e,n),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,l=f.toneMapping;f.getClearColor(vp),f.toneMapping=fs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ke(new Pe,new be({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,m=b.material,y=!1,_=t.background;_?_.isColor&&(m.color.copy(_),t.background=null,y=!0):(m.color.copy(vp),y=!0);for(let x=0;x<6;x++){let v=x%3;v===0?(c.up.set(0,h[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[x],r.y,r.z)):v===1?(c.up.set(0,0,h[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[x],r.z)):(c.up.set(0,h[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[x]));let w=this._cubeSize;ia(s,v*w,x>2?w:0,w,w),f.setRenderTarget(s),y&&f.render(b,c),f.render(t,c)}f.toneMapping=l,f.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Dr||t.mapping===io;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ia(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,bc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,h=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(h*h-u*u),d=0+h*1.25,l=f*d,{_lodMax:p}=this,b=this._sizeLods[n],m=3*b*(n>p-Br?n-p+Br:0),y=4*(this._cubeSize-b);c.envMap.value=t.texture,c.roughness.value=l,c.mipInt.value=p-e,ia(r,m,y,3*b,2*b),s.setRenderTarget(r),s.render(a,bc),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-n,ia(t,m,y,3*b,2*b),s.setRenderTarget(t),s.render(a,bc)}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ge("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[s];f.material=h;let d=h.uniforms,l=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*ro-1),b=r/p,m=isFinite(r)?1+Math.floor(u*b):ro;m>ro&&xe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ro}`);let y=[],_=0;for(let S=0;S<ro;++S){let g=S/b,T=Math.exp(-g*g/2);y.push(T),S===0?_+=T:S<m&&(_+=2*T)}for(let S=0;S<y.length;S++)y[S]=y[S]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=y,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-n;let v=this._sizeLods[s],w=3*v*(s>x-Br?s-x+Br:0),M=4*(this._cubeSize-v);ia(e,w,M,3*v,2*v),c.setRenderTarget(e),c.render(f,bc)}};function Dx(i){let t=[],e=[],n=[],s=i,r=i-Br+1+_p.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Br?c=_p[o-i+Br-1]:o===0&&(c=0),e.push(c);let h=1/(a-2),u=-h,f=1+h,d=[u,u,f,u,f,f,u,u,f,f,u,f],l=6,p=6,b=3,m=2,y=1,_=new Float32Array(b*p*l),x=new Float32Array(m*p*l),v=new Float32Array(y*p*l);for(let M=0;M<l;M++){let S=M%3*2/3-1,g=M>2?0:-1,T=[S,g,0,S+2/3,g,0,S+2/3,g+1,0,S,g,0,S+2/3,g+1,0,S,g+1,0];_.set(T,b*p*M),x.set(d,m*p*M);let A=[M,M,M,M,M,M];v.set(A,y*p*M)}let w=new cn;w.setAttribute("position",new An(_,b)),w.setAttribute("uv",new An(x,m)),w.setAttribute("faceIndex",new An(v,y)),n.push(new Ke(w,null)),s>Br&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Mp(i,t,e){let n=new Li(i,t,e);return n.texture.mapping=pc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ia(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Nx(i,t,e){return new bn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ix,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:sf(),fragmentShader:`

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
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function Ux(i,t,e){let n=new Float32Array(ro),s=new W(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:ro,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sf(),fragmentShader:`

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
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function bp(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sf(),fragmentShader:`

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
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function Sp(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sf(),fragmentShader:`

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
	`}var nf=class extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ja(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:so(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:Ls});r.uniforms.tEquirect.value=e;let o=new Ke(s,r),a=e.minFilter;return e.minFilter===Nr&&(e.minFilter=Gn),new lh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function Fx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,l=!1){return d==null?null:l?o(d):r(d)}function r(d){if(d&&d.isTexture){let l=d.mapping;if(l===fh||l===uh)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new nf(p.height);return b.fromEquirectangularTexture(i,d),t.set(d,b),d.addEventListener("dispose",h),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let l=d.mapping,p=l===fh||l===uh,b=l===Dr||l===io;if(p||b){let m=e.get(d),y=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return n===null&&(n=new ef(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||b&&_&&c(_)?(n===null&&(n=new ef(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,l){return l===fh?d.mapping=Dr:l===uh&&(d.mapping=io),d}function c(d){let l=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&l++;return l===p}function h(d){let l=d.target;l.removeEventListener("dispose",h);let p=t.get(l);p!==void 0&&(t.delete(l),p.dispose())}function u(d){let l=d.target;l.removeEventListener("dispose",u);let p=e.get(l);p!==void 0&&(e.delete(l),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Bx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&jr("WebGLRenderer: "+n+" extension not supported."),s}}}function Ox(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let l=r.get(d);l&&(t.remove(l),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let l in d)t.update(d[l],i.ARRAY_BUFFER)}function h(f){let d=[],l=f.index,p=f.attributes.position,b=0;if(p===void 0)return;if(l!==null){let _=l.array;b=l.version;for(let x=0,v=_.length;x<v;x+=3){let w=_[x+0],M=_[x+1],S=_[x+2];d.push(w,M,M,S,S,w)}}else{let _=p.array;b=p.version;for(let x=0,v=_.length/3-1;x<v;x+=3){let w=x+0,M=x+1,S=x+2;d.push(w,M,M,S,S,w)}}let m=new(p.count>=65535?Za:qa)(d,1);m.version=b;let y=r.get(f);y&&t.remove(y),r.set(f,m)}function u(f){let d=r.get(f);if(d){let l=f.index;l!==null&&d.version<l.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function zx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function h(f,d,l){l!==0&&(i.drawElementsInstanced(n,d,r,f*o,l),e.update(d,n,l))}function u(f,d,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,l);let b=0;for(let m=0;m<l;m++)b+=d[m];e.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function kx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gx(i,t,e){let n=new WeakMap,s=new sn;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let T=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let l=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],x=0;l===!0&&(x=1),p===!0&&(x=2),b===!0&&(x=3);let v=a.attributes.position.count*x,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*w*4*f),S=new Wa(M,v,w,f);S.type=Yi,S.needsUpdate=!0;let g=x*4;for(let A=0;A<f;A++){let C=m[A],R=y[A],D=_[A],O=v*w*4*A;for(let U=0;U<C.count;U++){let k=U*g;l===!0&&(s.fromBufferAttribute(C,U),M[O+k+0]=s.x,M[O+k+1]=s.y,M[O+k+2]=s.z,M[O+k+3]=0),p===!0&&(s.fromBufferAttribute(R,U),M[O+k+4]=s.x,M[O+k+5]=s.y,M[O+k+6]=s.z,M[O+k+7]=0),b===!0&&(s.fromBufferAttribute(D,U),M[O+k+8]=s.x,M[O+k+9]=s.y,M[O+k+10]=s.z,M[O+k+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:S,size:new It(v,w)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let l=0;for(let b=0;b<h.length;b++)l+=h[b];let p=a.morphTargetsRelative?1:1-l;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Vx(i,t,e,n,s){let r=new WeakMap;function o(h){let u=s.render.frame,f=h.geometry,d=t.get(h,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let l=h.skeleton;r.get(l)!==u&&(l.update(),r.set(l,u))}return d}function a(){r=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Hx={[Lu]:"LINEAR_TONE_MAPPING",[Du]:"REINHARD_TONE_MAPPING",[Nu]:"CINEON_TONE_MAPPING",[Uu]:"ACES_FILMIC_TONE_MAPPING",[Bu]:"AGX_TONE_MAPPING",[Ou]:"NEUTRAL_TONE_MAPPING",[Fu]:"CUSTOM_TONE_MAPPING"};function Wx(i,t,e,n,s,r){let o=new Li(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new er(t,e):void 0}),a=new Li(t,e,{type:Ds,depthBuffer:!1,stencilBuffer:!1}),c=new cn;c.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let h=new Jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ke(c,h),f=new jo(-1,1,1,-1,0,1),d=null,l=null,p=!1,b,m=null,y=[],_=!1;this.setSize=function(x,v){o.setSize(x,v),a.setSize(x,v);for(let w=0;w<y.length;w++){let M=y[w];M.setSize&&M.setSize(x,v)}},this.setEffects=function(x){y=x,_=y.length>0&&y[0].isRenderPass===!0;let v=o.width,w=o.height;for(let M=0;M<y.length;M++){let S=y[M];S.setSize&&S.setSize(v,w)}},this.begin=function(x,v){if(p||x.toneMapping===fs&&y.length===0)return!1;if(m=v,v!==null){let w=v.width,M=v.height;(o.width!==w||o.height!==M)&&this.setSize(w,M)}return _===!1&&x.setRenderTarget(o),b=x.toneMapping,x.toneMapping=fs,!0},this.hasRenderPass=function(){return _},this.end=function(x,v){x.toneMapping=b,p=!0;let w=o,M=a;for(let S=0;S<y.length;S++){let g=y[S];if(g.enabled!==!1&&(g.render(x,M,w,v),g.needsSwap!==!1)){let T=w;w=M,M=T}}if(d!==x.outputColorSpace||l!==x.toneMapping){d=x.outputColorSpace,l=x.toneMapping,h.defines={},Be.getTransfer(d)===Ze&&(h.defines.SRGB_TRANSFER="");let S=Hx[l];S&&(h.defines[S]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,x.setRenderTarget(m),x.render(u,f),m=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),c.dispose(),h.dispose()}}var Hp=new Vn,rd=new er(1,1),Wp=new Wa,Xp=new Hl,Yp=new ja,wp=[],Tp=[],Ap=new Float32Array(16),Ep=new Float32Array(9),Cp=new Float32Array(4);function ra(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wp[s];if(r===void 0&&(r=new Float32Array(s),wp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rf(i,t){let e=Tp[t];e===void 0&&(e=new Int32Array(t),Tp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2fv(this.addr,t),Wn(e,t)}}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Hn(e,t))return;i.uniform3fv(this.addr,t),Wn(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4fv(this.addr,t),Wn(e,t)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Wn(e,t)}else{if(Hn(e,n))return;Cp.set(n),i.uniformMatrix2fv(this.addr,!1,Cp),Wn(e,n)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Wn(e,t)}else{if(Hn(e,n))return;Ep.set(n),i.uniformMatrix3fv(this.addr,!1,Ep),Wn(e,n)}}function Kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Wn(e,t)}else{if(Hn(e,n))return;Ap.set(n),i.uniformMatrix4fv(this.addr,!1,Ap),Wn(e,n)}}function jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2iv(this.addr,t),Wn(e,t)}}function t4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;i.uniform3iv(this.addr,t),Wn(e,t)}}function e4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4iv(this.addr,t),Wn(e,t)}}function n4(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;i.uniform2uiv(this.addr,t),Wn(e,t)}}function s4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;i.uniform3uiv(this.addr,t),Wn(e,t)}}function r4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;i.uniform4uiv(this.addr,t),Wn(e,t)}}function o4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rd.compareFunction=e.isReversedDepthBuffer()?jh:Kh,r=rd):r=Hp,e.setTexture2D(t||r,s)}function a4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xp,s)}function c4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yp,s)}function l4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wp,s)}function h4(i){switch(i){case 5126:return Xx;case 35664:return Yx;case 35665:return qx;case 35666:return Zx;case 35674:return Jx;case 35675:return $x;case 35676:return Kx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return t4;case 35669:case 35673:return e4;case 5125:return n4;case 36294:return i4;case 36295:return s4;case 36296:return r4;case 35678:case 36198:case 36298:case 36306:case 35682:return o4;case 35679:case 36299:case 36307:return a4;case 35680:case 36300:case 36308:case 36293:return c4;case 36289:case 36303:case 36311:case 36292:return l4}}function f4(i,t){i.uniform1fv(this.addr,t)}function u4(i,t){let e=ra(t,this.size,2);i.uniform2fv(this.addr,e)}function d4(i,t){let e=ra(t,this.size,3);i.uniform3fv(this.addr,e)}function p4(i,t){let e=ra(t,this.size,4);i.uniform4fv(this.addr,e)}function m4(i,t){let e=ra(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g4(i,t){let e=ra(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x4(i,t){let e=ra(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y4(i,t){i.uniform1iv(this.addr,t)}function _4(i,t){i.uniform2iv(this.addr,t)}function v4(i,t){i.uniform3iv(this.addr,t)}function M4(i,t){i.uniform4iv(this.addr,t)}function b4(i,t){i.uniform1uiv(this.addr,t)}function S4(i,t){i.uniform2uiv(this.addr,t)}function w4(i,t){i.uniform3uiv(this.addr,t)}function T4(i,t){i.uniform4uiv(this.addr,t)}function A4(i,t,e){let n=this.cache,s=t.length,r=rf(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=rd:o=Hp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function E4(i,t,e){let n=this.cache,s=t.length,r=rf(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xp,r[o])}function C4(i,t,e){let n=this.cache,s=t.length,r=rf(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Yp,r[o])}function R4(i,t,e){let n=this.cache,s=t.length,r=rf(e,s);Hn(n,r)||(i.uniform1iv(this.addr,r),Wn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wp,r[o])}function P4(i){switch(i){case 5126:return f4;case 35664:return u4;case 35665:return d4;case 35666:return p4;case 35674:return m4;case 35675:return g4;case 35676:return x4;case 5124:case 35670:return y4;case 35667:case 35671:return _4;case 35668:case 35672:return v4;case 35669:case 35673:return M4;case 5125:return b4;case 36294:return S4;case 36295:return w4;case 36296:return T4;case 35678:case 36198:case 36298:case 36306:case 35682:return A4;case 35679:case 36299:case 36307:return E4;case 35680:case 36300:case 36308:case 36293:return C4;case 36289:case 36303:case 36311:case 36292:return R4}}var od=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h4(e.type)}},ad=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P4(e.type)}},cd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},id=/(\w+)(\])?(\[|\.)?/g;function Rp(i,t){i.seq.push(t),i.map[t.id]=t}function I4(i,t,e){let n=i.name,s=n.length;for(id.lastIndex=0;;){let r=id.exec(n),o=id.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Rp(e,h===void 0?new od(a,i,t):new ad(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new cd(a),Rp(e,f)),e=f}}}var sa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);I4(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var L4=37297,D4=0;function N4(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ip=new Te;function U4(i){Be._getMatrix(Ip,Be.workingColorSpace,i);let t=`mat3( ${Ip.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(i)){case Ga:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return xe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+N4(i.getShaderSource(t),a)}else return r}function F4(i,t){let e=U4(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var B4={[Lu]:"Linear",[Du]:"Reinhard",[Nu]:"Cineon",[Uu]:"ACESFilmic",[Bu]:"AgX",[Ou]:"Neutral",[Fu]:"Custom"};function O4(i,t){let e=B4[t];return e===void 0?(xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tf=new W;function z4(){Be.getLuminanceCoefficients(tf);let i=tf.x.toFixed(4),t=tf.y.toFixed(4),e=tf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k4(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wc).join(`
`)}function G4(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V4(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function wc(i){return i!==""}function Dp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var H4=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(i){return i.replace(H4,X4)}var W4=new Map;function X4(i,t){let e=De[t];if(e===void 0){let n=W4.get(t);if(n!==void 0)e=De[n],xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return ld(e)}var Y4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(i){return i.replace(Y4,q4)}function q4(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Z4={[Oi]:"SHADOWMAP_TYPE_PCF",[Qo]:"SHADOWMAP_TYPE_VSM"};function J4(i){return Z4[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $4={[Dr]:"ENVMAP_TYPE_CUBE",[io]:"ENVMAP_TYPE_CUBE",[pc]:"ENVMAP_TYPE_CUBE_UV"};function K4(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":$4[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var j4={[io]:"ENVMAP_MODE_REFRACTION"};function Q4(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":j4[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ty={[dc]:"ENVMAP_BLENDING_MULTIPLY",[$0]:"ENVMAP_BLENDING_MIX",[K0]:"ENVMAP_BLENDING_ADD"};function ey(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ty[i.combine]||"ENVMAP_BLENDING_NONE"}function ny(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function iy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=J4(e),h=K4(e),u=Q4(e),f=ey(e),d=ny(e),l=k4(e),p=G4(r),b=s.createProgram(),m,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(wc).join(`
`),m.length>0&&(m+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(wc).join(`
`),y.length>0&&(y+=`
`)):(m=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wc).join(`
`),y=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?De.tonemapping_pars_fragment:"",e.toneMapping!==fs?O4("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,F4("linearToOutputTexel",e.outputColorSpace),z4(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wc).join(`
`)),o=ld(o),o=Dp(o,e),o=Np(o,e),a=ld(a),a=Dp(a,e),a=Np(a,e),o=Up(o),a=Up(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["#define varying in",e.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let x=_+m+o,v=_+y+a,w=Pp(s,s.VERTEX_SHADER,x),M=Pp(s,s.FRAGMENT_SHADER,v);s.attachShader(b,w),s.attachShader(b,M),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function S(C){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(b)||"",D=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(M)||"",U=R.trim(),k=D.trim(),F=O.trim(),J=!0,ot=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,w,M);else{let gt=Lp(s,w,"vertex"),ct=Lp(s,M,"fragment");ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+gt+`
`+ct)}else U!==""?xe("WebGLProgram: Program Info Log:",U):(k===""||F==="")&&(ot=!1);ot&&(C.diagnostics={runnable:J,programLog:U,vertexShader:{log:k,prefix:m},fragmentShader:{log:F,prefix:y}})}s.deleteShader(w),s.deleteShader(M),g=new sa(s,b),T=V4(s,b)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(b,L4)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D4++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=M,this}var sy=0,hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fd(t),e.set(t,n)),n}},fd=class{constructor(t){this.id=sy++,this.code=t,this.usedTimes=0}};function ry(i){return i===Fr||i===vc||i===Mc}function oy(i,t,e,n,s,r){let o=new Vo,a=new hd,c=new Set,h=[],u=new Map,f=n.logarithmicDepthBuffer,d=n.precision,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function b(g,T,A,C,R,D){let O=C.fog,U=R.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,J=t.get(g.envMap||k,F),ot=J&&J.mapping===pc?J.image.height:null,gt=l[g.type];g.precision!==null&&(d=n.getMaxPrecision(g.precision),d!==g.precision&&xe("WebGLProgram.getParameters:",g.precision,"not supported, using",d,"instead."));let ct=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Tt=ct!==void 0?ct.length:0,Dt=0;U.morphAttributes.position!==void 0&&(Dt=1),U.morphAttributes.normal!==void 0&&(Dt=2),U.morphAttributes.color!==void 0&&(Dt=3);let ee,j,H,tt;if(gt){let Jt=Us[gt];ee=Jt.vertexShader,j=Jt.fragmentShader}else{ee=g.vertexShader,j=g.fragmentShader;let Jt=a.getVertexShaderStage(g),me=a.getFragmentShaderStage(g);a.update(g,Jt,me),H=Jt.id,tt=me.id}let $=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),St=R.isInstancedMesh===!0,Ut=R.isBatchedMesh===!0,Y=!!g.map,rt=!!g.matcap,Q=!!J,z=!!g.aoMap,Z=!!g.lightMap,_t=!!g.bumpMap&&g.wireframe===!1,mt=!!g.normalMap,Ct=!!g.displacementMap,at=!!g.emissiveMap,At=!!g.metalnessMap,Yt=!!g.roughnessMap,V=g.anisotropy>0,Kt=g.clearcoat>0,Wt=g.dispersion>0,P=g.iridescence>0,E=g.sheen>0,K=g.transmission>0,it=V&&!!g.anisotropyMap,ut=Kt&&!!g.clearcoatMap,Gt=Kt&&!!g.clearcoatNormalMap,Zt=Kt&&!!g.clearcoatRoughnessMap,bt=P&&!!g.iridescenceMap,wt=P&&!!g.iridescenceThicknessMap,kt=E&&!!g.sheenColorMap,fe=E&&!!g.sheenRoughnessMap,G=!!g.specularMap,nt=!!g.specularColorMap,ht=!!g.specularIntensityMap,Rt=K&&!!g.transmissionMap,Xt=K&&!!g.thicknessMap,q=!!g.gradientMap,Lt=!!g.alphaMap,xt=g.alphaTest>0,Ft=!!g.alphaHash,Ot=!!g.extensions,Et=fs;g.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Et=i.toneMapping);let qt={shaderID:gt,shaderType:g.type,shaderName:g.name,vertexShader:ee,fragmentShader:j,defines:g.defines,customVertexShaderID:H,customFragmentShaderID:tt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:d,batching:Ut,batchingColor:Ut&&R._colorsTexture!==null,instancing:St,instancingColor:St&&R.instanceColor!==null,instancingMorph:St&&R.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Y,matcap:rt,envMap:Q,envMapMode:Q&&J.mapping,envMapCubeUVHeight:ot,aoMap:z,lightMap:Z,bumpMap:_t,normalMap:mt,displacementMap:Ct,emissiveMap:at,normalMapObjectSpace:mt&&g.normalMapType===tp,normalMapTangentSpace:mt&&g.normalMapType===na,packedNormalMap:mt&&g.normalMapType===na&&ry(g.normalMap.format),metalnessMap:At,roughnessMap:Yt,anisotropy:V,anisotropyMap:it,clearcoat:Kt,clearcoatMap:ut,clearcoatNormalMap:Gt,clearcoatRoughnessMap:Zt,dispersion:Wt,iridescence:P,iridescenceMap:bt,iridescenceThicknessMap:wt,sheen:E,sheenColorMap:kt,sheenRoughnessMap:fe,specularMap:G,specularColorMap:nt,specularIntensityMap:ht,transmission:K,transmissionMap:Rt,thicknessMap:Xt,gradientMap:q,opaque:g.transparent===!1&&g.blending===Qs&&g.alphaToCoverage===!1,alphaMap:Lt,alphaTest:xt,alphaHash:Ft,combine:g.combine,mapUv:Y&&p(g.map.channel),aoMapUv:z&&p(g.aoMap.channel),lightMapUv:Z&&p(g.lightMap.channel),bumpMapUv:_t&&p(g.bumpMap.channel),normalMapUv:mt&&p(g.normalMap.channel),displacementMapUv:Ct&&p(g.displacementMap.channel),emissiveMapUv:at&&p(g.emissiveMap.channel),metalnessMapUv:At&&p(g.metalnessMap.channel),roughnessMapUv:Yt&&p(g.roughnessMap.channel),anisotropyMapUv:it&&p(g.anisotropyMap.channel),clearcoatMapUv:ut&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Zt&&p(g.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:fe&&p(g.sheenRoughnessMap.channel),specularMapUv:G&&p(g.specularMap.channel),specularColorMapUv:nt&&p(g.specularColorMap.channel),specularIntensityMapUv:ht&&p(g.specularIntensityMap.channel),transmissionMapUv:Rt&&p(g.transmissionMap.channel),thicknessMapUv:Xt&&p(g.thicknessMap.channel),alphaMapUv:Lt&&p(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(mt||V),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(Y||Lt),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&mt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:lt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Dt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:Y&&g.map.isVideoTexture===!0&&Be.getTransfer(g.map.colorSpace)===Ze,decodeVideoTextureEmissive:at&&g.emissiveMap.isVideoTexture===!0&&Be.getTransfer(g.emissiveMap.colorSpace)===Ze,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===_e,flipSided:g.side===Jn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ot&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&g.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function m(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)T.push(A),T.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(y(T,g),_(T,g),T.push(i.outputColorSpace)),T.push(g.customProgramCacheKey),T.join()}function y(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapCubeUVHeight),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.morphAttributeCount),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbes),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function _(g,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function x(g){let T=l[g.type],A;if(T){let C=Us[T];A=xp.clone(C.uniforms)}else A=g.uniforms;return A}function v(g,T){let A=u.get(T);return A!==void 0?++A.usedTimes:(A=new iy(i,T,g,s),h.push(A),u.set(T,A)),A}function w(g){if(--g.usedTimes===0){let T=h.indexOf(g);h[T]=h[h.length-1],h.pop(),u.delete(g.cacheKey),g.destroy()}}function M(g){a.remove(g)}function S(){a.dispose()}return{getParameters:b,getProgramCacheKey:m,getUniforms:x,acquireProgram:v,releaseProgram:w,releaseShaderCache:M,programs:h,dispose:S}}function ay(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Bp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Op(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let l=0;return d.isInstancedMesh&&(l+=2),d.isSkinnedMesh&&(l+=1),l}function a(d,l,p,b,m,y){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:l,material:p,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:y},i[t]=_):(_.id=d.id,_.object=d,_.geometry=l,_.material=p,_.materialVariant=o(d),_.groupOrder=b,_.renderOrder=d.renderOrder,_.z=m,_.group=y),t++,_}function c(d,l,p,b,m,y){let _=a(d,l,p,b,m,y);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):e.push(_)}function h(d,l,p,b,m,y){let _=a(d,l,p,b,m,y);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(d,l,p){e.length>1&&e.sort(d||cy),n.length>1&&n.sort(l||Bp),s.length>1&&s.sort(l||Bp),p&&(e.reverse(),n.reverse(),s.reverse())}function f(){for(let d=t,l=i.length;d<l;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:f,sort:u}}function ly(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Op,i.set(n,[o])):s>=r.length?(o=new Op,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new re};break;case"SpotLight":e={position:new W,direction:new W,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var uy=0;function dy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function py(i){let t=new hy,e=fy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new W);let s=new W,r=new Re,o=new Re;function a(h){let u=0,f=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let l=0,p=0,b=0,m=0,y=0,_=0,x=0,v=0,w=0,M=0,S=0;h.sort(dy);for(let T=0,A=h.length;T<A;T++){let C=h[T],R=C.color,D=C.intensity,O=C.distance,U=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Fr?U=C.shadow.map.texture:U=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=R.r*D,f+=R.g*D,d+=R.b*D;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],D);S++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,J=e.get(C);J.shadowIntensity=F.intensity,J.shadowBias=F.bias,J.shadowNormalBias=F.normalBias,J.shadowRadius=F.radius,J.shadowMapSize=F.mapSize,n.directionalShadow[l]=J,n.directionalShadowMap[l]=U,n.directionalShadowMatrix[l]=C.shadow.matrix,_++}n.directional[l]=k,l++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(R).multiplyScalar(D),k.distance=O,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[b]=k;let F=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,F.updateMatrices(C),C.castShadow&&M++),n.spotLightMatrix[b]=F.matrix,C.castShadow){let J=e.get(C);J.shadowIntensity=F.intensity,J.shadowBias=F.bias,J.shadowNormalBias=F.normalBias,J.shadowRadius=F.radius,J.shadowMapSize=F.mapSize,n.spotShadow[b]=J,n.spotShadowMap[b]=U,v++}b++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(R).multiplyScalar(D),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let F=C.shadow,J=e.get(C);J.shadowIntensity=F.intensity,J.shadowBias=F.bias,J.shadowNormalBias=F.normalBias,J.shadowRadius=F.radius,J.shadowMapSize=F.mapSize,J.shadowCameraNear=F.camera.near,J.shadowCameraFar=F.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=C.shadow.matrix,x++}n.point[p]=k,p++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(D),k.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[y]=k,y++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let g=n.hash;(g.directionalLength!==l||g.pointLength!==p||g.spotLength!==b||g.rectAreaLength!==m||g.hemiLength!==y||g.numDirectionalShadows!==_||g.numPointShadows!==x||g.numSpotShadows!==v||g.numSpotMaps!==w||g.numLightProbes!==S)&&(n.directional.length=l,n.spot.length=b,n.rectArea.length=m,n.point.length=p,n.hemi.length=y,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+w-M,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=S,g.directionalLength=l,g.pointLength=p,g.spotLength=b,g.rectAreaLength=m,g.hemiLength=y,g.numDirectionalShadows=_,g.numPointShadows=x,g.numSpotShadows=v,g.numSpotMaps=w,g.numLightProbes=S,n.version=uy++)}function c(h,u){let f=0,d=0,l=0,p=0,b=0,m=u.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){let x=h[y];if(x.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(x.isSpotLight){let v=n.spot[l];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),l++}else if(x.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let v=n.hemi[b];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:a,setupView:c,state:n}}function zp(i){let t=new py(i),e=[],n=[],s=[];function r(d){f.camera=d,e.length=0,n.length=0,s.length=0}function o(d){e.push(d)}function a(d){n.push(d)}function c(d){s.push(d)}function h(){t.setup(e)}function u(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function my(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zp(i),t.set(s,[a])):r>=o.length?(a=new zp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`,yy=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],_y=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],kp=new Re,Sc=new W,sd=new W;function vy(i,t,e){let n=new Yo,s=new It,r=new It,o=new sn,a=new $l,c=new Kl,h={},u=e.maxTextureSize,f={[Ii]:Jn,[Jn]:Ii,[_e]:_e},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:gy,fragmentShader:xy}),l=d.clone();l.defines.HORIZONTAL_PASS=1;let p=new cn;p.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ke(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oi;let y=this.type;this.render=function(M,S,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===I0&&(xe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Oi);let T=i.getRenderTarget(),A=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Ls),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=y!==this.type;D&&S.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(U=>U.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,U=M.length;O<U;O++){let k=M[O],F=k.shadow;if(F===void 0){xe("WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let J=F.getFrameExtents();s.multiply(J),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,F.mapSize.y=r.y));let ot=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=ot,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Qo){if(k.isPointLight){xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Li(s.x,s.y,{format:Fr,type:Ds,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),F.map.texture.name=k.name+".shadowMap",F.map.depthTexture=new er(s.x,s.y,Yi),F.map.depthTexture.name=k.name+".shadowMapDepth",F.map.depthTexture.format=Cs,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Yn,F.map.depthTexture.magFilter=Yn}else k.isPointLight?(F.map=new nf(s.x),F.map.depthTexture=new Wl(s.x,us)):(F.map=new Li(s.x,s.y),F.map.depthTexture=new er(s.x,s.y,us)),F.map.depthTexture.name=k.name+".shadowMap",F.map.depthTexture.format=Cs,this.type===Oi?(F.map.depthTexture.compareFunction=ot?jh:Kh,F.map.depthTexture.minFilter=Gn,F.map.depthTexture.magFilter=Gn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Yn,F.map.depthTexture.magFilter=Yn);F.camera.updateProjectionMatrix()}let gt=F.map.isWebGLCubeRenderTarget?6:1;for(let ct=0;ct<gt;ct++){if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ct),i.clear();else{ct===0&&(i.setRenderTarget(F.map),i.clear());let Tt=F.getViewport(ct);o.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),R.viewport(o)}if(k.isPointLight){let Tt=F.camera,Dt=F.matrix,ee=k.distance||Tt.far;ee!==Tt.far&&(Tt.far=ee,Tt.updateProjectionMatrix()),Sc.setFromMatrixPosition(k.matrixWorld),Tt.position.copy(Sc),sd.copy(Tt.position),sd.add(yy[ct]),Tt.up.copy(_y[ct]),Tt.lookAt(sd),Tt.updateMatrixWorld(),Dt.makeTranslation(-Sc.x,-Sc.y,-Sc.z),kp.multiplyMatrices(Tt.projectionMatrix,Tt.matrixWorldInverse),F._frustum.setFromProjectionMatrix(kp,Tt.coordinateSystem,Tt.reversedDepth)}else F.updateMatrices(k);n=F.getFrustum(),v(S,g,F.camera,k,this.type)}F.isPointLightShadow!==!0&&this.type===Qo&&_(F,g),F.needsUpdate=!1}y=this.type,m.needsUpdate=!1,i.setRenderTarget(T,A,C)};function _(M,S){let g=t.update(b);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,l.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,l.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Li(s.x,s.y,{format:Fr,type:Ds})),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,g,d,b,null),l.uniforms.shadow_pass.value=M.mapPass.texture,l.uniforms.resolution.value=M.mapSize,l.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,g,l,b,null)}function x(M,S,g,T){let A=null,C=g.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)A=C;else if(A=g.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let R=A.uuid,D=S.uuid,O=h[R];O===void 0&&(O={},h[R]=O);let U=O[D];U===void 0&&(U=A.clone(),O[D]=U,S.addEventListener("dispose",w)),A=U}if(A.visible=S.visible,A.wireframe=S.wireframe,T===Qo?A.side=S.shadowSide!==null?S.shadowSide:S.side:A.side=S.shadowSide!==null?S.shadowSide:f[S.side],A.alphaMap=S.alphaMap,A.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,A.map=S.map,A.clipShadows=S.clipShadows,A.clippingPlanes=S.clippingPlanes,A.clipIntersection=S.clipIntersection,A.displacementMap=S.displacementMap,A.displacementScale=S.displacementScale,A.displacementBias=S.displacementBias,A.wireframeLinewidth=S.wireframeLinewidth,A.linewidth=S.linewidth,g.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=i.properties.get(A);R.light=g}return A}function v(M,S,g,T,A){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===Qo)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,M.matrixWorld);let D=t.update(M),O=M.material;if(Array.isArray(O)){let U=D.groups;for(let k=0,F=U.length;k<F;k++){let J=U[k],ot=O[J.materialIndex];if(ot&&ot.visible){let gt=x(M,ot,T,A);M.onBeforeShadow(i,M,S,g,D,gt,J),i.renderBufferDirect(g,null,D,gt,M,J),M.onAfterShadow(i,M,S,g,D,gt,J)}}}else if(O.visible){let U=x(M,O,T,A);M.onBeforeShadow(i,M,S,g,D,U,null),i.renderBufferDirect(g,null,D,U,M,null),M.onAfterShadow(i,M,S,g,D,U,null)}}let R=M.children;for(let D=0,O=R.length;D<O;D++)v(R[D],S,g,T,A)}function w(M){M.target.removeEventListener("dispose",w);for(let g in h){let T=h[g],A=M.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function My(i,t){function e(){let q=!1,Lt=new sn,xt=null,Ft=new sn(0,0,0,0);return{setMask:function(Ot){xt!==Ot&&!q&&(i.colorMask(Ot,Ot,Ot,Ot),xt=Ot)},setLocked:function(Ot){q=Ot},setClear:function(Ot,Et,qt,Jt,me){me===!0&&(Ot*=Jt,Et*=Jt,qt*=Jt),Lt.set(Ot,Et,qt,Jt),Ft.equals(Lt)===!1&&(i.clearColor(Ot,Et,qt,Jt),Ft.copy(Lt))},reset:function(){q=!1,xt=null,Ft.set(-1,0,0,0)}}}function n(){let q=!1,Lt=!1,xt=null,Ft=null,Ot=null;return{setReversed:function(Et){if(Lt!==Et){let qt=t.get("EXT_clip_control");Et?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),Lt=Et;let Jt=Ot;Ot=null,this.setClear(Jt)}},getReversed:function(){return Lt},setTest:function(Et){Et?$(i.DEPTH_TEST):lt(i.DEPTH_TEST)},setMask:function(Et){xt!==Et&&!q&&(i.depthMask(Et),xt=Et)},setFunc:function(Et){if(Lt&&(Et=hp[Et]),Ft!==Et){switch(Et){case Ll:i.depthFunc(i.NEVER);break;case Dl:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case Qr:i.depthFunc(i.LEQUAL);break;case Ul:i.depthFunc(i.EQUAL);break;case Fl:i.depthFunc(i.GEQUAL);break;case Bl:i.depthFunc(i.GREATER);break;case Ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=Et}},setLocked:function(Et){q=Et},setClear:function(Et){Ot!==Et&&(Ot=Et,Lt&&(Et=1-Et),i.clearDepth(Et))},reset:function(){q=!1,xt=null,Ft=null,Ot=null,Lt=!1}}}function s(){let q=!1,Lt=null,xt=null,Ft=null,Ot=null,Et=null,qt=null,Jt=null,me=null;return{setTest:function(ve){q||(ve?$(i.STENCIL_TEST):lt(i.STENCIL_TEST))},setMask:function(ve){Lt!==ve&&!q&&(i.stencilMask(ve),Lt=ve)},setFunc:function(ve,dn,X){(xt!==ve||Ft!==dn||Ot!==X)&&(i.stencilFunc(ve,dn,X),xt=ve,Ft=dn,Ot=X)},setOp:function(ve,dn,X){(Et!==ve||qt!==dn||Jt!==X)&&(i.stencilOp(ve,dn,X),Et=ve,qt=dn,Jt=X)},setLocked:function(ve){q=ve},setClear:function(ve){me!==ve&&(i.clearStencil(ve),me=ve)},reset:function(){q=!1,Lt=null,xt=null,Ft=null,Ot=null,Et=null,qt=null,Jt=null,me=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,h=new WeakMap,u={},f={},d={},l=new WeakMap,p=[],b=null,m=!1,y=null,_=null,x=null,v=null,w=null,M=null,S=null,g=new re(0,0,0),T=0,A=!1,C=null,R=null,D=null,O=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,J=0,ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(ot)[1]),F=J>=1):ot.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),F=J>=2);let gt=null,ct={},Tt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),ee=new sn().fromArray(Tt),j=new sn().fromArray(Dt);function H(q,Lt,xt,Ft){let Ot=new Uint8Array(4),Et=i.createTexture();i.bindTexture(q,Et),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<xt;qt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(Lt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return Et}let tt={};tt[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Qr),_t(!1),mt(Ru),$(i.CULL_FACE),z(Ls);function $(q){u[q]!==!0&&(i.enable(q),u[q]=!0)}function lt(q){u[q]!==!1&&(i.disable(q),u[q]=!1)}function St(q,Lt){return d[q]!==Lt?(i.bindFramebuffer(q,Lt),d[q]=Lt,q===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Lt),q===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Ut(q,Lt){let xt=p,Ft=!1;if(q){xt=l.get(Lt),xt===void 0&&(xt=[],l.set(Lt,xt));let Ot=q.textures;if(xt.length!==Ot.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,qt=Ot.length;Et<qt;Et++)xt[Et]=i.COLOR_ATTACHMENT0+Et;xt.length=Ot.length,Ft=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(xt)}function Y(q){return b!==q?(i.useProgram(q),b=q,!0):!1}let rt={[Er]:i.FUNC_ADD,[D0]:i.FUNC_SUBTRACT,[N0]:i.FUNC_REVERSE_SUBTRACT};rt[U0]=i.MIN,rt[F0]=i.MAX;let Q={[B0]:i.ZERO,[O0]:i.ONE,[z0]:i.SRC_COLOR,[Pl]:i.SRC_ALPHA,[X0]:i.SRC_ALPHA_SATURATE,[H0]:i.DST_COLOR,[G0]:i.DST_ALPHA,[k0]:i.ONE_MINUS_SRC_COLOR,[Il]:i.ONE_MINUS_SRC_ALPHA,[W0]:i.ONE_MINUS_DST_COLOR,[V0]:i.ONE_MINUS_DST_ALPHA,[Y0]:i.CONSTANT_COLOR,[q0]:i.ONE_MINUS_CONSTANT_COLOR,[Z0]:i.CONSTANT_ALPHA,[J0]:i.ONE_MINUS_CONSTANT_ALPHA};function z(q,Lt,xt,Ft,Ot,Et,qt,Jt,me,ve){if(q===Ls){m===!0&&(lt(i.BLEND),m=!1);return}if(m===!1&&($(i.BLEND),m=!0),q!==L0){if(q!==y||ve!==A){if((_!==Er||w!==Er)&&(i.blendEquation(i.FUNC_ADD),_=Er,w=Er),ve)switch(q){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFunc(i.ONE,i.ONE);break;case Pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ge("WebGLState: Invalid blending: ",q);break}else switch(q){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pu:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",q);break}x=null,v=null,M=null,S=null,g.set(0,0,0),T=0,y=q,A=ve}return}Ot=Ot||Lt,Et=Et||xt,qt=qt||Ft,(Lt!==_||Ot!==w)&&(i.blendEquationSeparate(rt[Lt],rt[Ot]),_=Lt,w=Ot),(xt!==x||Ft!==v||Et!==M||qt!==S)&&(i.blendFuncSeparate(Q[xt],Q[Ft],Q[Et],Q[qt]),x=xt,v=Ft,M=Et,S=qt),(Jt.equals(g)===!1||me!==T)&&(i.blendColor(Jt.r,Jt.g,Jt.b,me),g.copy(Jt),T=me),y=q,A=!1}function Z(q,Lt){q.side===_e?lt(i.CULL_FACE):$(i.CULL_FACE);let xt=q.side===Jn;Lt&&(xt=!xt),_t(xt),q.blending===Qs&&q.transparent===!1?z(Ls):z(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ft=q.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),at(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(q){C!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),C=q)}function mt(q){q!==R0?($(i.CULL_FACE),q!==R&&(q===Ru?i.cullFace(i.BACK):q===P0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):lt(i.CULL_FACE),R=q}function Ct(q){q!==D&&(F&&i.lineWidth(q),D=q)}function at(q,Lt,xt){q?($(i.POLYGON_OFFSET_FILL),(O!==Lt||U!==xt)&&(O=Lt,U=xt,o.getReversed()&&(Lt=-Lt),i.polygonOffset(Lt,xt))):lt(i.POLYGON_OFFSET_FILL)}function At(q){q?$(i.SCISSOR_TEST):lt(i.SCISSOR_TEST)}function Yt(q){q===void 0&&(q=i.TEXTURE0+k-1),gt!==q&&(i.activeTexture(q),gt=q)}function V(q,Lt,xt){xt===void 0&&(gt===null?xt=i.TEXTURE0+k-1:xt=gt);let Ft=ct[xt];Ft===void 0&&(Ft={type:void 0,texture:void 0},ct[xt]=Ft),(Ft.type!==q||Ft.texture!==Lt)&&(gt!==xt&&(i.activeTexture(xt),gt=xt),i.bindTexture(q,Lt||tt[q]),Ft.type=q,Ft.texture=Lt)}function Kt(){let q=ct[gt];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function Wt(){try{i.compressedTexImage2D(...arguments)}catch(q){ge("WebGLState:",q)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(q){ge("WebGLState:",q)}}function E(){try{i.texSubImage2D(...arguments)}catch(q){ge("WebGLState:",q)}}function K(){try{i.texSubImage3D(...arguments)}catch(q){ge("WebGLState:",q)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(q){ge("WebGLState:",q)}}function ut(){try{i.compressedTexSubImage3D(...arguments)}catch(q){ge("WebGLState:",q)}}function Gt(){try{i.texStorage2D(...arguments)}catch(q){ge("WebGLState:",q)}}function Zt(){try{i.texStorage3D(...arguments)}catch(q){ge("WebGLState:",q)}}function bt(){try{i.texImage2D(...arguments)}catch(q){ge("WebGLState:",q)}}function wt(){try{i.texImage3D(...arguments)}catch(q){ge("WebGLState:",q)}}function kt(q){return f[q]!==void 0?f[q]:i.getParameter(q)}function fe(q,Lt){f[q]!==Lt&&(i.pixelStorei(q,Lt),f[q]=Lt)}function G(q){ee.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),ee.copy(q))}function nt(q){j.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),j.copy(q))}function ht(q,Lt){let xt=h.get(Lt);xt===void 0&&(xt=new WeakMap,h.set(Lt,xt));let Ft=xt.get(q);Ft===void 0&&(Ft=i.getUniformBlockIndex(Lt,q.name),xt.set(q,Ft))}function Rt(q,Lt){let Ft=h.get(Lt).get(q);c.get(Lt)!==Ft&&(i.uniformBlockBinding(Lt,Ft,q.__bindingPointIndex),c.set(Lt,Ft))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},gt=null,ct={},d={},l=new WeakMap,p=[],b=null,m=!1,y=null,_=null,x=null,v=null,w=null,M=null,S=null,g=new re(0,0,0),T=0,A=!1,C=null,R=null,D=null,O=null,U=null,ee.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:lt,bindFramebuffer:St,drawBuffers:Ut,useProgram:Y,setBlending:z,setMaterial:Z,setFlipSided:_t,setCullFace:mt,setLineWidth:Ct,setPolygonOffset:at,setScissorTest:At,activeTexture:Yt,bindTexture:V,unbindTexture:Kt,compressedTexImage2D:Wt,compressedTexImage3D:P,texImage2D:bt,texImage3D:wt,pixelStorei:fe,getParameter:kt,updateUBOMapping:ht,uniformBlockBinding:Rt,texStorage2D:Gt,texStorage3D:Zt,texSubImage2D:E,texSubImage3D:K,compressedTexSubImage2D:it,compressedTexSubImage3D:ut,scissor:G,viewport:nt,reset:Xt}}function by(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new It,u=new WeakMap,f=new Set,d,l=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(P,E){return p?new OffscreenCanvas(P,E):Va("canvas")}function m(P,E,K){let it=1,ut=Wt(P);if((ut.width>K||ut.height>K)&&(it=K/Math.max(ut.width,ut.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Gt=Math.floor(it*ut.width),Zt=Math.floor(it*ut.height);d===void 0&&(d=b(Gt,Zt));let bt=E?b(Gt,Zt):d;return bt.width=Gt,bt.height=Zt,bt.getContext("2d").drawImage(P,0,0,Gt,Zt),xe("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Gt+"x"+Zt+")."),bt}else return"data"in P&&xe("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),P;return P}function y(P){return P.generateMipmaps}function _(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,E,K,it,ut,Gt=!1){if(P!==null){if(i[P]!==void 0)return i[P];xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Zt;it&&(Zt=t.get("EXT_texture_norm16"),Zt||xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let bt=E;if(E===i.RED&&(K===i.FLOAT&&(bt=i.R32F),K===i.HALF_FLOAT&&(bt=i.R16F),K===i.UNSIGNED_BYTE&&(bt=i.R8),K===i.UNSIGNED_SHORT&&Zt&&(bt=Zt.R16_EXT),K===i.SHORT&&Zt&&(bt=Zt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(bt=i.R8UI),K===i.UNSIGNED_SHORT&&(bt=i.R16UI),K===i.UNSIGNED_INT&&(bt=i.R32UI),K===i.BYTE&&(bt=i.R8I),K===i.SHORT&&(bt=i.R16I),K===i.INT&&(bt=i.R32I)),E===i.RG&&(K===i.FLOAT&&(bt=i.RG32F),K===i.HALF_FLOAT&&(bt=i.RG16F),K===i.UNSIGNED_BYTE&&(bt=i.RG8),K===i.UNSIGNED_SHORT&&Zt&&(bt=Zt.RG16_EXT),K===i.SHORT&&Zt&&(bt=Zt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(bt=i.RG8UI),K===i.UNSIGNED_SHORT&&(bt=i.RG16UI),K===i.UNSIGNED_INT&&(bt=i.RG32UI),K===i.BYTE&&(bt=i.RG8I),K===i.SHORT&&(bt=i.RG16I),K===i.INT&&(bt=i.RG32I)),E===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(bt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(bt=i.RGB16UI),K===i.UNSIGNED_INT&&(bt=i.RGB32UI),K===i.BYTE&&(bt=i.RGB8I),K===i.SHORT&&(bt=i.RGB16I),K===i.INT&&(bt=i.RGB32I)),E===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(bt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(bt=i.RGBA16UI),K===i.UNSIGNED_INT&&(bt=i.RGBA32UI),K===i.BYTE&&(bt=i.RGBA8I),K===i.SHORT&&(bt=i.RGBA16I),K===i.INT&&(bt=i.RGBA32I)),E===i.RGB&&(K===i.UNSIGNED_SHORT&&Zt&&(bt=Zt.RGB16_EXT),K===i.SHORT&&Zt&&(bt=Zt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(bt=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(bt=i.R11F_G11F_B10F)),E===i.RGBA){let wt=Gt?Ga:Be.getTransfer(ut);K===i.FLOAT&&(bt=i.RGBA32F),K===i.HALF_FLOAT&&(bt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(bt=wt===Ze?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Zt&&(bt=Zt.RGBA16_EXT),K===i.SHORT&&Zt&&(bt=Zt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(bt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(bt=i.RGB5_A1)}return(bt===i.R16F||bt===i.R32F||bt===i.RG16F||bt===i.RG32F||bt===i.RGBA16F||bt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),bt}function w(P,E){let K;return P?E===null||E===us||E===ea?K=i.DEPTH24_STENCIL8:E===Yi?K=i.DEPTH32F_STENCIL8:E===ta&&(K=i.DEPTH24_STENCIL8,xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===us||E===ea?K=i.DEPTH_COMPONENT24:E===Yi?K=i.DEPTH_COMPONENT32F:E===ta&&(K=i.DEPTH_COMPONENT16),K}function M(P,E){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==Yn&&P.minFilter!==Gn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){let E=P.target;E.removeEventListener("dispose",S),T(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&f.delete(E)}function g(P){let E=P.target;E.removeEventListener("dispose",g),C(E)}function T(P){let E=n.get(P);if(E.__webglInit===void 0)return;let K=P.source,it=l.get(K);if(it){let ut=it[E.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&A(P),Object.keys(it).length===0&&l.delete(K)}n.remove(P)}function A(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let K=P.source,it=l.get(K);delete it[E.__cacheKey],o.memory.textures--}function C(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let ut=0;ut<E.__webglFramebuffer[it].length;ut++)i.deleteFramebuffer(E.__webglFramebuffer[it][ut]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let K=P.textures;for(let it=0,ut=K.length;it<ut;it++){let Gt=n.get(K[it]);Gt.__webglTexture&&(i.deleteTexture(Gt.__webglTexture),o.memory.textures--),n.remove(K[it])}n.remove(P)}let R=0;function D(){R=0}function O(){return R}function U(P){R=P}function k(){let P=R;return P>=s.maxTextures&&xe("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function F(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function J(P,E){let K=n.get(P);if(P.isVideoTexture&&V(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let it=P.image;if(it===null)xe("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)xe("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(K,P,E);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+E)}function ot(P,E){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){lt(K,P,E);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+E)}function gt(P,E){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){lt(K,P,E);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+E)}function ct(P,E){let K=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&K.__version!==P.version){St(K,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+E)}let Tt={[bi]:i.REPEAT,[Ts]:i.CLAMP_TO_EDGE,[Ln]:i.MIRRORED_REPEAT},Dt={[Yn]:i.NEAREST,[j0]:i.NEAREST_MIPMAP_NEAREST,[mc]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[dh]:i.LINEAR_MIPMAP_NEAREST,[Nr]:i.LINEAR_MIPMAP_LINEAR},ee={[ep]:i.NEVER,[op]:i.ALWAYS,[np]:i.LESS,[Kh]:i.LEQUAL,[ip]:i.EQUAL,[jh]:i.GEQUAL,[sp]:i.GREATER,[rp]:i.NOTEQUAL};function j(P,E){if(E.type===Yi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Gn||E.magFilter===dh||E.magFilter===mc||E.magFilter===Nr||E.minFilter===Gn||E.minFilter===dh||E.minFilter===mc||E.minFilter===Nr)&&xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Tt[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Tt[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Tt[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Dt[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Dt[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ee[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Yn||E.minFilter!==mc&&E.minFilter!==Nr||E.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function H(P,E){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",S));let it=E.source,ut=l.get(it);ut===void 0&&(ut={},l.set(it,ut));let Gt=F(E);if(Gt!==P.__cacheKey){ut[Gt]===void 0&&(ut[Gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ut[Gt].usedTimes++;let Zt=ut[P.__cacheKey];Zt!==void 0&&(ut[P.__cacheKey].usedTimes--,Zt.usedTimes===0&&A(E)),P.__cacheKey=Gt,P.__webglTexture=ut[Gt].texture}return K}function tt(P,E,K){return Math.floor(Math.floor(P/K)/E)}function $(P,E,K,it){let Gt=P.updateRanges;if(Gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,K,it,E.data);else{Gt.sort((fe,G)=>fe.start-G.start);let Zt=0;for(let fe=1;fe<Gt.length;fe++){let G=Gt[Zt],nt=Gt[fe],ht=G.start+G.count,Rt=tt(nt.start,E.width,4),Xt=tt(G.start,E.width,4);nt.start<=ht+1&&Rt===Xt&&tt(nt.start+nt.count-1,E.width,4)===Rt?G.count=Math.max(G.count,nt.start+nt.count-G.start):(++Zt,Gt[Zt]=nt)}Gt.length=Zt+1;let bt=e.getParameter(i.UNPACK_ROW_LENGTH),wt=e.getParameter(i.UNPACK_SKIP_PIXELS),kt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let fe=0,G=Gt.length;fe<G;fe++){let nt=Gt[fe],ht=Math.floor(nt.start/4),Rt=Math.ceil(nt.count/4),Xt=ht%E.width,q=Math.floor(ht/E.width),Lt=Rt,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,q),e.texSubImage2D(i.TEXTURE_2D,0,Xt,q,Lt,xt,K,it,E.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,bt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function lt(P,E,K){let it=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=i.TEXTURE_3D);let ut=H(P,E),Gt=E.source;e.bindTexture(it,P.__webglTexture,i.TEXTURE0+K);let Zt=n.get(Gt);if(Gt.version!==Zt.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let xt=Be.getPrimaries(Be.workingColorSpace),Ft=E.colorSpace===sr?null:Be.getPrimaries(E.colorSpace),Ot=E.colorSpace===sr||xt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let wt=m(E.image,!1,s.maxTextureSize);wt=Kt(E,wt);let kt=r.convert(E.format,E.colorSpace),fe=r.convert(E.type),G=v(E.internalFormat,kt,fe,E.normalized,E.colorSpace,E.isVideoTexture);j(it,E);let nt,ht=E.mipmaps,Rt=E.isVideoTexture!==!0,Xt=Zt.__version===void 0||ut===!0,q=Gt.dataReady,Lt=M(E,wt);if(E.isDepthTexture)G=w(E.format===Ur,E.type),Xt&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,G,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,G,wt.width,wt.height,0,kt,fe,null));else if(E.isDataTexture)if(ht.length>0){Rt&&Xt&&e.texStorage2D(i.TEXTURE_2D,Lt,G,ht[0].width,ht[0].height);for(let xt=0,Ft=ht.length;xt<Ft;xt++)nt=ht[xt],Rt?q&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,nt.width,nt.height,kt,fe,nt.data):e.texImage2D(i.TEXTURE_2D,xt,G,nt.width,nt.height,0,kt,fe,nt.data);E.generateMipmaps=!1}else Rt?(Xt&&e.texStorage2D(i.TEXTURE_2D,Lt,G,wt.width,wt.height),q&&$(E,wt,kt,fe)):e.texImage2D(i.TEXTURE_2D,0,G,wt.width,wt.height,0,kt,fe,wt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Rt&&Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,G,ht[0].width,ht[0].height,wt.depth);for(let xt=0,Ft=ht.length;xt<Ft;xt++)if(nt=ht[xt],E.format!==qi)if(kt!==null)if(Rt){if(q)if(E.layerUpdates.size>0){let Ot=ju(nt.width,nt.height,E.format,E.type);for(let Et of E.layerUpdates){let qt=nt.data.subarray(Et*Ot/nt.data.BYTES_PER_ELEMENT,(Et+1)*Ot/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Et,nt.width,nt.height,1,kt,qt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,nt.width,nt.height,wt.depth,kt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,G,nt.width,nt.height,wt.depth,0,nt.data,0,0);else xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,nt.width,nt.height,wt.depth,kt,fe,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,G,nt.width,nt.height,wt.depth,0,kt,fe,nt.data)}else{Rt&&Xt&&e.texStorage2D(i.TEXTURE_2D,Lt,G,ht[0].width,ht[0].height);for(let xt=0,Ft=ht.length;xt<Ft;xt++)nt=ht[xt],E.format!==qi?kt!==null?Rt?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,nt.width,nt.height,kt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,G,nt.width,nt.height,0,nt.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?q&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,nt.width,nt.height,kt,fe,nt.data):e.texImage2D(i.TEXTURE_2D,xt,G,nt.width,nt.height,0,kt,fe,nt.data)}else if(E.isDataArrayTexture)if(Rt){if(Xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,G,wt.width,wt.height,wt.depth),q)if(E.layerUpdates.size>0){let xt=ju(wt.width,wt.height,E.format,E.type);for(let Ft of E.layerUpdates){let Ot=wt.data.subarray(Ft*xt/wt.data.BYTES_PER_ELEMENT,(Ft+1)*xt/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,wt.width,wt.height,1,kt,fe,Ot)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,kt,fe,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,wt.width,wt.height,wt.depth,0,kt,fe,wt.data);else if(E.isData3DTexture)Rt?(Xt&&e.texStorage3D(i.TEXTURE_3D,Lt,G,wt.width,wt.height,wt.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,kt,fe,wt.data)):e.texImage3D(i.TEXTURE_3D,0,G,wt.width,wt.height,wt.depth,0,kt,fe,wt.data);else if(E.isFramebufferTexture){if(Xt)if(Rt)e.texStorage2D(i.TEXTURE_2D,Lt,G,wt.width,wt.height);else{let xt=wt.width,Ft=wt.height;for(let Ot=0;Ot<Lt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,G,xt,Ft,0,kt,fe,null),xt>>=1,Ft>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let xt=i.canvas;if(xt.hasAttribute("layoutsubtree")||xt.setAttribute("layoutsubtree","true"),wt.parentNode!==xt){xt.appendChild(wt),f.add(E),xt.onpaint=Ft=>{let Ot=Ft.changedElements;for(let Et of f)Ot.includes(Et.image)&&(Et.needsUpdate=!0)},xt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,wt);else{let Ot=i.RGBA,Et=i.RGBA,qt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ot,Et,qt,wt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(Rt&&Xt){let xt=Wt(ht[0]);e.texStorage2D(i.TEXTURE_2D,Lt,G,xt.width,xt.height)}for(let xt=0,Ft=ht.length;xt<Ft;xt++)nt=ht[xt],Rt?q&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,kt,fe,nt):e.texImage2D(i.TEXTURE_2D,xt,G,kt,fe,nt);E.generateMipmaps=!1}else if(Rt){if(Xt){let xt=Wt(wt);e.texStorage2D(i.TEXTURE_2D,Lt,G,xt.width,xt.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,fe,wt)}else e.texImage2D(i.TEXTURE_2D,0,G,kt,fe,wt);y(E)&&_(it),Zt.__version=Gt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function St(P,E,K){if(E.image.length!==6)return;let it=H(P,E),ut=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);let Gt=n.get(ut);if(ut.version!==Gt.__version||it===!0){e.activeTexture(i.TEXTURE0+K);let Zt=Be.getPrimaries(Be.workingColorSpace),bt=E.colorSpace===sr?null:Be.getPrimaries(E.colorSpace),wt=E.colorSpace===sr||Zt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let kt=E.isCompressedTexture||E.image[0].isCompressedTexture,fe=E.image[0]&&E.image[0].isDataTexture,G=[];for(let Et=0;Et<6;Et++)!kt&&!fe?G[Et]=m(E.image[Et],!0,s.maxCubemapSize):G[Et]=fe?E.image[Et].image:E.image[Et],G[Et]=Kt(E,G[Et]);let nt=G[0],ht=r.convert(E.format,E.colorSpace),Rt=r.convert(E.type),Xt=v(E.internalFormat,ht,Rt,E.normalized,E.colorSpace),q=E.isVideoTexture!==!0,Lt=Gt.__version===void 0||it===!0,xt=ut.dataReady,Ft=M(E,nt);j(i.TEXTURE_CUBE_MAP,E);let Ot;if(kt){q&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,Xt,nt.width,nt.height);for(let Et=0;Et<6;Et++){Ot=G[Et].mipmaps;for(let qt=0;qt<Ot.length;qt++){let Jt=Ot[qt];E.format!==qi?ht!==null?q?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,0,0,Jt.width,Jt.height,ht,Jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,Xt,Jt.width,Jt.height,0,Jt.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,0,0,Jt.width,Jt.height,ht,Rt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,Xt,Jt.width,Jt.height,0,ht,Rt,Jt.data)}}}else{if(Ot=E.mipmaps,q&&Lt){Ot.length>0&&Ft++;let Et=Wt(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,Xt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(fe){q?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,G[Et].width,G[Et].height,ht,Rt,G[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Xt,G[Et].width,G[Et].height,0,ht,Rt,G[Et].data);for(let qt=0;qt<Ot.length;qt++){let me=Ot[qt].image[Et].image;q?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,0,0,me.width,me.height,ht,Rt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,Xt,me.width,me.height,0,ht,Rt,me.data)}}else{q?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ht,Rt,G[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Xt,ht,Rt,G[Et]);for(let qt=0;qt<Ot.length;qt++){let Jt=Ot[qt];q?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,0,0,ht,Rt,Jt.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,Xt,ht,Rt,Jt.image[Et])}}}y(E)&&_(i.TEXTURE_CUBE_MAP),Gt.__version=ut.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ut(P,E,K,it,ut,Gt){let Zt=r.convert(K.format,K.colorSpace),bt=r.convert(K.type),wt=v(K.internalFormat,Zt,bt,K.normalized,K.colorSpace),kt=n.get(E),fe=n.get(K);if(fe.__renderTarget=E,!kt.__hasExternalTextures){let G=Math.max(1,E.width>>Gt),nt=Math.max(1,E.height>>Gt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,Gt,wt,G,nt,E.depth,0,Zt,bt,null):e.texImage2D(ut,Gt,wt,G,nt,0,Zt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,ut,fe.__webglTexture,0,At(E)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,ut,fe.__webglTexture,Gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(P,E,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let it=E.depthTexture,ut=it&&it.isDepthTexture?it.type:null,Gt=w(E.stencilBuffer,ut),Zt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Yt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(E),Gt,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(E),Gt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Gt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Zt,i.RENDERBUFFER,P)}else{let it=E.textures;for(let ut=0;ut<it.length;ut++){let Gt=it[ut],Zt=r.convert(Gt.format,Gt.colorSpace),bt=r.convert(Gt.type),wt=v(Gt.internalFormat,Zt,bt,Gt.normalized,Gt.colorSpace);Yt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(E),wt,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(E),wt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,wt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(P,E,K){let it=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(E.depthTexture);if(ut.__renderTarget=E,(!ut.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),it){if(ut.__webglInit===void 0&&(ut.__webglInit=!0,E.depthTexture.addEventListener("dispose",S)),ut.__webglTexture===void 0){ut.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),j(i.TEXTURE_CUBE_MAP,E.depthTexture);let kt=r.convert(E.depthTexture.format),fe=r.convert(E.depthTexture.type),G;E.depthTexture.format===Cs?G=i.DEPTH_COMPONENT24:E.depthTexture.format===Ur&&(G=i.DEPTH24_STENCIL8);for(let nt=0;nt<6;nt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,G,E.width,E.height,0,kt,fe,null)}}else J(E.depthTexture,0);let Gt=ut.__webglTexture,Zt=At(E),bt=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,wt=E.depthTexture.format===Ur?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Cs)Yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,bt,Gt,0,Zt):i.framebufferTexture2D(i.FRAMEBUFFER,wt,bt,Gt,0);else if(E.depthTexture.format===Ur)Yt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,bt,Gt,0,Zt):i.framebufferTexture2D(i.FRAMEBUFFER,wt,bt,Gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Q(P){let E=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let it=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){let ut=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",ut)};it.addEventListener("dispose",ut),E.__depthDisposeCallback=ut}E.__boundDepthTexture=it}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(K)for(let it=0;it<6;it++)rt(E.__webglFramebuffer[it],P,it);else{let it=P.texture.mipmaps;it&&it.length>0?rt(E.__webglFramebuffer[0],P,0):rt(E.__webglFramebuffer,P,0)}else if(K){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=i.createRenderbuffer(),Y(E.__webglDepthbuffer[it],P,!1);else{let ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=E.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,Gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Gt)}}else{let it=P.texture.mipmaps;if(it&&it.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Y(E.__webglDepthbuffer,P,!1);else{let ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Gt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function z(P,E,K){let it=n.get(P);E!==void 0&&Ut(it.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Q(P)}function Z(P){let E=P.texture,K=n.get(P),it=n.get(E);P.addEventListener("dispose",g);let ut=P.textures,Gt=P.isWebGLCubeRenderTarget===!0,Zt=ut.length>1;if(Zt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=E.version,o.memory.textures++),Gt){K.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer[bt]=[];for(let wt=0;wt<E.mipmaps.length;wt++)K.__webglFramebuffer[bt][wt]=i.createFramebuffer()}else K.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){K.__webglFramebuffer=[];for(let bt=0;bt<E.mipmaps.length;bt++)K.__webglFramebuffer[bt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Zt)for(let bt=0,wt=ut.length;bt<wt;bt++){let kt=n.get(ut[bt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Yt(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let bt=0;bt<ut.length;bt++){let wt=ut[bt];K.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[bt]);let kt=r.convert(wt.format,wt.colorSpace),fe=r.convert(wt.type),G=v(wt.internalFormat,kt,fe,wt.normalized,wt.colorSpace,P.isXRRenderTarget===!0),nt=At(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,G,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,K.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(K.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Gt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),j(i.TEXTURE_CUBE_MAP,E);for(let bt=0;bt<6;bt++)if(E.mipmaps&&E.mipmaps.length>0)for(let wt=0;wt<E.mipmaps.length;wt++)Ut(K.__webglFramebuffer[bt][wt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,wt);else Ut(K.__webglFramebuffer[bt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);y(E)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Zt){for(let bt=0,wt=ut.length;bt<wt;bt++){let kt=ut[bt],fe=n.get(kt),G=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(G=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,fe.__webglTexture),j(G,kt),Ut(K.__webglFramebuffer,P,kt,i.COLOR_ATTACHMENT0+bt,G,0),y(kt)&&_(G)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(bt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,it.__webglTexture),j(bt,E),E.mipmaps&&E.mipmaps.length>0)for(let wt=0;wt<E.mipmaps.length;wt++)Ut(K.__webglFramebuffer[wt],P,E,i.COLOR_ATTACHMENT0,bt,wt);else Ut(K.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,bt,0);y(E)&&_(bt),e.unbindTexture()}P.depthBuffer&&Q(P)}function _t(P){let E=P.textures;for(let K=0,it=E.length;K<it;K++){let ut=E[K];if(y(ut)){let Gt=x(P),Zt=n.get(ut).__webglTexture;e.bindTexture(Gt,Zt),_(Gt),e.unbindTexture()}}}let mt=[],Ct=[];function at(P){if(P.samples>0){if(Yt(P)===!1){let E=P.textures,K=P.width,it=P.height,ut=i.COLOR_BUFFER_BIT,Gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=n.get(P),bt=E.length>1;if(bt)for(let kt=0;kt<E.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer);let wt=P.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let kt=0;kt<E.length;kt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Zt.__webglColorRenderbuffer[kt]);let fe=n.get(E[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,K,it,0,0,K,it,ut,i.NEAREST),c===!0&&(mt.length=0,Ct.length=0,mt.push(i.COLOR_ATTACHMENT0+kt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(mt.push(Gt),Ct.push(Gt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ct)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let kt=0;kt<E.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,Zt.__webglColorRenderbuffer[kt]);let fe=n.get(E[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,fe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function At(P){return Math.min(s.maxSamples,P.samples)}function Yt(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function V(P){let E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function Kt(P,E){let K=P.colorSpace,it=P.format,ut=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==ka&&K!==sr&&(Be.getTransfer(K)===Ze?(it!==qi||ut!==wi)&&xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",K)),E}function Wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.getTextureUnits=O,this.setTextureUnits=U,this.setTexture2D=J,this.setTexture2DArray=ot,this.setTexture3D=gt,this.setTextureCube=ct,this.rebindTextures=z,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=Yt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Sy(i,t){function e(n,s=sr){let r,o=Be.getTransfer(s);if(n===wi)return i.UNSIGNED_BYTE;if(n===mh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ku)return i.BYTE;if(n===Gu)return i.SHORT;if(n===ta)return i.UNSIGNED_SHORT;if(n===ph)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===Yi)return i.FLOAT;if(n===Ds)return i.HALF_FLOAT;if(n===Wu)return i.ALPHA;if(n===Xu)return i.RGB;if(n===qi)return i.RGBA;if(n===Cs)return i.DEPTH_COMPONENT;if(n===Ur)return i.DEPTH_STENCIL;if(n===xh)return i.RED;if(n===yh)return i.RED_INTEGER;if(n===Fr)return i.RG;if(n===_h)return i.RG_INTEGER;if(n===vh)return i.RGBA_INTEGER;if(n===gc||n===xc||n===yc||n===_c)if(o===Ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_c)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mh||n===bh||n===Sh||n===wh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Th||n===Ah||n===Eh||n===Ch||n===Rh||n===vc||n===Ph)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Th||n===Ah)return o===Ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ch)return r.COMPRESSED_R11_EAC;if(n===Rh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vc)return r.COMPRESSED_RG11_EAC;if(n===Ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ih||n===Lh||n===Dh||n===Nh||n===Uh||n===Fh||n===Bh||n===Oh||n===zh||n===kh||n===Gh||n===Vh||n===Hh||n===Wh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ih)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wh)return o===Ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xh||n===Yh||n===qh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xh)return o===Ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zh||n===Jh||n===Mc||n===$h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ea?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:wy,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends Rs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,f=null,d=null,l=null,p=null,b=typeof XRWebGLBinding<"u",m=new ud,y={},_=e.getContextAttributes(),x=null,v=null,w=[],M=[],S=new It,g=null,T=new an;T.viewport=new sn;let A=new an;A.viewport=new sn;let C=[T,A],R=new hh,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let tt=w[H];return tt===void 0&&(tt=new Ho,w[H]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(H){let tt=w[H];return tt===void 0&&(tt=new Ho,w[H]=tt),tt.getGripSpace()},this.getHand=function(H){let tt=w[H];return tt===void 0&&(tt=new Ho,w[H]=tt),tt.getHandSpace()};function U(H){let tt=M.indexOf(H.inputSource);if(tt===-1)return;let $=w[tt];$!==void 0&&($.update(H.inputSource,H.frame,h||o),$.dispatchEvent({type:H.type,data:H.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",F);for(let H=0;H<w.length;H++){let tt=M[H];tt!==null&&(M[H]=null,w[H].disconnect(tt))}D=null,O=null,m.reset();for(let H in y)delete y[H];t.setRenderTarget(x),l=null,d=null,f=null,s=null,v=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(g),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(H){h=H},this.getBaseLayer=function(){return d!==null?d:l},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(S),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,lt=null,St=null;_.depth&&(St=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=_.stencil?Ur:Cs,lt=_.stencil?ea:us);let Ut={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Li(d.textureWidth,d.textureHeight,{format:qi,type:wi,depthTexture:new er(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let $={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),v=new Li(l.framebufferWidth,l.framebufferHeight,{format:qi,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(H){for(let tt=0;tt<H.removed.length;tt++){let $=H.removed[tt],lt=M.indexOf($);lt>=0&&(M[lt]=null,w[lt].disconnect($))}for(let tt=0;tt<H.added.length;tt++){let $=H.added[tt],lt=M.indexOf($);if(lt===-1){for(let Ut=0;Ut<w.length;Ut++)if(Ut>=M.length){M.push($),lt=Ut;break}else if(M[Ut]===null){M[Ut]=$,lt=Ut;break}if(lt===-1)break}let St=w[lt];St&&St.connect($)}}let J=new W,ot=new W;function gt(H,tt,$){J.setFromMatrixPosition(tt.matrixWorld),ot.setFromMatrixPosition($.matrixWorld);let lt=J.distanceTo(ot),St=tt.projectionMatrix.elements,Ut=$.projectionMatrix.elements,Y=St[14]/(St[10]-1),rt=St[14]/(St[10]+1),Q=(St[9]+1)/St[5],z=(St[9]-1)/St[5],Z=(St[8]-1)/St[0],_t=(Ut[8]+1)/Ut[0],mt=Y*Z,Ct=Y*_t,at=lt/(-Z+_t),At=at*-Z;if(tt.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(At),H.translateZ(at),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),St[10]===-1)H.projectionMatrix.copy(tt.projectionMatrix),H.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Yt=Y+at,V=rt+at,Kt=mt-At,Wt=Ct+(lt-At),P=Q*rt/V*Yt,E=z*rt/V*Yt;H.projectionMatrix.makePerspective(Kt,Wt,P,E,Yt,V),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function ct(H,tt){tt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(tt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let tt=H.near,$=H.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&($=m.depthFar)),R.near=A.near=T.near=tt,R.far=A.far=T.far=$,(D!==R.near||O!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,O=R.far),R.layers.mask=H.layers.mask|6,T.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let lt=H.parent,St=R.cameras;ct(R,lt);for(let Ut=0;Ut<St.length;Ut++)ct(St[Ut],lt);St.length===2?gt(R,T,A):R.projectionMatrix.copy(T.projectionMatrix),Tt(H,R,lt)};function Tt(H,tt,$){$===null?H.matrix.copy(tt.matrixWorld):(H.matrix.copy($.matrixWorld),H.matrix.invert(),H.matrix.multiply(tt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(tt.projectionMatrix),H.projectionMatrixInverse.copy(tt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ko*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&l===null))return c},this.setFoveation=function(H){c=H,d!==null&&(d.fixedFoveation=H),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(H){return y[H]};let Dt=null;function ee(H,tt){if(u=tt.getViewerPose(h||o),p=tt,u!==null){let $=u.views;l!==null&&(t.setRenderTargetFramebuffer(v,l.framebuffer),t.setRenderTarget(v));let lt=!1;$.length!==R.cameras.length&&(R.cameras.length=0,lt=!0);for(let rt=0;rt<$.length;rt++){let Q=$[rt],z=null;if(l!==null)z=l.getViewport(Q);else{let _t=f.getViewSubImage(d,Q);z=_t.viewport,rt===0&&(t.setRenderTargetTextures(v,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(v))}let Z=C[rt];Z===void 0&&(Z=new an,Z.layers.enable(rt),Z.viewport=new sn,C[rt]=Z),Z.matrix.fromArray(Q.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(z.x,z.y,z.width,z.height),rt===0&&(R.matrix.copy(Z.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),lt===!0&&R.cameras.push(Z)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let rt=f.getDepthInformation($[0]);rt&&rt.isValid&&rt.texture&&m.init(rt,s.renderState)}if(St&&St.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let rt=0;rt<$.length;rt++){let Q=$[rt].camera;if(Q){let z=y[Q];z||(z=new Qa,y[Q]=z);let Z=f.getCameraImage(Q);z.sourceTexture=Z}}}}for(let $=0;$<w.length;$++){let lt=M[$],St=w[$];lt!==null&&St!==void 0&&St.update(lt,tt,h||o)}Dt&&Dt(H,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),p=null}let j=new Gp;j.setAnimationLoop(ee),this.setAnimationLoop=function(H){Dt=H},this.dispose=function(){}}},Ay=new Re,qp=new Te;qp.set(-1,0,0,0,1,0,0,0,1);function Ey(i,t){function e(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function n(m,y){y.color.getRGB(m.fogColor.value,Ju(i)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function s(m,y,_,x,v){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(m,y):y.isMeshLambertMaterial?(r(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(m,y),f(m,y)):y.isMeshPhongMaterial?(r(m,y),u(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(m,y),d(m,y),y.isMeshPhysicalMaterial&&l(m,y,v)):y.isMeshMatcapMaterial?(r(m,y),p(m,y)):y.isMeshDepthMaterial?r(m,y):y.isMeshDistanceMaterial?(r(m,y),b(m,y)):y.isMeshNormalMaterial?r(m,y):y.isLineBasicMaterial?(o(m,y),y.isLineDashedMaterial&&a(m,y)):y.isPointsMaterial?c(m,y,_,x):y.isSpriteMaterial?h(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,e(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===Jn&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,e(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===Jn&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,e(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,e(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let _=t.get(y),x=_.envMap,v=_.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(v)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qp),m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap&&(m.lightMap.value=y.lightMap,m.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,m.lightMapTransform)),y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,m.aoMapTransform))}function o(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform))}function a(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function c(m,y,_,x){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*_,m.scale.value=x*.5,y.map&&(m.map.value=y.map,e(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function h(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function u(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function f(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function d(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,m.roughnessMapTransform)),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function l(m,y,_){m.ior.value=y.ior,y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Jn&&m.clearcoatNormalScale.value.negate())),y.dispersion>0&&(m.dispersion.value=y.dispersion),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,y){y.matcap&&(m.matcap.value=y.matcap)}function b(m,y){let _=t.get(y).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let M=w.program;n.uniformBlockBinding(v,M)}function h(v,w){let M=s[v.id];M===void 0&&(m(v),M=u(v),s[v.id]=M,v.addEventListener("dispose",_));let S=w.program;n.updateUBOMapping(v,S);let g=t.render.frame;r[v.id]!==g&&(d(v),r[v.id]=g)}function u(v){let w=f();v.__bindingPointIndex=w;let M=i.createBuffer(),S=v.__size,g=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,g),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return ge("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=s[v.id],M=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let g=0,T=M.length;g<T;g++){let A=M[g];if(Array.isArray(A))for(let C=0,R=A.length;C<R;C++)l(A[C],g,C,S);else l(A,g,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(v,w,M,S){if(b(v,w,M,S)===!0){let g=v.__offset,T=v.value;if(Array.isArray(T)){let A=0;for(let C=0;C<T.length;C++){let R=T[C],D=y(R);p(R,v.__data,A),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(A+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(T,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,g,v.__data)}}function p(v,w,M){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,M)}function b(v,w,M,S){let g=v.value,T=w+"_"+M;if(S[T]===void 0)return typeof g=="number"||typeof g=="boolean"?S[T]=g:ArrayBuffer.isView(g)?S[T]=g.slice():S[T]=g.clone(),!0;{let A=S[T];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return S[T]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(A.equals(g)===!1)return A.copy(g),!0}}return!1}function m(v){let w=v.uniforms,M=0,S=16;for(let T=0,A=w.length;T<A;T++){let C=Array.isArray(w[T])?w[T]:[w[T]];for(let R=0,D=C.length;R<D;R++){let O=C[R],U=Array.isArray(O.value)?O.value:[O.value];for(let k=0,F=U.length;k<F;k++){let J=U[k],ot=y(J),gt=M%S,ct=gt%ot.boundary,Tt=gt+ct;M+=ct,Tt!==0&&S-Tt<ot.storage&&(M+=S-Tt),O.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=ot.storage}}}let g=M%S;return g>0&&(M+=S-g),v.__size=M,v.__cache={},this}function y(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):xe("WebGLRenderer: Unsupported uniform value type.",v),w}function _(v){let w=v.target;w.removeEventListener("dispose",_);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:h,dispose:x}}var Ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ns=null;function Py(){return Ns===null&&(Ns=new Ka(Ry,16,16,Fr,Ds),Ns.name="DFG_LUT",Ns.minFilter=Gn,Ns.magFilter=Gn,Ns.wrapS=Ts,Ns.wrapT=Ts,Ns.generateMipmaps=!1,Ns.needsUpdate=!0),Ns}var Fs=class{constructor(t={}){let{canvas:e=ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:l=wi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let b=l,m=new Set([vh,_h,yh]),y=new Set([wi,us,ta,ea,mh,gh]),_=new Uint32Array(4),x=new Int32Array(4),v=new W,w=null,M=null,S=[],g=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,R=null,D=null,O=null,U=null;this._outputColorSpace=en;let k=0,F=0,J=null,ot=-1,gt=null,ct=new sn,Tt=new sn,Dt=null,ee=new re(0),j=0,H=e.width,tt=e.height,$=1,lt=null,St=null,Ut=new sn(0,0,H,tt),Y=new sn(0,0,H,tt),rt=!1,Q=new Yo,z=!1,Z=!1,_t=new Re,mt=new W,Ct=new sn,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function Yt(){return J===null?$:1}let V=n;function Kt(I,et){return e.getContext(I,et)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"185"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",dn,!1),V===null){let et="webgl2";if(V=Kt(et,I),V===null)throw Kt(et)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(I){throw ge("WebGLRenderer: "+I.message),I}let Wt,P,E,K,it,ut,Gt,Zt,bt,wt,kt,fe,G,nt,ht,Rt,Xt,q,Lt,xt,Ft,Ot,Et;function qt(){Wt=new Bx(V),Wt.init(),Ft=new Sy(V,Wt),P=new Rx(V,Wt,t,Ft),E=new My(V,Wt),P.reversedDepthBuffer&&d&&E.buffers.depth.setReversed(!0),D=V.createFramebuffer(),O=V.createFramebuffer(),U=V.createFramebuffer(),K=new kx(V),it=new ay,ut=new by(V,Wt,E,it,P,Ft,K),Gt=new Fx(A),Zt=new W2(V),Ot=new Ex(V,Zt),bt=new Ox(V,Zt,K,Ot),wt=new Vx(V,bt,Zt,Ot,K),q=new Gx(V,P,ut),ht=new Px(it),kt=new oy(A,Gt,Wt,P,Ot,ht),fe=new Ey(A,it),G=new ly,nt=new my(Wt),Xt=new Ax(A,Gt,E,wt,p,c),Rt=new vy(A,wt,P),Et=new Cy(V,K,P,E),Lt=new Cx(V,Wt,K),xt=new zx(V,Wt,K),K.programs=kt.programs,A.capabilities=P,A.extensions=Wt,A.properties=it,A.renderLists=G,A.shadowMap=Rt,A.state=E,A.info=K}qt(),b!==wi&&(T=new Wx(b,e.width,e.height,a,s,r));let Jt=new dd(A,V);this.xr=Jt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=Wt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Wt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(I){I!==void 0&&($=I,this.setSize(H,tt,!1))},this.getSize=function(I){return I.set(H,tt)},this.setSize=function(I,et,vt=!0){if(Jt.isPresenting){xe("WebGLRenderer: Can't change size while VR device is presenting.");return}H=I,tt=et,e.width=Math.floor(I*$),e.height=Math.floor(et*$),vt===!0&&(e.style.width=I+"px",e.style.height=et+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,I,et)},this.getDrawingBufferSize=function(I){return I.set(H*$,tt*$).floor()},this.setDrawingBufferSize=function(I,et,vt){H=I,tt=et,$=vt,e.width=Math.floor(I*vt),e.height=Math.floor(et*vt),this.setViewport(0,0,I,et)},this.setEffects=function(I){if(b===wi){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let et=0;et<I.length;et++)if(I[et].isOutputPass===!0){xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ct)},this.getViewport=function(I){return I.copy(Ut)},this.setViewport=function(I,et,vt,L){I.isVector4?Ut.set(I.x,I.y,I.z,I.w):Ut.set(I,et,vt,L),E.viewport(ct.copy(Ut).multiplyScalar($).round())},this.getScissor=function(I){return I.copy(Y)},this.setScissor=function(I,et,vt,L){I.isVector4?Y.set(I.x,I.y,I.z,I.w):Y.set(I,et,vt,L),E.scissor(Tt.copy(Y).multiplyScalar($).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(I){E.setScissorTest(rt=I)},this.setOpaqueSort=function(I){lt=I},this.setTransparentSort=function(I){St=I},this.getClearColor=function(I){return I.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(I=!0,et=!0,vt=!0){let L=0;if(I){let B=!1;if(J!==null){let st=J.texture.format;B=m.has(st)}if(B){let st=J.texture.type,pt=y.has(st),Mt=Xt.getClearColor(),zt=Xt.getClearAlpha(),Pt=Mt.r,Qt=Mt.g,Vt=Mt.b;pt?(_[0]=Pt,_[1]=Qt,_[2]=Vt,_[3]=zt,V.clearBufferuiv(V.COLOR,0,_)):(x[0]=Pt,x[1]=Qt,x[2]=Vt,x[3]=zt,V.clearBufferiv(V.COLOR,0,x))}else L|=V.COLOR_BUFFER_BIT}et&&(L|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),vt&&(L|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L!==0&&V.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",dn,!1),Xt.dispose(),G.dispose(),nt.dispose(),it.dispose(),Gt.dispose(),wt.dispose(),Ot.dispose(),Et.dispose(),kt.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",ye),Jt.removeEventListener("sessionend",tn),We.stop()};function me(I){I.preventDefault(),Ha("WebGLRenderer: Context Lost."),C=!0}function ve(){Ha("WebGLRenderer: Context Restored."),C=!1;let I=K.autoReset,et=Rt.enabled,vt=Rt.autoUpdate,L=Rt.needsUpdate,B=Rt.type;qt(),K.autoReset=I,Rt.enabled=et,Rt.autoUpdate=vt,Rt.needsUpdate=L,Rt.type=B}function dn(I){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function X(I){let et=I.target;et.removeEventListener("dispose",X),yt(et)}function yt(I){Bt(I),it.remove(I)}function Bt(I){let et=it.get(I).programs;et!==void 0&&(et.forEach(function(vt){kt.releaseProgram(vt)}),I.isShaderMaterial&&kt.releaseShaderCache(I))}this.renderBufferDirect=function(I,et,vt,L,B,st){et===null&&(et=at);let pt=B.isMesh&&B.matrixWorld.determinantAffine()<0,Mt=gr(I,et,vt,L,B);E.setMaterial(L,pt);let zt=vt.index,Pt=1;if(L.wireframe===!0){if(zt=bt.getWireframeAttribute(vt),zt===void 0)return;Pt=2}let Qt=vt.drawRange,Vt=vt.attributes.position,Ht=Qt.start*Pt,ue=(Qt.start+Qt.count)*Pt;st!==null&&(Ht=Math.max(Ht,st.start*Pt),ue=Math.min(ue,(st.start+st.count)*Pt)),zt!==null?(Ht=Math.max(Ht,0),ue=Math.min(ue,zt.count)):Vt!=null&&(Ht=Math.max(Ht,0),ue=Math.min(ue,Vt.count));let Le=ue-Ht;if(Le<0||Le===1/0)return;Ot.setup(B,L,Mt,vt,zt);let Ie,Ae=Lt;if(zt!==null&&(Ie=Zt.get(zt),Ae=xt,Ae.setIndex(Ie)),B.isMesh)L.wireframe===!0?(E.setLineWidth(L.wireframeLinewidth*Yt()),Ae.setMode(V.LINES)):Ae.setMode(V.TRIANGLES);else if(B.isLine){let He=L.linewidth;He===void 0&&(He=1),E.setLineWidth(He*Yt()),B.isLineSegments?Ae.setMode(V.LINES):B.isLineLoop?Ae.setMode(V.LINE_LOOP):Ae.setMode(V.LINE_STRIP)}else B.isPoints?Ae.setMode(V.POINTS):B.isSprite&&Ae.setMode(V.TRIANGLES);if(B.isBatchedMesh)if(Wt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let He=B._multiDrawStarts,le=B._multiDrawCounts,On=B._multiDrawCount,Ce=zt?Zt.get(zt).bytesPerElement:1,Pn=it.get(L).currentProgram.getUniforms();for(let _i=0;_i<On;_i++)Pn.setValue(V,"_gl_DrawID",_i),Ae.render(He[_i]/Ce,le[_i])}else if(B.isInstancedMesh)Ae.renderInstances(Ht,Le,B.count);else if(vt.isInstancedBufferGeometry){let He=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,le=Math.min(vt.instanceCount,He);Ae.renderInstances(Ht,Le,le)}else Ae.render(Ht,Le)};function ae(I,et,vt){I.transparent===!0&&I.side===_e&&I.forceSinglePass===!1?(I.side=Jn,I.needsUpdate=!0,mr(I,et,vt),I.side=Ii,I.needsUpdate=!0,mr(I,et,vt),I.side=_e):mr(I,et,vt)}this.compile=function(I,et,vt=null){vt===null&&(vt=I),M=nt.get(vt),M.init(et),g.push(M),vt.traverseVisible(function(B){B.isLight&&B.layers.test(et.layers)&&(M.pushLight(B),B.castShadow&&M.pushShadow(B))}),I!==vt&&I.traverseVisible(function(B){B.isLight&&B.layers.test(et.layers)&&(M.pushLight(B),B.castShadow&&M.pushShadow(B))}),M.setupLights();let L=new Set;return I.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let st=B.material;if(st)if(Array.isArray(st))for(let pt=0;pt<st.length;pt++){let Mt=st[pt];ae(Mt,vt,B),L.add(Mt)}else ae(st,vt,B),L.add(st)}),M=g.pop(),L},this.compileAsync=function(I,et,vt=null){let L=this.compile(I,et,vt);return new Promise(B=>{function st(){if(L.forEach(function(pt){it.get(pt).currentProgram.isReady()&&L.delete(pt)}),L.size===0){B(I);return}setTimeout(st,10)}Wt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Me=null;function ke(I){Me&&Me(I)}function ye(){We.stop()}function tn(){We.start()}let We=new Gp;We.setAnimationLoop(ke),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(I){Me=I,Jt.setAnimationLoop(I),I===null?We.stop():We.start()},Jt.addEventListener("sessionstart",ye),Jt.addEventListener("sessionend",tn),this.render=function(I,et){if(et!==void 0&&et.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(I,et);let vt=Jt.enabled===!0&&Jt.isPresenting===!0,L=T!==null&&(J===null||vt)&&T.begin(A,J);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera(et),et=Jt.getCamera()),I.isScene===!0&&I.onBeforeRender(A,I,et,J),M=nt.get(I,g.length),M.init(et),M.state.textureUnits=ut.getTextureUnits(),g.push(M),_t.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),Q.setFromProjectionMatrix(_t,as,et.reversedDepth),Z=this.localClippingEnabled,z=ht.init(this.clippingPlanes,Z),w=G.get(I,S.length),w.init(),S.push(w),Jt.enabled===!0&&Jt.isPresenting===!0){let pt=A.xr.getDepthSensingMesh();pt!==null&&Qn(pt,et,-1/0,A.sortObjects)}Qn(I,et,0,A.sortObjects),w.finish(),A.sortObjects===!0&&w.sort(lt,St,et.reversedDepth),At=Jt.enabled===!1||Jt.isPresenting===!1||Jt.hasDepthSensing()===!1,At&&Xt.addToRenderList(w,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),z===!0&&ht.beginShadows();let B=M.state.shadowsArray;if(Rt.render(B,I,et),z===!0&&ht.endShadows(),(L&&T.hasRenderPass())===!1){let pt=w.opaque,Mt=w.transmissive;if(M.setupLights(),et.isArrayCamera){let zt=et.cameras;if(Mt.length>0)for(let Pt=0,Qt=zt.length;Pt<Qt;Pt++){let Vt=zt[Pt];ti(pt,Mt,I,Vt)}At&&Xt.render(I);for(let Pt=0,Qt=zt.length;Pt<Qt;Pt++){let Vt=zt[Pt];yi(w,I,Vt,Vt.viewport)}}else Mt.length>0&&ti(pt,Mt,I,et),At&&Xt.render(I),yi(w,I,et)}J!==null&&F===0&&(ut.updateMultisampleRenderTarget(J),ut.updateRenderTargetMipmap(J)),L&&T.end(A),I.isScene===!0&&I.onAfterRender(A,I,et),Ot.resetDefaultState(),ot=-1,gt=null,g.pop(),g.length>0?(M=g[g.length-1],ut.setTextureUnits(M.state.textureUnits),z===!0&&ht.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,S.pop(),S.length>0?w=S[S.length-1]:w=null,R!==null&&R.renderEnd()};function Qn(I,et,vt,L){if(I.visible===!1)return;if(I.layers.test(et.layers)){if(I.isGroup)vt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(et);else if(I.isLightProbeGrid)M.pushLightProbeGrid(I);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Q.intersectsSprite(I)){L&&Ct.setFromMatrixPosition(I.matrixWorld).applyMatrix4(_t);let pt=wt.update(I),Mt=I.material;Mt.visible&&w.push(I,pt,Mt,vt,Ct.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Q.intersectsObject(I))){let pt=wt.update(I),Mt=I.material;if(L&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ct.copy(I.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ct.copy(pt.boundingSphere.center)),Ct.applyMatrix4(I.matrixWorld).applyMatrix4(_t)),Array.isArray(Mt)){let zt=pt.groups;for(let Pt=0,Qt=zt.length;Pt<Qt;Pt++){let Vt=zt[Pt],Ht=Mt[Vt.materialIndex];Ht&&Ht.visible&&w.push(I,pt,Ht,vt,Ct.z,Vt)}}else Mt.visible&&w.push(I,pt,Mt,vt,Ct.z,null)}}let st=I.children;for(let pt=0,Mt=st.length;pt<Mt;pt++)Qn(st[pt],et,vt,L)}function yi(I,et,vt,L){let{opaque:B,transmissive:st,transparent:pt}=I;M.setupLightsView(vt),z===!0&&ht.setGlobalState(A.clippingPlanes,vt),L&&E.viewport(ct.copy(L)),B.length>0&&Bn(B,et,vt),st.length>0&&Bn(st,et,vt),pt.length>0&&Bn(pt,et,vt),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function ti(I,et,vt,L){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[L.id]===void 0){let Ht=Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[L.id]=new Li(1,1,{generateMipmaps:!0,type:Ht?Ds:wi,minFilter:Nr,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let st=M.state.transmissionRenderTarget[L.id],pt=L.viewport||ct;st.setSize(pt.z*A.transmissionResolutionScale,pt.w*A.transmissionResolutionScale);let Mt=A.getRenderTarget(),zt=A.getActiveCubeFace(),Pt=A.getActiveMipmapLevel();A.setRenderTarget(st),A.getClearColor(ee),j=A.getClearAlpha(),j<1&&A.setClearColor(16777215,.5),A.clear(),At&&Xt.render(vt);let Qt=A.toneMapping;A.toneMapping=fs;let Vt=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),M.setupLightsView(L),z===!0&&ht.setGlobalState(A.clippingPlanes,L),Bn(I,vt,L),ut.updateMultisampleRenderTarget(st),ut.updateRenderTargetMipmap(st),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let ue=0,Le=et.length;ue<Le;ue++){let Ie=et[ue],{object:Ae,geometry:He,material:le,group:On}=Ie;if(le.side===_e&&Ae.layers.test(L.layers)){let Ce=le.side;le.side=Jn,le.needsUpdate=!0,li(Ae,vt,L,He,le,On),le.side=Ce,le.needsUpdate=!0,Ht=!0}}Ht===!0&&(ut.updateMultisampleRenderTarget(st),ut.updateRenderTargetMipmap(st))}A.setRenderTarget(Mt,zt,Pt),A.setClearColor(ee,j),Vt!==void 0&&(L.viewport=Vt),A.toneMapping=Qt}function Bn(I,et,vt){let L=et.isScene===!0?et.overrideMaterial:null;for(let B=0,st=I.length;B<st;B++){let pt=I[B],{object:Mt,geometry:zt,group:Pt}=pt,Qt=pt.material;Qt.allowOverride===!0&&L!==null&&(Qt=L),Mt.layers.test(vt.layers)&&li(Mt,et,vt,zt,Qt,Pt)}}function li(I,et,vt,L,B,st){I.onBeforeRender(A,et,vt,L,B,st),I.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),B.onBeforeRender(A,et,vt,L,I,st),B.transparent===!0&&B.side===_e&&B.forceSinglePass===!1?(B.side=Jn,B.needsUpdate=!0,A.renderBufferDirect(vt,et,L,B,I,st),B.side=Ii,B.needsUpdate=!0,A.renderBufferDirect(vt,et,L,B,I,st),B.side=_e):A.renderBufferDirect(vt,et,L,B,I,st),I.onAfterRender(A,et,vt,L,B,st)}function mr(I,et,vt){et.isScene!==!0&&(et=at);let L=it.get(I),B=M.state.lights,st=M.state.shadowsArray,pt=B.state.version,Mt=kt.getParameters(I,B.state,st,et,vt,M.state.lightProbeGridArray),zt=kt.getProgramCacheKey(Mt),Pt=L.programs;L.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?et.environment:null,L.fog=et.fog;let Qt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;L.envMap=Gt.get(I.envMap||L.environment,Qt),L.envMapRotation=L.environment!==null&&I.envMap===null?et.environmentRotation:I.envMapRotation,Pt===void 0&&(I.addEventListener("dispose",X),Pt=new Map,L.programs=Pt);let Vt=Pt.get(zt);if(Vt!==void 0){if(L.currentProgram===Vt&&L.lightsStateVersion===pt)return Ws(I,Mt),Vt}else Mt.uniforms=kt.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,vt,Mt),I.onBeforeCompile(Mt,A),Vt=kt.acquireProgram(Mt,zt),Pt.set(zt,Vt),L.uniforms=Mt.uniforms;let Ht=L.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ht.clippingPlanes=ht.uniform),Ws(I,Mt),L.needsLights=Kc(I),L.lightsStateVersion=pt,L.needsLights&&(Ht.ambientLightColor.value=B.state.ambient,Ht.lightProbe.value=B.state.probe,Ht.directionalLights.value=B.state.directional,Ht.directionalLightShadows.value=B.state.directionalShadow,Ht.spotLights.value=B.state.spot,Ht.spotLightShadows.value=B.state.spotShadow,Ht.rectAreaLights.value=B.state.rectArea,Ht.ltc_1.value=B.state.rectAreaLTC1,Ht.ltc_2.value=B.state.rectAreaLTC2,Ht.pointLights.value=B.state.point,Ht.pointLightShadows.value=B.state.pointShadow,Ht.hemisphereLights.value=B.state.hemi,Ht.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ht.spotLightMatrix.value=B.state.spotLightMatrix,Ht.spotLightMap.value=B.state.spotLightMap,Ht.pointShadowMatrix.value=B.state.pointShadowMatrix),L.lightProbeGrid=M.state.lightProbeGridArray.length>0,L.currentProgram=Vt,L.uniformsList=null,Vt}function Hs(I){if(I.uniformsList===null){let et=I.currentProgram.getUniforms();I.uniformsList=sa.seqWithValue(et.seq,I.uniforms)}return I.uniformsList}function Ws(I,et){let vt=it.get(I);vt.outputColorSpace=et.outputColorSpace,vt.batching=et.batching,vt.batchingColor=et.batchingColor,vt.instancing=et.instancing,vt.instancingColor=et.instancingColor,vt.instancingMorph=et.instancingMorph,vt.skinning=et.skinning,vt.morphTargets=et.morphTargets,vt.morphNormals=et.morphNormals,vt.morphColors=et.morphColors,vt.morphTargetsCount=et.morphTargetsCount,vt.numClippingPlanes=et.numClippingPlanes,vt.numIntersection=et.numClipIntersection,vt.vertexAlphas=et.vertexAlphas,vt.vertexTangents=et.vertexTangents,vt.toneMapping=et.toneMapping}function Hi(I,et){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;v.setFromMatrixPosition(et.matrixWorld);for(let vt=0,L=I.length;vt<L;vt++){let B=I[vt];if(B.texture!==null&&B.boundingBox.containsPoint(v))return B}return null}function gr(I,et,vt,L,B){et.isScene!==!0&&(et=at),ut.resetTextureUnits();let st=et.fog,pt=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?et.environment:null,Mt=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Be.workingColorSpace,zt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,Pt=Gt.get(L.envMap||pt,zt),Qt=L.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,Vt=!!vt.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),Ht=!!vt.morphAttributes.position,ue=!!vt.morphAttributes.normal,Le=!!vt.morphAttributes.color,Ie=fs;L.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ie=A.toneMapping);let Ae=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,He=Ae!==void 0?Ae.length:0,le=it.get(L),On=M.state.lights;if(z===!0&&(Z===!0||I!==gt)){let je=I===gt&&L.id===ot;ht.setState(L,I,je)}let Ce=!1;L.version===le.__version?(le.needsLights&&le.lightsStateVersion!==On.state.version||le.outputColorSpace!==Mt||B.isBatchedMesh&&le.batching===!1||!B.isBatchedMesh&&le.batching===!0||B.isBatchedMesh&&le.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&le.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&le.instancing===!1||!B.isInstancedMesh&&le.instancing===!0||B.isSkinnedMesh&&le.skinning===!1||!B.isSkinnedMesh&&le.skinning===!0||B.isInstancedMesh&&le.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&le.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&le.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&le.instancingMorph===!1&&B.morphTexture!==null||le.envMap!==Pt||L.fog===!0&&le.fog!==st||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==ht.numPlanes||le.numIntersection!==ht.numIntersection)||le.vertexAlphas!==Qt||le.vertexTangents!==Vt||le.morphTargets!==Ht||le.morphNormals!==ue||le.morphColors!==Le||le.toneMapping!==Ie||le.morphTargetsCount!==He||!!le.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Ce=!0):(Ce=!0,le.__version=L.version);let Pn=le.currentProgram;Ce===!0&&(Pn=mr(L,et,B),R&&L.isNodeMaterial&&R.onUpdateProgram(L,Pn,le));let _i=!1,vs=!1,xr=!1,Je=Pn.getUniforms(),xn=le.uniforms;if(E.useProgram(Pn.program)&&(_i=!0,vs=!0,xr=!0),L.id!==ot&&(ot=L.id,vs=!0),le.needsLights){let je=Hi(M.state.lightProbeGridArray,B);le.lightProbeGrid!==je&&(le.lightProbeGrid=je,vs=!0)}if(_i||gt!==I){E.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Je.setValue(V,"projectionMatrix",I.projectionMatrix),Je.setValue(V,"viewMatrix",I.matrixWorldInverse);let bs=Je.map.cameraPosition;bs!==void 0&&bs.setValue(V,mt.setFromMatrixPosition(I.matrixWorld)),P.logarithmicDepthBuffer&&Je.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&Je.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),gt!==I&&(gt=I,vs=!0,xr=!0)}if(le.needsLights&&(On.state.directionalShadowMap.length>0&&Je.setValue(V,"directionalShadowMap",On.state.directionalShadowMap,ut),On.state.spotShadowMap.length>0&&Je.setValue(V,"spotShadowMap",On.state.spotShadowMap,ut),On.state.pointShadowMap.length>0&&Je.setValue(V,"pointShadowMap",On.state.pointShadowMap,ut)),B.isSkinnedMesh){Je.setOptional(V,B,"bindMatrix"),Je.setOptional(V,B,"bindMatrixInverse");let je=B.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Je.setValue(V,"boneTexture",je.boneTexture,ut))}B.isBatchedMesh&&(Je.setOptional(V,B,"batchingTexture"),Je.setValue(V,"batchingTexture",B._matricesTexture,ut),Je.setOptional(V,B,"batchingIdTexture"),Je.setValue(V,"batchingIdTexture",B._indirectTexture,ut),Je.setOptional(V,B,"batchingColorTexture"),B._colorsTexture!==null&&Je.setValue(V,"batchingColorTexture",B._colorsTexture,ut));let Ms=vt.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&q.update(B,vt,Pn),(vs||le.receiveShadow!==B.receiveShadow)&&(le.receiveShadow=B.receiveShadow,Je.setValue(V,"receiveShadow",B.receiveShadow)),(L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial)&&L.envMap===null&&et.environment!==null&&(xn.envMapIntensity.value=et.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=Py()),vs){if(Je.setValue(V,"toneMappingExposure",A.toneMappingExposure),le.needsLights&&_a(xn,xr),st&&L.fog===!0&&fe.refreshFogUniforms(xn,st),fe.refreshMaterialUniforms(xn,L,$,tt,M.state.transmissionRenderTarget[I.id]),le.needsLights&&le.lightProbeGrid){let je=le.lightProbeGrid;xn.probesSH.value=je.texture,xn.probesMin.value.copy(je.boundingBox.min),xn.probesMax.value.copy(je.boundingBox.max),xn.probesResolution.value.copy(je.resolution)}sa.upload(V,Hs(le),xn,ut)}if(L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(sa.upload(V,Hs(le),xn,ut),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&Je.setValue(V,"center",B.center),Je.setValue(V,"modelViewMatrix",B.modelViewMatrix),Je.setValue(V,"normalMatrix",B.normalMatrix),Je.setValue(V,"modelMatrix",B.matrixWorld),L.uniformsGroups!==void 0){let je=L.uniformsGroups;for(let bs=0,yr=je.length;bs<yr;bs++){let jc=je[bs];Et.update(jc,Pn),Et.bind(jc,Pn)}}return Pn}function _a(I,et){I.ambientLightColor.needsUpdate=et,I.lightProbe.needsUpdate=et,I.directionalLights.needsUpdate=et,I.directionalLightShadows.needsUpdate=et,I.pointLights.needsUpdate=et,I.pointLightShadows.needsUpdate=et,I.spotLights.needsUpdate=et,I.spotLightShadows.needsUpdate=et,I.rectAreaLights.needsUpdate=et,I.hemisphereLights.needsUpdate=et}function Kc(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(I,et,vt){let L=it.get(I);L.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),it.get(I.texture).__webglTexture=et,it.get(I.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:vt,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,et){let vt=it.get(I);vt.__webglFramebuffer=et,vt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(I,et=0,vt=0){J=I,k=et,F=vt;let L=null,B=!1,st=!1;if(I){let Mt=it.get(I);if(Mt.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(V.FRAMEBUFFER,Mt.__webglFramebuffer),ct.copy(I.viewport),Tt.copy(I.scissor),Dt=I.scissorTest,E.viewport(ct),E.scissor(Tt),E.setScissorTest(Dt),ot=-1;return}else if(Mt.__webglFramebuffer===void 0)ut.setupRenderTarget(I);else if(Mt.__hasExternalTextures)ut.rebindTextures(I,it.get(I.texture).__webglTexture,it.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Qt=I.depthTexture;if(Mt.__boundDepthTexture!==Qt){if(Qt!==null&&it.has(Qt)&&(I.width!==Qt.image.width||I.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(I)}}let zt=I.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(st=!0);let Pt=it.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Pt[et])?L=Pt[et][vt]:L=Pt[et],B=!0):I.samples>0&&ut.useMultisampledRTT(I)===!1?L=it.get(I).__webglMultisampledFramebuffer:Array.isArray(Pt)?L=Pt[vt]:L=Pt,ct.copy(I.viewport),Tt.copy(I.scissor),Dt=I.scissorTest}else ct.copy(Ut).multiplyScalar($).floor(),Tt.copy(Y).multiplyScalar($).floor(),Dt=rt;if(vt!==0&&(L=D),E.bindFramebuffer(V.FRAMEBUFFER,L)&&E.drawBuffers(I,L),E.viewport(ct),E.scissor(Tt),E.setScissorTest(Dt),B){let Mt=it.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt.__webglTexture,vt)}else if(st){let Mt=et;for(let zt=0;zt<I.textures.length;zt++){let Pt=it.get(I.textures[zt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+zt,Pt.__webglTexture,vt,Mt)}}else if(I!==null&&vt!==0){let Mt=it.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mt.__webglTexture,vt)}ot=-1},this.readRenderTargetPixels=function(I,et,vt,L,B,st,pt,Mt=0){if(!(I&&I.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=it.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&pt!==void 0&&(zt=zt[pt]),zt){E.bindFramebuffer(V.FRAMEBUFFER,zt);try{let Pt=I.textures[Mt],Qt=Pt.format,Vt=Pt.type;if(I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Mt),!P.textureFormatReadable(Qt)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!P.textureTypeReadable(Vt)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=I.width-L&&vt>=0&&vt<=I.height-B&&V.readPixels(et,vt,L,B,Ft.convert(Qt),Ft.convert(Vt),st)}finally{let Pt=J!==null?it.get(J).__webglFramebuffer:null;E.bindFramebuffer(V.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(I,et,vt,L,B,st,pt,Mt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=it.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&pt!==void 0&&(zt=zt[pt]),zt)if(et>=0&&et<=I.width-L&&vt>=0&&vt<=I.height-B){E.bindFramebuffer(V.FRAMEBUFFER,zt);let Pt=I.textures[Mt],Qt=Pt.format,Vt=Pt.type;if(I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Mt),!P.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ht),V.bufferData(V.PIXEL_PACK_BUFFER,st.byteLength,V.STREAM_READ),V.readPixels(et,vt,L,B,Ft.convert(Qt),Ft.convert(Vt),0);let ue=J!==null?it.get(J).__webglFramebuffer:null;E.bindFramebuffer(V.FRAMEBUFFER,ue);let Le=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await lp(V,Le,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ht),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,st),V.deleteBuffer(Ht),V.deleteSync(Le),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,et=null,vt=0){let L=Math.pow(2,-vt),B=Math.floor(I.image.width*L),st=Math.floor(I.image.height*L),pt=et!==null?et.x:0,Mt=et!==null?et.y:0;ut.setTexture2D(I,0),V.copyTexSubImage2D(V.TEXTURE_2D,vt,0,0,pt,Mt,B,st),E.unbindTexture()},this.copyTextureToTexture=function(I,et,vt=null,L=null,B=0,st=0){let pt,Mt,zt,Pt,Qt,Vt,Ht,ue,Le,Ie=I.isCompressedTexture?I.mipmaps[st]:I.image;if(vt!==null)pt=vt.max.x-vt.min.x,Mt=vt.max.y-vt.min.y,zt=vt.isBox3?vt.max.z-vt.min.z:1,Pt=vt.min.x,Qt=vt.min.y,Vt=vt.isBox3?vt.min.z:0;else{let xn=Math.pow(2,-B);pt=Math.floor(Ie.width*xn),Mt=Math.floor(Ie.height*xn),I.isDataArrayTexture?zt=Ie.depth:I.isData3DTexture?zt=Math.floor(Ie.depth*xn):zt=1,Pt=0,Qt=0,Vt=0}L!==null?(Ht=L.x,ue=L.y,Le=L.z):(Ht=0,ue=0,Le=0);let Ae=Ft.convert(et.format),He=Ft.convert(et.type),le;et.isData3DTexture?(ut.setTexture3D(et,0),le=V.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(ut.setTexture2DArray(et,0),le=V.TEXTURE_2D_ARRAY):(ut.setTexture2D(et,0),le=V.TEXTURE_2D),E.activeTexture(V.TEXTURE0),E.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,et.flipY),E.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),E.pixelStorei(V.UNPACK_ALIGNMENT,et.unpackAlignment);let On=E.getParameter(V.UNPACK_ROW_LENGTH),Ce=E.getParameter(V.UNPACK_IMAGE_HEIGHT),Pn=E.getParameter(V.UNPACK_SKIP_PIXELS),_i=E.getParameter(V.UNPACK_SKIP_ROWS),vs=E.getParameter(V.UNPACK_SKIP_IMAGES);E.pixelStorei(V.UNPACK_ROW_LENGTH,Ie.width),E.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ie.height),E.pixelStorei(V.UNPACK_SKIP_PIXELS,Pt),E.pixelStorei(V.UNPACK_SKIP_ROWS,Qt),E.pixelStorei(V.UNPACK_SKIP_IMAGES,Vt);let xr=I.isDataArrayTexture||I.isData3DTexture,Je=et.isDataArrayTexture||et.isData3DTexture;if(I.isDepthTexture){let xn=it.get(I),Ms=it.get(et),je=it.get(xn.__renderTarget),bs=it.get(Ms.__renderTarget);E.bindFramebuffer(V.READ_FRAMEBUFFER,je.__webglFramebuffer),E.bindFramebuffer(V.DRAW_FRAMEBUFFER,bs.__webglFramebuffer);for(let yr=0;yr<zt;yr++)xr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,it.get(I).__webglTexture,B,Vt+yr),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,it.get(et).__webglTexture,st,Le+yr)),V.blitFramebuffer(Pt,Qt,pt,Mt,Ht,ue,pt,Mt,V.DEPTH_BUFFER_BIT,V.NEAREST);E.bindFramebuffer(V.READ_FRAMEBUFFER,null),E.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(B!==0||I.isRenderTargetTexture||it.has(I)){let xn=it.get(I),Ms=it.get(et);E.bindFramebuffer(V.READ_FRAMEBUFFER,O),E.bindFramebuffer(V.DRAW_FRAMEBUFFER,U);for(let je=0;je<zt;je++)xr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xn.__webglTexture,B,Vt+je):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xn.__webglTexture,B),Je?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ms.__webglTexture,st,Le+je):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ms.__webglTexture,st),B!==0?V.blitFramebuffer(Pt,Qt,pt,Mt,Ht,ue,pt,Mt,V.COLOR_BUFFER_BIT,V.NEAREST):Je?V.copyTexSubImage3D(le,st,Ht,ue,Le+je,Pt,Qt,pt,Mt):V.copyTexSubImage2D(le,st,Ht,ue,Pt,Qt,pt,Mt);E.bindFramebuffer(V.READ_FRAMEBUFFER,null),E.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Je?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(le,st,Ht,ue,Le,pt,Mt,zt,Ae,He,Ie.data):et.isCompressedArrayTexture?V.compressedTexSubImage3D(le,st,Ht,ue,Le,pt,Mt,zt,Ae,Ie.data):V.texSubImage3D(le,st,Ht,ue,Le,pt,Mt,zt,Ae,He,Ie):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,st,Ht,ue,pt,Mt,Ae,He,Ie.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,st,Ht,ue,Ie.width,Ie.height,Ae,Ie.data):V.texSubImage2D(V.TEXTURE_2D,st,Ht,ue,pt,Mt,Ae,He,Ie);E.pixelStorei(V.UNPACK_ROW_LENGTH,On),E.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ce),E.pixelStorei(V.UNPACK_SKIP_PIXELS,Pn),E.pixelStorei(V.UNPACK_SKIP_ROWS,_i),E.pixelStorei(V.UNPACK_SKIP_IMAGES,vs),st===0&&et.generateMipmaps&&V.generateMipmap(le),E.unbindTexture()},this.initRenderTarget=function(I){it.get(I).__webglFramebuffer===void 0&&ut.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ut.setTextureCube(I,0):I.isData3DTexture?ut.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ut.setTexture2DArray(I,0):ut.setTexture2D(I,0),E.unbindTexture()},this.resetState=function(){k=0,F=0,J=null,E.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return as}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var of=(i,t,e)=>Math.min(e,Math.max(t,i)),gn={x:.92,z:1.84},pd={x:-6.13,z:2.75},Fn={x:2.58,z:.66},ds={x:.28,y:2.24,z:.2},Jp=()=>({x:-1.23,z:2.26,yaw:-.074,heading:Math.PI/2}),Bs=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Tc=i=>Bs(i,gn)<.013,hn=i=>Math.atan2(Math.sin(i),Math.cos(i)),af=(i,t)=>({x:of(i,-6.13,4.69),z:of(t,.39,5.16)}),$p={front:-1.18,back:6.68,edge:6.91},Kp=.202,jp=43;function Qp(i,t,e,n){let s=Math.cos(i.yaw),r=Math.sin(i.yaw),o=n/Math.hypot(t,e),a=i.x+o*(t*s-e*r),c=i.z-o*(t*r+e*s),h=af(a,c);return a!==h.x&&Math.abs(c-i.z)<n*.35&&(h.z=i.z),c!==h.z&&Math.abs(a-i.x)<n*.35&&(h.x=i.x),h}var oo=(i,t)=>Math.atan2(t.x-i.x,i.z-t.z);function t1(i){let t=Math.round(hn(i.heading+i.yaw)/(Math.PI/4));return{direction:Math.abs(t),side:t<0&&t>-4?-1:1}}function md({x:i,z:t,yaw:e}){let n=Math.sin(e),s=Math.cos(e),r=.48*i+.24,o=.48*(t-gn.z)+.06,a=of(5.48-r*n-o*s,4.97,5.63),c=of(r*s-o*n,-1.52,1.52);return{x:i+a*n-c*s,y:2.47,z:t+a*s+c*n}}var cf=1.62,rr=.55,Zp=md({...gn,yaw:rr}),gd=Object.fromEntries(Object.keys(ds).map(i=>[i,Zp[i]+(ds[i]-Zp[i])*cf]));function e1(i,t,e){let n=hn(i.yaw+t);if(e||!Tc(i))return{yaw:n,rang:!1};let s=hn(rr-i.yaw)*Math.sign(t),o=(s<0?s+2*Math.PI:s)<=Math.abs(t)||Math.abs(hn(rr-n))<.046;return{yaw:o?rr:n,rang:o}}function xd(i){return i.found&&!i.read?"print":Bs(i,Fn)<1.12?"kitty":Bs(i,pd)<1.71?"door":i.won&&!i.found?"kitty":i.centered||Bs(i,ds)<1?"sun":i.found?"print":"tile"}function yd(i){let t=Math.sin(i)<-.45?-1:1,e=Fn.x-t*.59*Math.cos(i),n=Fn.z+t*.59*Math.sin(i);return{x:e,z:n,side:t}}function n1(i,t,e){let n=t.x-i.x,s=t.z-i.z,r=Math.hypot(n,s);return r<=e?{...t,arrived:!0}:{x:i.x+e*n/r,z:i.z+e*s/r,arrived:!1}}function ao(i){let t=i.domElement,e=Math.round(Math.min(3456,Math.max(1672,t.clientWidth*window.devicePixelRatio)));t.width!==e&&i.setSize(e,Math.round(e*941/1672),!1)}function i1({width:i,height:t}){let e=i/(Math.PI/2+.19);return{x:e/i,y:e/t}}var s1={day:"marina",night:"indigo",town:"campanile",lamps:"campanilenight",port:"porto",boats:"portonight",grove:"limonaia",villa:"limonaianight",cape:"headland",trees:"cypress"},lf=Object.values(s1);function hf(i,t,e=!1){let n={late:{value:0},dusk:{value:0},time:{value:0}};for(let[r,o]of Object.entries(s1))n[r]={value:t(o)};n.scale={value:i1(n.day.value.image)};let s=i(new ne(2,2),new bn({uniforms:n,depthWrite:!1,defines:e?{LOGGIA:1}:{},vertexShader:`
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
      }`,fragmentShader:Iy}),0,0,0);return s.frustumCulled=!1,s.renderOrder=-5,s}var Iy=`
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
  }`;var ff=["nina","stroll","amble","skip","stride","marching","backswing","descent"];function oa(i){let t=(d,l,p,b,m,y,_,x)=>({sheet:d,x:l,y:p,w:b,h:m,px:y,py:_,size:1.48/x}),e=[[314,483],[769,484],[1218,484],[324,998],[778,997],[1192,996]].map(([d,l],p)=>{let b=p%3*512,m=p<3?0:512;return t("nina",b,m,512,512,d-b,l-m,p<3?468:479)}),n=(d,l,p,b,m)=>b.map((y,_)=>{let x=Math.floor(_*443.5);return t(d,x,l,443,443,y-x,m[_]-l,p)}),s=[n("stroll",0,395,[260,683,1104,1529],[411,410,410,410]),n("amble",0,409,[238,673,1113,1559],[433,428,429,427]),n("skip",0,414,[246,691,1125,1582],[430,430,429,429]),n("amble",444,404,[247,682,1128,1551],[861,865,857,865]),n("stroll",444,402,[257,678,1099,1524],[861,861,861,861])],[r,,o,a]=n("skip",444,415,[261,668,1061,1507],[868,868,831,833]),c=n("stride",0,394,[237,686,1124,1580],[427,402,421,394]),h=n("stride",444,394,[216,684,1131,1572],[856,854,854,868]),u=(d,l,p)=>{let b=d%3*512,m=d<3?0:512;return t("backswing",b,m,512,512,l-b,p-m,483)},f=(d,l)=>{let p=Math.floor(d*443.5);return t("marching",p,0,443,887,l-p,830,791)};s[0][2]=f(2,1148),s[0][3]=f(3,1587),s[4][2]=f(0,262),s[4][3]=f(1,712),s[1][2]=u(2,1270,506),s[2][2]=u(0,276,498),s[2][3]=u(3,283,1009),s[3][2]=u(5,1254,1008),c[2]=u(1,767,506),h[2]=t("descent",0,0,887,887,365,861,884),h[3]=t("descent",887,0,887,887,346,881,884);for(let d of[...e,...s.flat(),r,o,a,...c,...h])d.map=i(d.sheet,[d.x,d.y,d.w,d.h]);return(d,l,p,b,m=!1)=>{let{direction:y,side:_}=t1({...l,yaw:b}),x=l.slope&&y===2?l.slope>0?c:h:s[y],v=l.walking?x[Math.floor(l.distance/.238)%4]:e[y],w=v;l.tentative?w=e[5]:(l.lookingUp||l.centered&&y===2&&!l.walking)&&(w=r),m&&(w=l.stroke===0?o:a);let M=m?l.petSide:_,S=(w.w/2-w.px)*M*w.size;return d.material.map=w.map,d.scale.set(w.w*w.size*M,w.h*w.size,1),d.position.set(l.x+S*Math.cos(b),p+(w.py-w.h/2)*w.size+.009,l.z-S*Math.sin(b)),d.rotation.y=b,l.walking&&y===2&&v===w&&!l.slope&&(w===x[0]||w===x[2])}}function ui(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new cn,h=0;for(let u=0;u<i.length;++u){let f=i[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in f.attributes){if(!n.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(f.attributes[l]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in f.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(f.morphAttributes[l])}if(t){let l;if(e)l=f.index.count;else if(f.attributes.position!==void 0)l=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,u),h+=l}}if(e){let u=0,f=[];for(let d=0;d<i.length;++d){let l=i[d].index;for(let p=0;p<l.count;++p)f.push(l.getX(p)+u);u+=i[d].attributes.position.count}c.setIndex(f)}for(let u in r){let f=r1(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let l=[];for(let b=0;b<o[u].length;++b)l.push(o[u][b][d]);let p=r1(l);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function r1(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new An(o,e,n),c=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let f=c/e;for(let d=0,l=u.count;d<l;d++)for(let p=0;p<e;p++){let b=u.getComponent(d,p);a.setComponent(d+f,p,b)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function o1(i){let t=new ne(8.21,4.95,180,120),e=t.attributes.position,n=t.attributes.uv;for(let s=0;s<e.count;s++){let r=Math.abs(n.getX(s)*720-360),o=(1-n.getY(s))*480,a=0;if(i){let c=Math.hypot(r,Math.min(o-172,0));c<110&&(a=-.09),c>=110&&c<145&&(a=.14),r>=102&&r<=152&&(o>=162&&o<=178||o>=429)&&(a=.19),r>238&&r<337&&o>=253&&o<=267&&(a=.15),r>175&&r<225&&o>121&&o<180&&(a=.2);let h=Math.abs(r-192)/40;h<1&&o>368&&(a=.37*Math.sqrt(1-h*h))}else for(let c of[0,230]){let h=Math.abs(r-c);h<65&&o>357&&o<375&&(a=.22),o>175&&o<357&&((c&&r>176&&r<288||!c&&h<55)&&(a=-.07),(c&&r>243&&r<288||!c&&h>55&&h<90)&&(a=.14))}e.setZ(s,a)}return t.computeVertexNormals(),t}function a1(i){let t=i===1,e=t?[[.117,0],[.138,.02],[.131,.037],[.19,.115],[.202,.205],[.185,.265],[.146,.29],[.159,.329],[.124,.332],[.117,.29],[0,.28]]:[[.143,0],[.172,.026],[.17,.056],[.253,.166],[.26,.277],[.183,.376],[.202,.405],[.145,.411],[.133,.337],[0,.327]],n=new Un(e.map(p=>new It(...p)),28),s=n.attributes.position,r=n.attributes.uv,o=t?.329:.405;for(let p=0;p<s.count;p++)r.setY(p,Math.min(1,s.getY(p)/o));let a=[];for(let[p,b,m,y]of[[o,t?.154:.194,.012,i===2?2443128:14055491],[o-.025,t?.15:.188,.005,16036704],[.025,t?.137:.17,.009,i===2?2312077:12082226]])a.push(ps(new oe(b,m,6,28).rotateX(Math.PI/2).translate(0,p,0),y));let c=new jt(t?.115:.14,.11,.016,24).translate(0,o-.036,0);a.push(ps(c,4796204));let h=[];for(let p=0;p<4;p++){let b=new ne(t?.78:.89,t?.526:.53,8,5),m=b.attributes.position;for(let y=0;y<m.count;y++){let _=m.getX(y),x=m.getY(y);m.setZ(y,.27-_*_*.94-x*x*1.41)}b.rotateY(p*Math.PI/2+.21).translate(0,t?.738:.608,0),h.push(b)}h.push(new ne(.68,.57).rotateX(-Math.PI/2).translate(0,t?.79:.666,0));let u=ui(a),f=u.attributes.uv;for(let p=0;p<f.count;p++)f.setXY(p,(1272+f.getX(p)*21)/1536,1-(300+f.getY(p)*13)/1024);let d=[u],l;if(t){let p=new ri(new si([[0,.267,0],[.007,.37,-.009],[-.025,.443,-.006],[-.016,.527,.004],[0,.58,.009]].map(_=>new W(..._))),14,.029,10),b=new jt(.014,.027,.24,9).rotateZ(-.68).translate(.071,.481,0),m=new jt(.01,.021,.205,8).rotateZ(.82).translate(-.094,.505,.01);for(let _ of[p,b,m]){let x=_.attributes.uv;for(let v=0;v<x.count;v++){let w=x.getX(v),M=x.getY(v),S=_===p?M:w,g=_===p?w:M;x.setXY(v,(752+S*14)/1536,1-(277+g*42)/1024)}d.push(ps(_,16774351))}let y=[];for(let _=0;_<5;_++){let x=new ne(.168,.151).rotateX(-.42);x.translate(0,.339,.147).rotateY(_*1.256),y.push(x)}l=ui(y)}return{pot:n,trim:ui(d),crown:ui(h),sprouts:l}}function c1(i,t){let e=document.createElement("canvas"),n=e.width=160,s=e.height=320,r=e.getContext("2d");r.drawImage(i,0,0,n,s);let o=r.getImageData(0,0,n,s).data,a=(d,l)=>d<n&&l<s&&o[(d+l*n)*4+3]>110,c=[],h=.66/n;function u(d,l,p,b){c.push(d,l,0,p,b,0,p,b,-t,d,l,0,p,b,-t,d,l,-t)}for(let d=0;d<=s;d++)for(let l=0;l<=n;l++){let p=l*h-.33,b=.66-d*h,m=a(l,d);m!==(l>0&&a(l-1,d))&&u(p,b,p,b-h),m!==(d>0&&a(l,d-1))&&u(p,b,p+h,b)}let f=new cn;return f.setAttribute("position",new Ee(c,3)),f.computeVertexNormals(),f}function aa(i,t=0){let{position:e,normal:n,uv:s}=i.attributes;for(let r=0;r<e.count;r++){let o=e.getX(r),a=e.getY(r),c=e.getZ(r),h=Math.abs(n.getZ(r))>.72;s.setXY(r,(h?o:c)/1.17+t,(h?a:a*n.getX(r)-o*n.getY(r))/1.17+.35*t)}return i}function ps(i,t){let{position:e}=i.attributes,n=new Float32Array(e.count*3),s=new re(t);for(let r=0;r<e.count;r++)s.toArray(n,r*3);return i.setAttribute("color",new An(n,3)),i}function l1(){let i=[];function n(h,u,f,d,l,p=6){let b=new jt(h,u,f,p).translate(0,d,0);i.push(ps(b,l))}n(.042,.165,.087,.213,2437697),n(.162,.164,.022,.16,16168540),n(.158,.145,.017,.14,2437697),n(.112,.132,.016,-.137,16168540),n(.132,.082,.052,-.17,2437697),n(.065,.041,.038,-.21,16168540);for(let[h,u,f]of[[.262,.033,16168540],[.288,.022,2437697],[-.239,.031,2437697],[-.266,.015,16168540]])i.push(ps(new Ve(u,12,8).translate(0,h,0),f));for(let h=0;h<6;h++){let u=h*Math.PI/3,f=new jt(.012,.009,.28,7).rotateX(.14).translate(0,0,.126).rotateY(u);i.push(ps(f,2437697)),i.push(ps(new Ve(.016,8,5).translate(0,.16,.167).rotateY(u),16168540))}for(let h of[[[0,.284],[.024,.36],[.134,.37],[.296,.24],[.312,.21]],[[.312,-.285],[.312,.32]],[[.315,.19],[.241,.035],[.187,.019],[.16,.072],[.193,.097],[.202,.076]],[[.31,.13],[.298,-.123],[.197,-.25],[.09,-.233],[.078,-.181],[.106,-.175]]]){let u=new si(h.map(([f,d])=>new W(0,d,-f)));i.push(ps(new ri(u,22,.012,6,!1),2437697))}let s=new jt(.143,.104,.27,6,1,!0),r=s.attributes.uv;for(let h=0;h<r.count;h++)r.setX(h,6*r.getX(h));let o=document.createElement("canvas");o.width=64,o.height=128;let a=o.getContext("2d"),c=a.createRadialGradient(31,72,3,31,67,75);for(let[h,u]of[[0,"#fffde6"],[.17,"#fff0b3"],[.43,"#ffd679"],[.72,"#ee933b"],[1,"#853c20"]])c.addColorStop(h,u);return a.fillStyle=c,a.fillRect(0,0,64,128),a.fillStyle="#fffbea88",a.fillRect(6,11,4,89),a.fillRect(11,14,17,3),a.fillStyle="#84401366",a.fillRect(55,0,9,128),{frame:ui(i),glass:s,panel:o}}function _d(i){let t=[],e=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296;function n(h,u,f,d,l,p=16777215){let b=h.attributes.uv;for(let m=0;m<b.count;m++)b.setXY(m,(u+b.getX(m)*d)/1254,1-(f+(1-b.getY(m))*l)/1254);return ps(h,p)}let s=new si([[0,0,0],[.38,-.065,.1],[.83,-.17,.035],[1.29,-.135,.15],[1.73,-.33,.23],[2.02,-.49,.21]].map(h=>new W(...h)));t.push(n(new ri(s,28,.021,7),1025,747,28,22,8409131));let r=new ne(1,1,2,6),o=r.attributes.position;for(let h=0;h<o.count;h++){let u=o.getX(h),f=o.getY(h)+.5,d=Math.sin(f*Math.PI);o.setXYZ(h,.43*u*d+.06*f*f,-.31*f*f-Math.abs(u)*d*.15,f)}r.computeVertexNormals();let a=new Un([[0,-.107],[.018,-.1],[.024,-.085],[.052,-.065],[.07,-.024],[.069,.018],[.055,.049],[.023,.074],[0,.081]].map(h=>new It(...h)),14),c=[16771218,16773070,10078390,16772260,16771682,12049021];for(let h=0;h<24;h++){let u=s.getPoint((h+.4)/24),f=h*2.4,d=new W(.083+.064*e(),.11*Math.cos(f)-.084,.21*Math.sin(f)).add(u),l=new Zo(u,d);t.push(n(new ri(l,1,.007,5),1025,747,28,22,9468198));for(let p=0;p<5;p++){let b=.15+e()*.16,m=r.clone().scale(b,b,b);m.rotateZ(e()-.5).rotateX(e()-.54).rotateY(f+1.27*p),m.translate(d.x,d.y,d.z);let y=n(m,109,222,29,76,c[Math.floor(e()*c.length)]),_=y.attributes.color;for(let x=1;x<_.count;x+=3)_.setXYZ(x,_.getX(x)*1.36,_.getY(x)*1.2,_.getZ(x)*1.09);t.push(y)}if(h%6===2)t.push(n(a.clone().rotateZ(e()*.8-.4).translate(d.x,d.y-.069,d.z),319,442,49,65));else if(h%4===0){for(let p=0;p<5;p++){let b=new Ve(1,6,4).scale(.016,.034,.009);b.translate(0,.027,0).rotateZ(1.257*p).rotateX(-.67).translate(d.x,d.y,d.z),t.push(n(b,905,701,15,12))}t.push(n(new Ve(.014,8,5).translate(d.x,d.y-.009,d.z+.007),330,442,32,34))}}return ui(t)}function h1(){let i=[];for(let t=0;t<4;t++){let e=t*Math.PI/2;i.push(ps(new Pe(1,.006,.008).translate(0,.018,.511).rotateY(e),16763239));for(let n=-3;n<=4;n++){let s=new Ve(n===4?.024:.011,10,6);s.scale(1,.4,1).translate(n*.125,.019,.497).rotateY(e),i.push(ps(s,n===4?16765299:16431441))}}return ui(i)}var Os=Math.PI;async function f1(i){let t={},e=["lemon","bloom","stone","pavers",...lf,"meridian","vespers","props","shutters","doorway",...ff];return await Promise.all(e.map(async n=>{t[n]=await i(n)})),t}function u1(i,t,e){let n=new Fs({canvas:i,antialias:!0,alpha:!1});ao(n),n.shadowMap.enabled=!0,n.shadowMap.type=Oi;let s=new Di,r=new an(jp,1672/941,1,100),o=new Si(16773083,2.5);o.position.set(7,8.5,-5.9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-9,right:9,top:8,bottom:-8,far:38}),o.shadow.bias=-16e-5,o.shadow.radius=1.45,o.shadow.normalBias=.012;let a=new Bi(12504063,16163207,1.59),c=new Si(16770472,.53);c.position.set(-3,.3,5),s.add(c),s.add(o,a,o.target);let h=new Set,u=L=>(h.add(L),L);function f(L,B){let st=t[L];if(B){let[Mt,zt,Pt,Qt]=B,Vt=document.createElement("canvas");Vt.width=Pt,Vt.height=Qt;let Ht=Vt.getContext("2d");L==="meridian"?(Ht.translate(627-Mt,627),Ht.rotate(Math.PI/12),Ht.drawImage(st,-627,-627)):Ht.drawImage(st,Mt,zt,Pt,Qt,0,0,Pt,Qt),st=Vt}let pt=u(new Vn(st));return pt.colorSpace=en,pt.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),pt.needsUpdate=!0,pt}function d(L,B,st,pt,Mt,zt=s){let Pt=new Ke(u(L),u(B));return Pt.position.set(st,pt,Mt),zt.add(Pt),Pt}function l(L,B={}){return u(new be({map:L,...B}))}function p(L,B=16777215){return u(new Ui({map:L,color:B}))}let b=new Map;function m(L){return b.has(L)||b.set(L,p(null,L)),b.get(L)}let y=hf(d,f,!0),_=p(f("stone",[631,4,619,618]));_.color.setRGB(1.45,1.83,2.22),_.map.wrapS=_.map.wrapT=Ln;let x=p(f("stone",[4,632,618,618]));x.map.wrapS=x.map.wrapT=Ln;let{front:v,back:w,edge:M}=$p,S=f("pavers"),g=3.84;S.wrapS=S.wrapT=bi;let T=d(new ne(1,1),p(S,16775930),0,0,0);T.rotation.x=-Os/2,T.receiveShadow=!0;function A(){let st=z.visible?v:-18,pt=Q.visible?w:22;T.position.set(0/2,0,(st+pt)/2),T.scale.set(36,pt-st,1),S.repeat.set(36/g,(pt-st)/g),S.offset.set(.5+-18/g,(3.3-pt)/g)}let C=f("stone",[629,629,623,623]),R=d(new ne(.962,.962),p(C),gn.x,.009,gn.z);R.rotation.x=-Os/2,R.receiveShadow=!0,R.material.emissiveMap=C;let D=new Pe,O=new Map;function U(L,B,st,pt,Mt,zt,Pt){if(L===_||L===x){let Vt=[Mt,zt,Pt,Math.floor(5*Math.abs(Math.sin(B+st)))].join("/");O.has(Vt)||O.set(Vt,aa(new Pe(Mt,zt,Pt),B+st));let Ht=d(O.get(Vt),L,B,st,pt);return Ht.receiveShadow=Ht.castShadow=!0,Ht}let Qt=d(D,typeof L=="number"?m(L):L,B,st,pt);return Qt.scale.set(Mt,zt,Pt),Qt.receiveShadow=Qt.castShadow=!0,Qt}let k=11035944,F=16760651,J=p(C);J.emissive.setRGB(.055,.025,.008);for(let L of[-1,1])U(k,gn.x+L*.5,.009,gn.z,.04,.018,1.04),U(k,gn.x,.009,gn.z+L*.5,.99,.018,.04);let ot=new qn({vertexColors:!0,shininess:23,specular:11769711}),gt=d(h1(),ot,gn.x,0,gn.z);gt.receiveShadow=!0;let ct=3.32,Tt=s.children.length;function Dt(L){let B=(Pt,Qt,Vt)=>[L+Qt*Math.cos(Pt),2.65+Vt*Math.sin(Pt)],st=new mn;st.moveTo(L-3.32,2.62);for(let Pt=48;Pt>=0;Pt--)st.lineTo(...B(Pt*Os/48,3.1,1.36));st.lineTo(L+3.32,2.62),st.lineTo(L+3.32,6.8),st.lineTo(L-3.32,6.8);let pt=d(aa(new Nn(st,{depth:.4,bevelEnabled:!1})),x,0,0,v-.2);pt.receiveShadow=!0;let Mt=[];for(let Pt=0;Pt<23;Pt++){let Qt=Os*(Pt+.025)/23,Vt=Os*(Pt+.975)/23,Ht=new mn;Ht.moveTo(...B(Qt,3.09,1.34)),Ht.lineTo(...B(Vt,3.09,1.34));let ue=Pt===11?1.75:1.64;Ht.lineTo(...B(Vt,3.32,ue)),Ht.lineTo(...B(Qt,3.32,ue));let Le=new Nn(Ht,{depth:.53,bevelThickness:.006,bevelSize:.005,bevelSegments:1});Mt.push(aa(Le,.271*Pt))}let zt=d(ui(Mt),_,0,0,v-.26);zt.receiveShadow=!0}for(let L of[-6.64,0,6.64])Dt(L);for(let L of[-1,1])U(x,L*14,3.4,v,8.16,6.8,.4),U(_,L*9.91,1.38,v,.46,2.76,.48);let ee=new Un([[.085,.027],[.085,.054],[.068,.056],[.059,.077],[.052,.11],[.064,.142],[.094,.19],[.105,.225],[.104,.249],[.095,.278],[.058,.339],[.039,.382],[.037,.413],[.046,.438],[.062,.447],[.062,.466]].map(([L,B])=>new It(L,B)),12),j=ui([ee,aa(new Pe(.17,.034,.17).translate(0,.017,0)),aa(new Pe(.14,.039,.14).translate(0,.48,0))]),H=u(new Is(u(j),_,51)),tt=0;for(let L of[-6.64,0,6.64]){U(x,L,.11,v,6.64,.22,.36),U(_,L,.23,v,6.64,.1,.43),U(_,L,.851,v,6.64,.078,.405),U(_,L,.795,v,6.64,.041,.339);for(let B=-8;B<=8;B++)H.setMatrixAt(tt++,new Re().makeTranslation(L+B*.359,.275,v))}s.add(H),H.castShadow=H.receiveShadow=!0;let $=[],lt=l1(),St=u(new Dn(lt.panel));St.colorSpace=en,St.wrapS=bi;let Ut=l(St);function Y(L,B,st){let pt=d(lt.frame,ot,L,B,st);pt.castShadow=pt.receiveShadow=!0,$.push({glass:d(lt.glass,Ut,L,B,st)})}function rt(L,B){let{x:st,y:pt,z:Mt}=L.position,zt=new nr(16751932,0,4.7,1.42);zt.position.set(st,pt,B?w+v-Mt-.25:Mt+.25),s.add(zt);let Pt=V(1.23,B?Q:z);return Pt.position.set(st,pt,Mt+.168),{halo:Pt,warmth:zt}}for(let L of[-1,1]){let B=L*ct;for(let pt=0;pt<8;pt++)U(_,B,.18+pt*.335,v,.512,.332,.53);for(let[pt,Mt,zt]of[[.22,.72,.44],[.49,.79,.095],[.59,.62,.11],[2.43,.59,.12],[2.56,.69,.16],[2.68,.82,.09]])U(_,B,pt,v,Mt,zt,Mt);Y(B,1.895,v+.571);let st=d(new ne(.36,.36),J,B,1.16,v+.268);st.rotation.z=Os/4,st.receiveShadow=!0}for(let L of[_,x]){let B=s.children.slice(Tt).filter(Mt=>Mt.material===L&&Mt.castShadow&&!Mt.isInstancedMesh),st=B.map(Mt=>Mt.geometry.clone().translate(Mt.position.x,Mt.position.y,Mt.position.z));s.remove(...B);let pt=d(ui(st),L,0,0,0);pt.castShadow=pt.receiveShadow=!0}let Q=new qe,z=new qe;Q.position.z=w+v,Q.rotation.y=Os;for(let L of s.children.slice(Tt)){if(L.isLight)continue;let B=L.clone();B.isInstancedMesh&&u(B),Q.add(B),z.add(L)}s.add(Q,z);let Z=[],_t=f("stone",[4,632,618,618]);_t.wrapT=_t.wrapS=bi,_t.repeat.y=1.24;for(let L of[-1,1]){let B=L*M,st=d(o1(L<0),l(f(L<0?"doorway":"shutters")),B,2.475,(v+w)/2),pt=new qe;s.add(pt),pt.position.set(B,0,(v+w)/2),pt.rotation.y=st.rotation.y=-L*Os/2,st.userData.trim=pt,d(new ne(8.21,6.84),p(_t),0,3.42,-.112,pt);let Mt=[];st.userData.wings=Mt;for(let zt of[-1,1]){let Pt=new qe;pt.add(Pt),d(new ne(16,6.84),p(_t),zt*12.1,3.42,-.112,Pt);for(let[Qt,Vt,Ht,ue]of[[2.57,.41,5.2,.38],[.165,.56,.33,.47],[.41,.49,.16,.44],[2.59,.46,.084,.41]])Pt.add(U(_,zt*4.13,Qt,-.038,Vt,Ht,ue));Pt.add(U(_,zt*12.1,.11,-.01,16,.22,.21)),Mt.push({wing:Pt,arcade:zt===L?Q:z})}Z.push(st),st.userData.sill=L>0?U(_,B-.03,.11,2.75,.16,.22,8):U(_,B+.19,.05,2.75,.4,.1,2.93)}let mt=u(new ne),Ct=[];function at(L,B,st,pt,Mt,zt,Pt=!1){let Qt=Pt?p(L):l(L);Qt.alphaTest=.43,Qt.side=_e;let Vt=d(mt,Qt,B,st,pt);return Vt.scale.set(Mt,zt,1),Vt.castShadow=!0,Vt.receiveShadow=Pt,Pt||Ct.push(Qt),Vt}function At(){let L=document.createElement("canvas");L.width=L.height=128;let B=L.getContext("2d"),st=B.createRadialGradient(64,64,0,64,64,64);return st.addColorStop(0,"#fff"),st.addColorStop(.36,"#ffffff99"),st.addColorStop(1,"#ffffff00"),B.fillStyle=st,B.fillRect(0,0,128,128),u(new Dn(L))}let Yt=At();function V(L,B=s){let st=new Rr(u(new tr({map:Yt,color:16764527,transparent:!0,depthWrite:!1,opacity:0,blending:fi})));return st.scale.set(L,L,1),B.add(st),st}function Kt(L,B,st,pt){let Mt=d(mt,l(Yt,{color:3676468,opacity:.48,transparent:!0,depthWrite:!1}),L,.027,B);return Mt.rotation.x=-Os/2,Mt.scale.set(st,pt,1),Mt}let Wt=$.flatMap(({glass:L})=>[rt(L,!1),rt(L,!0)]),P=[[0,70,618,500],[625,0,629,617],[625,628,629,626]].map(L=>f("bloom",L)),E=u(new ne(1,1,9,6)),K=E.attributes.position;for(let L=0;L<K.count;L++)K.setZ(L,.16-.43*K.getX(L)**2-.14*K.getY(L));E.computeVertexNormals();let it=[],ut=[0,1,2].map(a1),Gt=[[258,344,106,111],[734,380,104,92],[1217,293,133,154]].map(L=>{let B=f("lemon",L);return B.wrapS=Ln,B.repeat.x=4,B}),Zt=[f("bloom",[0,630,619,624]),f("lemon",[516,2,503,266]),f("lemon",[1043,16,477,249])],bt=f("lemon"),wt=f("lemon",[627,304,119,100]);function kt(L,B,st,pt){let{pot:Mt,crown:zt,trim:Pt,sprouts:Qt}=ut[L],Vt=d(Mt,p(Gt[L]),B,.008,st),Ht=d(Pt,new Ui({vertexColors:!0,map:bt}),B,.008,st),ue=d(zt,l(Zt[L],{alphaTest:.37,side:_e}),B,0,st);Ct.push(ue.material),ue.rotation.y=B*1.7+st;let Le=[Vt,ue,Ht];if(Qt){let Ie=d(Qt,l(wt,{alphaTest:.4,side:_e}),B,.008,st);Ct.push(Ie.material),Le.push(Ie)}for(let Ie of Le)Ie.scale.setScalar(pt),Ie.material.transparent=!0,Ie.castShadow=!0;Vt.material.color.setRGB(1.34,1.25,1.18),Vt.rotation.y=B*.83+st,Vt.receiveShadow=Ht.receiveShadow=!0,it.push({body:Vt,pieces:Le,w:pt,base:Kt(B,st,pt*1.12,pt*1.05)})}let fe=new qe;s.add(fe);let G=(L,B)=>(B<0?z:fe).add(L);function nt(L){let B=l(L.material.map,{alphaTest:.43,side:_e,colorWrite:!1,depthWrite:!1}),st=d(mt,B,0,0,0);return st.scale.copy(L.scale),st.position.copy(L.position),st.rotation.y=Math.atan2(o.position.x,-o.position.z)*-1,st.castShadow=!0,L.castShadow=!1,st}function ht(L,B,st,pt,Mt,zt=0,Pt=!1){let Qt=P[L-3],Vt=Mt*Qt.image.height/Qt.image.width,Ht=at(Qt,B,st+Vt/2,pt,Mt,Vt);return Ht.geometry=E,Ht.scale.z=Mt,Ht.rotation.y=zt,Pt&&(Ht.scale.x=-Mt),(pt<v+.79||pt>w-.79)&&G(Ht,pt),Ht}let Rt=p(Gt[0],16435608);function Xt(L,B){G(U(Rt,L,.956,B,.717,.146,.312),B),G(U(14513480,L,1.03,B,.76,.04,.358),B),G(U(9782060,L,.898,B,.729,.028,.32),B);let st=B===w?Math.PI:0,pt=d(ut[0].crown,l(Zt[0],{alphaTest:.4,side:_e}),L,.812,B);G(pt,B),pt.scale.set(.767,.468,.47),pt.rotation.y=st,Ct.push(pt.material)}for(let L of[-1,1]){kt(1,L*4.35,-.51,2.22-.125*L),kt(L===1?0:2,L*3.41,-.27,.97),kt(L===1?2:0,L*5.11,-.21,.76),ht(4,L*3.32,2.26+.025*L,v+.47,1.86+.14*L,L*.08,L<0),ht(5,L*4.52,2.6,v+.1,1.57,L*.14),ht(4,L*4.6,.44,v+.04,1.21),ht(3,L*4.68,2.46,1.25,3.3,-L*.54,L>0),kt(1,L*4.31,6.03,1.85+.21*L),kt(0,L*3.5,5.91,.9),kt(2,L*5.73,5.87,1.21),ht(5,L*3.32,2.09,w-.42,2.21,0,L===1),ht(4,L*4.96,2.25,w-.61,2.77,0,L===-1),ht(3,L*2.38,2.79,5.39,2.81,L*.13,L===1);let B=L*2.18;Xt(B,w),ht(L===1?4:5,B,.31,w-.07,1.13,Math.PI)}kt(1,6.11,3.87,2.11),kt(0,5.72,3.53,.81),kt(2,6.23,2.51,1.08),ht(3,-2.46,2.74,.78,2.93,.13),ht(4,2.8,2.55,.58,2.33,-.4),ht(5,1.63,3.12,-.44,1.4);for(let L of[-1.84,1.96])Xt(L,v);ht(4,-1.84,.29,v+.18,1.12,.23),ht(5,1.96,.28,v+.22,1.14,-.15),kt(0,-2.7,-.23,.63),kt(2,-5.88,-.23,1.12),kt(0,5.65,1.35,1.24);let q=p(f("bloom"));q.vertexColors=!0,q.side=_e,q.color.setRGB(1.72,1.65,1.55);let Lt=[_d(718),_d(2003)];for(let[L,B,st,pt,Mt,zt,Pt]of[[-4.56,3.42,-.7,.88,-.26,-.06,0],[4.54,3.58,-.56,.84,3.29,.12,1],[5.26,3.94,1.92,1.13,2.49,.03,0],[3.46,4.39,.78,1.06,-.28,-.025,1],[-3.2,3.78,5.92,.97,.13,.01,1],[3.84,3.91,5.73,.87,3.04,-.09,0],[6.35,4.11,2.32,.97,-1.45,.04,0],[-5.74,3.88,1.45,.87,.68,-.19,1]]){let Qt=d(Lt[Pt],q,L,B,st);Qt.rotation.set(0,Mt,zt,"YXZ"),Qt.scale.setScalar(pt),Qt.castShadow=Qt.receiveShadow=!0}let xt=[];function Ft(L,B,st){let pt=new qe;s.add(pt),pt.position.set(L.x,L.y,L.z),pt.scale.setScalar(st),pt.rotation.y=.095;let Mt=at(f("meridian",[B?0:626,0,628,1254]),0,0,0,.66,1.32);pt.add(Mt),Mt.position.x=B?-.329:.329;let zt=.049,Pt=Mt.clone();Pt.position.z=-zt,pt.add(Pt);let Qt=u(new qn({color:14061616,shininess:34,specular:16765049,side:_e}));d(c1(Mt.material.map.image,zt),Qt,Mt.position.x,0,0,pt);let Vt=B?-.185:.185,Ht=p(null,k),ue=u(new qn({color:F,specular:16769679,shininess:23}));d(new jt(.008,.008,3.6,8),Ht,Vt,2.13,-.015,pt);let Le=[];for(let He=0;He<7;He++){let le=new oe(.018,.005,6,12);Le.push(le.scale(1,1.65,1).translate(Vt,.616+He*.063,-.015))}for(let He=0;He<4;He++)Le.push(new Ve(.021,12,8).translate(Vt,.58+He*.126,-.015));d(ui(Le),ue,0,0,0,pt);let Ie=[Ht,ue,Qt,Mt.material];for(let He of Ie)He.transparent=!0;let Ae=V(1.3,pt);Ae.position.set(Vt,0,.016),xt.push({group:pt,face:Mt,halo:Ae,finishes:Ie})}Ft(ds,!1,1),Ft(gd,!0,cf);let Ot=V(.68);Ot.position.set(ds.x,ds.y,ds.z+.024);let Et=f("props",[1200,510,270,328]),qt=at(Et,Fn.x,.244,Fn.z,.448,.54);Kt(Fn.x,Fn.z,.49,.27);let Jt=d(mt,l(f("vespers")),Fn.x-.11,.023,Fn.z+.077);Jt.scale.set(.33,.22,1),Jt.rotation.set(-Os/2,0,.33);let me=oa(f),ve=at(Et,0,0,0,1,1),dn=nt(ve),X=Kt(0,0,.64,.32),yt=V(.42),Bt=u(new Is(u(new eo(1,0)),m(16777215),61)),ae=new En;ae.scale.set(.037,.009,.019),s.add(Bt);let Me=Array.from({length:61},(L,B)=>{let st=Math.sin(B*76.43)*5,pt=1.92+2.12*Math.cos(B*11.2);return Bt.setColorAt(B,new re([14291274,16735867,16772044,15612010][B%4])),ae.position.set(st,.017,pt),ae.rotation.y=B,ae.updateMatrix(),Bt.setMatrixAt(B,ae.matrix),{x:st,z:pt}}).slice(0,17),ke=Array.from({length:44},(L,B)=>{let st=V(.12+.09*Math.sin(B));return st.position.set(5.54*Math.sin(B*89),1.83+1.65*Math.sin(B*.56),-4.9),st}),ye=new re(10135515),tn=new re(16777215),We=new re(12504063),Qn=new re(7900408),yi=new re(15971214),ti=new re(8741804),Bn=new re(16769716),li=new re(10796799),mr=new re(16775930),Hs=new re(13032703),Ws=new re,Hi=new W,gr=new ir,_a=new Mi(new W(0,1,0),0);function Kc(L,B){gr.setFromCamera({x:L,y:B},r);let st=gr.intersectObjects([qt,...xt.map(zt=>zt.face)],!1).find(zt=>zt.object.visible&&zt.object.parent.visible);if(st)return st.object===qt?"cat":"sun";let pt=gr.intersectObject(Z[0],!1)[0]?.point;if(Z[0].visible&&pt&&Math.abs(pt.z-2.75)<1.4&&pt.y<3.75&&pt.project(r).z>=-1)return"door";let Mt=gr.ray.intersectPlane(_a,Hi);return!Mt||Mt.z<-1.45||Mt.z>w||Math.abs(Mt.x)>7?null:Math.hypot(Mt.x-Fn.x,Mt.z-Fn.z)<.51?"cat":Math.abs(Mt.x-gn.x)<.61&&Math.abs(Mt.z-gn.z)<.61?"tile":{x:Mt.x,z:Mt.z}}function I(L,B,st){return Hi.set(L,B,st).project(r),{x:(Hi.x+1)*50,y:(1-Hi.y)*50,visible:Hi.z>=-1&&Hi.z<=1}}function et(L){ao(n);let B=e?0:L.time,st=L.dusk,pt=md(L);z.visible=pt.z>v+.4,fe.visible=Q.visible=pt.z<w-.4,A();for(let Vt of Z){Vt.visible=Vt.userData.sill.visible=Vt.userData.trim.visible=Math.sign(Vt.position.x)*pt.x<M-.22;for(let{wing:Ht,arcade:ue}of Vt.userData.wings)Ht.visible=!ue.visible}r.position.set(pt.x,pt.y,pt.z),r.rotation.set(-Kp,L.yaw,0,"YXZ"),r.updateMatrixWorld(),y.material.uniforms.time.value=B,y.material.uniforms.dusk.value=st,a.color.lerpColors(We,Qn,st),a.intensity=1.58-.42*st,a.groundColor.lerpColors(yi,ti,st),c.intensity=.48*(1-st),o.color.lerpColors(Bn,li,st),o.intensity=3.21-2.47*st,T.material.color.lerpColors(mr,Hs,st),Ws.lerpColors(tn,ye,st);for(let Vt of Ct)Vt.color.copy(Ws);ve.material.color.setRGB(1-.34*st,1-.43*st,1-.29*st),Ut.color.setRGB(.83+.24*st,.68+.39*st,.55+.42*st);for(let Vt of Z)Vt.material.color.copy(Ws);let Mt=Math.hypot(pt.x-L.x,pt.z-L.z),zt=(pt.x-L.x)/Mt,Pt=(pt.z-L.z)/Mt;for(let{body:Vt,pieces:Ht,w:ue,base:Le}of it){let Ie=Vt.position.x-L.x,Ae=Vt.position.z-L.z,He=-(Ie*zt+Ae*Pt),le=Math.abs(Ie*Pt-Ae*zt),On=Ti.smoothstep(le,ue*.21+.08,ue*.39+.21),Ce=Ti.smoothstep(-He*pt.y/Mt,ue*.76,ue),Pn=Math.max(Ti.smoothstep(He,-.36,.08),On,Ce);for(let _i of Ht)_i.material.opacity=Pn;Le.material.opacity=.48*Pn}let Qt=xt[1].group;Qt.position.copy(L.won?ds:gd),Qt.scale.setScalar(L.won?1:cf);for(let{group:Vt,face:Ht,halo:ue,finishes:Le}of xt){let Ie=Vt.position.x-L.x,Ae=Vt.position.z-L.z,He=Ie*zt+Ae*Pt,le=Math.abs(Ie*Pt-Ae*zt),Ce=Math.max(1-Ti.smoothstep(He,.28,1.49),Ti.smoothstep(le,.6,1.35))*Ti.smoothstep(Mt-He,1.8,3.25);Vt.visible=Ce>0;for(let Pn of Le)Pn.opacity=Ce;Ht.material.alphaTest=.43*Ce,Ht.material.color.setRGB(1,.97,.91),ue.material.opacity=(L.flare*.48+.1*st)*Ce}Ot.visible=xt[0].group.visible,Ot.material.opacity=L.flare,R.material.emissive.setRGB(.49,.42,.32).multiplyScalar(L.centered?.78:.58+.15*Math.sin(B*2.6));for(let Vt of Wt)Vt.warmth.intensity=.22+st*2.87,Vt.halo.material.opacity=.07+st*.44;Me.forEach(({x:Vt,z:Ht},ue)=>{let Le=(B*.113+ue*.37)%1;ae.position.set(Vt-Le+.28*Math.sin(ue+B*2),3.92*(1-Le),Ht+.3*Math.sin(ue+B*1.1)),ae.rotation.set(B*2+ue,ue+B*1.6,B*2),ae.updateMatrix(),Bt.setMatrixAt(ue,ae.matrix)}),Bt.instanceMatrix.needsUpdate=!0,ke.forEach((Vt,Ht)=>{Vt.material.opacity=st*Math.max(0,Math.sin(B*1.5+Ht*33))*.77}),L.stroke=Math.round(1+Math.sin(B*7.2)),me(ve,L,0,L.yaw,L.pet),me(dn,L,0,dn.rotation.y,L.pet),X.position.set(L.x,.03,L.z),qt.rotation.y=L.yaw,qt.scale.x=(L.x-Fn.x)*Math.cos(L.yaw)-(L.z-Fn.z)*Math.sin(L.yaw)>0?-.448:.448,Jt.visible=L.won&&!L.found,yt.position.set(Fn.x-.135,.101+.031*Math.sin(2.2*B),Fn.z+.092),yt.material.opacity=L.won&&!L.found?st*(.7+.25*Math.sin(4*B)):0,n.render(s,r)}function vt(){for(let L of h)L.dispose();o.dispose(),n.dispose(),n.forceContextLoss()}return{pick:Kc,project:I,draw:et,dispose:vt}}var Ly=["arrowleft","arrowright","arrowup","arrowdown","w","a","s","d","q","e"],d1=matchMedia("(prefers-reduced-motion: reduce)").matches,vd;function p1({image:i,picture:t,sound:e,panel:n,button:s,exit:r,keys:o,story:a=!1,foundCard:c,resume:h,save:u}){let f,d,l,p,b,m,y,_=!1,x=!1,v=!1,w=at=>document.getElementById(at);function M(){f={...Jp(),time:0,distance:0,walking:!1,centered:!1,pet:!1,dusk:0,flare:0,sky:0,won:!1,found:!1,read:!1},l=p=m=null,y="",b=0,v=!1,o.clear()}if(M(),h){let{x:at,z:At,heading:Yt,yaw:V,won:Kt,found:Wt}=h;Object.assign(f,af(at,At),{yaw:hn(V),heading:hn(Yt),won:Kt,found:Wt,sky:+Kt,dusk:+Kt}),f.centered=Tc(f)}function S(){let{x:at,z:At,yaw:Yt,heading:V,won:Kt,found:Wt}=f;return{x:at,z:At,yaw:Yt,heading:V,won:Kt,found:Wt,inside:!x}}function g(){_||(_=!0,e.start(!1),e.coast(.9),e.water(0),e.song(f.sky?"nocturne":"terrace",.63,.25))}function T(at,At=4){y=at,b=f.time+At}function A(at,At){f.pet=!1,l=at,m=At,o.clear()}function C(){if(g(),f.centered){J();return}A(gn,"tile")}function R(){g(),A(yd(f.yaw),"cat")}function D(){g(),A(pd,"door")}function O(){f.heading=-Math.PI/2;for(let at=0;at<3;at++)e.note(0,at*.24,.42);for(let at=0;at<3;at++)e.note(3,1.42+at*.24,.24);T("Three little knocks. Three more from inside.",3.8)}function U(at){f.pet=!0,f.petSide=at,f.heading=oo(f,Fn),f.petUntil=f.time+1.7,e.purr(),f.won&&!f.found?(f.found=!0,u?.(),b=0,e.note(4,.5,.41),e.note(2,.91,.38)):T(f.won?"She purrs in time with the waves.":"She\u2019s watching those two pieces of brass.",3.2)}function k(){f.won=!0,f.sky=1,f.flare=1,u?.(),o.clear(),p=null,e.fade(.55),[0,1,2].forEach((at,At)=>e.note(at,At*.34,.6)),e.song("nocturne",.69,1.43),T("The lighthouse is lit. Something glitters by the cat\u2019s paw.",5)}function F(at){if(!at)return;m==="cat"&&(l=yd(hn(f.yaw+at))),f.pet=!1;let At=e1(f,at,f.won);f.yaw=At.yaw,At.rang?k():f.centered&&!f.won&&(b=0)}function J(){if(g(),f.found){gt();return}if(f.won){R();return}if(!f.centered&&w("onLemon").hidden){C();return}if(!f.centered){T("Look for the yellow lemon on a blue tile. Click it to walk there.",6);return}T("Stay on the tile. Turn "+(hn(rr-f.yaw)>0?"left":"right")+" until the two halves touch.",6)}function ot(){if(f.won&&!f.found){R();return}if(f.found){f.sky=1-f.sky,e.note(f.sky?2:0,0,.65),e.song(f.sky?"nocturne":"terrace",.62,.8),b=0;return}if(!f.centered){T("Two halves of a sun. The lemon tile marks the spot to stand.",5);return}J()}function gt(){f.read||c?.(),v=!0,f.read=!0,p=null,e.page(),o.clear(),w("arcadePage").hidden=!1,w("arcadeView").inert=!0,w("foldCard").focus({preventScroll:!0})}function ct(){if(v=!1,b=0,a){Dt();return}w("arcadePage").hidden=!0,w("arcadeView").inert=!1,Ct.focus({preventScroll:!0})}function Tt(){if(v){ct();return}g(),Y[xd(f)]()}function Dt(){if(v){ct();return}x=!0,u?.(),d?.dispose(),o.clear(),_&&e.fade(.66),r()}function ee(at){return at==="escape"?(Dt(),!0):!d&&!v?!0:at==="f"||at===" "||at==="enter"?(Tt(),!0):v?!0:Ly.includes(at)?(g(),document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),o.add(at),at==="q"||at==="e"?F((at==="q"?1:-1)*.07):(l=m=null,f.pet=!1,b=0),!0):!1}function j(at){let At=Ct.getBoundingClientRect();return d.pick((at.clientX-At.left)/At.width*2-1,1-(at.clientY-At.top)/At.height*2)}function H(at){at==="tile"?C():at==="cat"?R():at==="sun"?ot():at==="door"?D():at?A(af(at.x,at.z)):J()}function tt(at){let At=(P,E)=>+o.has(P)-o.has(E),Yt=At("d","a")+At("arrowright","arrowleft"),V=At("w","s")+At("arrowup","arrowdown"),Kt=at*2.57,Wt;if(Yt||V){f.heading=Math.atan2(Yt,V)-f.yaw;let P=Qp(f,Yt,V,Kt);!f.won&&!f.centered&&Bs(gn,P)<.205&&Bs(gn,P)<Bs(gn,f)?(o.clear(),l=gn):Wt=P}if(l&&(Wt=n1(f,l,Kt)),f.walking=Wt&&Bs(f,Wt)>1e-5,f.walking){let P=Math.floor(f.distance/.476);f.distance+=Bs(f,Wt),Math.floor(f.distance/.476)!==P&&e.step(!1),f.heading=oo(f,Wt),f.x=Wt.x,f.z=Wt.z}Wt?.arrived&&(l=null,f.walking=!1,m==="cat"&&U(Wt.side),m==="door"&&O(),m=null),!f.walking&&!f.centered&&Tc(f)&&!f.won&&(f.x=gn.x,f.z=gn.z,e.note(0,0,.47),b=0,f.heading=oo(f,ds),Math.abs(hn(f.yaw-rr))<.046&&(f.yaw=rr,k())),f.centered=!f.walking&&Tc(f),F(at*At("q","e")*1.68),f.pet&&f.time>=f.petUntil&&(f.pet=!1)}function $(at,At){let Yt=w(at);Yt.style.left=At.x+"%",Yt.style.top=At.y+"%",Yt.hidden=!At.visible||At.x<3||At.x>97||At.y<7||At.y>92}function lt(at,At){w(at).textContent!==At&&(w(at).textContent=At)}function St(){d.draw(f);let at=f.won&&!f.found;w("onKitten").setAttribute("aria-label",at?"Check her paw":"Pet the cat");let At=f.found?"The cat\u2019s postcard":at?"Look under the cat\u2019s paw":f.centered?"Make the sun whole":"Stand on the lemon tile";lt("arcadeGoal",At);let Yt=xd(f),V={print:"Read the postcard",sun:f.found?f.sky?"Bring back daylight":"Bring back moonlight":"Study the sun",kitty:at?"Check her paw":"Pet the cat",tile:"Walk to the tile",door:"Knock on the door"},Kt="WASD or arrows to walk  \xB7  Q/E or drag to turn";f.found&&!f.read?Kt="A postcard under her paw!":f.centered&&!f.won&&(Kt=Math.abs(hn(rr-f.yaw))>1.35?"Turn back toward Mirella Bay":"Turn until the halves meet"),lt("arcadeHint",f.time<b?y:Kt),lt("arcadeVerb",V[Yt]),w("tinyPrint").hidden=Yt!=="print",w("arcadeUse").classList.toggle("discovery",f.found&&!f.read);let Wt=d.project(gn.x,.11,gn.z);!f.centered&&!f.won?$("onLemon",Wt):w("onLemon").hidden=!0;let P=d.project(Fn.x,.69,Fn.z),E=d.project(f.x,1.51,f.z),K=Math.abs(P.x-E.x)<4.4&&P.y>=E.y,it=!w("onLemon").hidden&&Math.hypot(P.x-Wt.x,P.y-Wt.y)<4.2;!f.pet&&!f.found&&!it&&!K?$("onKitten",P):w("onKitten").hidden=!0,w("onKitten").classList.toggle("beckon",at),w("swapSky").hidden=!f.found,lt("swapSky",f.sky?"Daylight":"Moonlight")}function Ut(at){!d||v||(f.time+=at,tt(at),f.dusk+=Math.sign(f.sky-f.dusk)*Math.min(Math.abs(f.sky-f.dusk),at*(d1?3:.54)),f.flare=Math.max(0,f.flare-at*.86),St())}let Y={tick:Ut,key:ee,checkpoint:a?S:null,close:Dt,help:J,use:Tt,sun:ot,door:D,tile:C,kitty:R,print:gt,fold:ct,sky:ot,left:()=>{g(),F(.196)},right:()=>{g(),F(-.196)},reset:()=>{g(),M(),u?.(),w("arcade").focus({preventScroll:!0}),e.song("terrace",.63),St()}},rt=w("turnL").querySelector("svg").outerHTML,Q=s("reset","\u21BB","round",'aria-label="Reset scene" title="Reset scene"')+s("close","\xD7","round",'aria-label="Leave the loggia" title="Leave the loggia"'),z=s("help",w("journal").querySelector("svg").outerHTML+'<span id="arcadeGoal">The Lemon Loggia</span>',"arcadeRibbon",'title="A clue"'),Z=s("use",'<img id="tinyPrint" src="'+i("vespers")+'" alt="" hidden><kbd>F</kbd><span id="arcadeVerb"></span>',"arcadeUse",'id="arcadeUse"'),_t=s("left",rt+"<b>Q</b>","arcadeTurn",'id="lookLeft" aria-label="Turn left"')+'<span role="status" id="arcadeHint"></span>'+Z+s("right","<b>E</b>"+rt,"arcadeTurn",'id="lookRight" aria-label="Turn right"'),mt='<div id="arcadePage" class="veil" hidden><article class="paper postcard"><img alt="A black cat beneath the golden sun" src="'+i("vespers")+'"><div><div class="tag">The Lemon Loggia</div><h2>Wish you were here</h2><p>On the back, in Lina\u2019s handwriting</p><p><i>\u201CRosa! I left a parcel on the blue awning in the piazza. Ride the red car\u2019s shadow to the lemon tile. Hold our ticket to the sun. I\u2019ll lend you my moon.\u201D</i></p><div class="actions">'+s("fold",a?"Take it back to the terrace":"Put away","pill",'id="foldCard"')+"</div></div></article></div>";n("loggia",'<div id="arcadeView"><canvas id="arcade" tabindex="-1" aria-label="The Lemon Loggia overlooking Mirella Bay"></canvas><div id="arcadeLoad">Opening the shutters\u2026</div><div id="arcadeUI" hidden>'+z+'<div class="arcadeTools">'+s("sky","Daylight","sunTime",'id="swapSky" hidden')+Q+"</div>"+s("tile","","arcadePoint beckon",'id="onLemon" aria-label="Walk to the lemon tile"')+s("kitty","","arcadePoint",'id="onKitten" aria-label="Pet the cat"')+'<div class="arcadeControls">'+_t+"</div></div></div>"+mt,Y);let Ct=w("arcade");u?.(),h&&g(),vd||(vd=f1(t)),vd.then(at=>{x||(d=u1(Ct,at,d1),w("arcadeLoad").hidden=!0,w("arcadeUI").hidden=!1,Ct.onpointerdown=At=>{At.isPrimary&&(g(),Ct.setPointerCapture(At.pointerId),p={x:At.clientX,y:At.clientY,moved:!1})},Ct.onpointermove=At=>{if(!p){let V=j(At);Ct.style.cursor=typeof V=="string"?"pointer":"grab";return}if(!At.isPrimary||!p.moved&&Math.hypot(At.clientX-p.x,At.clientY-p.y)<5)return;p.moved=!0;let Yt=At.clientX-p.x;p.x=At.clientX,F(Yt*3.85/Ct.clientWidth)},Ct.onpointerup=At=>{p&&!p.moved&&H(j(At)),p=null},Ct.onlostpointercapture=()=>{p=null},St())}).catch(at=>{if(!x){if(console.error(at),a){gt();return}w("arcadeLoad").innerHTML='<article class="paper">This view needs WebGL 2 and the village paintings. Try opening the full game in another browser.<div class="actions">'+s("close","Go back")+"</div></article>"}})}var Rd={};Jd(Rd,{altitude:()=>kr,area:()=>ca,awningOffset:()=>mf,awnings:()=>or,bounds:()=>g1,boxX:()=>ar,bridge:()=>Oe,bridged:()=>Zi,canvasDepth:()=>Ac,carriage:()=>Ic,clamp:()=>we,climbAt:()=>ci,connected:()=>Dy,edge:()=>gf,floor:()=>la,followCamera:()=>Rc,gap:()=>co,height:()=>ai,hemLength:()=>df,ledge:()=>ha,limits:()=>wd,moonlight:()=>cr,moveCar:()=>Lc,onShadow:()=>Ec,orbit:()=>Cc,overGap:()=>gs,position:()=>Ad,project:()=>pf,rail:()=>$t,rampX:()=>Or,rise:()=>zi,roof:()=>wn,rooms:()=>y1,safe:()=>Dc,seam:()=>Cn,shadeStart:()=>Pc,shadeY:()=>m1,slope:()=>uf,span:()=>fa,spawn:()=>Nc,stepOff:()=>Cd,stepOn:()=>Ed,streetZ:()=>x1,sun:()=>Sn,switchLight:()=>Sd,tileX:()=>ms,tip:()=>di,upperShade:()=>zr,walk:()=>lo,walkInput:()=>Td});var we=(i,t,e)=>Math.max(t,Math.min(e,i)),Dy=i=>["home","wall","piazza","band","garden","shop","station","night"].includes(i),Zi=i=>i.concert||i.trio&&i.levels.every(t=>t===0),ca=i=>i.room||(i.x<8?"home":i.x<22?"wall":i.x<44?"piazza":"band"),gs=i=>!i.room&&i.x>Oe[0]&&i.x<Oe[1],Ec=i=>!!i.path||gs(i);function Cc(i,t){let e=i.path==="car"?.54:.99;return Ec(i)?we(t,-e,e):hn(t)}function Rc(i,t,e,n,s,r,o,a,c=""){let h=Math.sin(n),u=Math.cos(n),f=a?h*Math.max(0,r*we(.36-.65*u,0,.69)-e):0;if(a&&h<-.4){let x=i+r*h,v=we(Math.min(49-i,i-40,46-x)/2.8,0,1),w=we((2.78-e-r*u-f*h)/-h,0,1.55);f-=v*w*we((-h-.4)*3,0,1)}let d=r*h-f*u,l=r*u+f*h,p=1;function b(x,v){v>x&&(p=Math.min(p,Math.max(0,x/v)))}if(a){b(e-.2,-l),b(i+4.9,-d);let x=Math.hypot(d,l);if(i+x>32&&i-x<45&&Math.min(e,e+l)<3.6){let v=Math.ceil(x/.075);for(let w=0;w<v&&w/v<p;w++){let M=w/v,S=i+M*d,g=Math.max(33.46-S,S-43.29,e+M*l-1.99);p=Math.min(p,M+Math.max(0,g)/(.34+1.24*M))}}}else(c==="shop"||c==="station"||c==="night")&&(b(e-.2,-l),c==="shop"&&(b(i-.2,-d),b(13.8-i,d),b(6.8-e,l)));let m=i+d*p,y=e+l*p,_=r*p;if(p<1&&(o=1.29+(o-1.29)*p+.39*we((2.55-_)/1.25,0,1)*we((_-.38)/.94,0,1),s+=Math.min(.191,.278*(1-p))),a){let v=we(Math.min(m-13,20-m,4-y,y+2)/1.5,0,1)*Math.max(0,t+o-2.48);o-=v,s-=Math.atan2(v,_)}return{x:m,y:t+o,z:y,yaw:n,pitch:s}}var la=i=>we((i-10)*.4,-1.6,0)+we((i-42)*.4,0,1.6),Oe=[49,56.2],wn=5.31,Sn={x:2.5,y:1.6,z:1},$t={foot:30,length:3.6,rise:.32,travel:5,depth:1.65},ha=$t.foot+$t.travel+$t.length,ai=i=>(i-$t.foot)*$t.rise,ms=ha-$t.length/2,ar=32.9,Or=18.1,di=Or-7.5,uf=(Sn.y+.17)/Sn.x,zi=i=>(i-di)*uf,Cn=15.83,df=.28,Ac=i=>(Cn-di)/Sn.x-(8-i)*.15-Math.min(1,8-i)*.18,pf=(i,t,e,n=!1)=>({x:i+(n?1:-1)*e*Sn.x,y:t-e*Sn.y}),Pc=i=>pf(Cn,zi(Cn)-Ac(i)*.17,Ac(i));function zr([i,t]){let e=Or+i*.55,n=(Or-Cn)/Sn.x+t*.182,s=pf(e,wn-n*.17,n);return{x:e,depth:n,end:s,joined:Math.hypot(s.x-Cn,s.y-zi(Cn))<.01}}var Md=[ms,ms-2.24,ms,ar],or=["silk","gold","moon"].map((i,t)=>{let e=Md[t+1],n=Md[t],s=t!==1,r=Math.abs(e-n)/Sn.x,o=ai(ms)+t*(ms-Md[1])*uf;return{path:i,from:n,x:e,night:s,depth:r,bottom:o,y:o+r*(Sn.y+.17)}}),ci=i=>or.find(t=>t.path===i.path),cr=i=>!!i.preview||!!ci(i)?.night,mf=i=>i*.96,gf=(i,t,e=0)=>pf(i.x+e,i.y+e*$t.rise-i.depth*.17,i.depth,t);function co(i){let t=or.at(-1),e=gf(t,!0,mf(i.runner??0));return Math.hypot(e.x-t.from,e.y-t.bottom)<.01?0:e.x-t.from}var m1=(i,t)=>i.bottom+Math.abs(t-i.from)*uf;function Ic(i){let t=$t.foot+$t.travel*i;return{x:t+Sn.x*$t.depth,y:ai(t)+Sn.y*$t.depth,z:$t.depth}}function fa(i){if(i.path==="linen")return[di,i.joined?Or:Cn];let t=ci(i);if(t)return[Math.min(t.x,t.from),Math.max(t.x,t.from)];if(i.path==="car"){let e=$t.foot+$t.travel*i.lift;return[e,e+$t.length]}}var kr=i=>i.room==="garden"?wn:i.room?0:i.path==="linen"?zi(i.x):i.path==="car"?ai(i.x):i.path?m1(ci(i),i.x):la(i.x);function Sd(i,t){if(!t.loggia||i.lift!==1)return!1;let e=ci(i);if(!e&&i.path!=="car")return!1;let n=e?or.indexOf(e):-1,s=!e||Math.abs(i.x-e.x)<.27;if(s&&e?.path==="gold"&&co(t))return!1;let r=s?e?.x??ms:e.from;return Math.abs(i.x-r)>=.27||s&&n===or.length-1?!1:(i.path=or[n+(s?1:-1)]?.path??"car",i.x=r,!0)}function Lc(i,t){let e=we(i.lift+t,0,1);i.path==="car"&&(i.x+=$t.travel*(e-i.lift)),i.lift=e}var bd={street:[[-4.25,-3.84,null,5.94],[-3.1,.59,null,4.94],[3.02,3.89,1.69,null],[3.17,4.62,null,6.18],[10.31,11.95,null,6.07],[20.1,21.83,1.32,null],[22.04,25.28,null,5.01],[23.56,25.49,1.12,null],[28.29,29.02,1.02,null],[29.54,30.39,null,6.05],[33.44,43.31,2.63,null],[35.21,36.45,null,6.01],[41.32,42.07,null,6.06],[45.42,46.21,null,6.09],[47.99,48.82,null,6.09],[56.2,57,null,6.09],[61.14,62.23,null,6.09],[57.93,60.69,2.49,null]],shop:[[3.15,4.46,1.29,null],[5.54,8.45,1.86,null],[9.36,12.79,1.72,null]],garden:[[10.65,11.84,-3.95,null],[12.5,14.3,-4.21,null],[17.69,18.93,-4.6,null],[19.19,21.45,-4.86,null]],station:[[5.91,8.09,1.6,null]]};bd.night=[...bd.station,[10.29,11.09,2.78,null]];function g1(i,t){if(!t&&i>6&&i<10)return[1.4,6.65];let[,,e,n]=wd({room:t}),s=!t&&i<6?1:e,r=!t&&i<6?6.75:n;for(let[o,a,c,h]of bd[t||"street"]){let u=Math.max(0,o-i,i-a);c!==null&&(s=Math.max(s,c-u)),h!==null&&(r=Math.min(r,h+u))}return[s,r]}var x1=3.92,y1=["shop","station","night","garden"];function wd(i,t){return i.room==="garden"?[10.65,21.45,-6.14,-.92]:i.room?[.7,13.3,.91,6.25]:[-4.25,t?61.3:Oe[0]-.23,.82,7.1]}function Dc(i,t,e,n){let[s,r]=wd(i,n);if(t=we(t,s,r),!i.room&&t>Oe[0]&&t<Oe[1])e=.33;else{if(!i.room&&e>3.68){let o=we(e-3.68,0,.59);t<=Oe[0]&&(t=Math.min(t,Oe[0]-o)),t>=Oe[1]&&(t=Math.max(t,Oe[1]+o))}e=we(e,...g1(t,i.room))}return{x:t,z:e}}function lo(i,t,e,n){if(i.path){let[s,r]=fa(i);i.x=we(t,s,r),i.z=.28;return}!i.room&&n&&i.z>1.02&&(i.x<=Oe[0]&&t>Oe[0]&&(t=Oe[0]),i.x>=Oe[1]&&t<Oe[1]&&(t=Oe[1])),Object.assign(i,Dc(i,t,e,n))}function Td(i,t,e,n,s){let r=gs(i);if(r&&i.crossing&&i.crossing.dx===-t&&i.crossing.df===-e&&(i.crossing={dx:t,df:e,dir:-i.crossing.dir}),i.crossing&&(i.crossing.dx!==t||i.crossing.df!==e)&&(i.crossing=null),!t&&!e)return;let o=Math.cos(i.yaw),a=Math.sin(i.yaw),c=t*o-e*a,h=-e*o-t*a;if(i.crossing)c=i.crossing.dir,h=0;else if(i.path||r){if(e&&!t){let d=ci(i);c=e*(d?Math.sign(d.x-d.from):r&&a>.4?-1:1)}h=0}let u=Math.hypot(c,h);if(!u)return;let f=i.x;lo(i,f+c*n/u,i.z+h*n/u,s),(r||gs(i))&&!i.crossing&&i.x!==f&&(i.crossing={dx:t,df:e,dir:Math.sign(i.x-f)})}function Nc(i){let t=y1.includes(i.area)?i.area:"",e={shop:2,station:i.x>1200?11.61:3.8,night:2.33,garden:i.x>1400?20:i.x<200?17.9:14,band:i.concert?59.36:46.7}[i.area]??(i.area==="home"?.7:i.area==="wall"?i.high?i.cloth?17.37:Cn:i.x>1300?21:11.2:i.x<350?23.2:i.x>1400?42:i.x>=1e3?i.x===1078?27.45:31.3:25.2),n={room:t,x:e,joined:i.cloth||zr(i.line||[2,-2]).joined,z:t==="garden"?-2.21:i.high?.28:x1,yaw:i.area==="home"?Math.PI:0,heading:i.area==="home"?-Math.PI/2:0,lift:1,path:i.high?"linen":"",distance:0,walking:!1},s=i.position;if(!s||![s.x,s.z,s.yaw,s.heading].every(Number.isFinite)||ca(s)!==i.area||s.room!==t)return n;let r=s.path,o=s.lift===0?0:1;if(!(r==="linen"?i.high&&i.crank===8:r==="car"?i.area==="piazza"&&i.mirrors===4:ci(s)?i.area==="piazza"&&i.loggia&&o===1:r===""&&!i.high)||r==="moon"&&co(i))return n;let c={...n,lift:o,path:r,yaw:hn(s.yaw),heading:hn(s.heading)};return r?lo(c,s.x,s.z,Zi(i)):Object.assign(c,Dc(c,s.x,s.z,Zi(i))),c.yaw=Cc(c,c.yaw),c}function Ad(i,t){let e={room:i.room,x:i.x,z:i.z,yaw:i.yaw,heading:i.heading,path:i.path,lift:i.lift};return t!=null&&Lc(e,t-i.lift),e}function Ed(i,t,e){if(i.path)return!1;let n=e==="linen",s=n?di:$t.foot;return Math.hypot(i.x-s,i.z-.82)>.4||(n?t.crank!==8:t.mirrors!==4||i.lift!==0)?!1:(i.path=e,i.x=s,i.z=.28,!0)}function Cd(i){return!i.path||ci(i)||i.path==="car"&&i.lift!==0||i.x>fa(i)[0]+.16?!1:(i.path="",i.z=.88,!0)}function _1(i,t,e,n,s){let r=Nc({area:"station",x:400});Object.assign(r,{x:5.72,z:4.45,yaw:.284,dusk:0});let o={...s,supper:!1,area:"station"},a=document.getElementById("lookHint"),c=a.textContent,h,u,f=!1,d=0;return t.onpointerdown=l=>{t.setPointerCapture(l.pointerId),u=l.clientX},t.onlostpointercapture=()=>{u=null},t.onpointermove=l=>{u!=null&&(r.yaw=hn(r.yaw+(l.clientX-u)*4.22/t.clientWidth),u=l.clientX)},{key:l=>["q","e","w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(l),get riding(){return!!h},ride(){h=i.ride(t,!0,e),h.ride()},update(l,p){if(h)return h.update(l,p);d+=l;let b=(T,A)=>Number(p.has(T))-Number(p.has(A));r.yaw=hn(r.yaw+l*1.85*b("q","e"));let m=b("d","a")+b("arrowright","arrowleft"),y=b("w","s")+b("arrowup","arrowdown"),{x:_,z:x}=r,v=Math.sin(r.yaw),w=Math.cos(r.yaw),M=l*3.65/Math.max(1,Math.hypot(m,y));lo(r,_+M*(w*m-v*y),x-M*(v*m+w*y));let S=Math.hypot(r.x-_,r.z-x);r.walking=S>1e-4,r.walking&&(r.heading=Math.atan2(m,y)-r.yaw,Math.floor((r.distance+S)/.476)!==Math.floor(r.distance/.476)&&n.step(!1),r.distance+=S);let g=Math.hypot(r.x-4.54,r.z-.171)<1.6;f!==g&&(f=g,f&&n.note(4,0,.44),a.textContent=f?"The bell carries all the way across Mirella Bay.":c),r.camera=Rc(r.x,0,r.z,r.yaw,.218,5.72,2.87,!1,r.room),i.draw(r,o,{},d,"platform")},stop(){h?.stop()}}}function v1(i,t,e,n,s){let r=new sn,o=new W,a=new Set,c=[],h=new Set(n);i.traverse(p=>{p.userData.solid&&h.add(p)});function u(p){p.uniforms.focusWindow={value:r},p.fragmentShader=`uniform vec4 focusWindow;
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
        #endif`)}i.traverse(p=>{if(p.userData.whole){c.push(p.userData.whole);return}let b=p.material;!p.isMesh||p.userData.figure||h.has(p)||!b.colorWrite||a.has(b)||b.isShaderMaterial&&!b.fragmentShader.includes("#include <clipping_planes_fragment>")||(a.add(b),b.onBeforeCompile=u)});let f=new Map;for(let p of h){let b=p.material;a.has(b)&&(f.has(b)||f.set(b,s(b.clone())),p.material=f.get(b))}function d(p,b,m,y){for(let{parts:x,cx:v,cy:w,cz:M,radius:S,shade:g}of c){if(!x[0].parent.visible)continue;let T=e.position.x-p,A=e.position.z-m,C=((v-p)*T+(M-m)*A)/Math.max(.01,T*T+A*A),R=Math.hypot(v-p-C*T,M-m-C*A)-S,D=b+.75+(e.position.y-b-.75)*C-w,O=Math.max(R,D-.46,.48-C*Math.hypot(T,A)),U=y&&C<1.2?Ti.smoothstep(O,-.15,.33):1;for(let k of x)k.visible=U>.028,k.material.opacity=U,k.material.alphaTest=U*k.userData.cut,k.material.transparent=U<1;g&&(g.material.opacity=.48*U)}if(!y){r.w=0;return}o.set(p,b+.759,m).applyMatrix4(e.matrixWorldInverse);let _=-o.z;o.applyMatrix4(e.projectionMatrix),r.set((1+o.x)*t.width/2,(1+o.y)*t.height/2,t.height*e.projectionMatrix.elements[5]/(2*Math.max(.1,_)),_-.115)}function l(p,b,m){if(!r.w||(o.copy(p.point).applyMatrix4(e.matrixWorldInverse),-o.z>=r.w))return!1;let y=((b+1)*t.width/2-r.x)*1.29,_=((m+1)*t.height/2-r.y)*.79;return-o.z<1.05||Math.hypot(y,_)<r.z*(1+2.9*(1+o.z/r.w)**2)}return{frame:d,cleared:l}}var M1=10556434,b1=15158564,Gr=16769959,Ji=13928239,yf=7615259,ho=1517619,fo=16765543,xf=16774341,Ny=4333859,Uc=Math.PI,lr=Math.atan($t.rise),Pd=Math.hypot(1,$t.rise),Id=new WeakMap;function pi(i){if(Id.has(i))return Id.get(i);let{own:t,map:e}=i;function n(a,c,h){let u=document.createElement("canvas");u.width=a,u.height=c,h(u.getContext("2d"),a,c);let f=t(new Dn(u));return f.colorSpace=en,f.anisotropy=4,f}let s={};for(let[a,c]of Object.entries({lacquer:["#6d0e13","#dd321a","#b51413","#a60f12","#841117","#7b0d12"],chestnut:["#6d321a","#d88438","#954617","#853414","#b15b1e","#5e2616"],mahogany:["#39151a","#934421","#662118","#823722","#531c16","#301620"],bronze:["#815020","#ffdb76","#fff4c3","#e1922d","#9e5224","#edb646"],steel:["#171a27","#688187","#313d48","#18232e","#263441","#151924"]})){let h=a==="chestnut"||a==="mahogany",u=n(512,192,(f,d,l)=>{let p=f.createLinearGradient(0,0,0,l);c.forEach((y,_)=>p.addColorStop(_/(c.length-1),y)),f.fillStyle=p,f.fillRect(0,0,d,l);let b=837,m=()=>(b=b*16807%2147483647)/2147483647;for(let y=0;y<(h?1060:3500);y++){let _=m()*d,x=m()*l;f.strokeStyle=m()>.48?"#ffe0a8":"#321214",f.globalAlpha=(.032+m()*.112)*(h?1:.68),f.lineWidth=m()*2+.38;let v=h?m()*254:m()*20;f.beginPath(),f.moveTo(_-v,x),f.bezierCurveTo(_-v*.32,x+Math.sin(x*.19+_*.008)*8,_,x+1,_+v,x+m()*3),f.stroke()}f.globalAlpha=1});s[a]=t(new qn({map:u,specular:h?3216904:6108448,shininess:h?28:62}))}let r=n(192,192,a=>{let c=a.createRadialGradient(96,96,0,96,96,96);for(let[h,u]of[[0,"#fffac9"],[.086,"#ffcf7bc0"],[.28,"#ff983942"],[.62,"#ff812014"],[1,"#ff6d0000"]])c.addColorStop(h,u);a.fillStyle=c,a.fillRect(0,0,192,192)});s.halo=t(new be({map:r,transparent:!0,depthWrite:!1,blending:fi,side:_e})),s.bulb=t(new be({color:16773033}));let o=new Map;return s.glass=(a=!1,c=!1)=>{let h=a?"night":c?"inside":"outside";if(o.has(h))return o.get(h);let u=t(new bn({side:_e,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{water:{value:e(a?"indigo":"marina")},inside:{value:+c},dusk:{value:+a}},vertexShader:`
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
        }`}));return o.set(h,u),u},Id.set(i,s),s}function ki(i){return(t,e,n,s,r,o=r,a=r)=>{let c=Math.max(r,o,a)<.075;i(t,new Ve(1,c?6:12,c?4:8).scale(r,o,a),e,n,s)}}function S1(i){let t=Ic(0),{chestnut:e,mahogany:n,steel:s,bronze:r}=pi(i);i.model(t.x,t.y,$t.depth-.65,"",({box:o,add:a})=>{let c=ki(a);for(let h of[-.45,.45])for(let[u,f,d,l]of[[-2.32,s,.16,.105],[-2.38,ho,.038,.192],[-2.215,r,.055,.17],[-2.188,16768912,.01,.161]])o(f,4.3,u+4.3*$t.rise,h,9.16*Pd,d,l,lr);o(n,4.3,4.3*$t.rise-2.505,.513,9.126*Pd,.173,.127,lr),o(ho,4.3,4.3*$t.rise-2.255,0,9.05*Pd,.038,.034,lr);for(let h=0;h<13;h++){let u=.1+.7*h,f=u*$t.rise-2.46;o(e,u,f,-.04,.147,.14,1.4,lr),o(r,u,f,.677,.157,.145,.041,lr),a(ho,new jt(.034,.034,.028,6).rotateX(Uc/2),u,f,.708),o(fo,u,f+.047,.705,.044,.011,.019,lr);for(let d of[-.45,.45])o(ho,u,f+.088,d,.178,.04,.245,lr);if(!(h%2)){o(s,u,f-.13,-.18,.125,.13,1.61,lr),o(s,u,f-.49,-.23,.095,.1,1.56,0,-.47),o(n,u,f-.43,-.93,.22,1.12,.14);for(let d of[.02,-.85]){o(r,u,f+d,-.834,.199,.161,.044);for(let l of[-.063,.063])c(fo,u+l,f+d,-.806,.024)}}}},!1)}function Uy(i,t,e,n,s){let r=new mn;r.moveTo(-.322,-.52),r.bezierCurveTo(-.319,-.193,.319,-.193,.322,-.52),r.lineTo(.322,-.185),r.lineTo(-.322,-.185),r.closePath();let o=new Nn(r,{depth:.048,bevelEnabled:!1,curveSegments:11});o.applyMatrix4(new Re().makeShear($t.rise,0,0,0,0,0)),i.add(Gr,o,t,e,n-.024);let a=[[-.318,-.527],[-.277,-.396],[-.163,-.319],[0,-.29],[.163,-.319],[.277,-.396],[.318,-.527]];for(let[c,h,u]of[[yf,.025,0],[fo,.01,.014]])i.curve(c,h,a.map(([f,d])=>[t+f,e+d+f*$t.rise+u,n+s*(u?.053:.032)]),14)}function _f(i,t,e,n,s,r=1){let{steel:o,bronze:a,lacquer:c,chestnut:h,mahogany:u,glass:f,bulb:d,halo:l}=pi(i),p=f(t==="nightcar"),b=i.model(e,n,s,t,m=>{let{add:y,box:_,curve:x,panel:v}=m,w=ki(y);function M(S,g,T,A,C,R,D){let O=new Pe(C,R,D);return O.applyMatrix4(new Re().makeShear($t.rise,0,0,0,0,0)),y(S,O,g,T+g*$t.rise,A)}M(o,0,-2.01,0,3.55,.135,1.28),M(u,0,-1.91,0,3.55,.105,1.28);for(let S of[-1,1]){let g=S*.626;M(c,0,-1.541,g,3.57,.69,.062),M(yf,0,-1.218,g,3.61,.045,.085),M(Gr,0,-1.164,g,3.6,.089,.092),M(fo,0,-1.112,g,3.6,.015,.101),M(Ny,0,-1.875,g,3.62,.079,.081),M(b1,0,-1.887,g,3.62,.043,.09),M(Gr,0,-.18,g,3.54,.143,.083),M(a,0,-.574,g,3.54,.034,.052),M(u,0,-.605,g,3.54,.031,.051);for(let C=-2;C<=2;C++){let R=C*.7,D=R*$t.rise;Uy(m,R,D,g,S);let O=new ne(.645,.873);O.applyMatrix4(new Re().makeShear($t.rise,0,0,0,0,0)),y(p,O,R,D-.687,g);for(let U of[-1,1]){_(Ji,R+U*.28,D-1.534+U*.28*$t.rise,g*1.062,.013,.483,.019),M(Ji,R,-1.534+U*.241,g*1.062,.567,.015,.016),_(yf,R+U*.306,D-.823+U*.306*$t.rise,g,.021,.583,.049);for(let k of[-1,1]){let F=R+U*.276;y(fo,new jt(.023,.023,.021,8).rotateX(Uc/2),F,F*$t.rise-1.534+k*.232,g*1.079)}}C!==0&&(w(Ji,R,D-1.54,S*.673,.054,.055,.029),w(xf,R-.011,D-1.519,S*.699,.019,.015,.009)),_(ho,R,D-2.036,S*.601,.155,.213,.075,lr),w(Ji,R,D-2.095,S*.641,.022),S===1&&C%2===0&&(_(Ji,R,D-.377,0,.016,.562,.016),y(a,new ii(.102,.088,12),R,D-.628,0),w(d,R,D-.684,0,.069,.054,.069),v(l,R,D-.68,.008,.59,.59))}for(let C=0;C<=5;C++){let R=-1.75+C*.7,D=R*$t.rise;_(Gr,R,D-1.02,g,.076,1.8,.1),_(Ji,R,D-1.534,g*1.078,.019,.634,.017),_(xf,R-.013,D-.641,g*1.082,.015,.907,.012);for(let O of[-1.87,-1.169,-.561,-.189])_(Gr,R,D+O,g,.092,.041,.112),w(Ji,R,D+O,S*.686,.014)}w(15435792,0,-1.56,S*.678,.113,.152,.041),w(16759305,-.012,-1.541,S*.704,.094,.126,.038),w(xf,-.043,-1.487,S*.739,.017,.033,.008);for(let C of[-1,1])w(3893546,C*.093,-1.384,S*.68,.078,.041,.023),x(10598465,.007,[[0,-1.424,S*.704],[C*.089,-1.38,S*.704],[C*.152,-1.398,S*.7]],5);for(let C of[-1.14,1.14]){let R=C*$t.rise-2.047;y(ho,new jt(.142,.142,.118,24).rotateX(Uc/2),C,R,S*.45),y(fo,new oe(.126,.015,5,20),C,R,S*.514);for(let D=0;D<4;D++)_(8672820,C,R,S*.518,.231,.021,.016,D*Uc/4);w(Ji,C,R,S*.527,.06,.06,.025),w(fo,C,R,S*.55,.027,.027,.025)}let T=S*1.76,A=T*$t.rise;_(c,T,A-1.53,0,.067,.72,1.23),v(p,T,A-.67,0,1.18,.89,S*Uc/2);for(let C of[-.205,.205])_(Gr,T,A-.65,C,.076,1.05,.048);for(let C of[-1.87,-1.16,-.22])_(Gr,T,A+C,0,.079,.084,1.31);_(a,T+S*.035,A-.794,0,.045,.047,1.27);for(let C of[-.43,.43])w(Ji,T+S*.044,A-1.51,C,.055,.092,.092),w(xf,T+S*.089,A-1.473,C-.019,.014,.033,.032);w(ho,S*1.85,A-1.976,0,.1,.097,.196),M(Gr,0,-.093,S*.64,3.72,.133,.125),M(a,0,-.049,S*.698,3.709,.025,.032)}for(let S=0;S<5;S++){let g=(S-2)*.68,T=g*$t.rise;_(u,g,T-1.82,0,.68,.24,1.16),_(h,g,T-1.51,0,.35,.105,1.09);for(let A=0;A<5;A++)_(A%2?u:h,g+.184+A*.009,T-1.43+A*.117,0,.064,.109,1.08,-.07);_(a,g+.227,T-.895,0,.076,.036,1.11);for(let A of[-.51,.51])x(Ji,.016,[[g-.144,T-1.5,A],[g-.113,T-1.3,A],[g+.19,T-1.29,A]],6)}M(c,0,-.027,0,3.74,.089,1.367),M(M1,0,.026,0,3.49,.058,1.056),M(b1,0,.053,0,3.23,.052,.92);for(let S of[-.36,-.18,0,.18,.36])M(M1,0,.089,S,3.08,.038,.042);_(yf,0,.115,0,.29,.078,.26),_(d,0,.251,0,.172,.223,.172);for(let S of[-.087,.087])for(let g of[-.087,.087])_(Ji,S,.258,g,.015,.231,.015);y(a,new ii(.176,.13,8),0,.411,0),w(Ji,0,.48,0,.041),v(l,0,.253,.099,.54,.54)},!1);for(let m of b)m.scale.x=r;return(m,y)=>{for(let _ of b)_.position.x=m,_.position.y=y}}var Oc=Math.PI*2;function xs(i,t,e,n,s){i.beginPath(),i.arc(t,e,n,0,Oc),i.fillStyle=s,i.fill()}function Fc(i,t,e,n,s,r,o,a){i.beginPath(),i.arc(t,e,n,s,r),i.lineWidth=a,i.strokeStyle=o,i.stroke()}function Bc(i,t,e){i.save();for(let n=0;n<t;n++)e(n),i.rotate(Oc/t);i.restore()}function w1(i,t){i.translate(256,256);let e=i.createLinearGradient(-175,-215,185,205);for(let[o,a]of[[0,"#9c4719"],[.13,"#ffd464"],[.23,"#fff8c4"],[.39,"#cf7619"],[.6,"#ffe99b"],[.81,"#bb5c1e"],[1,"#ffe591"]])e.addColorStop(o,a);let n=i.createRadialGradient(-20,80,50,0,0,210);n.addColorStop(0,"#fff9da"),n.addColorStop(.77,"#ffedbb"),n.addColorStop(1,"#c48236");let s=i.createRadialGradient(0,66,0,0,0,212);s.addColorStop(0,"#216387"),s.addColorStop(1,"#0a2145");let r=t==="clock";if(xs(i,0,0,256,"#673016"),xs(i,0,0,250,e),xs(i,0,0,233,"#773714"),xs(i,0,0,225,e),xs(i,0,0,211,r?n:s),Bc(i,48,()=>xs(i,0,-241,3.6,"#fff1bb")),Fc(i,0,0,206,0,Oc,"#773714",5),r){let o="#1f3842";i.textAlign="center",i.textBaseline="middle",i.font="bold 43px Georgia,serif",Fc(i,0,0,117,0,Oc,"#bf752b",2),Fc(i,0,0,109,0,Oc,"#dcaa5b",3),Bc(i,60,a=>{i.fillStyle=o,a%5===0?i.fillRect(-4,-198,8,19):i.fillRect(-1.8,-197,3.6,10)}),Bc(i,12,a=>{i.fillStyle=o,i.fillText(["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"][a],0,-148),i.beginPath(),i.moveTo(0,-95),i.lineTo(14,-18),i.lineTo(-14,-18),i.fillStyle="#e6b968",i.fill()}),xs(i,0,0,32,e)}else if(t==="sun")Bc(i,16,o=>{i.beginPath(),i.moveTo(-24,-77),i.quadraticCurveTo(17,-122,0,o%2?-154:-188),i.quadraticCurveTo(21,-137,21,-78),i.fillStyle=e,i.fill()}),xs(i,0,0,96,"#97431d"),xs(i,0,0,88,e),xs(i,0,0,66,"#ffbb31"),xs(i,0,0,55,n);else{i.beginPath(),i.moveTo(-4,-162),i.bezierCurveTo(-226,-126,-171,195,37,155),i.quadraticCurveTo(118,142,153,68),i.bezierCurveTo(42,140,-95,-38,-4,-162),i.fillStyle=e,i.fill();for(let[o,a,c]of[[79,-60,58],[133,18,20],[11,3,16],[0,-95,13]])i.save(),i.translate(o,a),Bc(i,4,()=>{i.beginPath(),i.moveTo(-c*.21,0),i.lineTo(0,c),i.lineTo(c*.21,0),i.fillStyle="#ffedac",i.fill()}),i.restore()}Fc(i,0,0,245,3.7,5.2,"#fff7ca",3),Fc(i,0,0,235,.4,1.8,"#9b4913",4)}var Ue=Math.PI,ze=15048764,Rn=16766836,rn=1788234,ys=7551263,zs=16769699;function Ld(i,t,e,n,s,r=""){let{model:o}=i,{bronze:a}=pi(i);o(t,e,n,r,({box:c,bead:h,curve:u,turn:f,add:d})=>{let l=-s*.455;c(rn,l,.172,0,.07,.58,.137),c(ze,l/2,.413,0,.587,.057,.088),u(ze,.03,[[l,-.034,0],[l*.77,.167,0],[0,.401,0],[0,.26,0]]),d(ze,new oe(.112,.018,6,24),l*.671,.275,0),h(Rn,0,.252,0,.062);for(let p of[-.049,.389])c(a,l,p,0,.109,.078,.141),h(Rn,l,p,.072,.021);for(let p of[-1,1])u(ze,.013,[[l,.188,p*.035],[l*.85,.212,p*.035],[l*.85,.281,p*.035],[l,.316,p*.035]]),u(16772249,.007,[[.062*p,.175,.062*p],[.073*p,.061,.108*p],[.098*p,-.072,.13*p]],7);f(a,[[.199,-.169],[.218,-.18],[.221,-.14],[.177,-.1],[.13,.096],[.111,.163],[.047,.213],[0,.222]],0,0,0);for(let[p,b]of[[.207,-.133],[.147,.049],[.126,.137]])d(Rn,new oe(p,.012,6,24).rotateX(Ue/2),0,b,0);h(ys,0,-.142,0,.198,.029,.198),h(ze,0,-.19,0,.058),c(zs,0,-.383,0,.024,.36,.024),h(ze,0,-.555,0,.043),f(Rn,[[0,-.718],[.059,-.716],[.031,-.602],[0,-.57]],0,0,0)})}function Fy(i){let{model:t,map:e,paint:n,contact:s}=i,{mahogany:r,bronze:o,steel:a}=pi(i);s(7,.71,2.9,1.56,0),t(7,0,.71,"chart",({add:c,box:h,panel:u,turn:f,curve:d})=>{let l=ki(c);for(let _ of[-.91,.91])for(let x of[-.383,.383]){f(o,[[.108,0],[.108,.053],[.069,.084],[.077,.128],[.054,.165],[.081,.212],[.05,.266],[.06,.506],[.091,.54],[.091,.607]],_,0,x);for(let v of[.042,.213,.552])l(Rn,_,v,x,.101,.022,.101)}h(r,0,.429,0,1.991,.306,.746),h(ze,0,.294,0,1.998,.021,.756),h(r,0,.438,.407,1.442,.284,.087),u(n(e("porters",[195,818,383,82])),0,.438,.452,1.427,.271);for(let _ of[-.46,.46])l(Rn,_,.44,.466,.043);c(ze,new oe(.116,.015,6,32),0,.43,.476),h(r,0,.608,0,2.21,.095,1.082),h(o,0,.653,0,2.244,.052,1.115);let p=new ne(2.16,1.04),b=p.attributes.uv;for(let _=0;_<b.count;_++){let x=b.getY(_)*.099;b.setX(_,x+b.getX(_)*(1-2*x))}c(n(e("porters",[115,704,548,88])),p.rotateX(-Ue/2),0,.681,0);for(let _ of[-.822,.822])f(ze,[[.112,.678],[.112,.717],[.067,.734],[.033,.81],[.043,.892],[.02,.935],[0,.94]],_,0,-.27);for(let _ of[-1,1]){for(let x of[-.461,.461])c(o,new jt(.089,.096,.058,8),_,.697,x),l(Rn,_,.732,x,.042,.023,.042);for(let x of[-1,1])d(ze,.018,[[_*.755,.599,x*.382],[_*.751,.397,x*.382],[_*.656,.329,x*.382],[_*.568,.389,x*.382]]);for(let x=0;x<5;x++)l(ze,_*(.225+x*.09),.592,.447,.014)}for(let _ of[-.51,.51])h(ze,0,.687,_,2.114,.022,.023);for(let _ of[-1.057,1.057])h(ze,_,.687,0,.023,.022,1.036);c(o,new oe(.132,.012,5,24),0,.434,.473);for(let _=0;_<8;_++){let x=_*Ue/4;h(Rn,.091*Math.sin(x),.434+.091*Math.cos(x),.483,.021,.081,.024,-x)}let m=-.822,y=Ue/2-.31;c(ze,new jt(.062,.031,.44,16).rotateZ(y),m,.95,-.27);for(let _ of[-.217,-.11,.139,.213]){let x=_>0?.074:.048;c(Rn,new jt(x,x,.023,16).rotateZ(y),m-_*Math.sin(y),.95+_*Math.cos(y),-.27)}l(rn,-1.033,1.017,-.27,.029,.056,.056);for(let[_,x]of[[0,0],[0,Ue/2],[Ue/2,.34],[-.417,.825]])c(ze,new oe(.164,.014,6,26).rotateY(x).rotateX(_),.822,1.067,-.27);l(a,.822,1.067,-.27,.103),c(Rn,new oe(.104,.01,5,26).rotateX(Ue/2-.264),.822,1.067,-.27),l(Rn,.822,1.24,-.27,.027),h(ze,0,.71,-.146,.426,.058,.19),h(ys,0,.785,-.146,.158,.119,.098);for(let[_,x,v,w]of[[12397850,.867,.307,.096],[zs,.901,.334,.062],[rn,.939,.351,.031]])l(_,0,x,-.146,v,w,.114);h(ys,.026,1.227,-.146,.021,.594,.021),l(ze,.026,1.53,-.146,.021),h(13775900,.097,1.486,-.146,.135,.062,.008);for(let _ of[-1,1]){let x=_*.32;d(ys,.006,[[x,.945,-.146],[x*.55,1.19,-.146],[.026,1.484,-.146]]);let v=new mn;v.moveTo(.026+_*.019,.979),v.quadraticCurveTo(x*.63,.944,x*.862,.986),v.quadraticCurveTo(x*.37,1.188,.026+_*.019,1.406),v.closePath(),c(zs,new Nn(v,{depth:.013,bevelEnabled:!1}),0,0,-.151)}})}function By(i,t){let{model:e}=i,{bronze:n}=pi(i),s=e(7,.009,3.619,"",({box:r,add:o})=>{for(let[h,u,f]of[[1.535,3691608,.028],[1.482,11358515,.067],[1.419,n,.024],[.966,11358515,.016],[.294,n,.042]])o(u,new hs(h,h+f,80).rotateX(-Ue/2));for(let h=0;h<16;h++){let u=h*Ue/8,f=h%2?.968:1.364;for(let l of[-1,1]){let p=new mn;p.moveTo(0,.336),p.lineTo(.121*l,.536),p.lineTo(0,f),p.closePath(),o(l>0?zs:3691608,new $o(p).rotateX(-Ue/2).rotateY(u),0,.001,0)}let d=h*Ue/8+Ue/16;r(11358515,1.319*Math.sin(d),.001,1.319*Math.cos(d),.066,.006,.066)}o(i.paint(i.map("stone",[629,629,623,623])),new vn(.294,48).rotateX(-Ue/2));for(let h of[-1,1])for(let[u,f,d]of[[0,11358515,.104],[.112,3691608,.037]])r(f,0,0,h*2.911-.1+h*u,12.614,.009,d),r(f,h*(6.26+u),0,-.1,d,.009,5.936)},!1);for(let r of s)r.material=i.own(r.material.clone()),r.userData.figure=!0;e(7,0,3.5,"",({box:r,add:o})=>{r(t,0,-.235,0,14.27,.46,7.34),r(11952963,0,-.485,0,14.18,.082,7.28),r(t,0,-.55,0,14.13,.101,7.24),r(13600344,0,-6.57,0,13.92,12,6.98);for(let c of[-6.78,-3.4,0,3.4,6.78])r(t,c,-6.57,0,.326,12,7.184);function a(c,h,u,f,d=!1){let l=(p,b,m,y,_)=>r(t,c+(d?0:p),b,h+(d?p:0),d?_:m,y,d?m:_);l(0,.115,u,.23,.31),l(0,.81,u,.135,.344),l(0,.755,u,.037,.368),l(0,.901,u,.042,.377);for(let p of[-u/2,0,u/2])l(p,.463,.375,.924,.375),l(p,.922,.451,.094,.451),l(p,.991,.383,.067,.383);for(let p=1;p<f;p++){if(p===f/2)continue;let b=u*(p/f-.5),m=[[.095,.221],[.093,.281],[.055,.332],[.095,.458],[.08,.521],[.039,.61],[.04,.682],[.07,.712],[.07,.75]];o(t,new Un(m.map(([y,_])=>new It(y,_)),10),c+(d?0:b),0,h+(d?b:0))}}a(0,3.482,13.91,36),a(0,-3.418,5.832,16);for(let c of[-6.953,6.953])a(c,-.146,6.89,18,!0)})}function Oy(i,t,e,n){let{model:s}=i,{bronze:r,chestnut:o,steel:a}=pi(i),c=Math.atan($t.rise)*e,h=Math.hypot(1,$t.rise);s(t,0,-.98,"",({box:u,add:f})=>{let d=ki(f),l=2.351,p=-16.5,b=(p+l)/2,m=(l-p)*h,y=2.765-2.188,_=y+b*$t.rise,x=$t.rise*e;u(11364672,e*(l-1.98)/2,-4.609,0,l+1.98,8.86,1.98).applyMatrix4(new Re().makeShear(x,0,0,0,0,0)).translate(0,y,0);for(let g=0;g<4;g++){let T=e*(-3.711-g*3.5),A=y+T*x,C=new mn;C.moveTo(-1.766,-.272-1.766*x),C.lineTo(1.766,-.272+1.766*x),C.lineTo(1.766,-2.417),C.lineTo(1.486,-2.417),C.absarc(0,-2.417,1.486,0,Ue),C.lineTo(-1.766,-2.417),C.closePath(),f(13994580,new Nn(C,{depth:1.862,bevelEnabled:!1}),T,A,-.931);for(let O of[-1,1])f(zs,new hs(1.455,1.642,32,1,0,Ue).rotateY(O>0?0:Ue),T,A-2.417,O*.937);let R=T-e*1.747,D=y+R*x;u(13005900,R,D-6.569,0,.637,12.47,1.875),u(n,R,D-2.417,0,.786,.21,2.007)}let w=e*(p+1.651),M=y+w*x;u(13068613,w,M-6.688,0,5.64,12.126,3.99),u(n,w,M-.608,0,5.827,.248,4.12);for(let g of[-2.178,2.178]){for(let T of[-1.551,1.551])u(n,w+g,M+1.176,T,.342,3.491,.331),u(zs,w+g,M+2.653,T,.511,.196,.521);u(rn,w+g,M+2.807,0,.288,.197,4.034)}u(ys,w,M+2.922,0,5.513,.148,4.24);for(let g of[-1,1]){u(14047794,w,M+3.184,g*1.075,5.711,.166,2.238,0,g*.209);for(let T of[-2.521,-.879,.879,2.521])u(n,w+T,M-6.657,g*1.958,.343,12,.282);u(rn,w,M+.333,g*1.901,5.604,.034,.064);for(let T=-8;T<=8;T++)u(rn,w+T*.335,M-.075,g*1.901,.037,.837,.037)}u(n,e*b,_-.3,0,m,.173,1.977,c);for(let g=-16.25;g<l;g+=.48)u(ys,g*e,y+g*$t.rise-.193,0,.124,.124,1.619,c);for(let g of[-.45,.45])u(a,e*b,_-.085,g,m,.114,.134,c),u(r,e*b,_-.024,g,m,.044,.162,c),u(rn,e*2.117,y+.874,g,.16,.52,.14),u(ys,e*2.036,y+1.115,g,.166,.203,.39),d(ze,e*2.119,y+1.237,g,.075);u(rn,e*2.093,y+1.115,0,.11,.17,1.434);let S=e*(l+.026);u(n,S,.882,0,.134,.196,2.093);for(let g of[-.821,.821])u(n,S,-3.461,g,.167,8.676,.206);for(let g of[-1.238,1.238]){for(let A of[-1,1]){let C=g+A*1.265*.5;u(rn,C,.477,1.224,.075,.954,.075),d(ze,C,.976,1.224,.057)}for(let A of[.16,.837])u(rn,g,A,1.224,1.265,.048,.052);for(let A=-2;A<=2;A++){let C=g+A*.211;u(rn,C,.477,1.224,.027,.69,.031),d(ze,C,.731,1.224,.041,.057,.041),A<2&&f(rn,new oe(.097,.012,5,13),C+.106,.301,1.224)}u(Rn,g,.872,1.224,1.265,.022,.046),u(ze,g,.114,1.224,1.265,.021,.047)}for(let g=0;g<4;g++){let T=(g+1)*.213,A=1.333-g*.156;u(o,0,T/2,A,1.086,T,.168),u(a,0,T-.055,A+.083,1.113,.036,.019);for(let C of[-.456,.456])d(Rn,C,T-.055,A+.099,.013);u(ze,0,T,A+.065,1.113,.024,.055)}})}function zy(i,t,e,n,s,r){let{model:o,map:a,paint:c}=i,{bronze:h,steel:u,mahogany:f,halo:d}=pi(i);i.contact(t,.236,4.41,1.21,0),Oy(i,t,e,n),_f(i,e<0?"nightcar":"car",t,2.765,-.98,e),o(t,0,-.88,"",({box:l,curve:p,add:b,panel:m})=>{let y=ki(b);for(let _ of[-2.04,2.04]){for(let x of[-1.023,.973]){let v=x>0?0:-.093+_*e*$t.rise;l(n,_,(3.36+v)/2,x,.278,3.36-v,.278);for(let[S,g,T]of[[v+.116,.378,.239],[2.976,.376,.106],[3.068,.453,.111]])l(n,_,S,x,g,T,g);l(u,_,3.357,x,.198,.555,.201);for(let S of[v+.269,2.889,3.117])l(h,_,S,x,.326,.031,.327);for(let S of[-.101,.101])l(zs,_+S,(2.54+v)/2,x,.026,2.026-v,.306);let w=-Math.sign(_);p(rn,.044,[[_,3.041,x],[_+w*.19,3.394,x],[_+w*.861,3.614,x]]),b(ze,new oe(.098,.023,6,20),_+w*.169,3.488,x),y(ze,_,3.078,x,.075),p(rn,.026,[[_,2.891,x],[_+w*.081,3.109,x],[_+w*.306,3.292,x],[_+w*.888,3.586,x]]);let M=x+Math.sign(x)*.084;for(let S=0;S<6;S++){let g=S*Ue/3,T=_+w*.169+.064*Math.cos(g),A=3.488+.064*Math.sin(g);l(Rn,T,A,M,.082,.015,.025,g)}y(Rn,_+w*.169,3.488,M,.034),l(rn,_,2.744,x+Math.sign(x)*.129,.266,.266,.019),m(c(a("stone",[629,629,623,623])),_,2.74,x+Math.sign(x)*.141,.229,.229,x>0?0:Ue)}l(rn,_,3.64,0,.201,.162,2.457)}for(let _ of[-1.031,.989]){l(u,0,3.661,_,4.667,.176,.186);let x=Math.sign(_);for(let v=-8;v<=8;v++){let w=.242*v,M=_+x*.106;l(ze,w,3.672,M,.056,.056,.013,Ue/4),y(zs,w,3.672,M+x*.01,.013)}l(ze,0,3.744,_,4.695,.024,.204),l(ze,0,3.592,_,4.683,.038,.199);for(let v of[-1.29,1.29]){l(rn,v,3.47,_,.032,.295,.033),b(s,new jt(.116,.076,.244,8),v,3.285,_),b(h,new ii(.152,.087,8),v,3.435,_);for(let w of[-1,1])l(rn,v+w*.079,3.286,_+x*.049,.016,.253,.017,-w*.118);e<0&&m(d,v,3.279,_+x*.115,.978,.978),y(Rn,v,3.123,_,.044),y(ze,v,3.423,_,.121,.041,.121),y(ze,v,3.152,_,.069,.026,.069)}}l(f,0,3.83,.018,4.819,.221,2.55);for(let _=-8;_<=8;_++)l(ys,_*.265,3.719,.018,.091,.131,2.763);for(let _ of[-1,1]){l(11681832,0,4.036,.018+_*.678,4.96,.129,1.442,0,.216*_);for(let x=-11;x<=11;x++){let v=new jt(.112,.112,1.477,10).rotateX(Ue/2+_*.216);b([13193519,14576951,12140834,15367236,13325616][(x+11)%5],v,x*.215,4.1,.018+_*.685);let w=new vn(.079,10,0,Ue).rotateY(_>0?0:Ue).rotateX(_*.216);b(7746081,w,x*.215,3.941,.018+_*1.409);let M=new hs(.08,.104,10,1,0,Ue).rotateY(_>0?0:Ue).rotateX(_*.216);b(14778952,M,x*.215,3.941,.018+_*1.412)}for(let x of[-1,1]){let v=x===-e,w=v?1.764:1.283,M=new ne(w,w*.844,10,4),{position:S}=M.attributes;for(let g=0;g<S.count;g++){let T=S.getX(g),A=S.getY(g),C=Math.max(0,x*T-.193);S.setXYZ(g,T-x*C*.57,A,_*(.077*Math.cos(T*5)+.041*Math.sin(A*6)-C*.967))}M.computeVertexNormals(),b(c(r[v?4:3],16777215,!0),M,2.03*x,4.117-w*.422,1.421*_)}}b(13984817,new jt(.136,.136,5.037,12).rotateZ(Ue/2),0,4.239,0);for(let _ of[-1,1]){y(15104057,_*2.51,4.239,0,.051,.125,.125),p(6443306,.031,[[_*2.07,.306,1.092],[_*2.158,1.943,1.103],[_*2.041,3.378,1.127],[_*1.781,3.924,1.312],[_*1.588,4.023,1.021]]);for(let x=0;x<4;x++){let v=2.49+x*.382,w=_*(2.116+.088*Math.cos(x*4)),M=new ne(.664,.87).rotateY(_*(x%2?.569:-.284)).rotateZ(.094*x);b(c(r[_===e?3:4],16777215,!0),M,w,v,1.219)}}})}function ky({kit:i,plaster:t,bushes:e,block:n},s,r,o,a){let{model:c,map:h,paint:u}=i,f=u(h("stone",[4,632,618,618]),16776690),{bronze:d,mahogany:l,halo:p}=pi(i);i.contact(s,.093,3.914,1.607,0);let b=u(h("bottega",[645,209,378,726])),m=u(h("shutters",[140,358,259,432])),y=3.814;c(s,0,-.947,"",({box:x,add:v,panel:w})=>{x(13467731,0,-4.091,0,3.97,8.18,1.931),x(f,0,2.486,0,3.97,4.972,1.931);for(let M of[-1.931,1.931]){x(t,M,2.434,0,.169,4.875,2.019);for(let g of[-.761,.761])x(t,M,-4.88,g,.169,9.761,.36);let S=Math.sign(M);w(u(h("stone",[629,629,623,623])),M*1.045,3.721,0,.677,.677,S*Ue/2),x(ys,S*2.024,1.995,0,.115,1.527,.887),w(m,S*2.085,1.995,0,.824,1.409,S*Ue/2);for(let g of[1.211,2.779])x(t,S*2.045,g,0,.264,.126,1.12)}for(let[M,S,g]of[[4.738,4.074,2.13],[4.844,4.213,2.24],[4.943,4.356,2.362]])x(t,0,M,0,S,.128,g);for(let M of[-1,1]){x(ys,M*1.071,5.235,0,2.332,.194,2.449,-M*.265);for(let S=-5;S<=5;S++){let g=new jt(.122,.122,2.342,12).rotateZ(Ue/2-M*.265);v([14310192,13517862,15170618][(S+5)%3],g,M*1.083,5.349,S*.223)}}v(11549734,new jt(.144,.144,2.543,14).rotateX(Ue/2),0,5.662,0)});let _=[];for(let x of[-1,1]){let M=function(g,T){return new jt(g,g,T,48).rotateX(Ue/2)},S=function({add:g},T,A,C){g(ys,M(C,.179),0,A,.074*x),g(ze,M(C*.993,.066),0,A,.163*x),g(T,new vn(C*.979,64).rotateY(w),0,A,.199*x),g(Rn,new oe(C*.966,C*.029,7,54),0,A,.193*x)},v=-.947+x*.974,w=x>0?0:Ue;c(s,0,v,"passage",g=>{let{box:T,curve:A,add:C,panel:R}=g,D=ki(C),O=new mn;O.moveTo(-.949,0),O.lineTo(.949,0),O.lineTo(.949,1.977),O.absellipse(0,1.977,.949,.748,0,Ue),O.closePath();let U=new $o(O,24),{position:k,uv:F}=U.attributes;for(let J=0;J<F.count;J++)F.setXY(J,k.getX(J)/1.898+.5,k.getY(J)/2.725);C(b,U.rotateY(w)),T(rn,0,1.357,x*.018,.027,2.71,.037),T(6570785,0,1.897,x*.019,1.849,.06,.04),T(d,0,1.922,x*.052,1.849,.016,.024);for(let J=1;J<10;J++){let ot=J*Ue/10,gt=.888*Math.cos(ot),ct=.719*Math.sin(ot),Tt=Math.hypot(gt,ct);T(ze,gt/2,1.95+ct/2,x*.035,Tt,.018,.028,Math.atan2(ct,gt))}for(let J of[-1,1]){let ot=1.077*J;T(t,ot,.992,x*.055,.316,1.989,.206),T(t,ot,1.995,x*.069,.415,.106,.255);for(let Dt of[.047,.482,.972,1.453,1.937])T(zs,ot,Dt,x*.063,.325,.026,.227);let gt=J*.093,ct=2446154;for(let Dt of[.043,.818])T(ct,Dt*J,.936,x*.036,.059,1.826,.058);for(let Dt of[.139,.767,1.777])T(ct,J*.439,Dt,x*.035,.773,.058,.058);for(let Dt of[.172,.724])for(let[ee,j]of[[.454,.482],[1.295,.804]])T(ct,J*Dt,ee,x*.022,.043,j,.036),T(7636566,J*Dt,ee,x*.046,.011,j,.011);T(l,gt,1.09,x*.052,.099,.438,.031);for(let Dt of[.304,1.541])T(rn,J*.764,Dt,x*.062,.204,.044,.031),D(Rn,J*.718,Dt,x*.079,.019);A(ze,.023,[[gt,.932,0],[gt,.975,x*.101],[gt,1.2,x*.101],[gt,1.237,0]]);for(let Dt of[.926,1.247])D(Rn,gt,Dt,.035*x,.043);let Tt=1.509*J;A(rn,.024,[[Tt,2.382,0],[Tt,2.637,.15*x],[Tt,2.603,.302*x],[Tt,2.497,.303*x]]),C(rn,new ii(.158,.143,6),Tt,2.436,.303*x),C(o,new jt(.112,.072,.216,6),Tt,2.263,.303*x),D(ze,Tt,2.149,.303*x,.091,.055,.091),D(rn,Tt,2.084,.303*x,.036);for(let Dt of[-.078,.078])T(rn,Tt+Dt,2.275,x*.345,.019,.251,.019);r&&(R(p,Tt,2.263,x*.426,1.411,1.411,w),R(p,Tt,2.259,x*.029,2.789,3.88,w))}for(let J=0;J<13;J++){let ot=new mn,gt=J*Ue/13,ct=(J+1)*Ue/13;ot.absellipse(0,1.977,1.243,1.02,gt,ct),ot.absellipse(0,1.977,.915,.716,ct,gt,!0),ot.closePath();let Tt=J===6?.242:.186,Dt=new Nn(ot,{depth:Tt,bevelThickness:.006,bevelSize:.007,bevelSegments:1,curveSegments:24}),{position:ee,uv:j}=Dt.attributes;for(let H=0;H<j.count;H++){let tt=(ee.getX(H)+1.32)/2.661,$=(ee.getY(H)-1.88)/1.206;j.setXY(H,tt,$)}C(J===6?zs:t,Dt.rotateY(w),0,0,-x*.018)}S(g,a[r?"sun":"moon"],2.134,.361)}),c(s,y,v,"stationClock",g=>{let{add:T,box:A}=g,C=ki(T);S(g,a.clock,0,.758),T(d,new oe(.764,.036,6,54),0,0,x*.125);for(let R=0;R<2;R++){let D=R*Ue+.613;T(16774853,new oe(.713,.008,4,16,.615).rotateZ(D),0,0,x*.234)}for(let R of[-.532,.532]){T(rn,M(.101,.088),R,-.792,.064*x),A(ze,R,-.792,.178*x,.047,.05,.23);for(let D of[-.062,.062])T(Rn,new oe(.058,.023,7,18),R+D,-.792,.302*x)}for(let R=0;R<12;R++){let D=R*Ue/6;C(ze,.76*Math.sin(D),.76*Math.cos(D),x*.08,.057)}C(ze,0,0,.259*x,.059),C(Rn,0,0,.307*x,.025)});for(let[g,T]of[.323,.515].entries()){let A=n(rn,s,y,v+(.226+g*.021)*x,.053-g*.018,T,.014,!1);_.push({hand:A,s:x,i:g,len:T})}c(s,0,v,"",({panel:g,curve:T,add:A})=>{for(let C of[-1,1]){let R=u(e[C>0?3:5],16777215,!0),D=new ne(1.46,1.934,10,5),O=D.attributes.position;for(let U=0;U<O.count;U++){let k=O.getX(U),F=O.getY(U);O.setZ(U,x*(.061*Math.sin(11*k+F)-Math.max(0,C*k-.433)*.627))}D.computeVertexNormals(),A(R,D,1.453*C,3.977,x*.223),T(6373922,.023,[[C*1.817,.4,x*.173],[C*1.815,2.459,x*.159],[C*1.234,3.156,x*.26],[C*.992,4.607,x*.126]]);for(let U=0;U<3;U++){let k=C*(1.825-.188*U),F=2.934+U*.205;A(R,new ne(.722,.942).rotateY(C*.41).rotateZ(C*.35),k,F,x*.302)}g(u(h("stone",[629,629,623,623])),1.077*C,1.712,x*.173,.219,.219,w)}})}return x=>{let v=240+x.clocks[r?1:0]*5;for(let{hand:w,s:M,i:S,len:g}of _){let T=v*Ue/(S?30:360)*M;w.position.x=s+Math.sin(T)*g/2,w.position.y=y+Math.cos(T)*g/2,w.rotation.z=-T}}}function T1(i){let{kit:t,zone:e,ground:n,pietra:s,plaster:r,flat:o,silhouette:a,sprite:c,girl:h,bushes:u,pot:f}=i;e("station"),n(-.135,14.135,-.17,7.17,0,s),By(t,r),Fy(t);for(let p of[.047,13.953])f(p,6.982,.969,0,.891);f(4.946,.359,0,2,.783),f(8.862,.377,0,0,.845);let d={};for(let p of["clock","sun","moon"]){let b=a(512,512,m=>w1(m,p));b.colorSpace=en,d[p]=o(b)}let l=[];for(let p of[!0,!1]){e(p?"night":"day");let b=p?2:12,m=14-b,y=p?-1:1,_=o(null,{color:p?16772767:16769698});if(p){let x=t.own(pi(t).halo.clone());x.opacity=.23,t.model(0,0,0,"",({add:v})=>{for(let[w,M,S,g]of[[b,1.388,6.612,4.895],[m,1.39,6.322,4.887],[7,.734,4.936,3.87]])v(x,new ne(S,g).rotateX(-Ue/2),w,.013,M)},!1)}l.push(ky(i,b,p,_,d)),zy(t,m,y,r,_,u),Ld(t,m+y*2.54,1.907,.171,y,"bell");for(let x of[-1,1])f(b+x*1.588,.413,0,1,1.264);p&&c(h,10.67,0,2.11,1.48,"lina")}return l}var Ye=Math.PI,$n=13074734,mi=16763491,$i=1591363,Vr=2651498,Gy=8865315;function A1({kit:i,ground:t,plaster:e,mural:n,tile:s,roof:r}){let{map:o,model:a,paint:c,contact:h}=i,u=o("corte");for(let[m,y,_]of[[10,19.45,-7],[19.45,21.65,-5.4],[21.65,22,-7]]){let x=t(m,y,_,0,r,u);x.material.map.offset.x=(m-10)/3}let f=n(s,18,r+.019,-.46,.81,.81);f.rotation.x=-Ye/2,f.position.y=r+.019,Vy(i,r),Hy(i,e,r),Zy(i,r),h(13.3,-4.91,2.55,1.05,r);for(let m of[12.51,14.14])for(let y of[-4.64,-5.16])h(m,y,.342,.226,r);let d=c(o("orchard",[1030,311,268,11]));for(let m of a(13.3,r,-4.91,"bench",y=>Xy(y,d)))m.rotation.y=.114;h(18.34,-5.28,1.64,1.57,r);for(let[m,y]of[[18.46,-4.74],[18.75,-5.65],[17.81,-5.44]])h(m,y,.344,.222,r);let l=c(o("orchard",[1206,539,7,38]));a(18.34,r,-5.28,"lens",m=>Yy(m,l)),h(11.15,-4.99,2.61,2.03,r),a(11.15,r,-4.99,"rooflight",m=>qy(m,c(o("orchard",[170,640,550,240])),d));let p=c(o("lemon",[701,367,133,117])),b=c(o("lemon",[1191,308,185,150]));for(let[m,y,_,x,v,w]of[[10,-.12,.98,.94,p,2],[22,-.12,.98,.94,p,2],[16.71,-6.18,0,1.36,b,3],[17.22,-6.02,0,.76,p,2],[10.53,-6.35,0,1.13,b,2],[21.44,-1.05,0,1.04,b,3]]){h(m,y,_?.48:1.34,_?.48:1.21,r+_);let M=c(i.sprigs[w],16777215,!0);for(let S of a(m,r+_,y,"",g=>Wy(g,v,M)))S.scale.setScalar(x)}}function Vy({own:i,part:t,model:e},n){let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d"),o=421,a=()=>(o=o*16807%2147483647)/2147483647;function c(f,d,l,p,b,m){r.globalAlpha=m,r.beginPath(),r.ellipse(f,d,l,p,b,0,2*Ye),r.fill()}r.fillStyle="white";for(let[f,d,l,p]of[[130,240,195,230],[283,334,216,183],[422,264,226,166],[616,207,135,174],[641,392,127,131],[354,572,128,95],[126,492,115,101]])for(let b=0;b<47;b++){let m=a()*2*Ye,y=Math.sqrt(a()),_=f+l*y*Math.cos(m),x=d+p*y*Math.sin(m);for(let v=0;v<28;v++){let w=a()*2*Ye,M=a()*75;c(_+M*Math.cos(w),x+M*Math.sin(w),7+a()*13,3+a()*6,w,.25+a()*.64)}}r.globalCompositeOperation="destination-out";for(let f=0;f<224;f++){let d=a()*750,l=a()*670;for(let p=0;p<7;p++)c(d+a()*44,l+a()*36,8+a()*12,4+a()*8,a()*Ye,.66)}r.globalCompositeOperation="destination-in",r.globalAlpha=1;for(let[f,d]of[[1024,0],[0,768]]){let l=r.createLinearGradient(0,0,f,d);for(let[p,b]of[[0,0],[.055,1],[.845,1],[1,0]])l.addColorStop(p,"rgba(255,255,255,"+b+")");r.fillStyle=l,r.fillRect(0,0,1024,768)}let h=i(new be({map:i(new Dn(s)),color:2563134,transparent:!0,opacity:.492,depthWrite:!1})),u=t(new ne(8.93,6.7).rotateX(-Ye/2),h,14.55,n+.012,-3.5,1,1);u.userData.figure=!0,e(0,n+.018,0,"",({add:f})=>{for(let[d,l,p]of[[11.88,-4.186,7],[14.112,-3.419,6],[15.213,-5.18,9],[16.536,-5.62,6],[12.39,-1.217,4],[18.974,-4.81,12],[21.681,-3.46,7],[10.764,-1.792,7]])for(let b=0;b<p*3;b++){let m=a()*2*Ye,y=.14+a()*1.12,_=d+Math.cos(m)*y,x=l+Math.sin(m)*y;if(_<10.36||_>21.64||x>-.38)continue;let v=new Ve(1,5,3).scale(.033,.009,.057).rotateX(.131).rotateY(m);f(d>18||a()<.46?14420568:a()>.39?15181593:9605924,v,_,.002*a(),x)}},!1)}function Hy({model:i,map:t,paint:e,sprigs:n},s,r){let o=e(n[1],16777215,!0),a=e(t("stone",[650,52,581,124]));i(0,r,0,"",({add:c,box:h,bead:u})=>{let f=[[.082,0],[.08,.05],[.05,.09],[.1,.21],[.1,.27],[.05,.34],[.034,.44],[.065,.47],[.065,.5]],d=new Un(f.map(p=>new It(...p)),8);function l(p,b,m,y){let _=m-p,x=y-b,v=Math.abs(_||x),w=Math.floor(v/.38),M=Math.ceil(v/1.4);for(let S=0;S<M;S++){let g=(S+.5)/M;for(let[T,A,C]of[[.12,.24,.31],[.81,.14,.36]])c(a,new Pe(v/M,A,C).rotateY(_?0:Ye/2),p+g*_,T,b+g*x)}for(let S=1;S<w;S++)c(s,d.clone(),p+_*S/w,.24,b+x*S/w)}for(let[p,b]of[[10,17],[19,22]])l(p,-.12,b,-.12);l(10,-6.95,19.45,-6.95);for(let p of[10,22])l(p,-6.95,p,-.12);for(let[p,b]of[[10,-.12],[13.52,-.12],[17,-.12],[19,-.12],[22,-.12],[10,-6.95],[16.61,-6.95],[19.45,-6.95],[22,-6.95]])h(s,p,.45,b,.38,.9,.38),h(s,p,.92,b,.47,.12,.47);for(let p of[10,13.52,17,19,22])c(o,Hr(1.04,.99,0,.16),p,.54,.114),c(o,Hr(.86,.74,Ye,.18),p,.62,-.34);for(let p of[-1,1]){let b=20.55+p*1.156,m=20.55+p*.89;h(s,b,-.845,-6.21,.242,2,1.62),h(s,b,-1.364,-7.866,.242,1.054,1.793),h(s,b,-.476,-7.866,.242,.951,2.192,0,-Math.atan(.5)),h($i,m,-.197,-7.636,.073,.071,2.69,0,-Math.atan(.5));for(let y=0;y<=4;y++){let _=.391-.291*y,x=-6.46-.582*y;h($i,m,_-.427,x,.045,.871,.045),u($n,m,_,x,.057)}}h(s,20.55,-1.74,-9.41,2.47,.41,1.34),h(s,19.394,-1.36,-9.41,.242,1.16,1.34),h(s,20.55,-1.604,-10.08,2.47,.661,.25),h($n,20.55,-.655,-10.08,2.47,.073,.093);for(let p=-5;p<=5;p++)h($i,20.55+p*.23,-.967,-10.08,.041,.662,.041);for(let p=0;p<10;p++){let b=-.17*p,m=-5.57-.34*p;h(12413511,20.55,b-.21,m,2.11,.42,.34),h(a,20.55,b-.025,m,2.11,.058,.337),h(16569496,20.55,b-.022,m-.155,2.01,.047,.048)}})}function Hr(i,t,e,n,s=0){let r=new ne(i,t,6,4),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a)*2/i,h=o.getY(a)*2/t;o.setZ(a,n*(1-c*c-h*h*.64))}return r.computeVertexNormals(),r.rotateX(s).rotateY(e)}function Wy({turn:i,add:t},e,n){for(let[a,c]of[[.046,.187],[.356,.276],[.461,.22]])t($n,new oe(c,.012,6,24).rotateX(Ye/2),0,a,0);let s=i(e,[[.155,0],[.19,.025],[.19,.067],[.273,.18],[.292,.29],[.268,.385],[.214,.43],[.216,.49],[.186,.49],[.181,.43],[0,.43]],0,0,0),{position:r,uv:o}=s.attributes;for(let a=0;a<o.count;a++)o.setXY(a,.5+.473*r.getX(a)/.292,r.getY(a)/.49);for(let a=0;a<4;a++){let c=Ye*a/2+.21;t(n,Hr(.87,.668,c,.174,-.26),.146*Math.sin(c),.683+.056*(a%2),.146*Math.cos(c))}t(n,Hr(.81,.65,.24,.12).rotateX(-1.28),0,.819,0)}function Xy({box:i,curve:t,bead:e,turn:n},s){for(let r of[-1,1]){let o=.82*r;for(let a of[-.24,.24])n($i,[[.068,0],[.064,.044],[.04,.07],[.028,.29],[.051,.4],[.045,.48]],o,0,a),n($n,[[.066,.027],[.066,.055],[.046,.075]],o,0,a),e(mi,o,.468,1.29*a,.027);i($i,o,.45,0,.103,.1,.61),t(Vr,.033,[[o,.48,.239],[o,.72,.218],[o,.732,-.14],[o,.92,-.26],[o,.77,-.27],[o,.48,-.25]]),t($i,.033,[[o,.49,-.25],[o,.959,-.27],[o*.67,1.056,-.27],[o*.31,1.226,-.27],[0,1.29,-.27]]);for(let[a,c]of[[0,1],[1,.76],[2,.57]]){let h=r*(.234+a*.235),u=.919-.053*a;t(Vr,.022,Array.from({length:24},(f,d)=>{let l=.276*(1-d/30)*c,p=d*.32-Ye/2;return[h+Math.cos(p)*l*r,u+Math.sin(p)*l,-.27]}),24),e($n,h,u,-.27,.035)}e(mi,o,.731,.213,.044),t(Vr,.017,[[o,.413,-.174],[o,.217,.032],[o,.293,.143],[o,.407,.078]]),t(Vr,.014,[[0,.861,-.27],[r*.074,.943,-.27],[r*.071,.885,-.27]]);for(let a of[-.243,.243])n(Vr,[[.03,.136],[.052,.162],[.045,.185],[.03,.204]],o,0,a),n(mi,[[.052,.16],[.052,.174]],o,0,a);t($i,.017,[[o,.492,.021],[o,.644,.086],[o,.69,.178],[o,.633,.198],[o,.628,.17]]),t(Vr,.021,[[o,.112,.239],[o*.871,.271,.239],[o*.67,.394,.239],[o*.618,.311,.239],[o*.722,.301,.239]]),t(Vr,.019,[[0,.741,-.27],[r*.13,.952,-.27],[r*.104,1.115,-.27],[0,1.172,-.27]]),t($n,.012,[[o,.961,-.269],[o*.654,1.08,-.269],[o*.3,1.249,-.269],[0,1.312,-.269]])}i(s,0,.423,0,1.78,.074,.55);for(let r=-2;r<=2;r++)i(s,0,.497,.115*r,1.78,.07,.098);i($n,0,.493,.282,1.78,.023,.016),i($i,0,.666,-.26,1.69,.052,.052),i($i,0,.94,-.27,.035,.66,.04),e(mi,0,1.287,-.27,.044),e($n,0,1.131,-.267,.041,.075,.051),i(14987628,.27,.632,.018,.43,.252,.031,0,-.786),i(16774356,.27,.643,.029,.43,.252,.022,0,-.786);for(let r of[-1,1])t(10966555,.007,[[.27+.21*r,.739,-.049],[.27,.632,.057]],2),t(13866590,.004,[[.27+.21*r,.565,.127],[.27+.074*r,.665,.023]],2);e(11215120,.27,.633,.062,.037,.032,.028),e(15697197,.27,.649,.082,.015,.012,.01)}function Yy({add:i,turn:t,curve:e,bead:n},s){let r=[];for(let a=0;a<3;a++){let c=2*Ye*a/3+.22,h=.553*Math.sin(c),u=.553*Math.cos(c),f=p=>new W(h*(1-.86*p),.016+1.252*p,u*(1-.86*p)),d=f(1).sub(f(0)),l=new Xi().setFromUnitVectors(new W(0,1,0),d.clone().normalize());for(let[p,b,m,y]of[[Gy,0,1,.037],[$n,0,.071,.044],[mi,.32,.386,.052],[$n,.9,1,.049]])i(p,new jt(y,y*.91,(m-b)*d.length(),10).applyQuaternion(l),...f((b+m)*.5));n($n,h,.025,u,.06,.025,.06);for(let[p,b,m]of[[.092,.04,.019],[.338,.055,.013],[.87,.046,.039],[.94,.054,.019]])i(p<.14?mi:9194005,new jt(b,b,m,12).applyQuaternion(l),...f(p));r.push([...f(.35)])}for(let a=0;a<3;a++)e($n,.015,[r[a],r[(a+1)%3]],2),e($n,.012,[r[a],[0,.482,0]],2);t($i,[[.041,.407],[.056,.445],[.056,.48],[.026,.5],[.025,1.237]],0,0,0);for(let a of[-1,1])e($n,.022,[[0,1.274,0],[0,1.345,a*.147],[0,1.556,a*.145]]),n(mi,0,1.553,a*.151,.045);t($n,[[.124,1.209],[.124,1.287],[.074,1.308],[.074,1.44],[.107,1.45],[.107,1.49]],0,0,0);for(let a of[-.092,.092])n(mi,0,1.375,a,.058);function o(a,c,h,u){let f=new jt(u,u,h-c,28),d=f.attributes.uv;if(a===s)for(let l=0;l<d.count;l++){let p=.49-.43*Math.sin(d.getX(l)*2*Ye);d.setXY(l,d.getY(l),p)}i(a,f.translate(0,(c+h)/2,0).rotateZ(-1.27).rotateY(-.61),0,1.565,0)}o(s,-.68,.66,.091),o(s,-.32,.649,.122),o(mi,-.603,-.59,.101),o(mi,.56,.576,.132),o($i,-.759,-.64,.063);for(let[a,c]of[[-.676,.105],[-.338,.137],[-.119,.139],[.217,.138],[.624,.156]])o(8208660,a-.026,a+.027,c),o(mi,a-.018,a+.013,c+.009);o($n,.65,.713,.157),o(1256770,.712,.717,.132),o(3700370,.718,.722,.104),n(16772557,.541,1.823,.411,.021),o(mi,-.784,-.746,.078),o(1126728,-.789,-.781,.059)}function qy({add:i,box:t,bead:e},n,s){let r=Math.atan2(.56,.64),o=Math.hypot(.56,.64);t(10306598,0,.111,0,1.665,.222,1.472);for(let a of[-1,1])for(let c=-3;c<=3;c++)t(c%2?10505264:12804153,c*.238,.118,a*.74,.234,.208,.032);for(let a=-5;a<=5;a++){let c=a*.151;i(14574373,new jt(.075,.075,1.49,9,1,!0,Ye/2,Ye).rotateX(Ye/2),c,.221,0);for(let h of[-1,1]){let u=new hs(.056,.075,9,1,0,Ye);i(16750929,u.rotateY(h<0?Ye:0),c,.221,.747*h),i(6563608,new vn(.056,9,0,Ye).rotateY(h<0?Ye:0),c,.221,.748*h)}}t(s,0,.308,0,1.55,.072,1.28),t(s,0,.865,0,1.6,.08,.096);for(let a of[-1,1]){for(let u=0;u<4;u++){let f=new ne(.366,o),d=f.attributes.uv;for(let l=0;l<4;l++){let p=(u+.085+.83*d.getX(l))/4,b=d.getY(l);d.setXY(l,b?.052+.588*p:.387+.545*p,b?.819+.115*p:.049+.19*p)}i(n,f.rotateX(r-Ye/2).rotateY(a<0?Ye:0),a*(u-1.5)*.374,.594,.32*a)}for(let u=-2;u<=2;u++){let f=u*.374;t($i,f,.596,.32*a,.053,.09,o+.04,0,r*a),t(mi,f,.632,.354*a,.017,.027,o+.01,0,r*a)}t(Vr,0,.613,.342*a,1.543,.041,.047,0,r*a),t(mi,0,.338,.641*a,1.536,.017,.012);for(let u of[-.64,0,.64]){let f=u?.394:.971;t($n,a*.751,f-.07,u,.086,.113,.086),e(mi,a*.751,f,u,.063)}let c=new vn(1,3,Ye/2).scale(.74,.373,1),h=c.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,.435+.085*h.getX(u),.273+.25*h.getY(u));i(n,c.rotateY(a*Ye/2),a*.74,.494,0)}}function Zy({model:i,contact:t,map:e,paint:n,intact:s,sprigs:r,own:o},a){let c=e("orchard",[297,348,61,93]);c.wrapS=c.wrapT=Ln;let h=n(c),u=n(r[0],16777215,!0),f=n(r[0],10204316,!0),d=n(r[3],16777215,!0),l=n(e("bloom",[435,345,77,88])),p=n(e("bloom",[74,260,53,67]));t(13.36,-5.96,2.82,1.84,a),t(15.02,-5.69,1.16,.54,a);let b=i(13.36,a,-5.97,"swing",({add:_,curve:x,turn:v})=>{v(12015928,[[.75,0],[.78,.113],[.8,.123],[.8,.17],[.695,.17],[.69,.1]],-.227,0,0),v(6633766,[[.699,.099],[0,.099]],-.227,0,0);function w(M,S,g){let T=new si(g.map(k=>new W(...k))),A=g.length*3,C=10,R=new ri(T,A,1,C),D=R.attributes.position,O=new W,U=T.getLength();for(let k=0;k<=A;k++){let F=k/A,J=T.getPointAt(F);for(let ot=0;ot<=C;ot++){let gt=k*(C+1)+ot,ct=(M+(S-M)*F)*(1+.11*Math.sin(ot*Ye*.8+5*F));R.attributes.uv.setXY(gt,Math.ceil(M*9)*ot/C,F*U),O.fromBufferAttribute(D,gt).sub(J).multiplyScalar(ct).add(J),D.setXYZ(gt,O.x,O.y,O.z)}}R.computeVertexNormals(),_(h,R)}for(let M=0;M<8;M++){let S=Math.cos(M*.785),g=Math.sin(M*.785)*.72;w(.166,.022,[[S*.25-.176,.68,g*.25],[S*.373-.259,.217,g*.38],[S*.73-.227,-.023,g*.8]])}w(.443,.119,[[-.302,0,0],[-.192,.741,.004],[.33,1.602,.054],[.865,2.294,.121],[1.317,3.594,.196]]),w(.118,.031,[[-.417,.217,.231],[-.442,.613,.161],[-.174,1.14,.199],[.017,1.45,.173]]),w(.118,.051,[[-.081,.261,.373],[.038,.621,.211],[.105,.939,.194],[.371,1.381,.108]]),w(.106,.017,[[.813,2.18,.347],[1.114,2.259,.347],[1.348,2.21,.328]]),w(.236,.049,[[.19,1.56,0],[-.293,2.177,.025],[-1.45,2.596,.11],[-2.104,2.83,.095]]),w(.17,.06,[[-.27,2.187,.02],[-.66,2.747,.51],[-.633,3.14,.89]]),w(.21,.047,[[.52,1.872,.13],[1.24,2.164,.26],[1.77,2.202,.28],[2.58,2.623,.346],[2.855,3.339,.41]]),w(.119,.042,[[1.937,2.288,.28],[2.01,2.82,-.46],[2.38,3.097,-.67]]),w(.164,.044,[[.72,2.142,.12],[.45,2.816,-.62],[.183,3.316,-1.01]]),w(.103,.021,[[2.55,2.631,.342],[3.12,2.814,.146],[3.614,3.221,.133]]),w(.114,.027,[[.954,2.724,.131],[1.593,3.031,.287],[2.137,3.606,.519]]),w(.118,.023,[[-.91,2.417,.097],[-1.14,2.984,-.26],[-1.779,3.273,-.61]]),w(.097,.021,[[-1.439,2.595,.11],[-1.672,2.481,.461],[-2.159,2.566,.936]]),w(.096,.035,[[-.788,2.394,.013],[-.562,2.958,-.368],[-.724,3.511,-.388]]);for(let M of[[[.06,1.391,.328],[.095,1.489,.305],[.135,1.561,.295],[.2,1.561,.33],[.217,1.521,.357],[.167,1.485,.345],[.101,1.485,.309]],[[.136,1.485,.329],[.166,1.391,.386]],[[.239,1.476,.388],[.274,1.476,.382],[.309,1.476,.365]],[[.292,1.515,.384],[.258,1.438,.376]],[[.482,1.561,.31],[.448,1.464,.291],[.407,1.391,.278],[.32,1.391,.328]]])x(6434839,.019,M,M.length*2),x(16765065,.013,M.map(([S,g,T])=>[S,g,T+.012]),M.length*2)}),m=i(13.36,a,-5.97,"swing",Jy);s(m,15.02,a+2.21,-5.69,1.13);for(let _ of m)_.renderOrder=3;let y=i(13.36,a,-5.97,"",({add:_})=>{for(let x=0;x<8;x++){let v=x*Ye/4;_(d,Hr(.684,.461,v,.12,-.294),-.227+.608*Math.sin(v),.243,.615*Math.cos(v))}for(let[x,v,w,M,S,g]of[[-2.114,2.673,.53,.781,.649,.795],[-1.856,3.016,-.368,.992,.684,.781],[-1.119,3.28,-.617,.987,.733,.92],[-.687,3.165,.769,.87,.719,.78],[-.209,3.583,-.326,1.226,.827,1.116],[.472,3.247,-1.03,1.077,.641,.966],[.751,3.663,.731,1.078,.795,1.021],[1.525,3.781,-.347,.994,.934,.938],[2.078,3.259,-.95,.864,.788,.927],[2.413,3.996,.517,.947,.858,.956],[3.087,3.763,-.26,1.06,.889,1.04],[3.558,3.031,.407,.841,.649,.864]]){let T=Math.atan2(x-.47,w*2);for(let A=0;A<5;A++){let C=T+A*2*Ye/5,R=.153*Math.sin(6*x+4*A);_(A===3?f:u,Hr(1.469*M,1.886*S,C,.288,-.248+R),x+.46*M*Math.sin(C),v+R,w+.464*g*Math.cos(C))}_(f,Hr(1.627*M,1.492*g,T,.26,.859),x,v-.346*S,w),_(u,Hr(1.626*M,1.477*g,T,.33,-1.139),x,v+.422*S,w)}for(let[x,v,w,M]of[[-2.567,2.382,.861,.103],[-2.143,2.571,1.135,.138],[-1.59,2.422,.688,.12],[-1.452,3.181,.517,.114],[-1.014,2.782,1.174,.129],[-.737,2.969,1.363,.111],[-.352,2.683,1.131,.119],[-.217,3.537,.744,.135],[.419,3.199,1.303,.129],[.752,3.272,1.592,.097],[1.092,3.393,1.528,.124],[1.621,3.154,.947,.118],[2.166,3.485,1.069,.124],[2.399,3.624,1.186,.106],[2.978,2.991,.763,.117],[3.276,2.786,.943,.128],[3.51,2.723,1.076,.111],[3.92,2.836,.813,.119],[-1.61,2.641,-.933,.132],[-.736,2.91,-1.351,.111],[.648,2.834,-1.702,.128],[1.609,2.945,-1.357,.117],[2.47,2.863,-1.476,.11],[3.245,2.881,-.903,.137]]){let S=.48*Math.sin(29*x),g=new Ve(1,10,8),T=g.attributes.position;for(let A=0;A<T.count;A++){let C=T.getY(A);g.attributes.uv.setXY(A,.502+.438*T.getX(A),.536+.444*C),T.setY(A,1.234*C+.191*C**11)}g.computeVertexNormals(),_(l,g.scale(.93*M,.93*M,.93*M).rotateZ(S),x,v,w);for(let A of[-1,1]){let C=new Ve(1,6,4).scale(1.17*M,.462*M,.169*M).rotateZ(A*.36).rotateX(.533*A);_(p,C,x+M*(A-Math.sin(S)),v+M*1.619,w)}}});for(let _ of[...b,...y]){let x=_.material=o(_.material.clone());x.transparent=!0,x.forceSinglePass=!0,x.defines={...x.defines,CANOPY:1},_.renderOrder=2}}function Jy({add:i,curve:t}){t(13142599,.028,[[1.66,2.16,.28],[1.66,1.081,.28]]),t(16762467,.012,Array.from({length:61},(r,o)=>[1.66+.025*Math.cos(o),1.242+o*.013,.28+.025*Math.sin(o)]),60);for(let r=-1;r<=1;r++)i(r?13142599:16762467,new oe(.152,.027,6,16).rotateY(Ye/2),1.66+r*.054,2.201,.28),i(13142599,new oe(.046,.016,6,12).rotateX(Ye/2),1.66,1.2+r*.041,.28);i(2564135,new oe(.356,.108,10,32).rotateY(.43),1.66,.667,.28);for(let r of[-1,1])i(5128513,new oe(.327,.009,6,30).translate(0,0,.105*r).rotateY(.43),1.66,.667,.28);for(let r=0;r<34;r++){let o=r*Ye/17;for(let a of[-1,1])i(4470581,new Pe(.06,.024,.069).rotateY(a*.233).translate(0,.456,a*.034).rotateZ(o).rotateY(.43),1.66,.667,.28)}i(13142599,new oe(.128,.031,6,20).rotateY(Ye/2+.43),1.66,1.025,.28)}var Tn=Math.PI,da=25,Mn=1522492,Gi=13667121,hr=16763497,ua=7812639,uo=16769703;function $y(i){let{model:t}=i,{mahogany:e,chestnut:n,bronze:s,steel:r,glass:o,halo:a,bulb:c}=pi(i),h=o(!1,!0),u=new qe,f=t(0,0,0,"",({box:d,add:l,panel:p,curve:b,turn:m})=>{let y=ki(l);d(ua,0,-.08,0,4.65,.14,2.54),d(ua,0,2.47,0,4.65,.14,2.54);for(let _=-6;_<=6;_++)d(_%2?n:e,0,-.009,_*.187,4.61,.028,.179),d(n,0,2.405,_*.187,4.61,.042,.185);for(let _ of[-1,1]){let x=_*1.21;for(let[M,S,g]of[[.724,.018,1.327],[.79,.031,1.367],[.857,.013,1.402],[2.092,.014,1.316]])d(s,0,M,x,4.61,S,2*(g-1.21));d(n,0,.423,x,4.61,.853,.12),d(e,0,.82,x,4.61,.065,.317),d(ua,0,.766,x,4.61,.041,.163),d(n,0,2.31,x,4.61,.26,.17),d(s,0,2.17,x,4.61,.044,.188),d(e,0,2.087,x,4.61,.133,.152);for(let M of[-2.21,-.866,.866,2.21]){d(e,M,1.531,x,.116,1.43,.14),d(n,M,1.53,x,.083,1.34,.16);for(let S of[-1,1])d(s,M+S*.033,1.526,x,.012,1.35,.171),d(ua,M+S*.063,1.54,x,.015,1.297,.125);for(let S of[.908,2.035]){d(s,M,S,x,.154,.063,.184),d(e,M,S+.044,x,.139,.028,.176);for(let g of[-1,1])y(hr,M+g*.047,S,_*1.112,.011),y(uo,M+g*.044,S+.004,_*1.102,.004)}d(e,M,.882,x,.142,.046,.235),d(s,M,.879,x,.162,.019,.245),d(Mn,M,1.197,_*1.122,.052,.192,.018);for(let S of[1.128,1.269])y(Gi,M,S,_*1.108,.011);b(s,.01,[[M,1.137,_*1.11],[M,1.157,_*1.057],[M,1.227,_*1.057],[M,1.26,_*1.11]],10)}for(let M=-2;M<=2;M++){let S=M*.856;d(e,S,.391,_*1.146,.786,.539,.033),d(n,S,.391,_*1.119,.739,.49,.021);for(let g of[-1,1]){d(Gi,S+g*.365,.392,_*1.104,.012,.496,.016),d(s,S,.392+g*.243,_*1.104,.729,.012,.017);for(let T of[-1,1])b(Gi,.008,[[.181,.239],[.236,.201],[.242,.145],[.294,.157],[.362,.114]].map(([C,R])=>[S+g*C,.391+T*R,_*1.096]),6)}l(s,new oe(.097,.009,5,18),S,.391,_*1.092);for(let g=0;g<8;g++){let T=g*Tn/4;d(hr,S+.051*Math.cos(T),.391+.051*Math.sin(T),_*1.09,.074,.011,.014,T)}}for(let M of[-1.534,0,1.534]){let S=M===0?.853:.651;p(h,M,1.447,x,2*S,1.183,_===1?Tn:0);let g=new mn;g.moveTo(-S,1.712),g.bezierCurveTo(-.946*S,2.094,.946*S,2.094,S,1.712),g.lineTo(S,2.106),g.lineTo(-S,2.106),g.closePath(),l(e,new Nn(g,{depth:.091,bevelEnabled:!1,curveSegments:18}),M,0,x-.046);for(let[T,A,C]of[[n,.041,0],[s,.011,-.028],[hr,.005,-.017]])b(T,A,[[-1,1.701],[-.966,1.78],[-.788,1.89],[-.475,1.956],[0,1.981],[.475,1.956],[.788,1.89],[.966,1.78],[1,1.701]].map(([D,O])=>[M+D*S,O+C,x-_*(.041-C)]),28);for(let T of[-1,1]){let A=M+T*(S-.094);l(s,new oe(.046,.007,5,18),A,1.953,_*1.148),y(hr,A,1.953,_*1.144,.027,.027,.016)}}let v=_*2.23;d(n,v,.42,0,.13,.84,2.42),d(e,v,2.31,0,.14,.28,2.44);for(let M of[-.896,0,.896])p(h,v,1.53,M,M===0?1.199:.55,1.285,Tn/2);for(let M of[-.61,.61]){d(e,v,1.53,M,.13,1.41,.113),d(s,v,1.53,M,.15,1.43,.019);for(let S of[.941,2.099])d(s,v,S,M,.158,.062,.156),y(hr,v-_*.083,S,M,.014);for(let S of[-1,1])b(s,.016,[[v,1.944,M],[v,2.061,M+.048*S],[v,2.139,M+.206*S]])}d(e,v,.863,0,.229,.098,2.38),d(s,v,.912,0,.239,.019,2.391),d(s,v-_*.367,.387,0,.571,.022,2.24),d(Gi,v,2.17,0,.18,.052,2.43);for(let M=0;M<5;M++){let S=M%2?n:e,g=v-_*(.181-M*.01);l(S,new Pe(2.228,.072,.084).rotateY(Tn/2),g,.517+M*.08,0),l(n,new Pe(2.221,.05,.1).rotateY(Tn/2),v-_*(.172+M*.106),.451,0);for(let T of[-.936,.936])y(Gi,g-_*.045,.517+M*.08,T,.009,.017,.017),y(hr,v-_*(.172+M*.106),.478,T,.013,.004,.013)}d(e,v-_*.367,.398,0,.566,.068,2.23);for(let M of[-.963,.963])d(r,v-_*.31,.194,M,.15,.39,.15),d(Mn,v-_*.118,.642,M,.056,.368,.105),b(s,.024,[[v-_*.167,.731,M],[v-_*.522,.724,M],[v-_*.571,.655,M],[v-_*.563,.461,M]],12),d(n,v-_*.344,.745,M,.377,.044,.077);d(e,_*1.348,2.325,0,.111,.14,2.361);for(let M of[-.84,.84]){for(let S of[2.081,2.266])d(s,_*1.348,S,M,.072,.03,.064);d(ua,_*1.348,2.183,M,.047,.231,.045),l(s,new oe(.079,.014,7,24),_*1.348,2.001,M),l(hr,new oe(.078,.005,6,24),_*1.348,2.001,M-Math.sign(M)*.013)}let w=_*1.543;m(s,[[0,2.398],[.131,2.366],[.118,2.31],[.044,2.287],[.032,2.172],[.126,2.134],[.142,2.079],[0,2.079]],w,0,0),y(c,w,2.035,0,.099,.103,.099),p(a,w-_*.11,2.054,0,.761,.761,_*Tn/2)}},!1);for(let d of f)d.castShadow=d.material===e||d.material===n;return u.add(...f),u}function Ky({kit:i,plaster:t}){let{steel:e,bronze:n,mahogany:s}=pi(i),r=Math.atan($t.rise),o=Math.hypot(1,$t.rise),a=da+9.61,c=da/2,h=c*$t.rise;i.model(c,h,0,"",({box:u,add:f})=>{let d=ki(f);function l(p,b,m,y,_){u(p,0,b,m,a*o,y,_,r)}u(10706758,0,-8.13,0,a,12.98,3.13).applyMatrix4(new Re().makeShear($t.rise,0,0,0,0,0)),l(t,-1.676,0,.244,3.262),l(s,-1.452,0,.206,3.11);for(let p of[-1,1])l(e,-1.244,p*.132,.066,.068),l(Gi,-1.2,p*.132,.024,.051);l(Mn,-1.17,0,.049,.055);for(let p of[-1,1]){l(e,-1.187,p*.87,.33,.21),l(n,-1.007,p*.87,.073,.25),l(16769960,-.965,p*.921,.011,.112),l(t,-1.432,p*1.541,.246,.187);for(let b of[-14,-10,-6,-2,2,6,10,14])u(t,b,b*$t.rise-8.125,p*1.494,.373,12.979,.173)}for(let p=-24;p<=24;p++){let b=p*.699,m=b*$t.rise;u(s,b,m-1.309,0,.215,.165,2.816,r);for(let y of[-1.078,1.078])u(Mn,b,m-1.227,y,.105,.055,.117,r);p%4===0&&f(Mn,new jt(.087,.087,.145,12).rotateX(Tn/2),b,m-1.259,0)}for(let p of[-1,1]){let b=(a/2-.739)*p,m=b*$t.rise-.999;for(let y of[-.87,.87])u(Mn,b,m+.451,y,.16,.9,.208),u(Mn,b+p*.285,m+.356,y,.139,.906,.142,p*.669),f(Gi,new jt(.163,.163,.174,14).rotateZ(Tn/2),b-.17*p,m+.824,y);u(ua,b,m+.819,0,.209,.312,2.413);for(let y of[-1.101,-.691,.691,1.101])d(hr,b-p*.112,m+.819,y,.048);for(let y of[-.29,0,.29])u(uo,b-p*.111,m+.819,y,.016,.322,.104,0,.408)}},!1)}function E1({kit:i,plaster:t,pot:e,bushes:n},s){let r=s*$t.rise,o=s===0?-1:1,a=i.paint(i.map("stone",[629,629,623,623])),c=i.paint(i.map("stone",[4,632,618,618])),{mahogany:h,bronze:u,steel:f,bulb:d,halo:l}=pi(i),p=new Re().makeShear($t.rise,0,0,0,0,0),b=i.model(s,r,0,"",({box:m,curve:y,panel:_,add:x})=>{let v=ki(x);m(c,0,-6.186,4.48,7.44,12,6.002),m(t,0,-.169,4.48,7.467,.216,6.019),m(12016953,0,-.309,4.48,7.541,.082,6.083);for(let S of[-1,1]){for(let g of[1.611,3.486,5.361,7.246])m(t,S*3.721,-6.182,g,.387,12,.284);m(Mn,S*3.863,-.389,4.474,.132,.099,6.052);for(let g=0;g<5;g++)_(a,S*3.741,-1.24,2.56+g*.961,.667,.667,S*Tn/2);m(3101015,0,-.057,4.411+2.218*S,6.674,.011,.038),m(11490612,0,-.057,4.411+2.312*S,6.861,.011,.104)}m(t,0,.057,7.309,7.46,.236,.294),m(t,0,.864,7.309,7.46,.131,.308);for(let S=-9;S<=9;S++){let g=S*.389;S%3===0?(m(t,g,.454,7.309,.186,.923,.198),m(uo,g,.956,7.309,.244,.057,.27),v(Gi,g,.989,7.309,.064)):(m(Mn,g,.489,7.309,.043,.717,.043),v(Gi,g,.673,7.309,.066,.116,.066)),S!==9&&x(Mn,new oe(.149,.021,6,14),g+.194,.437,7.309)}for(let S of[-1,1]){let g=S*2.928,T=g*$t.rise;for(let A of[-1.724,2.943]){let C=A>0?-.086:T-2.152,R=3.497+T;m(t,g,(R+C)/2,A,.391,R-C,.39),m(t,g,R-.344,A,.531,.253,.49),m(f,g,R-.237,A,.57,.131,.495),m(u,g,R-.445,A,.553,.062,.481),y(Mn,.051,[[g,R-.528,A],[g-S*.238,R-.16,A],[g-S*.87,R+.011-S*.87*$t.rise,A]]),v(Gi,g,R-.615,A,.241,.062,.223),_(a,g,1.407,A-Math.sign(A)*.202,.331,.331,A>0?Tn:0),_(i.paint(n[S>0?3:4],16777215,!0),g,R-.192,A-Math.sign(A)*.28,2.179,1.619,A>0?Tn:0)}m(f,g,3.535+T,.57,.272,.199,5.762),m(Mn,S*3.616,.841,4.521,.054,.046,5.883);for(let A=0;A<=13;A++)m(Mn,S*3.616,.404,1.628+A*.446,.042,.926,.036)}m(h,0,3.757,.622,7.467,.29,5.924).applyMatrix4(p),m(12142632,0,3.947,.622,7.638,.104,6.14).applyMatrix4(p);for(let S=-15;S<=15;S++){let g=new jt(.105,.105,7.633,8).rotateZ(Tn/2).applyMatrix4(p);x([14972727,12535844,15099185,13522473][(S+15)%4],g,0,4.012,.618+S*.2)}for(let S of[-1.724,2.943])m(Mn,0,3.548,S,7.209,.231,.166).applyMatrix4(p),m(Gi,0,3.427,S,7.24,.061,.187).applyMatrix4(p);for(let S of[-1.531,1.531]){let g=3.461+S*$t.rise;m(Mn,S,g-.149,-1.724,.052,.361,.044),x(u,new ii(.179,.136,8),S,g-.344,-1.724),v(d,S,g-.481,-1.724,.123,.131,.123),_(l,S,g-.481,-1.601,.57,.57)}let w=o*1.866,M=3.56+w*$t.rise;if(m(f,w,(M+2.23)/2,2.905,.102,M-2.23,.11),m(u,w,2.24,2.905,.172,.106,.15),s===0){for(let S=-5;S<=5;S++){let g=S*.639,T=2.473+.019*S*S;m(Mn,g,T,4.111,.655,.024,.021,S*.059);let A=new ii(.271,.418,3).rotateZ(Tn).scale(1,1,.132);x([12073513,16692017,2533018][(S+5)%3],A,g,T-.201,4.111)}for(let S of[-3.481,3.481]){let g=3.731+$t.rise*S,T=2.973;m(Mn,S,(g+T)/2,4.111,.044,Math.abs(g-T)+.073,.043),m(Mn,S,g,3.802,.061,.097,.774),v(hr,S,T,4.111,.072)}}},!1);for(let m of b)m.castShadow=m.material===h||m.material===t;Ld(i,s+1.411*o,r+2.28,2.905,-o);for(let m of[-1,1])e(s+m*1.917,4.398,r-.061,m*o>0?2:s===0?1:0,s===0?1.727:1.493)}function jy({kit:i,pot:t,bushes:e,plaster:n}){let{map:s,paint:r,model:o}=i,a=r(s("shutters")),{mahogany:c,bronze:h}=pi(i),u=[12469799,14645051,14114091,11352872,15365434],f=r(s("stone",[4,632,618,618])),d=[a,r(s("bottega")),r(s("doorway"))];for(let l=0;l<5;l++){let p=.83+l*5.81,b=-5.328+l%2*.779,m=p*$t.rise-1.711;o(p,m,b,"",({box:y,panel:_,add:x})=>{let v=ki(x);y(f,0,-1.266,-1.913,5.791,12.314,3.826),_(d[l%3],0,2.422,.014,5.775,4.873),y(n,0,-.097,.373,5.788,.183,1.252),y(n,0,4.81,-1.739,5.859,.202,4.239),y(12932401,0,4.981,-1.81,5.979,.187,4.416);for(let w=-13;w<=13;w++)x(u[(w+13)%5],new jt(.117,.117,4.538,8).rotateX(Tn/2),w*.217,5.068,-1.778),x(7418651,new vn(.081,8,0,Tn),w*.217,5.068,.497);if(y(c,0,4.656,.311,5.892,.113,.133),y(Mn,0,.747,.836,5.759,.067,.086),y(12684099,0,.796,.836,5.733,.036,.088),l===1||l===4){y(5322275,0,1.614,.045,.045,2.771,.076);for(let w of[-1,1])y(9913906,w*.862,1.387,.081,.088,2.838,.152),v(Gi,w*.112,1.577,.118,.053);x(uo,new oe(.866,.063,5,32,Tn),0,2.633,.091)}for(let w of[-1,1])y(n,w*2.31,.013,.592,.212,.246,.552),y(Mn,w*2.31,.438,.836,.084,.927,.092),v(Gi,w*2.31,.959,.836,.066);for(let w=-7;w<=7;w++)y(Mn,w*.391,.369,.836,.043,.746,.043);for(let w of[-1,1])y(n,2.798*w,2.414,.018,.241,4.88,.257),y(Mn,2.846*w,.747,.42,.055,.052,.899),y(13142105,2.89*w,2.434,-1.876,.071,4.844,3.713);if(l===0||l===3)for(let w of[-1.867,0,1.867]){if(y(n,w,1.141,.111,1.082,.117,.219),w===0){let M=l===0?11871520:1532252;for(let S=-3;S<=3;S++){let g=S%2?M:uo;y(g,S*.287,3.341,.482,.288,.05,1.081,0,.187),y(g,S*.287,3.179,1.011,.288,.189,.051),x(g,new jt(.142,.142,.054,14).rotateX(Tn/2),S*.287,3.103,1.011)}for(let S of[-1,1])y(Mn,S*.894,2.978,.536,.049,.05,1.168,0,-.46)}for(let M of[-.394,.394])y(n,w+M,.977,.091,.112,.271,.143)}for(let w of[-2.693,-1.188,1.188,2.693])y(n,w,-.507,.469,.136,1.104,.213,0,.72);_(r(e[4],16777215,!0),1.68,4.171,.39,2.287,1.91)},!1);for(let y of[-1,1])t(p+y*1.648,b+.457,m,l%3,1.127)}for(let[l,p,b]of[[5.63,6.3,2.27],[9.841,7.24,2.56],[14.366,5.25,2.27],[19.219,6.01,2.61]]){let m=l*$t.rise-b;o(l,m,p,"",({box:y,add:_})=>{y(f,0,-5.526,0,4.839,10.86,3.583),y(n,0,-.082,0,4.977,.169,3.751);for(let x of[-1,1])y(13720626,0,.254,x*.986,5.081,.16,2.061,0,x*.24);_(14843979,new jt(.123,.123,5.204,12).rotateZ(Tn/2),0,.511,0);for(let x of[-1,1])for(let v=-11;v<=11;v++){let w=new jt(.113,.113,2.109,8).rotateX(Tn/2+.24*x);_(u[(v+11)%5],w,v*.217,.325,x*.986)}y(n,.97,.444,.783,.513,1.412,.423),y(11419685,.97,1.168,.783,.663,.139,.554)},!1)}o(da+5.618,da*$t.rise,0,"",({box:l,panel:p,add:b})=>{l(f,1.948,-2.889,0,3.898,13.844,7.74),l(n,1.813,3.972,0,4.641,.215,8.012),l(12145714,1.931,4.122,0,4.994,.157,8.247),p(a,-.01,2.058,0,7.651,3.869,-Tn/2);for(let m=-16;m<=16;m++){let y=new jt(.133,.133,4.956,9).rotateZ(Tn/2);b(u[(m+16)%5],y,1.913,4.206,m*.247)}l(c,-.386,3.767,0,.337,.177,8.038),l(h,-.556,3.714,0,.024,.036,8.086);for(let m of[-2.437,0,2.437]){l(n,-.134,1.011,m,.302,.113,1.458);for(let y of[-1,1])l(uo,-.049,1.988,m+y*.734,.11,1.919,.126),l(12486729,-.115,1.998,m+y*.665,.041,1.914,.022);l(uo,-.067,2.941,m,.181,.146,1.748),l(12148025,-.112,3.047,m,.17,.065,1.659);for(let y of[-.458,.458])l(n,-.112,.857,m+y,.181,.207,.162)}for(let m of[-1,1])l(n,-.143,1.992,m*3.681,.337,4.13,.357),p(i.paint(e[m>0?5:4],16777215,!0),-.452,3.157,m*2.716,2.628,1.964,-Tn/2),l(n,-.296,.266,m*2.191,.811,.216,1.762)},!1)}function C1(i){let{renderer:t,bay:e,line:n,kit:s}=i,r=new Di,o=new an(55,1672/941,.045,140),a=e.clone(),c=new Si(16772820,2.42);c.castShadow=!0,s.own(c.shadow),c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-4.8,right:4.8,top:4,bottom:-4,near:.7,far:29}),c.shadow.bias=-41e-5,c.shadow.normalBias=.009;let h=$y(s);return r.add(a,c,c.target,new Bi(16775934,16764053,1.69),n,h),Ky(i),E1(i,0),E1(i,da),jy(i),(u,f,d)=>{let l=Math.PI,p=.095,b=null,m=0,y=!1,_=0,x=w=>["q","e","a","d","arrowleft","arrowright","arrowup","arrowdown","w","s"].includes(w);u.onpointerdown=w=>{u.setPointerCapture(w.pointerId),b=[w.clientX,w.clientY]},u.onlostpointercapture=()=>{b=null},u.onpointermove=w=>{b&&(l+=(w.clientX-b[0])*4.22/u.clientWidth,p=we(p+(w.clientY-b[1])*1.42/u.clientHeight,-.38,.39),b=[w.clientX,w.clientY])};function v(w,M){let S=(R,D)=>Number(M.has(R))-Number(M.has(D));l+=w*1.62*(S("q","e")+S("a","d")+S("arrowleft","arrowright")),p=we(p+w*.61*(S("s","w")+S("arrowdown","arrowup")),-.38,.39),_+=w,y&&(m+=w);let g=we(m/8,0,1);if(g===1){d();return}let T=g*g*(3-2*g),A=da*(f?1-T:T),C=A*$t.rise;h.position.set(A,C,0),c.position.set(A+6.38,C+6.04,8.54),c.target.position.set(A,C,0),o.position.set(A,C+1.39,0),o.rotation.set(-p,l,0,"YXZ"),a.material.uniforms.dusk.value=0,a.material.uniforms.time.value=_,t.render(r,o)}return v(0,new Set),{key:x,get riding(){return y},ride(){y=!0},update:v,stop(){b=null}}}}var zc=new W;function Ki(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;zc.copy(t),zc[n]=0,zc.normalize();let h=.5*o/(o+a),u=1-zc.angleTo(i)/c;return Math.sign(zc[e])===1?u*h:a/(o+a)+h+h*(1-u)}var po=class i extends Pe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new W,h=new W,u=new W(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,l=this.attributes.uv.array,p=f.length/6,b=new W,m=.5/o;for(let y=0,_=0;y<f.length;y+=3,_+=2)switch(c.fromArray(f,y),h.copy(c),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),f[y+0]=u.x*Math.sign(c.x)+h.x*r,f[y+1]=u.y*Math.sign(c.y)+h.y*r,f[y+2]=u.z*Math.sign(c.z)+h.z*r,d[y+0]=h.x,d[y+1]=h.y,d[y+2]=h.z,Math.floor(y/p)){case 0:b.set(1,0,0),l[_+0]=Ki(b,h,"z","y",r,n),l[_+1]=1-Ki(b,h,"y","z",r,e);break;case 1:b.set(-1,0,0),l[_+0]=1-Ki(b,h,"z","y",r,n),l[_+1]=1-Ki(b,h,"y","z",r,e);break;case 2:b.set(0,1,0),l[_+0]=1-Ki(b,h,"x","z",r,t),l[_+1]=Ki(b,h,"z","x",r,n);break;case 3:b.set(0,-1,0),l[_+0]=1-Ki(b,h,"x","z",r,t),l[_+1]=1-Ki(b,h,"z","x",r,n);break;case 4:b.set(0,0,1),l[_+0]=1-Ki(b,h,"x","y",r,t),l[_+1]=1-Ki(b,h,"y","x",r,e);break;case 5:b.set(0,0,-1),l[_+0]=Ki(b,h,"x","y",r,t),l[_+1]=1-Ki(b,h,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Dd=[["card","letter",0,2.04,"The last summer"],["concert","print",0,5.05,"Three Taps"],["proof","proof",14,2.04,"The two ports"],["stamp","fountain",14,5.05,"The singing lion"]],Qy=["return","rosa","home","report","mirror","glass","message","supper","loggia"];function t_(i,t,e){let n=["chart","door","clocks","friend"].includes(t),s=Qy.includes(t),r=["signal","roof"].includes(t);switch(i.area){case"home":return t==="loggia"?"cooking":s?["glass","mirror","supper"].includes(t)?"table":"rosa":"lane";case"wall":return e.path?r?"garden":i.cloth?"down":"linen":s?"terrace":r||t==="cloth"?i.crank===8?"slope":i.peek?"handle":"linen":"square";case"piazza":return ci(e)?i.spoon?"back":e.path==="moon"?"parcel":"up":e.path==="car"?t==="shade"||t==="ride"||n?e.lift?t==="shade"?"switch":"board":"ring":e.lift?"ring":"off":r&&i.gate?"gate":t==="secret"?"water":t==="proof"?"prints":t==="music"?"stairs":t==="shade"||t==="ride"?e.lift?"call":"climb":n?"train":"lane";case"band":return!i.concert&&Zi(i)?"lead":t==="music"?i.trio?"rig":"trio":"square";case"garden":return t==="signal"?"lens":t==="roof"?"bench":!s&&t!=="cloth"?"gate":"lane";case"shop":return t==="proof"?"press":"shopdoor";case"station":return t==="chart"?"chart":t==="clocks"?"stationClock":n?"passage":"car";case"night":return t==="clocks"?"stationClock":t==="friend"?"lina":"passage"}}function Nd(i,t){return t.id==="lead"?Math.hypot(Math.max(0,Oe[0]-i.x,i.x-Oe[1]),i.z-.33):t.road||t.id==="cat"?Math.hypot(t.x-i.x,t.z-i.z):Math.hypot(t.stand-i.x,t.near-i.z)}var Ud=.86;function R1(i,t,e=!1,n=null){let s=null,r=1/0,o=t.find(a=>a.primary);if(o&&(ci(i)||o.id==="off"))return o;for(let a of t){let c=Nd(i,a);if(!a.primary&&(n===a.id||e&&o))continue;let h=i.path?Ud:a.road?1.65:a.primary?1.86:1.23,u=c-(a.primary?.49:0);u<r&&c<=h&&(a.visible||c<.73||a.primary)&&(s=a,r=u)}return s}function P1(i,t,e,n){let s=[];function r(c,h,u,f,d=h,l=f+1.05,p="",b=0){let m=n.find(_=>_.id===c),y=!i.room&&["lane","square","terrace","stairs"].includes(c);s.push({id:c,x:h,y:u,z:f,stand:d,near:l,view:b,road:y,label:p||m?.label||c,go:m?.go})}let o=i.path;if(o==="car"){let c=$t.foot+$t.travel*i.lift;r("ring",c+2.14,ai(c+2.14)+1.61,.28,c+1.8,.28,i.lift?"Ride the shadow down":"Ring the hanging bell"),i.lift?(r("board",ha+1.45,ai(ha)+1.1,.28,ha,.28,"Board the funicular"),t.loggia&&!t.spoon&&r("switch",ms,ai(ms)+.12,.17,ms,.28,"Hold up the ticket")):r("off",c,ai(c)+.12,.28,c,.28,"Step off")}else if(ci(i)){let c=ci(i),h=c.night?"Bring back the sun":"Borrow the moon";r("back",c.from,c.bottom+.12,.18,c.from,.28,h),o!=="moon"?r("up",c.x,c.y+.12,.18,c.x,.28,o==="gold"&&co(t)?"Move the blue awning":h):t.spoon||r("parcel",ar-.69,c.y+.68,.62,ar,.28,"Open the parcel")}else if(o==="linen"){if(r("down",di,.23,.24,di,.28,"Climb down"),r("cat",15.23,zi(15.23)+.64,.28,15.68,.28),!t.cloth)if(i.joined)r("linen",18.33,4.72,.35,17.77,.28,"Take the tablecloth");else{let{x:c,depth:h}=zr(t.line);r("linen",c+1.03,wn-.17*h-.08,h,Cn-.79,.28,"Move the green awning")}t.trail&&r("garden",17.99,wn+.36,.25,18.1,.28,"Step into the roof garden"),r("window",11.76,3.37,.12,13.1,.28)}else if(t.area==="home")r("lane",5.98,-.04,5.61,11.46,3.8,"Laundry Lane",0),t.supper&&r("echo",-1.8,.58,.07,-.81,1.42,"Play with Lina\u2019s shadow"),r("rosa",-2.49,.48,5.51,-1.94,4.24,"Talk to Rosa",Math.PI),r("table",-.55,-.47,5.81,.24,4.65,"",Math.PI),e==="signal"&&r("sea",2.38,-.02,7.92,2.41,6.48,"Look for the flashes",Math.PI),r("cooking",-5.07,-.18,4,-3.79,3.54,e==="loggia"?"Enter the Lemon Loggia":"The kitchen",Math.PI/2);else if(t.area==="wall"){r("terrace",7.26,.27,4,2.33,3.91,"Rosa\u2019s terrace",Math.PI),r("square",22.26,1.28,4,25.05,3.45,"The piazza"),t.cloth||(t.crank!==8&&r("handle",16.71,.99,.32,16.2,1.43),r("linen",18.33,4.64,.38,15.24,3.35,"The good tablecloth"));let c=Pc(t.crank);r("slope",c.x,c.y+.24,.21,di,.87,t.crank===8?t.walkedShadow?"Climb the shadow":"Try one foot":"The edge of the shade"),t.trail&&r("garden",17.95,5.28,.24,di,.87,"The roof garden"),r("market",21,1.06,.66,20.46,1.88)}else if(t.area==="piazza")r("lane",21.66,1.27,4,19.45,3.86,"Laundry Lane"),r("stairs",43.32,1.59,4,46.93,3.65,t.concert?"The bandstand":"The footbridge"),r("gate",22.48,1.56,.24,22.48,1.54),r("water",24.26,1.56,.42,24.09,1.89),r("cafe",23.73,1.81,6.11,24.55,4.52,"The caf\xE9",Math.PI),r("prints",26.57,1.42,.2,26.58,1.16),r("poster",27.92,1.31,.29,27.85,1.19),t.mirrors===4&&(r("call",29.48,1.76,.37,29.42,1.33,i.lift?"Call the carriage":"Send the carriage up"),i.lift||r("climb",$t.foot+.19,.18,.23,$t.foot,.85,"Step onto the shadow")),r("train",35.93+5*i.lift,3.55+1.6*i.lift,1.65,32.39,3.61,t.visits.includes("station")?"Board the funicular":"The funicular");else if(t.area==="band")r("square",43.06,1.58,4,39.92,3.95,"The piazza"),!t.concert&&Zi(t)?r("lead",50.35,1.76,.22,57.32,1.04,"Lead the band across"):t.concert?n.some(c=>c.id==="encore")&&r("encore",59.53,3.63,1.53,57.94,3.46):(r("trio",47.21,3.48,.52,46.71,1.7),r("rig",48.61,2.34,.81,48.46,1.35),r("gap",51.99,1.11,.1,48.66,1.25));else if(t.area==="garden")r("lane",18,wn+.16,-.52,18,-1.09,"Climb down to the line",Math.PI),r("rooflight",11.19,wn+.91,-4.63,11.46,-3.27,"Look through the skylight"),r("bench",13.51,wn+.5,-4.81,13.39,-3.48),r("swing",14.96,wn+1.37,-5.75,15.27,-4.05),r("lens",18.33,wn+1.56,-5.11,17.89,-3.91),r("gate",20.55,wn+1.67,-5.35,20.55,-3.74);else if(t.area==="shop"){r("shopdoor",1.03,1.68,.21,1.39,1.36),r("rack",3.76,1.52,.89,3.94,2.15),r("press",7,1.49,1.29,6.59,2.59),r("ink",10.15,1.52,1.02,9.82,2.23),r("radio",11.63,1.57,1.04,11.49,2.25);for(let[c,h,u,f,d]of Dd)t[h]&&r("gallery-"+c,u?13.915:.085,2.34,f,u?12.12:1.88,f,d,u?-Math.PI/2:Math.PI/2)}else{let c=t.area==="night",h=c?2:12;r("passage",h,1.4,.12,h,1.26),r("stationClock",h+(c?.72:-.72),3.24,.35,h,2.36),r("chart",7,1.02,.97,6.76,2.44),r("bell",c?9.65:4.32,1.9,.59,c?9.26:4.43,c?1.87:1.51),c?(r("lina",10.72,1.67,2.16,9.92,2.97,t.met?"Talk to Lina":"The girl in the straw hat"),r("nightcar",12.49,1.56,.27,12.41,1.6)):r("car",2.11,1.66,.29,2.06,1.51)}let a=t_(t,e,i);for(let c of s)c.primary=c.id===a&&(e!=="free"||!!i.path);return s}var Qe=Math.PI,mo=7748126,fn=3746855,un=13073955,ji=16761692,Qi=16772553;function L1({kit:i,ground:t,wall:e,repeat:n,mural:s,flat:r}){let{model:o,map:a,paint:c,contact:h}=i,u=c(a("workshop",[298,323,365,18])),f=c(a("workshop",[996,37,222,17])),d=[[1007,72,89,137],[1124,74,83,133],[1236,75,73,131]].map(k=>c(a("workshop",k))),l=[[353138,[1056,833,105,116]],[12590096,[1198,842,109,109]],[15833107,[1349,839,92,112]],[Qi,[880,807,123,144]]].map(([k,F])=>[k,c(a("workshop",F))]),p=c(a("atelier",[1545,608,166,24])),b=c(a("atelier",[518,536,304,183])),m=c(a("workshop",[377,311,192,30])),y=c(a("workshop",[249,354,146,39])),_=c(a("workshop",[235,46,211,137])),x=c(n(a("workshop",[446,454,66,31]),3,1.48)),v=c(n(a("workshop",[566,462,70,33]),2,1)),w=c(a("workshop",[151,323,44,100])),M=c(a("workshop",[591,257,161,39])),S={timber:u,walnut:f,prints:d,pots:l,paper:p,drawer:b,table:m,panel:y,screen:_,wicker:x,tin:v,towel:w,mark:M};t(-7,21,-7,14,0);let g=a("shop",[492,96,48,69]),T=e(-7,21,0,5.58,0,g).material.map;T.wrapS=T.wrapT=Ln,T.repeat.set(15,3.4);let A=n(g,11,3);A.wrapS=A.wrapT=Ln;for(let k of[0,14])s(A,k,0,3.5,21,5.58,k?-Qe/2:Qe/2);s(a("atelier"),7,0,7,14,5.58,Qe);let C=n(a("atelier",[0,0,418,793]),2.38,1);C.wrapS=Ln;for(let k of[-3.5,17.5])s(C,k,0,7,7,5.58,Qe);s(a("shop",[1292,0,380,389]),12.15,1.712,.019,3.72,3.868),I1(i,!0),I1(i,!1);let R=c(a("shop",[145,330,48,114]));o(1.2,0,.11,"shopdoor",({add:k,box:F,bead:J,panel:ot})=>{ot(r(a("shop",[0,0,267,753])),-.015,2.135,-.091,2.37,4.27),F(mo,0,.05,.055,2.3,.1,.32),F(u,0,.107,.064,2.33,.048,.35),F(R,.399,1.437,-.028,.723,2.68,.121),F(f,.79,1.601,.044,.063,3.098,.158),F(f,.043,1.426,.061,.041,2.708,.067),k(un,new oe(.119,.029,8,24),.49,1.389,.189),J(ji,.49,1.509,.122,.064,.078,.11);for(let gt of[.56,2.317]){F(fn,.4,gt,.055,.72,.079,.048);for(let ct of[.109,.337,.64])J(un,ct,gt,.084,.019)}},!1),e_(i,S,r(null,{color:16770987}));let D=Dd.map(([k,F,J,ot])=>{let gt=a(k),ct=gt.image.width/gt.image.height,Tt=Math.min(2.43,2.14*ct),Dt=Tt/ct,ee=o(J,2.34,ot,"gallery-"+k,({box:j,panel:H})=>{j(f,.053,0,0,.105,Dt+.34,Tt+.34),j(un,.097,0,0,.035,Dt+.273,Tt+.273),j(Qi,.11,0,0,.027,Dt+.24,Tt+.24),H(r(gt),.129,0,0,Tt,Dt,Qe/2)},!1);if(J)for(let j of ee)j.rotation.y=Qe;return{frame:ee,found:F}});for(let k of[2.516,13.153])h(k,.528,1.15,.762,0);for(let k of[3.106,4.494,5.699,8.301])h(k,k<5?1.016:1.382,.413,.26,0);h(3.8,.68,2.4,1.43,0),o(3.8,0,.62,"rack",k=>s_(k,S)),h(7,.997,3.83,1.852,0),o(7,0,.931,"press",k=>r_(k,S)),h(11.09,.71,4.15,2.13,0),o(11.09,0,.62,"",k=>n_(k,S)),h(10.14,.718,1.68,.69,1.12),o(10.14,1.12,.718,"ink",k=>{for(let F=0;F<3;F++)vf(k,l[F],(F-1)*.285+.153,0,.089,1);Fd(k,l[3],-.461,0,-.041,1.04)});let O=c(a("workshop",[309,627,192,43])),U=c(a("workshop",[153,684,419,227]));return h(11.69,.738,1.76,.772,1.12),o(11.69,1.12,.738,"radio",k=>i_(k,O,U)),k=>{for(let{frame:F,found:J}of D)for(let ot of F)ot.visible=!!k[J]}}function I1({part:i,own:t},e){let n=document.createElement("canvas"),s=e?7:5.58;n.width=1120,n.height=Math.round(s*80);let r=n.getContext("2d");r.scale(80,80);let o=r.createLinearGradient(0,0,0,s);o.addColorStop(0,e?"#1e1234a2":"#1e162599"),o.addColorStop(.387,e?"#281e394b":"#21182e12"),o.addColorStop(.723,"#2a1c320a"),o.addColorStop(1,e?"#1e123481":"#22132998"),r.fillStyle=o,r.fillRect(0,0,14,s);function a(d,l,p,b,m,y,_,x){r.save(),r.filter="blur(2px)",r.transform(1,b,p,1,d,l);let v=r.createLinearGradient(0,0,m*_,0);v.addColorStop(0,"#ffc35b09"),v.addColorStop(.28,"#ffbb3964"),v.addColorStop(1,"#ffca659f"),r.fillStyle=v;for(let w=0;w<_;w++)for(let M=0;M<x;M++)r.fillRect(w*m,M*y,m-.069,y-.078);r.restore()}if(e)a(8.636,1.496,-1.147,-.084,.736,.39,5,4),a(.288,.213,1.037,-.077,.914,.644,1,3);else{a(7.747,3.95,.012,-.876,.683,.447,4,3);let d=r.createRadialGradient(2.683,2.383,.06,2.683,2.383,1.484);d.addColorStop(0,"#ffc848b5"),d.addColorStop(1,"#f3a03f00"),r.fillStyle=d,r.fillRect(1.219,.895,2.968,2.968)}let c=t(new Dn(n));c.colorSpace=en;let h=t(new be({map:c,transparent:!0,depthWrite:!1})),u=new ne(14,s);e&&u.rotateX(-Qe/2);let f=i(u,h,7,e?.009:s/2,e?3.5:.007,1,1);f.userData.figure=e}function e_({model:i,map:t,paint:e,sprigs:n},{walnut:s,drawer:r,pots:o},a){let c=[[952,274,91,105],[1054,257,82,105],[1145,291,60,80]].map(m=>e(t("shop",m))),h=e(t("lemon",[1190,306,191,154])),u=e(n[2],16777215,!0),f=e(n[1],16777215,!0),d=e(n[3],16777215,!0),l=e(t("lemon",[699,367,133,117])),p=e(t("shop",[689,279,51,51])),b=e(t("stone",[778,98,382,462]));i(0,0,0,"",({box:m,add:y,panel:_,turn:x,bead:v,curve:w})=>{for(let M of[2.423,13.19]){let S=M>5?1:-1;kc(x,l,[[.172,0],[.197,.046],[.299,.368],[.281,.519],[.133,.621],[.152,.697],[.097,.697],[.08,.633]],M,0,.528);for(let g of[-1,1])y(un,new oe(.084,.014,6,14),M+g*.226,.569,.532);for(let g of[-.84,.184,1.426])_(S>0?u:d,M+Math.sin(g)*.064,.939,.569,.877,.862,g)}for(let M=0;M<10;M++)m(b,2.314,.154+M*.311,.072,.248,.305,.146);for(let[M,S,g]of[[.087,.172,.125],[.206,.063,.141],[4.426,.118,.188]])for(let T=0;T<7;T++)m(s,3.257+1.652*T,M,.038,1.652,S,g);m(un,5.736,2.694,.055,.648,.656,.11),m(Qi,5.736,2.694,.109,.583,.598,.033),_(p,5.736,2.694,.13,.526,.526),m(fn,2.709,3.331,.063,.104,.629,.124),w(fn,.027,[[2.709,3.321,.103],[2.709,3.639,.399],[2.709,3.675,.561],[2.709,3.559,.583]]),y(un,new oe(.06,.013,6,12),2.709,3.518,.582),x(fn,[[.016,0],[.083,.1],[.137,.114],[.124,.147]],2.709,2.808,.582),x(a,[[.102,.138],[.147,.459],[.094,.476]],2.709,2.808,.582),x(fn,[[.194,.445],[.201,.486],[.079,.56],[.026,.651]],2.709,2.808,.582);for(let M=0;M<5;M++){let S=M*2*Qe/5,g=Math.sin(S),T=Math.cos(S);w(fn,.016,[[2.709+.107*g,2.938,.582+.107*T],[2.709+.154*g,3.263,.582+.154*T]],2)}for(let M of[1,4,7,10,13])m(s,M,4.842,3.5,.224,.314,7);for(let[M,S]of c.entries()){let g=7.36+M*1.02;m(s,g,2.47,.051,.91,.826,.099),m(Qi,g,2.47,.097,.811,.74,.038),_(S,g,2.47,.12,.722,.66);for(let T of[-.36,.36])v(ji,g+T,2.817,.127,.026)}for(let[M,S,g]of[[5.447,3.545,3.95],[8.942,3.212,2.54]]){m(s,M,S,.225,g,.102,.449);for(let T of[-1,1]){let A=M+T*(g/2-.243);m(fn,A,S-.2,.055,.058,.41,.087),m(fn,A,S-.205,.206,.041,.489,.046,0,.81)}}for(let[M,S,g,T]of[[4.052,.689,.223,12077346],[5.141,.708,.284,h],[5.901,.486,.293,h],[6.671,.895,.3,15700759]])if(x(T,[[.63,0],[1,.371],[.92,.702],[.48,.857],[.522,.927],[.66,.987],[.48,1],[.41,.917]].map(([A,C])=>[g*A,S*C]),M,3.596,.255),M===4.052){for(let A of[-.77,.17,1.1])_(u,M,4.439,.255,.98,.471,A);_(f,M+.04,3.74,.517,1.121,1.045,.07)}else for(let A of[-1,1])y(un,new oe(.097,.016,6,16),M+A*g*.91,3.59+.723*S,.231);for(let M=0;M<3;M++)vf({add:y,turn:x},o[M],8.212+M*.429,3.263,.221,1.26);Fd({add:y,turn:x},o[3],9.611,3.263,.23,1.088);for(let M of[10.361,11.487,13.24,13.944])m(s,M,3.61,.104,.097,3.832,.141);m(s,12.114,1.705,.155,3.72,.133,.313);for(let M of[2.427,3.489,4.551])for(let[S,g]of[[10.935,1.157],[13.592,.713]])m(un,S,M,.089,g,.051,.075);kc(x,l,[[.128,0],[.169,.024],[.214,.284],[.228,.31],[.227,.348],[.158,.348],[.142,.308]],10.792,1.771,.214);for(let M of[-.926,.018,1.186])_(u,10.781,2.349,.211,.778,.722,M);_(f,13.639,4.653,.214,1.237,1.403,.115),_(f,13.944,4.173,.536,.927,.892,-1.331),x(un,[[.21,0],[.21,.043],[.136,.061],[.042,.115],[.027,.142]],12.445,1.117,.503),w(un,.023,[[12.445,1.251,.503],[12.498,1.925,.421],[12.354,2.218,.514],[12.064,2.178,.679]]),x(un,[[.228,0],[.228,.037],[.164,.151],[.069,.229],[.044,.254],[0,.254]],12.064,1.947,.679),v(a,12.064,1.949,.679,.167,.061,.167);for(let[M,S]of[[.229,1.964],[.069,2.181],[.137,1.182]])y(ji,new oe(M,.01,5,24).rotateX(Qe/2),S<1.5?12.445:12.064,S,S<1.5?.503:.679);w(fn,.009,[[12.445,1.13,.503],[12.639,1.135,.286],[12.714,1.099,.147],[12.754,.953,.139],[12.798,.607,.324],[12.736,.357,.103],[12.736,.324,.032]]);for(let M of[0,14]){let S=M?-1:1;m(mo,M+S*.115,.518,3.5,.208,1.03,7),m(s,M+S*.176,1.035,3.5,.36,.094,7);for(let g=0;g<5;g++)_(r,M+S*.224,.521,.7+g*1.4,1.364,.911,S*Qe/2);for(let g of[.39,3.53,6.625])m(s,M+S*.068,2.933,g,.134,3.755,.123);m(s,M+S*.079,3.819,3.511,.152,.082,6.246)}for(let M of[.33,3.325,10.675,13.661])m(s,M,2.454,6.917,.099,3.99,.145);for(let M of[1.824,12.176])for(let S of[.538,1.612,2.289,3.559,4.361])m(s,M,S,6.915,2.989,.082,.158);m(mo,7,.967,6.943,6.943,1.912,.112),m(s,7,1.927,6.915,7.112,.123,.17);for(let M of[4.722,7,9.278]){_(r,M,1.011,6.88,2.224,1.658,Qe);for(let S=0;S<5;S++)v(un,M,.359+.328*S,6.869,.138,.052,.046)}m(un,7,5.19,6.827,7.176,.055,.068);for(let M of[3.381,10.619])v(ji,M,5.19,6.827,.094)},!1)}function kc(i,t,e,n,s,r){let o=i(t,e,n,s,r),a=Math.max(...e.map(([,f])=>f)),c=e[0][1],{position:h,uv:u}=o.attributes;for(let f=0;f<u.count;f++)u.setY(f,(h.getY(f)-s-c)/(a-c))}function vf({turn:i,add:t},[e,n],s,r,o,a){kc(i,n,[[.099,0],[.129,.019],[.132,.287],[.088,.322],[.091,.397],[.114,.413],[.109,.425],[.089,.419],[.083,.373]].map(([c,h])=>[c*a,h*a]),s,r,o);for(let c of[.046,.362,.391])t(e,new oe((c<.1?.128:.105)*a,.012*a,6,18).rotateX(Qe/2),s,r+c*a,o);if(t(e,new jt(.089*a,.085*a,.016,18),s,r+.375*a,o),e!==Qi){for(let c of[-.053,.079])t(16768921,new jt(.003,.008,.109*a,5),s+c*a,r+.167*a,o+Math.sqrt(.133**2-c**2)*a);t(ji,new oe(.098*a,.006*a,6,16).rotateX(Qe/2),s,r+.373*a,o),t(16772521,new Ve(.017*a,6,4),s+.064*a,r+.303*a,o+.103*a),t(16768652,new oe(.101*a,.004*a,5,18).rotateX(Qe/2),s,r+.412*a,o)}}function Fd(i,t,e,n,s,r){vf(i,t,e,n,s,r);for(let o=-2;o<=2;o++){let c=function(h,u,f,d,l){i.add(h,new jt(f*r,d*r,l*r,8).translate(0,u*r,0).rotateZ(a),e,n+.324*r,s+o*.02)},a=o*.193;c(o%2?mo:fn,.181,.017,.012,.356),c(un,.36,.022,.017,.081),c(o%2?7681562:3351335,.458,o%2?.034:.004,.022,.121)}}function n_({box:i,panel:t,bead:e},{table:n,drawer:s}){i(mo,0,.536,0,3.18,1.06,1.24),i(n,0,1.061,0,3.29,.118,1.29);for(let r=0;r<3;r++){let o=(r-1)*1.054;t(s,o,.539,.627,1.027,.952);for(let a=0;a<5;a++)e(un,o,.16+.191*a,.64,.072,.029,.032)}for(let r of[-1,1])t(s,1.597*r,.54,0,1.167,.943,r*Qe/2)}function i_({box:i,add:t,panel:e,bead:n},s,r){for(let o of[-.425,.425]){for(let a of[-.157,.157])i(fn,o,.057,a,.153,.114,.094);t(un,new jt(.079,.083,.052,18).rotateX(Qe/2),o*.813,.211,.261),n(ji,o*.813,.211,.291,.061,.061,.023)}t(s,new po(1.16,.698,.49,3,.107),0,.417,0),t(5450009,new po(1.035,.575,.065,2,.041),0,.421,.219),e(r,0,.421,.254,.983,.539);for(let o=0;o<4;o++)i(un,0,.14+.04*o,.269,.397,.017,.017);for(let o=0;o<5;o++)i(fn,0,.324+.054*o,-.243,.67,.024,.019)}function s_({box:i,panel:t,add:e,bead:n},{timber:s,walnut:r,prints:o}){for(let a of[-.694,.694]){for(let c of[-.395,.395]){let h=c<0?2.529:1.461;i(r,a,(h+.132)/2,c,.072,h-.132,.073),i(un,a,.196,c,.094,.111,.105),e(fn,new jt(.081,.081,.069,14).rotateX(Qe/2),a,.083,c),n(un,a,.084,c+.037,.042,.042,.017)}i(r,a,.27,0,.072,.07,.85)}i(r,0,2.45,-.396,1.451,.083,.084),i(s,0,.156,0,1.382,.054,.781);for(let a of[-.443,0,.443]){let c=a<0?28276:a?15047972:11803669;e(8680043,new jt(.161,.135,.241,16),a,.302,.09),e(c,new jt(.164,.155,.045,16),a,.389,.09),e(c,new jt(.139,.139,.009,16),a,.425,.09),e(fn,new oe(.156,.01,5,16).rotateX(Qe/2),a,.422,.09);for(let h of[-1,1])n(c,a+.046*h,.342,.235,.021,.061,.009)}for(let a=0;a<3;a++){let c=(a-1)*.448;i(Qi,c,1.964,-.327,.412,.833,.019),t(o[a],c,1.968,-.314,.361,.735),i(un,c,2.397,-.293,.055,.178,.044),n(fn,c,2.428,-.267,.013)}for(let a=0;a<4;a++){let c=.467+a*.268;for(let h of[-.658,.658])i(r,h,c,0,.073,.059,.802);for(let h of[-.387,.387])i(s,0,c,h,1.326,.072,.083);for(let h=-2;h<=2;h++)i(r,.252*h,c,0,.078,.043,.724);for(let h of[-.689,.689])n(ji,h,c,.435,.021);i(Qi,0,c+.046,0,1.189,.018,.722),e(o[(a+2)%3],new ne(.613,1.101).rotateZ(Qe/2).rotateX(-Qe/2),0,c+.058,0)}}function r_(i,{timber:t,walnut:e,screen:n,pots:s,paper:r,table:o,panel:a,wicker:c,tin:h,towel:u,mark:f}){let{box:d,add:l,bead:p,turn:b}=i;for(let M of[-1.301,1.301]){for(let S of[-.449,.449])d(e,M,.476,S,.127,.953,.146);d(e,M,.184,0,.102,.106,.957)}d(e,0,.179,0,2.591,.081,.941),d(o,0,.987,0,2.807,.108,1.113),d(mo,0,.834,0,2.496,.206,.931);for(let M of[-.613,.613])d(a,M,.838,.458,1.187,.18,.057),p(un,M,.829,.51,.085,.042,.039);for(let[M,S,g]of[[-.776,.219,7],[.975,1.041,3]]){for(let T=0;T<g;T++)l(r,new Pe(.551,.054,.466).rotateY(Math.sin(T*7.91)*.042),M,S+.028+T*.054,.142);d(Qi,M,S+.054*g,.142,.553,.012,.462)}d(t,-.776,.281,.392,.624,.127,.058),d(fn,-.776,.286,.422,.166,.038,.014);let m=new ne(.53,.432);for(let[M,[S,g]]of[[12,12],[100,8],[46,29],[139,24]].entries())m.attributes.uv.setXY(M,S/161,1-g/39);l(f,m.rotateX(-Qe/2),.975,1.216,.142),kc(b,c,[[.216,.22],[.264,.568],[.265,.613],[.222,.598],[.183,.301],[0,.301]],0,0,.107);for(let[M,S]of[[.22,.237],[.258,.546],[.268,.589]])l(12350249,new oe(M,.013,6,24).rotateX(Qe/2),0,S,.107);for(let M of[-1,1])l(11760429,new oe(.077,.018,6,16).rotateY(Qe/2),M*.246,.613,.107);kc(b,h,[[.168,.217],[.205,.436],[.216,.458],[.202,.476],[.19,.45]],.782,0,.115);for(let[M,S]of[[.181,.239],[.213,.455]])l(fn,new oe(M,.01,6,24).rotateX(Qe/2),.782,S,.115);for(let M=-1;M<=1;M++){let S=.788+.119*M;l(Qi,new jt(.054,.054,.43,12).rotateZ(-.198*M),S,.471,.128),l(mo,new jt(.039,.039,.013,12).rotateZ(-.198*M),S+.042*M,.686,.128)}Fd(i,s[3],-1.126,1.041,-.229,.795);for(let M=0;M<3;M++)vf(i,s[M],.762+M*.212,1.041,-.232,.736);let y=-.288;d(fn,-.197,1.094,.021,1.386,.109,.823),d(t,-.197,1.183,.04,1.271,.093,.812),d(Qi,-.197,1.237,.04,1.175,.015,.697);for(let M of[-1,1]){let S=-.197+M*.596;d(un,S,1.185,.417,.073,.129,.079),p(fn,S,1.19,.459,.016);for(let g=0;g<3;g++)p(ji,S-M*(.073+.146*g),1.172,.45,.014)}for(let M of[-.891,.496])d(fn,M,1.177,y,.108,.275,.293),l(un,new jt(.087,.087,.171,16).rotateZ(Qe/2),M,1.33,y),p(ji,M,1.33,y+.076,.039);l(fn,new jt(.056,.056,1.421,14).rotateZ(Qe/2),-.197,1.328,y);let _=.54;function x(M,S,g,T,A,C,R){l(M,new Pe(A,C,R).translate(S,g,T).rotateX(_),-.197,1.328,y)}for(let M of[-.593,.593])x(t,M,.539,0,.089,1.056,.109);for(let M of[.062,1.037])x(t,0,M,0,1.209,.089,.109);x(fn,0,.546,0,1.133,.924,.036);for(let M of[-1,1]){let S=new ne(1.109,.886),g=S.attributes.uv;for(let T=0;T<g.count;T++){let A=g.getY(T);g.setXY(T,.444-.372*A+.503*g.getX(T),.093+.813*A)}l(n,S.rotateY(M<0?Qe:0).translate(0,.546,.022*M).rotateX(_),-.197,1.328,y)}for(let M of[-.569,.569]){for(let S of[.066,1.034])x(un,M,S,.061,.116,.108,.023),x(fn,M,S,.075,.027,.027,.014);for(let S of[.233,.468,.702,.864])x(ji,M+.029*Math.sign(M),S,.057,.018,.018,.011)}l(fn,new jt(.026,.037,.695,12).rotateZ(-.61),.724,1.589,y);for(let[M,S,g]of[[.541,1.324,.082],[.72,1.591,.046]])l(un,new jt(g,g,.116,16).rotateX(Qe/2),M,S,y),p(fn,M,S,y+.056,g*.653,g*.653,.033),p(ji,M,S,y+.084,g*.313,g*.313,.016);p(9185303,.921,1.874,y,.074),d(ji,-.54,1.093,.5,.489,.128,.086,0,-.46),d(12857112,-.54,1.026,.547,.494,.048,.052),d(Qi,-1.101,1.05,.283,.298,.023,.566);let v=new ne(.328,.514,12,8),w=v.attributes.position;for(let M=0;M<w.count;M++){let S=w.getX(M),g=w.getY(M);w.setZ(M,.041*Math.sin(42*S+g*2)),w.setY(M,g+(.257-g)*S*.437)}v.computeVertexNormals(),l(u,v,-1.101,.801,.592);for(let M=-5;M<=5;M++){let S=.028*M;i.curve(Qi,.004,[[-1.101+S,.56+.216*S,.592+.041*Math.sin(42*S-.509)],[-1.106+S,.504+.216*S,.605+.044*Math.sin(42*S-.583)]],2)}}var Gc=1460036,D1=2519397,ts=14060332,N1=16765810,U1=16768410,Bd=Math.PI;function F1({model:i,map:t,paint:e,sprigs:n},s,r,o,a,c,h=!1){let u=c/2,f=e(t("stone",[675,27,355,526])),d=e(n[1],16777215,!0),l=e(t("stone",[632,632,620,620])),p=u+.147;i(s,r,o,a,({box:x,turn:v,bead:w,add:M,panel:S,curve:g})=>{if(!h){x(3222578,0,1.29,-.192,c+.17,2.58,.07);for(let T=0;T<6;T++)x(8873290,0,T*.13+.056,-.04-T*.018,c,.12,.124);for(let T=0;T<=12;T++)x(13800787,0,2.57+T*.011,-.073,c+.73-T*.048,.016,.47-T*.009)}for(let T of[-1,1]){let A=T*p;for(let C=0;C<7;C++)x(f,A,.15+C*.3,0,.29,.299,.31);for(let[C,R,D]of[[.09,.375,.18],[.21,.345,.053],[2.04,.331,.058],[2.102,.39,.08],[2.18,.438,.077],[2.25,.33,.072]])x(f,A,C,0,R,D,R),x(U1,A,C+D*.45,0,R+.009,.014,R+.009);h||x(f,A,2.42,0,.324,.296,.35),h&&(v(ts,[[.106,0],[.109,.031],[.072,.05],[.049,.107]],A,2.281,0),w(ts,A,2.45,0,.097)),x(U1,A,1.31,.152,.239,.239,.033),S(l,A,1.31,.17,.216,.216);for(let C of[.4,1.6])x(Gc,A-T*.095,C,.038,.162,.091,.113),w(ts,T*u,C,.018,.052,.083,.052);g(6370840,.022,[[A+T*.09,.093,.125],[A+T*.19,.94,.184],[A+T*.211,1.46,.146],[A,1.986,.206],[A-T*.376,2.195,.178]]),g(7438381,.012,[[A+T*.101,.482,.177],[A+T*.232,.917,.124],[A+T*.146,1.491,-.196],[A+T*.147,2.194,-.224]]);for(let[C,R,D,O,U,k]of[[.154,.659,.207,.473,.37,-.62],[.178,.967,.184,.552,-.12,.696],[.174,1.318,.036,.624,1.475,-.3],[.185,1.536,.199,.678,.368,-.39],[.181,1.883,.073,.846,1.372,.44],[-.074,1.971,.227,.874,-.216,-.335],[-.297,2.146,.086,.727,-.997,-.46],[.133,1.975,-.166,.946,2.887,-.142],[.118,1.317,-.164,.704,Bd,.58]]){let F=new ne(O,O,8,6),J=F.attributes.position;for(let ot=0;ot<J.count;ot++){let gt=J.getX(ot)/O,ct=J.getY(ot)/O;J.setZ(ot,O*(.139-.512*gt*gt-.38*ct*ct+.053*Math.sin(ct*9+gt*6)))}F.computeVertexNormals(),M(d,F.rotateZ(T*k).rotateY(T*U),A+T*C,R,D)}}});let b=[-1,1].map(x=>i(s+x*u,r,o,a,({box:v,curve:w,bead:M})=>{let S=T=>-x*u*T,g=T=>1.67+.465*(1-Math.cos(T*Bd))/2;for(let T of[0,.961]){let A=g(T);v(Gc,S(T),A/2+.03,0,.052,A-.036,.073),v(ts,S(T),A/2+.022,.038,.009,A-.04,.012),T&&M(ts,S(T),A+.07,0,.036,.096,.036)}for(let T of[.123,.51])v(Gc,S(.5),T,0,u,.049,.07);for(let T of[0,.155])w(D1,.026,Array.from({length:11},(A,C)=>[S(C/10),g(C/10)-T,0]));for(let T of[.24,.48,.72]){let A=g(T)-.15;v(Gc,S(T),(.52+A)/2,0,.026,A-.52,.034);for(let C of[.55,.88+T*.13,A-.043])M(ts,S(T),C,0,.034,.054,.037),M(N1,S(T),C+.053,0,.023)}for(let[T,A,C]of[[.01,.31,1],[.946,.31,-1],[.446,1.33,-1],[.5,1.41,1],[.952,2.32,-1]]){let R=[];for(let D=0;D<24;D++){let O=D*.33,U=.204-.0076*D;R.push([S(T+C*(.226-U*1.1*Math.cos(O))),A+U*Math.sin(O),.003])}w(Gc,.017,R,23),M(ts,...R.at(-1),.029)}for(let T of[.18,.4,.62,.816]){let A=g(T)-.076;M(ts,S(T),A,0,.037,.069,.035)}for(let T of[.238,.719]){let A=T<.4?1:-1;w(D1,.014,[[S(T),.76,.007],[S(T+A*.124),.612,.007],[S(T+A*.235),.812,.007],[S(T+A*.106),.979,.007],[S(T),.951,.007]]),M(ts,S(T+A*.104),.617,.019,.027)}M(ts,S(.89),1.172,.071,.048),v(ts,S(.89),1.172,.03,.078,.177,.044)})),m=i(s,r+1.27,o+.068,a,({box:x,bead:v})=>{x(ts,0,0,0,.297,.032,.029),v(N1,-.101,.028,.022,.024,.043,.026)}),y,_;return(x,v)=>{_!==x&&(y=_===void 0||!v?v-1:v,_=x);let w=x?Math.min(1,Math.max(0,(v-y)*1.44)):0,M=(1-Math.cos(Bd*Math.max(0,(w-.25)/.75)))*.773,S=h?M:-M;for(let[g,T]of b.entries())for(let A of T)A.rotation.y=g?-S:S;for(let g of m)g.position.x=s-u+(u-.19*Math.min(1,w*4))*Math.cos(S)+.068*Math.sin(S),g.position.z=o+.068*Math.cos(S)-(u-.19*Math.min(1,w*4))*Math.sin(S),g.rotation.y=S}}var{PI:Zn,sin:_s,cos:ks}=Math,Mf=24.28,B1=26.55,fr=16037183,bf=2373177,Od=2382676,Vc=12615750,O1=16768921;function Sf(i,t,e,n,s){let r=new mn;r.absarc(0,0,t,e,n,!1),i?r.absarc(0,0,i,n,e,!0):r.lineTo(0,0),r.closePath();let o=new Nn(r,{depth:s,curveSegments:n-e<1?3:24,bevelThickness:.006,bevelSize:.006,bevelSegments:1}),{position:a,uv:c}=o.attributes;for(let h=0;h<a.count;h++)c.setXY(h,.5+.32*a.getX(h)+.56*a.getZ(h),.09+.64*a.getY(h)+.16*a.getZ(h));return o}function Tf({add:i,box:t,curve:e},n,s,r,o){let c=s+.111,h=s+.222;for(let u of[-1,1]){let f=c*u,d=(r-.37)/5;t(Vc,f,r/2,o/2-.102,.222-.012,r,o-.009);for(let l=0;l<5;l++)t(n,f,.28+d*(.5+l),o/2-.1,.222,d-.006,o);for(let[l,p,b,m]of[[.135,.295,.27,.054],[.282,.28,.037,.02],[r-.091,.266,.053,.024],[r-.045,.304,.06,.065],[r,.319,.034,.08]])t(n,f,l,(o+m)/2-.1,p,b,o+m)}i(Vc,Sf(s+.011,h-.011,0,Zn,o-.016),0,r,-.1);for(let u=0;u<13;u++){let f=u===6;i(n,Sf(s-(f?.03:0),h+(f?.068:0),(u+.047)*Zn/13,(u+.953)*Zn/13,o+(f?.052:0)),0,r,-.1)}for(let u of[s+.024,h-.028]){let f=[];for(let d=0;d<=20;d++)f.push([ks(d*Zn/20)*u,r+_s(d*Zn/20)*u,o-.09]);e(O1,.016,f,40)}}function wf({add:i,curve:t},e,n,s,r,o,a,c){let h=new ne(o,a,12,10),u=h.attributes.position;for(let d=0;d<u.count;d++)u.setZ(d,.14-.49*(u.getX(d)/o)**2-.18*(u.getY(d)/a)**2);h.computeVertexNormals();let f=(d,l,p)=>[n+d*ks(c)-l*_s(c),s+d*_s(c)+l*ks(c),r+p];t(6702116,.025,[f(0,.1*a,-r-.08),f(-.08,.143*a,.061),f(0,.114*a,.098),f(0,-.24*a,.067)]);for(let d of[-1,1]){let l=new ne(o*.64,a*.66);i(e,l.rotateY(d*1.16).rotateZ(c),...f(d*.121,a*.121,-.048))}i(e,h.rotateZ(c),n,s,r)}function o_({add:i,bead:t},e){let n=new hs(0,1,84,26),{position:s}=n.attributes;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=Math.hypot(o,a),h=Math.atan2(a,o),u=(b,m,y,_)=>Math.exp(-(((Math.abs(o)-b)/y)**2+((a-m)/_)**2)),f=.135+.032*ks(21*h+_s(c*8))*Math.max(0,c*2.3-1.08),d=.224*u(0,.093,.644,.814)-.043*u(.291,.22,.133,.128),l=.096*u(0,-.04,.115,.291),p=.13*u(.174,-.279,.23,.216)+.058*u(0,-.43,.23,.146);s.setXYZ(r,.406*o,1.647+.446*a,Math.min(1,(1-c)*9)*(f+d+l+p))}n.computeVertexNormals(),i(e,n),t(9196584,.021,1.364,.231,.093,.132,.106),t(13208123,.021,1.426,.36,.092,.084,.067),t(3091244,.021,1.44,.436,.071,.068,.035),i(fr,new oe(.065,.012,7,20),.021,1.44,.455)}function a_({model:i,map:t,paint:e,contact:n,own:s},r,o){n(Mf,.35,2.2,1.76,0),i(Mf,0,.1,"water",f=>{let{turn:d,add:l,box:p,panel:b}=f;Tf(f,r,.54,1.76,.292),p(r,0,.88,-.047,1.16,1.76,.106),l(r,Sf(0,.553,0,Zn,.101),0,1.76,-.1),o_(f,e(t("fiera",[1106,167,87,97]))),wf(f,o,-.391,2.239,.163,.701,1.138,.238),wf(f,o,.475,2.238,.158,.59,.853,-.23),d(r,[[.868,0],[.868,.084],[.81,.122],[.774,.134],[.774,.48],[.797,.501],[.806,.537],[.846,.558],[.856,.64],[.831,.67],[.734,.67],[.709,.646],[.688,.414],[0,.414]],0,0,0,Zn);for(let[y,_,x]of[[.774,.254,.508],[.853,.603,.127],[.867,.046,.092]])p(r,0,_,-.05,y*2,x,.1);for(let y=-4;y<4;y++){let _=(y+.5)*Zn/9;l(Vc,new Pe(.009,.352,.014).rotateY(_),.774*_s(_),.307,.774*ks(_))}for(let[y,_]of[394,542,693].entries()){let x=(y-1)*Zn/9;l(O1,new Pe(.265,.265,.03).rotateY(x),.771*_s(x),.31,.771*ks(x)),b(e(t("stamp",[_,679,135,137])),.787*_s(x),.31,.787*ks(x),.26,.26,x)}});let a=s(new qn({map:t("fiera",[1043,339,212,17]),color:6274773,emissive:472135,specular:16449535,shininess:24})),c=e(t("fiera",[1145,246,13,89]),7327742),h=s(new be({color:14876671}));i(Mf,0,.1,"water",({add:f,curve:d,bead:l})=>{let p=new vn(.71,48,Zn,Zn),b=p.attributes.uv;for(let m=0;m<b.count;m++)b.setY(m,b.getY(m)*1.75);f(a,p.rotateX(-Zn/2),0,.608,0),d(c,.043,[[.021,1.44,.446],[.021,1.4,.488],[.021,1.235,.511],[.021,.954,.552],[.021,.607,.581]]),d(h,.008,[[.037,1.424,.486],[.034,1.406,.523],[.036,1.234,.547],[.024,.954,.589],[.03,.607,.617]]);for(let m=0;m<11;m++){let y=m*2*Zn/11;l(h,.021+_s(y)*.052,.611,ks(y)*.048+.581,.025,.023+m%4*.009,.027)}},!1);let u=[0,1].map(()=>i(Mf+.021,.615,.681,"",({add:f})=>{f(h,new oe(1,.041,5,40).rotateX(-Zn/2))},!1)[0]);return f=>{u.forEach((d,l)=>{let p=(f*1.23+.5*l)%1;d.scale.set(.048+p*.248,.09,.038+p*.064),d.position.y=.602+.017*_s(p*Zn)})}}function c_({model:i,map:t,paint:e,contact:n},s,r){n(B1,.225,2.6,.97,0),i(B1,0,.1,"prints",o=>{let{add:a,bead:c,box:h,curve:u,panel:f}=o;Tf(o,s,.815,2.264,.26),h(s,0,.045,.139,1.779,.09,.449),h(bf,0,1.156,-.044,1.644,2.224,.117),a(1455933,Sf(0,.831,0,Zn,.114),0,2.264,-.1);for(let d of[-1,1]){let l=.396*d,p=.077*d;f(e(t("bottega",[d>0?839:652,398,180,532])),l,1.16,.019,.785,2.15);for(let b of[-.33,.33])h(Od,l+b,1.155,.047,.093,2.15,.055);for(let b of[.148,.811,2.176]){h(Od,l,b,.048,.604,.108,.063);for(let m of[-.33,.33])c(fr,l+m,b,.077,.021)}for(let[b,m]of[[.483,.511],[1.499,1.225]])for(let y of[-1,1])h(Vc,l+y*.27,b,.033,.014,m,.018),h(Vc,l,b+y*m*.5,.033,.548,.014,.018);for(let b of[.37,1.947]){h(bf,d*.668,b,.088,.252,.04,.024);for(let m of[.55,.693,.765])c(fr,d*m,b,.104,.015)}h(9523491,p,1.274,.092,.066,.382,.066);for(let b of[1.137,1.411])c(fr,p,b,.128,.048);u(fr,.024,[[p,1.148,.123],[p,1.164,.198],[p,1.383,.198],[p,1.402,.123]])}h(Od,0,2.243,.033,1.615,.061,.092);for(let d=1;d<12;d++){let l=d*Zn/12;h(d%2?bf:fr,.438*ks(l),2.264+.438*_s(l),.054,.751,.022,.047,l),c(fr,.601*ks(l),2.264+.601*_s(l),.067,.021)}for(let d of[.186,.585,.766])a(d===.186?fr:bf,new oe(d,.024,6,32,Zn),0,2.264,.071);c(fr,0,2.28,.063,.109,.11,.055),wf(o,r,.637,3.05,.171,.675,1.024,-.252),wf(o,r,.445,3.239,.158,.638,.572,-.48)})}function z1(i){let t=i.paint(i.map("stone",[631,4,619,618])),e=i.paint(i.sprigs[1],16777215,!0);return c_(i,t,e),a_(i,t,e)}var Gs=1590849,l_=2188892,go=12416553,Af=16760136,Ef=16769964,xo=Math.PI;function k1({model:i,paint:t,map:e,sprigs:n},s){let r=t(n[0],16777215,!0),o=t(n[2],16777215,!0),a=t(n[1],16777215,!0),c=t(e("supper",[693,450,58,30])),h=i(-5.162,-1.6,4,"",f=>{let{curve:d,box:l,bead:p,add:b,turn:m}=f;Tf(f,s,1.249,3.24,.254),l(s,0,.035,.14,2.63,.073,.39);for(let y of[-1,1]){let _=y*.574;b(go,new oe(.153,.026,8,28),_,1.95,.121),p(Af,_,2.1,.097,.071,.067,.067);let x=y*2.16;l(Gs,x,3.43,.061,.144,.77,.094),d(Gs,.032,[[x,3.74,.08],[x,3.96,.24],[x,3.911,.51],[x,3.79,.51]]),m(2635312,[[.026,0],[.05,.099],[.211,.262],[.217,.314],[.158,.347]],x,2.742,.502),m(16764276,[[.151,0],[.205,.471],[0,.471]],x,3.056,.502),m(2699832,[[.223,0],[.229,.06],[.157,.099],[.126,.166],[.055,.193],[.045,.237]],x,3.522,.502);for(let v=0;v<6;v++){let w=v*xo/3;d(Gs,.018,[[x+.149*Math.cos(w),3.045,.502+.149*Math.sin(w)],[x+.201*Math.cos(w),3.543,.502+.201*Math.sin(w)]],2)}for(let v of[3.048,3.535,3.63])p(go,x,v,.502,v===3.63?.154:.207,.021,v===3.63?.154:.207);l(s,y*3.23,2.302,.104,1.107,.092,.284),b(r,new ne(1.46,1.21).rotateY(-y*.43),y*2.98,4.62,.191)}p(Af,0,4.477,.288,.114,.17,.112),p(6652973,.085,4.632,.286,.121,.047,.057)});for(let f of h)f.rotation.y=xo/2;let u=t(e("shutters",[151,408,91,337]));i(0,0,0,"",({add:f,box:d,panel:l,curve:p,bead:b})=>{function m(y,_,x,v,w){d(s,y,_-.046,.12,x+.21,.132,.414),d(Ef,y,_+.017,.136,x+.24,.032,.437);for(let S of[-1,1]){let g=y+x*S*.34;d(s,g,_-.219,.079,.166,.223,.207),d(Ef,g,_-.147,.123,.221,.064,.266);let T=x*(w?.189:.474),A=y+S*(x-T)*.5,C=w?-.32*S:0,R=_+v*.5,D=w?.113:.07;f(l_,new Pe(T,v,.062).rotateY(C),A,R,D),l(u,A,R,D+.033,T-.06,v-.06,C);for(let O of[-1,1])d(Gs,A+O*(T*.5-.017),R,D+.04+O*Math.sin(-C)*T*.49,.038,v,.044),f(Gs,new Pe(T,.046,.042).rotateY(C),A,R+O*v*.378,D+.052),b(go,A+S*T*.358,R+O*v*.378,D+.087+Math.abs(Math.sin(C))*T*.358,.031)}if(!w)return;let M=x*.521;d(c,y,_+.158,.273,M,.223,.271);for(let S of[.058,.248])d(go,y,_+S,.278,M+.039,.031,.31);for(let S of[-1,0,1])f(o,new ne(.591,.55).rotateY(S*.48).rotateX(-.36),y+S*M*.355,_+.36,.39);for(let S of[-1,1])p(Gs,.027,[[y+S*M*.435,_+.49,.053],[y+S*M*.435,_+.033,.47],[y+S*M*.435,_-.16,.054]])}m(-3.269,.013,1.73,2.526,!1),m(3.831,.013,2.225,2.443,!0);for(let[y,_,x]of[[-4.42,4.253,1.74],[3.38,4.18,2.46],[5.13,3.421,1.4],[10.79,4.72,1.34],[12.72,4.56,.93],[24.6,5.36,2.067],[28.51,6.66,2.531],[43.92,5.78,2.62],[47.06,5.356,1.675]])f(a,new ne(x,x*.86).rotateY(.164).rotateZ(.11*Math.sin(y)),y,_,.28),f(r,new ne(x*.71,x*.52).rotateY(-.43),y+x*.37,_+.179,.314);for(let[y,_,x]of[[.3,11,-1.6],[15.99,12,0],[32,20,0],[47.5,3,1.6],[59.6,6.7,1.6]])for(let v=0;v<_;v++){let w=Math.min(1,_-v);d(s,y-_*.5+v+w*.5,x+.061,.024,w-.007,.122,.073)}})}function G1({model:i,paint:t,map:e,sprigs:n}){let s=t(e("pavers"),15383216),r=t(n[1],16777215,!0);i(0,0,0,"",({add:o,box:a,bead:c})=>{for(let[h,u,f]of[[.3,4.96,10.9],[7.863,5.49,4.15],[23.711,5.646,3.438],[26.857,7.166,2.774],[35.085,10.65,13.64],[52.44,6.33,20.84]]){let d=Math.ceil(f/3.25),l=f/d;for(let b=0;b<d;b++){let m=h-f*.5+l*(b+.5);for(let y of[-1,1]){a(s,m,u+.325,-2.37+y*1.21,l+.004,.117,2.562,0,y*.259);for(let _=0;_<10;_++){let x=new jt(.05,.071,2.53,8).rotateX(xo/2+y*.259);o([12011552,14247224,12078121,14579008][(b+_)%4],x,m-l*.5+_*l*.1,u+.395,-2.37+y*1.212)}}o(12605228,new jt(.148,.148,l+.004,10).rotateZ(xo/2),m,u+.711,-2.37)}let p=h-.162*f;a(15116397,p,u+.647,-1.94,.562,1.464,.5),a(Ef,p,u+1.299,-1.94,.662,.11,.61);for(let b of[-1,1])a(11361073,p+b*.22,u+1.458,-1.94,.091,.322,.419);a(12475183,p,u+1.66,-1.94,.711,.171,.591),c(13792066,p,u+1.719,-1.94,.304,.095,.217),o(r,new ne(2.54,1.75).rotateY(.21),h+f*.38,u-.403,.364)}},!1)}function V1({model:i,paint:t,sprigs:e}){let n=t(e[1],16777215,!0),s=t(e[3],16777215,!0);i(59.455,1.66,2.78,"",({add:r,box:o,bead:a,curve:c,turn:h})=>{for(let u of[-1,1]){let f=2.785*u;h(Gs,[[.156,0],[.164,.105],[.126,.149],[.112,.467],[.134,.52],[.071,.617],[.053,4.054],[.082,4.181],[.16,4.242],[.17,4.334],[.108,4.42]],f,0,0);for(let[d,l]of[[.11,.159],[.482,.124],[.55,.119],[4.161,.107],[4.273,.171]])r(Af,new oe(l,.021,7,20).rotateX(xo/2),f,d,0);for(let d of[0,-2.43])c(Gs,.047,[[f,3.322,d],[f-.106*u,3.801,d],[f-.576*u,4.407,d],[f-1.159*u,4.7,d]]),c(go,.026,[[f,4.19,d],[f-.271*u,4.524,d],[f-.398*u,4.355,d],[f-.217*u,4.24,d],[f-.157*u,4.353,d]]);r(n,new ne(1.84,2.35).rotateY(-u*.513),f,4.113,.172),r(s,new ne(1.14,1.224).rotateY(-u*.211),f-.668*u,4.525,.32);for(let d=0;d<5;d++)a(go,f,1.058+.587*d,0,.075,.114,.075)}o(Gs,0,4.52,0,5.48,.042,.065);for(let u=0;u<11;u++){let f=(u-5)*.497,d=new oe(.197,.018,6,18,xo).rotateZ(xo);r(Gs,d,f,4.516,.01),a(Af,f,4.31,.018,.031)}for(let u=-6;u<=6;u++){let f=u*.409;o(go,f,.023,.021,.395,.044,.056),a(Ef,f,.017,.051,.026,.024,.016)}})}var Ei=Math.PI,Ai=1593667,ma=15181901,Cf=13533491,Vs=16774359,Hc=6960672,pa=5604139,Wc=16763926,gi=16028247;function h_({map:i,paint:t,model:e,own:n,contact:s}){let r=t(i("fiera",[1110,922,196,31])),o=t(i("fiera",[947,727,94,18])),a=n(new qn({color:16764740,transparent:!0,opacity:.36,shininess:71,depthWrite:!1})),c=t(i("fiera",[1335,674,45,39])),h=t(i("fiera",[936,825,59,49])),u=t(i("fiera",[1215,834,16,18])),f=t(i("fiera",[1008,664,16,18])),d=20.946,l=.568;s(d,l,2.631,1.438,0),e(d,0,l,"market",({add:p,box:b,turn:m,curve:y,bead:_})=>{let x=new Ve(1,10,7);function v(M,S,g,T,A=.067){p(pa,new Ve(1,7,4).scale(A,A*.376,A*.133).rotateZ(T).rotateX(-.686),M,S,g)}function w(M,S,g,T,A,C){b(Hc,M,S+.051,g,T-.026,.077,C);for(let R of[-1,1]){for(let D of[-1,1])b(r,M+R*(T/2-.05),S+A/2,g+D*(C/2-.049),.067,A,.065);for(let D=0;D<2;D++){let O=S+A*(.241+D*.483);b(r,M,O,g+R*(C/2-.019),T,A*.431,.041),p(r,new Pe(C-.08,A*.43,.042).rotateY(Ei/2),M+R*(T/2-.021),O,g);for(let U of[T/2-.058,.058-T/2])_(Hc,M+U,O,g+R*C*.5,.013,.013,.008)}}}for(let M of[-1,1]){w(M*.446,0,-.213,.882,.356,.388),w(M*.446,.353,-.213,.882,.356,.388);let S=M>0?.426:.387;w(M*.438,0,.229,.866,S,.446),b(Hc,M*.438,S-.052,.232,.787,.04,.373);for(let g=0;g<3;g++){let T=g===2?3:4;for(let A=0;A<T;A++){let C=M*.438+.187*(A-(T-1)/2)+(g===1?.009:0),R=S+.019+(g===2?.135:g*.014)+Math.sin(4*A+g)*.011,D=[.338,.153,.254][g],O=(M<0?[16089870,16228885,16745753]:[u,15938833,12853005])[(A+g)%3];p(O,x.clone().scale(.097,M>0?.083:.097,.092),C,R,D);for(let U of[-1,1])v(C+U*.029,R+.087,D,.32*U,.041)}}}p(Vs,new jt(.106,.106,.057,20).rotateX(Ei/2),-.551,.454,.423),p(h,new vn(.096,22),-.551,.454,.454);for(let M of[-1,1]){let S=M*.526;m(o,[[.179,0],[.218,.025],[.259,.152],[.295,.176],[.26,.184],[.236,.161],[.177,.019],[0,.019]],S,.706,-.202);for(let[g,T]of[[.736,.221],[.792,.237],[.871,.282]])p(Cf,new oe(T,.014,5,24).rotateX(Ei/2),S,g,-.202);for(let g=0;g<12;g++){let T=2*Ei*g/12;y(10245406,.008,[[.217,.724],[.24,.811],[.279,.871]].map(([A,C])=>[S+A*Math.sin(T),C,-.202+A*Math.cos(T)]),4)}for(let g=0;g<8;g++){let T=g*Ei/3,A=S+.172*Math.sin(T)*(g<6?1:.424),C=-.202+.172*Math.cos(T)*(g<6?1:.424),R=g<6?.905:1.018;if(M<0)p(g%2?f:Wc,x.clone().scale(.101,.089,.083).rotateZ(.53*g),A,R,C),v(A-.051,R+.096,C,g*.566);else{let D=x.clone(),O=D.attributes.position;for(let U=0;U<O.count;U++){let k=O.getY(U),F=.083*(1-.341*k);O.setXYZ(U,O.getX(U)*F,.091*k+.04*Math.max(0,k)**4,O.getZ(U)*F)}D.computeVertexNormals(),p(g%2?6499168:4596290,D,A,R,C),_(pa,A,R+.123,C,.016,.024,.017)}}for(let g=0;g<6;g++)v(M*(.305+.096*g),1.086+.082*Math.sin(g),-.39,.81*g,.14)}p(c,new vn(.069,18),.52,.946,.068),m(14787348,[[0,.713],[.114,.713],[.134,.751],[.138,.946],[.121,1.041],[.047,1.107],[0,1.11]],0,0,-.154),m(a,[[0,.71],[.121,.71],[.146,.738],[.15,.956],[.14,1.043],[.054,1.127],[.054,1.273],[.072,1.275],[.072,1.304],[0,1.304]],0,0,-.154);for(let[M,S]of[[.733,.131],[1.302,.069]])p(16769418,new oe(S,.008,5,21).rotateX(Ei/2),0,M,-.154);y(Vs,.006,[[-.076,.757,-.032],[-.086,.984,-.046],[-.054,1.091,-.081]]),y(ma,.017,[[.044,1.213,-.154],[.154,1.195,-.154],[.162,1.096,-.154],[.122,1.04,-.154]]),b(pa,0,.893,-.013,.014,.133,.012,.251);for(let M of[-1,1])v(.041*M,.929-.021*M,-.005,M*.65,.049);p(r,new jt(.058,.041,.083,11),0,1.318,-.154);for(let M of[-1,1]){y(pa,.012,[[M*.719,.727,-.213],[M*.916,.692,.137],[M*.966,.44,.229]]);for(let S=0;S<5;S++)v(M*(.902+.066*Math.sin(2*S)),.696-S*.061,.07+S*.044,M*(S+1)*.793,.103);_(Wc,M*.94,.367,.267,.077,.114,.077);for(let S=0;S<5;S++){let g=S*2*Ei/5;p(Vs,x.clone().scale(.038,.017,.016).rotateZ(g),M*.93+.035*Math.cos(g),.619+.035*Math.sin(g),.23)}_(Cf,M*.93,.619,.238,.025)}b(r,.747,.987,-.132,.033,.421,.023,-.161),b(Hc,.777,1.178,-.113,.288,.176,.034,-.047),b(Ai,.777,1.178,-.091,.261,.143,.011,-.047),_(ma,.789,1.18,-.072,.054,.053,.012),b(Vs,.789,1.181,-.055,.012,.071,.009)})}function f_({turn:i,curve:t,bead:e,add:n},s){for(let[c,h]of[[.818,0],[-.818,0],[.081,.809]]){let l=function(p,b,m){return[c+p*f-m*d,b,h+p*d+m*f]},u=Math.atan2(h,c),f=Math.cos(u),d=Math.sin(u);i(Ai,[[0,.409],[.275,.409],[.278,.449],[0,.449]],c,0,h),i(Cf,[[.253,.449],[.253,.468],[0,.468]],c,0,h);for(let p of[-1,1]){for(let b of[-1,1])t(Ai,.017,[l(.202*p,.019,.209*b),l(.154*p,.329,.154*b),l(.137*p,.441,.133*b)]),e(ma,...l(.202*p,.019,.209*b),.027);t(Ai,.011,[l(.171*p,.182,.18),l(.171*p,.173,-.18)]),t(Ai,.013,[l(.171,.182,.18*p),l(-.171,.182,.18*p)]),t(Ai,.021,[l(.146,.414,.157*p),l(.212,.541,.22*p),l(.258,.912,.229*p),l(.277,1.023,.127*p),l(.291,1.054,0)]),t(Ai,.013,[l(.241,.458,.11*p),l(.259,.713,.14*p),l(.257,.904,.121*p),l(.262,.889,.045*p),l(.262,.843,.072*p)])}t(Ai,.015,[l(.251,.447,0),l(.282,1.039,0)]),e(ma,...l(.29,1.054,0),.018)}i(Ai,[[0,.309],[.071,.309],[.071,.364],[.039,.377],[.039,.669],[.141,.72],[0,.72]],0,0,0);for(let c=0;c<4;c++){let h=c*Ei/2+.49;t(Ai,.023,[[.316,.042],[.248,.03],[.06,.315],[.102,.569],[.294,.719]].map(([u,f])=>[u*Math.cos(h),f,u*Math.sin(h)])),e(Ai,.316*Math.cos(h),.041,.316*Math.sin(h),.041)}i(Ai,[[0,.714],[.47,.714],[.474,.739],[0,.739]],0,0,0),i(s,[[0,.739],[.472,.74],[.472,.78],[.462,.792],[0,.792]],0,0,0),n(ma,new oe(.46,.008,5,48).rotateX(Ei/2),0,.79,0);for(let[c,h]of[[-.294,-.096],[.279,.079]])i(Vs,[[0,.793],[.091,.798],[.11,.81],[.095,.817],[0,.802]],c,0,h),i(Vs,[[0,.808],[.044,.808],[.061,.89],[.051,.891],[.04,.823],[0,.823]],c,0,h),e(4201490,c,.881,h,.055,.008,.055),t(Vs,.009,[[c+.048,.86,h],[c+.084,.868,h],[c+.087,.838,h],[c+.054,.827,h]],7);let r=2507896,o=-.091,a=-.056;i(Vs,[[0,.793],[.086,.794],[.098,.831],[.114,.909],[.092,.967],[.082,.999],[.096,1.03],[0,1.03]],o,0,a),t(r,.014,[[o+.084,1.01,a],[o+.14,1.017,a],[o+.154,.96,a],[o+.101,.903,a]]);for(let c of[.826,1.021])n(r,new oe(.093,.009,5,18).rotateX(Ei/2),o,c,a);for(let c=0;c<8;c++){let h=c*Ei/4,u=Math.cos(h),f=Math.sin(h);e(Wc,o+u*.104,.91,a+f*.104,.031,.044,.031);let d=o+.122*u,l=a+.113*f,p=1.105+.022*Math.cos(3*h);t(pa,.006,[[o,1.028,a],[o+.061*u,1.084,a+f*.061],[d,p,l]],5);for(let b=0;b<5;b++){let m=b*Ei*2/5;e(Wc,d+.029*Math.sin(m),p+.024*Math.cos(m),l,.021,.02,.013)}e(Cf,d,p,l,.019)}e(pa,o,1.082,a,.098,.056,.093);for(let c of[-1,1])e(Wc,o+c*.035,1.141,a,.035,.036,.036)}function u_({add:i,curve:t,bead:e,turn:n},s){let r=s([50,22,697,483]),o=s([608,204,19,23]),a=s([153,210,43,26]),c=s([263,357,38,30]),h=s([332,355,21,28]),u=s([279,472,29,7]),f=s([384,164,18,31]),d=s([319,51,35,12]),l=s([628,94,17,16]),p=s([156,127,27,26]);function b(v,w,M,S,g=r){for(let A of[1,-1]){let C=new ne(1,1,14,S.length-1),{position:R,uv:D}=C.attributes;for(let O=0;O<S.length;O++){let[U,k,F,J]=S[O];for(let ot=0;ot<=14;ot++){let gt=O*15+ot,ct=Ei*(ot/14-.5),Tt=(k+F)/2+A*(F-k)*.5*Math.sin(ct);R.setXYZ(gt,v+(M-Tt)*.00308,(461-U)*.00308,w-A*J*.00308*Math.cos(ct));let Dt=(k+F)/2+A*(F-k)*.5*(.14*Math.sin(ct)+.86*ct*2/Ei);D.setXY(gt,Dt/697,1-U/483)}}C.computeVertexNormals(),i(A===1?r:g,C)}}let m=.818,y=-.818;b(m,0,115,[[124,119,121,1],[139,86,154,31],[172,80,166,43],[218,75,194,68],[273,82,194,72],[301,89,173,61],[311,110,164,38]]),b(m,-.023,115,[[76,135,145,6],[82,113,154,27],[96,92,174,42],[116,83,178,45],[123,83,189,45],[131,82,177,43],[144,83,182,41],[162,99,178,33],[176,128,164,21],[187,145,146,1]]),e(p,m+.088,1.015,-.012,.068,.081,.083);for(let v of[-1,1])t(16377284,.009,[[m+.131,.981,v*.05],[m+.159,1.039,v*.023],[m+.124,1.079,v*.042]]);e(16772025,m-.045,.974,-.152,.015),t(a,.073,[[m,.831,-.088],[m-.035,.688,-.177],[m-.185,.589,-.142]]),t(o,.047,[[m-.172,.59,-.149],[m-.247,.559,-.137]]),e(gi,m-.287,.541,-.126,.068,.039,.039);for(let v=0;v<4;v++)e(gi,m-.322,.534-v*.011,-.106-v*.014,.044,.011,.011);e(c,m-.112,.507,0,.278,.116,.19),e(c,m-.276,.407,0,.156,.151,.181),n(c,[[.169,.187],[.177,.199],[.166,.311],[.155,.458],[.089,.494]],m-.271,0,0);for(let v of[-1,1]){e(a,m-.007,.71,v*.124,.111,.131,.048);for(let w=0;w<7;w++)e(12068891,m+.097-.039*w,.55+w*.011,v*.181,.012,.041,.011);t(gi,.051,[[m-.273,.342,.098*v],[m-.258,.137,v*.108],[m-.27,.071,v*.105]]),e(u,m-.318,.049,v*.114,.118,.047,.066),e(Hc,m-.26,.024,v*.12,.046,.027,.056),e(ma,m-.37,.084,v*.114,.019,.013,.023)}b(y,0,559,[[123,542,578,22],[147,532,602,36],[165,523,615,57],[197,508,615,61],[234,489,597,71],[278,495,591,65],[308,510,599,54]]),b(y,.018,559,[[78,555,580,25],[91,537,593,36],[108,523,602,43],[116,511,603,42],[122,521,607,41],[136,516,601,39],[149,524,580,36],[159,531,563,29]]);for(let[v,w,M,S]of[[l,.199,.026,0],[Ai,.142,.053,.039],[l,.137,.061,.091]])i(v,new jt(w,w,M,25).rotateZ(.422),y-.004-S*.41,1.126+S*.914,.014);e(o,y+.035,.812,-.111,.067,.088,.062),t(o,.066,[[y+.009,.868,-.109],[y+.095,.667,-.146],[y+.193,.694,-.108]]),t(gi,.047,[[y+.184,.699,-.111],[y+.15,.854,-.065],[y+.103,.943,-.04]]),e(o,y+.191,.694,-.109,.066),e(gi,y+.109,.952,-.054,.041,.063,.039);for(let v=0;v<3;v++)e(gi,y+.127-v*.014,.975-v*.011,-.079,.015,.037,.014);for(let v of[-1,1]){t(Ai,.019,[[y-.127,.53,v*.091],[y-.159,.775,v*.081],[y-.117,.916,v*.078],[y-.042,.951,v*.081]]),t(h,.105,[[y,.498,v*.088],[y+.267,.487,v*.106],[y+.297,.36,v*.111],[y+.28,.114,v*.111]]),i(8999461,new jt(.111,.116,.039,14),y+.283,.138,v*.111),e(u,y+.335,.056,v*.111,.144,.059,.068),e(3481880,y+.335,.019,v*.111,.139,.017,.068);for(let w=0;w<3;w++)e(11826493,y+.384-w*.021,.108,v*.111,.005,.006,.032)}let _=.081,x=.809;b(_,x,305,[[95,298,311,7],[106,262,340,49],[125,235,360,63],[161,225,369,71],[175,229,367,63],[198,249,337,49]],f),e(f,_,.715,x,.204,.229,.149),t(4860702,.012,[[_+.174,.706,x+.087],[_,.68,x+.157],[_-.174,.706,x+.087]]);for(let v of[-.09,0,.09])e(9917743,_+v,.682,x+.151,.029,.017,.009);b(_,x-.047,305,[[30,296,308,9],[41,273,327,34],[59,256,333,41],[84,253,340,43],[102,267,340,41],[118,280,330,32],[136,292,317,19]],d),e(p,_+.014,1.152,x+.026,.128,.102,.093);for(let v of[-1,1])e(gi,_+.113*v,1.145,x-.014,.027,.044,.021),e(o,_+.162*v,.969,x-.011,.079,.084,.083),e(16309185,_+.126*v,1.181,x-.003,.024,.055,.037);e(d,_+.025,1.275,x-.044,.168,.079,.171),e(d,_+.002,1.259,x-.129,.158,.033,.132);for(let v of[-1,1])t(h,.099,[[_+.104*v,.496,x],[_+.135*v,.494,x-.223],[_+.13*v,.101,x-.311]]),i(8999461,new jt(.101,.104,.044,14),_+.131*v,.137,x-.304),e(u,_+.142*v,.056,x-.36,.071,.057,.132);t(o,.075,[[_+.163,1.019,x-.041],[_+.247,.807,x-.093],[_+.149,.821,x-.224]]),e(o,_+.15,.821,x-.224,.071),t(gi,.04,[[_+.147,.825,x-.219],[_+.061,.858,x-.291]]),e(gi,_+.057,.854,x-.303,.048,.053,.044);for(let v=0;v<4;v++)e(gi,_+.043,.879-.014*v,x-.349,.042,.012,.013);n(Vs,[[0,.817],[.048,.817],[.068,.903],[.057,.906],[.048,.829],[0,.828]],_-.017,0,x-.322),e(4201490,_-.017,.898,x-.322,.055,.008,.055),t(Vs,.009,[[_+.033,.884,x-.322],[_+.071,.895,x-.322],[_+.079,.849,x-.322],[_+.035,.838,x-.322]],7),t(o,.072,[[_-.149,1.013,x],[_-.226,.943,x-.011],[_-.318,.967,x-.057]]),e(o,_-.302,.966,x-.058,.071),t(gi,.047,[[_-.301,.957,x-.053],[_-.33,1.099,x-.08]]),e(gi,_-.336,1.113,x-.081,.055,.073,.033);for(let v=0;v<4;v++){let w=v*.02,M=[_-.319-w*1.37,1.237-.013*Math.abs(v-1),x-.076];t(gi,.012,[[_-.306-w,1.151,x-.081],M],3),e(gi,...M,.012)}t(gi,.016,[[_-.298,1.118,x-.087],[_-.272,1.188,x-.091]],4)}function H1(i){h_(i);let{paint:t,map:e,model:n,contact:s}=i,r=t(e("stone",[631,4,619,618]),16769212),o=23.813,a=6.361;s(o,a,3.123,2.179,0);let c=n(o,0,a,"cafe",h=>{f_(h,r),u_(h,u=>t(e("fiera",u)))});for(let h of c)h.userData.figure=!0,h.material.vertexColors&&(h.material=i.own(h.material.clone()))}var Kn=Math.PI,ur=16768940,d_=15248485,yo=11487524,p_=14127139,m_=2311239;function es(i,t,e,n,s){let r=new ne(i,t,6,5),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a)/i,h=o.getY(a)/t;o.setZ(a,e*(1-4*c*c-2*h*h))}return r.computeVertexNormals(),r.rotateX(s).rotateY(n)}function W1({model:i,paint:t,contact:e,map:n,part:s,intact:r,sprigs:o}){let a=[t(n("lemon",[701,367,133,117])),t(n("lemon",[1191,308,185,150]))],c=[2,0,3].map(l=>t(o[l],16777215,!0)),h=t(n("orchard",[297,348,61,93])),u=new Map;function f(l,p,b,m=1,y=1.86){let _=m===1,x=m===2,v=y/(_?2.08:.894),w=e(l,p,v*1.54,v*1.24,b),M,S=m;if(u.has(S)){M=[];for(let{geometry:g,material:T}of u.get(S)){let A=s(g,T,l,b,p,v,v,v);A.castShadow=A.receiveShadow=!0,A.rotation.y=l*2.276,M.push(A)}}else{M=i(l,b,p,"",({turn:g,curve:T,bead:A,add:C})=>{g(a[+x],[[.149,0],[.19,.02],[.19,.067],[.274,.18],[.292,.29],[.262,.385],[.214,.43],[.231,.47],[.233,.49],[.199,.49],[.19,.444]],0,0,0),g(x?2642834:yo,[[.232,.458],[.236,.478],[.233,.498],[.185,.498],[.184,.445]],0,0,0),g(5846305,[[.195,.448],[0,.448]],0,0,0),g(x?p_:15899221,[[.236,.479],[.236,.487]],0,0,0);for(let[R,D]of[[.193,.059],[.269,.381],[.218,.426]])C(x?1398147:12148528,new oe(R,.009,5,28).rotateX(Kn/2),0,D,0);if(_){T(h,.052,[[0,.43,0],[.035,.76,.007],[-.015,.96,.02],[.072,1.37,.02]]);for(let R=0;R<5;R++){let D=2*Kn*R/5,O=Math.sin(D),U=Math.cos(D);T(h,.027,[[0,.85+R*.043,.01],[O*.21,1.13,U*.21],[O*.44,1.46,U*.44]]),C(c[1],es(1.15,.94,.215,D,-.14),O*.29,1.54+.047*Math.cos(R*3),U*.29);let k=O*.548,F=U*.548,J=1.377+.09*Math.sin(7*R);A(16163593,k,J,F,.078,.109,.078),A(16762904,k,J-.109,F,.018),C(c[1],es(.38,.215,.075,D,-.43),O*.112,.51,U*.112)}C(c[1],es(1.37,.98,.216,0,-1.24),0,1.823,0)}else{for(let R=0;R<4;R++){let D=Kn*R/2+.317;C(c[m],es(.86,.434,.167,D,-.17),.138*Math.sin(D),.612+.035*(R%2),.138*Math.cos(D))}C(c[m],es(.74,.52,.15,.13,-1.19),0,.704,0)}}),u.set(S,M.map(g=>({geometry:g.geometry,material:g.material})));for(let g of M)g.scale.setScalar(v),g.rotation.y=l*2.276}r(M,l,b+y,p,v*(_?.79:.51),w)}function d(l,p,b,m,y=4){let _=t(y===3?o[3]:y===4?o[1]:bushes[y],16777215,!0),x=b<1;i(l,p,b,"",({add:v})=>{let w=x?.18:.081;v(_,es(m,m,w,x?0:Kn,.023),0,.5*m,0),v(_,es(.67*m,.83*m,w*.614,x?.24:Kn/2,-.083),.097*m,.553*m,x?.126:.036)})}return{pot:f,vine:d}}function X1({model:i,paint:t,map:e,sprigs:n},s){let r=t(e("stone",[4,632,618,618]),16112311),o=t(e("stone",[700,58,449,135])),a=t(e("stone",[0,0,626,626]),13934456),c=t(n[1],16777215,!0),h=e("cypress-near"),u=[16777215,14084568,12902111].map(l=>t(h,l,!0)),f=[[103,292,295,559],[545,212,429,630],[1060,323,377,528]].map(l=>t(e("shutters",l))),d=[16770442,16769228,16037270,16764558].map(l=>t(e("stone",[5,637,511,531]),l));i(0,0,0,"",({box:l,add:p,bead:b,panel:m,curve:y})=>{function _(x,v,w,M,S,g){let T=v-x,A=Math.ceil(T/3.8);for(let C=0;C<A;C++){let R=x+T*(C+.5)/A;l(r,R,(M+S)/2,w-g/2,T/A,M-S,g),l(o,R,M-.048,w-g/2,T/A,.104,g+.036)}}_(-5.22,5.81,-.052,4.86,-1.65,4.7),_(5.81,10,-.052,5.39,-1.65,4.7),_(10,19.45,-.052,s-.04,-.08,6.89),_(19.45,22,-.052,s-.04,-.08,5.31),_(22,25.46,-.054,5.55,-.06,4.73),_(25.46,28.28,-.054,7.07,-.06,5.34),_(28.28,42,-.054,10.53,-.06,5.36),_(42,63,-.055,6.21,-9.3,4.75);for(let[x,v,w]of[[-6,6,-1.6],[10,42,0],[46,48.98,1.6],[56.22,63,1.6]])_(x,v,7.99,w-.05,-11,8);for(let[x,v]of[[8,-1.61],[44,-.01]])l(r,x,v-5.5,3.9,4,11,8);l(r,-6.09,.8,3.97,1.85,5.14,8.12);for(let x of[-5.22,-6.65])l(ur,x,3.401,4.01,.342,.189,8.39),l(yo,x,3.509,4.01,.416,.105,8.45);for(let x=0;x<31;x++){let v=new jt(.153,.153,2.2,10,1,!0).rotateZ(Kn/2);p([10894117,11947561,13722673][x%3],v,-6.04,3.58,-.064+.273*x)}for(let x of[.11,7.9]){for(let v=0;v<10;v++)l(o,-5.099,-1.368+.494*v,x,.22,.485,.303);l(ur,-5.045,3.19,x,.39,.22,.41),b(d_,-5.05,3.51,x,.177),p(c,es(1.72,2.11,.29,Kn/2,0),-4.876,2.52,x)}for(let x=0;x<7;x++)p(c,es(1.67,1.194,.172,Kn/2,.09),-4.993,3.206+.19*Math.cos(x),1+x);for(let[x,v,w]of[[-5.22,5.8,4.89],[5.8,10,5.43],[22,25.46,5.6],[25.46,28.28,7.1],[28.28,42,10.57],[42,63,6.25]]){l(ur,(x+v)/2,w,.041,v-x,.086,.357),l(yo,(x+v)/2,w+.077,.047,v-x,.065,.36);for(let M=x+.13;M<v;M+=.279)p([12077355,14054722,12145958][Math.floor(17*M+100)%3],new jt(.135,.139,.48,8).rotateX(Kn/2),M,w+.131,.017)}for(let[x,v,w,M]of[[25.45,7.08,5.34,2],[28.27,10.54,5.36,3]]){l(o,x-.046,v-.124,-w/2,.224,.215,w+.19),l(yo,x-.1,v+.014,-w/2,.225,.087,w+.28);for(let S=0;S<M;S++){let g=-1.13-S*1.54,T=v-1.64;m(f[(S+M)%3],x-.069,T+.52,g,.8,1.14,-Kn/2),l(ur,x-.118,T-.057,g,.266,.102,.932),l(m_,x-.171,T+.018,g,.208,.132,.757),p(c,es(.912,.661,.059,-Kn/2,-.057),x-.25,T-.059,g)}y(10575411,.036,[[x-.2,v,-.45],[x-.11,v-.36,-.45],[x-.11,4.9,-.45]]);for(let S=0;S<4;S++)p(c,es(1.31,1.071,.108,-Kn/2,.01),x-.18,v-.342+.15*Math.sin(S),-.375-1.08*S);l(o,x+.792,v+.242,-1.723,.48,.744,.418),l(yo,x+.792,v+.65,-1.723,.644,.115,.533)}for(let x=0;x<11;x++){let v=64-7.37*x,w=14.6+2.09*Math.sin(v),M=-4.91+1.26*Math.cos(2*v),S=1.91+.22*Math.sin(x),g=d[x%4],T=-8.39+.22*Math.sin(x);l(g,v,(M-.12+T)/2,w,S*2,M-.12-T,3.66),l(r,v+.7,T-.81,w,S*2+2.31,1.66,4.42),l(ur,v+.7,T-.02,w,S*2+2.46,.115,4.49);for(let A=0;A<14;A++){let C=2*Kn*A/14,R=new ec(1);R.scale(.97,.45+.25*Math.sin(3.7*A),.821).rotateY(A+x),p([14588261,15844254,12222555,15183996][(x+A)%4],R,v+.73+3.11*Math.cos(C),-8.86+.122*Math.cos(A),w+2.25*Math.sin(C))}for(let A of[-1,1])l(a,v+A*S*.519,M+.077,w,S*1.11,.166,4,-A*.365),l(ur,v+A*S*.519,M-.035,w-1.979,S*1.11,.121,.142,-A*.365);l(yo,v,M+.504,w,.162,.129,4.07),l(ur,v,M-.283,w,S*2+.16,.145,3.8),l(g,v+.91,M+.521,w+.61,.488,1.29,.477),l(yo,v+.91,M+1.194,w+.61,.643,.133,.617);for(let A=0;A<3;A++){let C=M-1.337-A*2.055,R=x%2?3:2;if(C-.82<T)break;for(let D=0;D<R;D++){let O=v+(D-(R-1)/2)*(R===3?1.194:1.714);m(f[(D+x+A)%3],O,C,w-1.837,.944,1.434,Kn),l(ur,O,C-.771,w-1.889,1.045,.115,.259),(D+x+A)%3===1&&p(c,es(1.187,.738,.091,Kn,0),O,C-.765,w-2.033)}for(let D of[-1,1])m(f[(x+A)%3],v+D*(S+.017),C,w,1.036,1.434,D*Kn/2),l(ur,v+D*S,C-.768,w,.397,.134,1.126)}for(let A=0;A<3;A++){let C=v+S+.427*A+.49,R=M+1.53+.778*Math.sin(x+A*3),D=w-.96+.731*A,O=R-1.9-T;l(6507308,C,T+O/2,D,.132,O,.137);let U=Math.min(2.12,(R-T)*.47);for(let k of[0,Kn/2]){let F=new ne(U,U*2).rotateY(k);p(u[(x+A)%u.length],F,C,R-U,D)}}}},!1)}var _o=2178112,zd=7552810,ga=13333794,Xc=16764519,Yc=Math.PI;function kd({model:i},t,e,n,s){i(t,e,0,s,({box:o,add:a,bead:c})=>{o(zd,0,0,.066,.349,.467,.145),o(_o,0,0,.14,.284,.395,.047);for(let h of[-1,1])for(let u of[-1,1])c(Xc,.102*h,.158*u,.162,.019);a(ga,new jt(.111,.111,n-.107,24).rotateX(Yc/2),0,0,(n+.153)/2);for(let h=0;h<6;h++)a(10774325,new oe(.122,.021,6,18),0,0,.187+h*.038)});let r=i(t,e,n,s,({box:o,add:a,bead:c})=>{for(let[h,u]of[[.293,.039],[.224,.015]])a(ga,new oe(h,u,8,36));a(Xc,new oe(.298,.01,6,36),0,0,.035);for(let h=0;h<8;h++){let u=h*Yc/4,f=Math.cos(u),d=Math.sin(u);o(ga,f*.165,d*.165,0,.301,.037,.053,u),c(Xc,f*.292,d*.292,0,.041)}c(_o,0,0,0,.086),c(Xc,0,0,.068,.052),a(_o,new jt(.023,.023,.18,10).rotateX(Yc/2),.29,0,.103),a(zd,new jt(.042,.039,.133,12).rotateX(Yc/2),.29,0,.161),c(ga,.29,0,.23,.043,.043,.02)});return o=>{for(let a of r)a.rotation.z=o}}function Y1({model:i}){i(0,0,0,"",({curve:t,box:e,bead:n,add:s})=>{e(_o,54.743,6.079,1.92,12.592,.078,.094);for(let r of[48.6,53.8,56.2,58.6,61])e(_o,r,6.079,.957,.065,.086,1.929),s(ga,new oe(.085,.023,6,20),r,6.018,1.92),n(Xc,r,6.017,1.92,.031);t(zd,.013,[[48.6,2.25,.318],[48.6,5.974,.319],[48.6,6.105,1.89],[53.8,6.086,1.929]]);for(let r of[42.67,51.98,62.118])e(_o,r,6.146,1.7,.066,.072,3.44),n(ga,r,6.158,3.43,.084);for(let[r,o]of[[42.67,51.98],[51.98,62.118]]){let a=c=>[r+c*(o-r),6.144-2.52*c*(1-c),3.43];t(_o,.017,[0,.25,.5,.75,1].map(a),24);for(let c=1;c<15;c++){let[h,u,f]=a(c/15);s([11217204,16757538,1811366][c%3],new ii(.225,.449,3).rotateZ(Yc).scale(1,1,.147),h,u-.207,f)}}})}function Rf({group:i,own:t,map:e,contact:n,touch:s},r,o,a){let c=new qe;c.position.set(r,o,a),i.add(c),n(r,a,2.06,1.46,o);let h=e("supper",[693,450,58,30]),u=e("supper",[506,498,111,23]),f=new Map;function d(j,H=null){return f.has(j)||f.set(j,t(new Ui({color:j,map:H}))),f.get(j)}let l=d(16764575,h),p=d(16772260,u),b=d(15244368),m=d(16775145),y=d(16771785),_=d(2840454),x=t(new qn({color:13167615,transparent:!0,opacity:.49,depthWrite:!1,shininess:89,side:_e})),v=t(new be({color:16775639}));function w(j,H,tt=0,$=0,lt=0){let St=new Ke(t(j),H);return St.position.set(tt,$,lt),St.castShadow=H!==x&&H!==v,St.receiveShadow=!0,St.userData.id="table",s.push(St),c.add(St),St}function M(j,H,tt=0,$=0,lt=0){return w(new Un(H.map(([St,Ut])=>new It(St,Ut)),32),j,tt,$,lt)}function S(j,H,tt){let $=new si(tt.map(lt=>new W(...lt)));return w(new ri($,10,H,7),j)}function g(j,H,tt,$,lt,St){w(new oe(H,tt,5,32),j,$,lt,St).rotation.x=Math.PI/2}M(l,[[.09,.04],[.09,.16],[.07,.21],[.11,.32],[.06,.49],[.09,.55],[.07,.59],[.1,.62],[.08,.72],[.23,.77],[.595,.77],[.626,.79],[.626,.84],[.6,.855],[0,.855]]),g(b,.62,.009,0,.845,0);for(let j=0;j<4;j++){let H=Math.PI*(.25+j/2);S(l,.043,[[0,.16,0],[.18*Math.sin(H),.13,.18*Math.cos(H)],[.346*Math.sin(H),.04,.346*Math.cos(H)]])}let T=w(new jt(.635,.64,.018,80),y,0,.858,0),A=e("supper",[1335,427,145,125]);A.wrapS=bi;let C=t(new Ui({map:A,side:_e})),R=new ne(1,1,192,8),{position:D,uv:O}=R.attributes;for(let j=0;j<D.count;j++){let H=O.getX(j),tt=1-O.getY(j),$=H*Math.PI*2,lt=Math.cos($*8),St=.632+tt*(.092+.024*Math.cos($*24)+.018*lt);D.setXYZ(j,St*Math.sin($),.866-tt*(.346+.05*lt),St*Math.cos($)),O.setXY(j,H*8+.5,1-tt*(.846+.112*lt))}R.computeVertexNormals();let U=w(R,C),k=[];for(let j of[-1,1]){let H=j*.891;n(r+H,a,.92,.89,o);let tt=w(new jt(.26,.249,.068,24),p,H,.47,0);tt.scale.z=1.03,g(l,.25,.024,H,.429,0);for(let Ut of[-1,1]){for(let Y of[-1,1]){let rt=H+Y*j*.165,Q=[[rt+j*Y*.038,.014,.192*Ut],[rt,.29,.168*Ut],[rt,.478,.168*Ut]];Y===1&&Q.push([rt+.047*j,.89,.204*Ut],[rt+.09*j,1.18,.22*Ut]),S(l,.026,Q)}S(l,.015,[[H+j*.164,.208,Ut*.17],[H-j*.164,.208,Ut*.17]])}for(let Ut of[.806,.94,1.109]){let Y=H+j*(.17+(Ut-.45)*.119);S(l,Ut>1?.049:.029,[[Y,Ut,-.2],[Y+.025*j,Ut+.034,0],[Y,Ut,.2]])}let $=c.children.length;M(m,[[0,0],[.112,0],[.17,.029],[.165,.04],[.127,.022],[0,.022]],j*.403,.869),g(b,.147,.005,j*.403,.904,0);let lt=j*.255,St=j*.227;M(x,[[0,0],[.061,0],[.058,.011],[.011,.023],[.009,.112],[.057,.129],[.078,.192],[.067,.265]],lt,.869,St),g(v,.067,.005,lt,1.134,St),g(m,.055,.006,lt,.877,St),w(new jt(.006,.008,.106,7),v,lt,.937,St),k.push(...c.children.slice($))}let F=M(m,[[0,0],[.112,0],[.17,.029],[.165,.04],[.127,.022],[0,.022]],0,.869,.407),J=w(new oe(.14,.006,5,32),_,0,.904,.407);J.rotation.x=Math.PI/2,M(y,[[.074,.869],[.106,.926],[.112,.981],[.065,1.058],[.084,1.107],[0,1.107]]);for(let j of[.908,1.066,1.093])g(_,j<1?.099:.076,.009,0,j,0);S(b,.014,[[.078,1.06,0],[.16,1.068,0],[.162,.988,0],[.097,.947,0]]);let ot=e("supper",[663,215,133,101]),gt=t(new be({map:ot,alphaTest:.46,side:_e}));for(let j of[0,Math.PI/2]){let H=w(new ne(.415,.315),gt,0,1.233,0);H.rotation.y=j}let ct=t(new qn({color:8624550,shininess:70,specular:16777215})),Tt=w(new Ve(1,20,10),ct,.35,.916,-.011);Tt.scale.set(.055,.013,.036);let Dt=w(new oe(.04,.006,6,20),v,.35,.923,-.011);Dt.rotation.x=Math.PI/2,Dt.scale.x=1.31,Dt.scale.y=.86;let ee=S(ct,.011,[[.392,.912,-.011],[.463,.919,-.011],[.523,.923,-.011]]);return(j,H,tt)=>{for(let $ of k)$.visible=tt!==!1;F.visible=J.visible=!!tt,T.visible=U.visible=j,Tt.visible=Dt.visible=ee.visible=H}}function q1({part:i,own:t,map:e,contact:n,touch:s}){let r=t(new qn({vertexColors:!0,specular:2628112,shininess:26})),o=new Map;function a(u,f=16777215,d=!1){let l=u.uuid+":"+f+":"+d;return o.has(l)||o.set(l,t(new Ui({map:u,color:f,side:d?_e:Ii,alphaTest:d?.46:0}))),o.get(l)}function c(u,f,d,l,p,b=!0){let m=new Map;function y(g,T,A=0,C=0,R=0){let D=T.index?T.toNonIndexed():T;if(D.translate(A,C,R),typeof g=="number"){let O=new re(g),U=D.attributes.position.count,k=new An(new Float32Array(U*3),3);for(let F=0;F<U;F++)k.setXYZ(F,O.r,O.g,O.b);D.setAttribute("color",k),g=r}return m.has(g)||m.set(g,[]),m.get(g).push(D),D}function _(g,T,A,C,R,D,O,U=0,k=0){return y(g,new Pe(R,D,O).rotateZ(U).rotateX(k),T,A,C)}function x(g,T,A,C,R,D,O=0){return y(g,new ne(R,D).rotateY(O),T,A,C)}function v(g,T,A,C,R,D=R,O=R){return y(g,new Ve(1,12,8).scale(R,D,O),T,A,C)}function w(g,T,A,C=14){let R=new si(A.map(D=>new W(...D)));return y(g,new ri(R,C,T,7))}function M(g,T,A,C,R,D=Math.PI*2){let O=T.map(([U,k])=>new It(U,k));return y(g,new Un(O,32,-D/2,D),A,C,R)}p({add:y,box:_,panel:x,bead:v,curve:w,turn:M});let S=[];for(let[g,T]of m){let A=i(ui(T),g,u,f,d,1,1);A.castShadow=b&&!g.transparent,A.receiveShadow=!g.transparent,l&&(A.userData.id=l,s.push(A)),S.push(A)}return S}function h(u,f,d,l,p,b){for(let m of u)m.material=t(m.material.clone()),m.userData.cut=m.material.alphaTest,m.userData.figure=!0;u[0].userData.whole={parts:u,cx:f,cy:d,cz:l,radius:p,shade:b}}return{model:c,paint:a,map:e,contact:n,own:t,part:i,intact:h}}function Z1(i,t){let e=new Set;i.traverse(({material:n})=>{if(!n||n.map||e.has(n)||!(n.isMeshLambertMaterial||n.isMeshPhongMaterial))return;e.add(n);let s=n.onBeforeCompile,r=n.customProgramCacheKey();n.customProgramCacheKey=()=>r+"-gouache",n.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.pigment={value:t},o.vertexShader=`varying vec2 strokeUV;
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
      `)}})}function J1({own:i,part:t,model:e},n){let s=77;function r(){return(s=s*16807%2147483647)/2147483647}let o=document.createElement("canvas");o.width=o.height=768;let a=o.getContext("2d");a.fillStyle="#fff";for(let u=0;u<135;u++){let f=r()*6.28,d=Math.sqrt(r())*303,l=384+d*Math.cos(f),p=384+d*Math.sin(f);for(let b=0;b<36;b++){let m=r()*6.28,y=r()*75;a.globalAlpha=.36+.57*r(),a.beginPath(),a.ellipse(l+Math.cos(m)*y,p+Math.sin(m)*y,6+r()*16,3+r()*7,m,0,6.29),a.fill()}}let c=i(new be({map:i(new Dn(o)),transparent:!0,opacity:.43,color:2170189,depthWrite:!1})),h=i(new ne().rotateX(-Math.PI/2));for(let[u,f,d,l,p]of n){let b=t(h,c,u,f+.008,d,l,1,p);b.rotation.y=r()*.48-.24,b.userData.figure=!0}return e(0,0,0,"",({add:u})=>{for(let[f,d,l,p,b]of n){let m=f,y=l;for(let _=0;_<90;_++){_%6===0&&(m=f+p*(r()-.48),y=l+b*(r()-.5));let x=.12+.073*(_%6),v=m+x*(r()-.5)*2.5,w=y+x*(r()-.5)*1.4;if(w>7.67||w<.08||v<-5||v>62.73||v>5.94&&v<10.03||v>41.95&&v<46.09||v>48.96&&v<56.28)continue;let M=new vn(1,7).rotateX(-Math.PI/2);M.attributes.position.setY(0,-.008),M.scale(.025+.022*r(),1,.033+.028*r()).rotateZ(.19*r()).rotateY(r()*6.28),u([16453493,14551617,16724358,16750530,13041757,16759589,16773075][Math.floor(r()*7)],M,v,d+.014,w)}}},!1),u=>{c.opacity=.44-.32*u}}var $1={rehearsal:{bars:[[.34,.6],[4.04,.6],[8.64,.57],[12.09,.57],[16.39,.63],[20.09,.63]],strums:[.34,1.258,2.14,3.034,4.04,4.958,5.84,6.734,8.64,9.512,10.35,11.199,12.09,12.962,13.8,14.649,20.09,21.054,21.98,22.919],clarinet:[[.34,.522,69],[.94,.522,67],[1.54,.522,70],[2.14,.912,65],[12.09,.248,67],[12.375,.496,70],[12.945,.496,67],[13.515,1.083,65],[16.39,.134,69],[16.544,.414,70],[17.02,.822,77],[17.965,.274,76],[18.28,.548,74],[18.91,.274,69],[19.225,.239,70]],keys:[[.94,.312,58],[1.54,.312,58],[2.74,.312,58],[4.04,.134,64],[4.194,.388,65],[4.64,.522,67],[5.24,.522,72],[5.84,.522,70],[6.44,.456,67],[12.66,.296,67],[13.23,.296,67],[14.37,.296,67],[20.09,.548,67],[20.72,.822,72],[21.665,.274,70],[21.98,.548,69],[22.61,.479,67]]},concert:{bars:[[.34,.524],[2.96,.5246],[5.583,.5228],[8.197,.5259],[10.826,.5215],[13.434,.5271],[16.069,.5203],[18.671,.5283],[21.312,.5191],[23.908,.5295],[26.555,.5179],[29.145,.5306],[32.658,.5168],[35.242,.5317],[37.901,.57],[40.751,.75]],strums:[.34,1.142,1.912,2.693,2.96,3.763,4.534,5.316,5.583,6.383,7.151,7.93,8.197,9.001,9.774,10.558,10.826,11.624,12.391,13.168,13.434,14.24,15.015,15.8,16.069,16.865,17.63,18.405,18.671,19.479,20.256,21.043,21.312,22.107,22.87,23.643,23.908,24.718,25.496,26.285,26.555,27.348,28.109,28.881,29.145,29.957,30.737,31.527,32.658,33.449,34.209,34.979,35.242,36.056,36.837,37.63,37.901,38.773,39.611,40.46,40.751],clarinet:[[.34,.134,64],[.494,.322,65],[.864,.684,72],[1.65,.228,70],[1.912,.456,69],[2.436,.398,65],[2.96,.685,67],[3.747,.228,68],[4.009,.456,72],[4.534,.797,65],[5.583,.134,64],[5.737,.321,65],[6.106,.455,72],[6.629,.455,71],[7.151,.455,69],[7.674,.227,64],[7.936,.199,65],[10.826,.134,69],[10.98,.32,70],[11.348,.681,77],[12.13,.227,76],[12.391,.454,74],[12.912,.227,69],[13.173,.198,70],[13.434,.459,67],[13.961,.688,72],[14.752,.229,70],[15.015,.459,69],[15.542,.401,67],[21.312,.903,69],[22.35,.452,67],[22.87,.789,64],[23.908,.134,72],[24.062,.327,71],[24.437,.691,64],[25.232,.23,62],[25.496,.461,63],[26.026,.402,67],[29.145,.134,64],[29.299,.328,65],[29.676,.462,67],[30.206,.462,72],[30.737,.462,70],[31.267,.403,67],[32.658,.134,64],[32.812,.316,65],[33.175,.674,72],[33.95,.674,69],[34.725,.393,65],[37.901,.134,64],[38.055,.362,65],[38.471,.744,72],[39.326,.248,70],[39.611,.248,69],[39.896,.65,67],[40.751,1.89,69]],keys:[[.864,.272,62],[1.388,.272,62],[2.436,.272,62],[3.485,.273,60],[4.009,.273,60],[5.058,.273,60],[6.106,.272,60],[6.629,.272,60],[7.674,.272,60],[8.197,.686,69],[8.986,.229,70],[9.249,.458,69],[9.774,.458,66],[10.3,.229,63],[10.563,.2,62],[11.348,.271,58],[11.869,.271,58],[12.912,.271,58],[13.961,.274,64],[14.488,.274,64],[15.542,.274,64],[16.069,.134,64],[16.223,.319,65],[16.59,.679,72],[17.37,.226,69],[17.63,.453,74],[18.15,.395,72],[18.671,.23,67],[18.935,.46,70],[19.463,.46,67],[19.992,1.004,65],[21.831,.27,60],[22.35,.27,60],[23.389,.27,60],[24.437,.275,60],[24.967,.275,60],[26.026,.275,60],[26.555,.451,69],[27.073,.451,67],[27.591,.451,70],[28.109,.787,65],[29.676,.276,61],[30.206,.276,61],[31.267,.276,61],[33.175,.269,62],[33.692,.269,62],[34.725,.269,62],[35.242,.463,74],[35.774,.463,71],[36.306,.463,72],[36.837,.463,67],[37.369,.404,65],[38.471,.296,62],[39.041,.296,62],[40.181,.296,62],[40.751,2.1,57]]}};var Pf=2*Math.PI,Wr=i=>i<=0?0:i>=1?1:i*i*(3-2*i),If=(i,t,e)=>Wr(1+i/t)*Wr(1-i/e);function x_(i,t,e){let n=$1[i?.name],s=i?.time,r=n?.bars.findLast(([u])=>s>=u-.15),o=r?(s-r[0])/r[1]:0,a=r?Wr(1+o*3)*Wr((5.25-o)*2):0,c=Math.sin(t*2.18+e*2.3)*.014+a*Math.sin(o*Pf/5+e*.75)*.036,h=(1-Math.cos(o*Pf-e*.47))*a;return{sway:c,nod:h,sec:s,track:n,beat:o,energy:a}}function y_(i){return(t,e,n,s,r,o)=>{let a=document.createElement("canvas");a.width=n,a.height=s;let c=a.getContext("2d");return c.translate(-t,-e),c.save(),r&&c.clip(new Path2D(r),"evenodd"),c.drawImage(i,t,e,n,s,t,e,n,s),c.restore(),o?.(c),h=>h.drawImage(a,t,e)}}function dr(i,t,e,n){i.translate(t,e),i.rotate(n),i.translate(-t,-e)}function qc(i,t,e){i.fillStyle=e,i.fill(new Path2D(t))}function __(i,t){let e=i(176,395,310,337,"M176 395H444L450 461H486V654L323 679L298 732H176Z"),n=i(314,642,161,90,"M321 662Q386 671 417 647H475V732H321Z"),s="M374 168L384 161L407 174L500 180L612 330V395H511L490 305Q480 341 451 329L444 320Q397 363 342 365L321 372Q307 328 346 291L371 297Q424 290 433 272L442 252L453 245Z",r=i(160,32,445,410,"M160 32H610V450H160Z"+s,a=>{a.clip(new Path2D(s)),a.drawImage(t,275,299,48,69,307,288,74,86),a.drawImage(t,382,250,31,43,367,280,72,74),a.drawImage(t,375,237,38,71,397,239,65,78),a.drawImage(t,453,286,24,30,449,248,39,83)}),o=i(315,150,290,248,s);return(a,c,{sway:h,nod:u,sec:f,track:d})=>{a.save(),dr(a,331,685,-.053*u),n(a),a.restore(),e(a),a.translate(0,2+u*3.3),dr(a,348,415,h+.008*u),r(a);let l=0,p=0;if(d)for(let[b,m,y]of d.clarinet){let _=f-b;_<-.25||_>m+.32||(l=Math.max(l,Wr(1+_/.21)*Wr(1+(m-_)/.28)*(.066+(y-64)*.004)),p+=If(_,.07,.16))}dr(a,380,168,.04-l-.026*Math.sin(c*2.61)-.026*p),o(a)}}function v_(i){let t=i(800,402,441,330,"M800 473L984 408L1149 402L1241 491V732H800Z"),e=i(825,4,280,210,"M825 4H1105V173L1039 181L998 179L971 192L926 200L921 181L825 163Z"),n="M916 294Q918 288 925 287L928 277Q937 278 941 266L956 263L964 258Q1021 281 1048 282Q1069 282 1080 288L1079 293Q1099 305 1085 316Q1086 323 1077 326L1071 331Q1065 340 1054 336L1025 315Q949 327 916 304Z",s=i(786,6,537,524,"M786 148L929 172L957 184L992 166L1020 153L1105 165L1140 95H1323V474L1151 419Q1085 459 1001 426L939 528L819 478H786Z"+n,o=>{o.clip(new Path2D("M915 295Q926 247 964 256Q1014 278 1044 279Q1065 279 1083 288Q1107 316 1060 343L1024 319Q933 335 915 302Z")),o.fillStyle="#b45d2b",o.fillRect(914,240,209,119);let a=o.createLinearGradient(955,255,947,293);a.addColorStop(0,"#9b411b"),a.addColorStop(1,"#ffc586"),o.fillStyle=a,o.fillRect(913,253,112,72),qc(o,"M949 287L983 264L990 340L948 340Z","#6a3216");let c=o.createLinearGradient(986,264,1017,334);c.addColorStop(0,"#f4ae48"),c.addColorStop(.64,"#cd7622"),c.addColorStop(1,"#fda539"),o.fillStyle=c,o.fillRect(967,263,150,86);for(let[h,u]of[[30,"#914621"],[26,"#f4ae42"],[21,"#1b0b06"]])o.fillStyle=u,o.beginPath(),o.arc(1089,293,h,0,Pf),o.fill();qc(o,"M1007 305L1015 298L1058 351L1049 357Z","#592309"),o.lineWidth=1.45,o.strokeStyle="#ebc779";for(let h=0;h<5;h++)o.beginPath(),o.moveTo(1023+h*3.36,311+h*4.24),o.lineTo(1143+h*3.36,217+h*4.24),o.stroke()}),r=i(899,243,210,105,n);return(o,a,{sway:c,nod:h,sec:u,track:f})=>{t(o),o.translate(0,3+h*3),dr(o,1035,472,c-.007*h),s(o),o.save(),dr(o,1016,176,.038*Math.sin(2.85*a)+.029*h),e(o),o.restore();let d=.021*Math.sin(3.6*a);if(f)for(let l of f.strums){let p=u-l;p<-.22||p>.3||(d+=.205*If(p-.089,.124,.205)-.166*If(p+.063,.145,.116))}dr(o,940,290,d),o.shadowColor="#71220199",o.shadowBlur=8,o.shadowOffsetY=6,r(o)}}function M_(i,t){qc(i,`M1808 367H${1902+t}L${1880+t} 408L${1847+t} 402L1810 387Z`,"#402312");for(let n=0;n<7;n++){let s=n/7,r=(n+1)/7,o=1840+(94+t)*s,a=1850+(42+t)*s,c=1840+(94+t)*r,h=1850+(42+t)*r,u=207+22*s*s,f=373+18*s,d=c-o,l=i.createLinearGradient(o,u,c,u-(a-o)*d/(f-u));l.addColorStop(0,"#481819"),l.addColorStop(.37,"#a04f24"),l.addColorStop(.48,"#ffe7a6"),l.addColorStop(.72,"#e3ae64"),l.addColorStop(1,"#722219"),qc(i,`M${a-21} ${f+18}L${h-21} ${f+18}L${h+1} ${f}L${a-1} ${f-3}Z`,n%2?"#572813":"#733910"),qc(i,`M${o-1} ${u}L${c+1} ${207+22*r*r}L${h+1} ${f+4}L${a-1} ${f}Z`,l),i.strokeStyle="#ffd494",i.lineWidth=2.2,i.beginPath(),i.moveTo(o,u),i.lineTo((o+c)/2,u+6),i.lineTo(c,207+22*r*r),i.moveTo((o+c)/2,u+6),i.lineTo((a+h)/2,f),i.stroke(),i.strokeStyle="#bb7935",i.beginPath(),i.moveTo((a+h)/2,f),i.lineTo((a+h)/2-20,f+13),i.stroke()}}function b_(i){let t=i(1580,360,343,372,"M1580 365H1817L1833 424H1923V732H1580Z"),e=i(1606,0,233,181,"M1606 0H1839V164L1761 174L1711 163H1606Z"),n="M1581 316Q1597 275 1617 286Q1654 305 1687 298L1729 273L1736 277L1734 284Q1757 288 1748 309L1740 329L1731 334L1688 328Q1594 347 1581 316Z",s=i(1568,0,308,403,"M1568 159L1718 154L1753 145L1839 168L1853 372L1814 391L1706 389L1680 365H1568Z"+n,a=>{a.clip(new Path2D("M1687 296L1728 270L1743 275L1757 291L1742 339L1687 331Z")),a.fillStyle="#26334c",a.fillRect(1687,275,53,60),a.fillStyle="#a53117",a.fillRect(1705,274,24,66),a.translate(1716,276),a.rotate(-.062);for(let c=0;c<5;c++)a.fillStyle="#ad6a2a",a.fillRect(-2,c*14-3,52,15),a.fillStyle="#ffe4b0",a.fillRect(-2,c*14-2,52,13),c!==2&&(a.fillStyle="#211411",a.fillRect(17,c*14+6,35,6))}),r=i(1570,250,209,111,n),o=i(1821,208,166,235,"M1931 222L1886 387L1835 397L1849 432H1985V213Z");return(a,c,{sway:h,nod:u,sec:f,track:d,beat:l,energy:p})=>{t(a),a.translate(0,11+u*2),dr(a,1750,383,h+.004*u);let b=0,m=0;if(d)for(let[_,x,v]of d.keys){let w=f-_;w<-.65||w>x+.82||(m=Math.max(m,Wr(1+w/.6)*Wr(1+(x-w)/.77)),b+=If(w,.136,.27)*(.07+(v-61)*.016))}let y=3+Math.sin(c*2.7)*6+m*(20-39*Math.cos(l*Pf/2.5)*p);M_(a,y),a.save(),a.translate(y,0),o(a),a.restore(),s(a),a.save(),dr(a,1740,163,.044*Math.cos(2.09*c)+.042*u),e(a),a.restore(),dr(a,1606,310,.05*Math.sin(c*2.8)-b),r(a)}}function Lf(i,t){let e=[__,v_,b_][t](y_(i),i),n=document.createElement("canvas");n.width=716,n.height=732;let s=n.getContext("2d"),r=-1;function o(a,c){let h=Math.floor((c?.time??a)*18);return h===r?!1:(r=h,s.clearRect(0,0,716,732),s.save(),s.translate(-t*716,0),e(s,a,x_(c,a,t)),s.restore(),!0)}return{frame:n,pose:o}}var jn=Math.PI,S_="bloom corte pavers calce lemon stone peachsky afterglow walkcat props shutters doorway details supper fiera bottega orchard cypress-near workshop porters concert bandmates parade shop wave atelier proof stamp card";async function Gd(i){let t=S_.split(" ").concat(lf,ff);return Object.fromEntries(await Promise.all(t.map(async e=>[e,await i(e)])))}function Df(i,t){let e=new Fs({canvas:i,antialias:!0,alpha:!1});ao(e),e.shadowMap.enabled=!0,e.shadowMap.type=Oi;let n=new Di,s=new an(45,1672/941,.08,140);n.background=new re(16764554),n.fog=new Ya(16768693,14,87);let r=new Si(16772832,3.31);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-12,right:12,top:10,bottom:-10,far:80}),r.shadow.bias=-24e-5,r.shadow.normalBias=.012;let o=new Bi(12504063,16362897,1.56);n.add(r,o,r.target);let a=new Set,c=N=>(a.add(N),N);function h(N,dt){let ft=t[N];if(dt){let[ie,se,ce,pe]=dt,te=document.createElement("canvas");te.width=ce,te.height=pe,te.getContext("2d").drawImage(ft,ie,se,ce,pe,0,0,ce,pe),ft=te}let Nt=c(new Vn(ft));return Nt.colorSpace=en,Nt.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),Nt.needsUpdate=!0,Nt}function u(N,dt,ft,Nt,ie,se=n){let ce=new Ke(c(N),c(dt));return ce.position.set(ft,Nt,ie),se.add(ce),ce}function f(N,dt={}){return c(new be({map:N,...dt}))}function d(N,dt=16777215){return c(new Ui({map:N,color:dt}))}let l=new Map;function p(N){return l.has(N)||l.set(N,d(null,N)),l.get(N)}let b=hf(u,h),m=b.material.uniforms.day.value,y=h("peachsky"),_=b.material.uniforms.port.value,x=h("afterglow"),v=c(new ne),w=c(new Pe),M=[],S=[],g=[],T={},A=[],C=new Map,R=n;function D(N){R=new qe,n.add(R),T[N]=R}function O(N,dt,ft,Nt,ie,se,ce,pe=1){let te=u(N,dt,ft,Nt,ie,R);return te.scale.set(se,ce,pe),te}let U=new Map;function k(N,dt,ft){let Nt=[N,dt,ft].join(":");if(!U.has(Nt)){let ie=w.clone(),{position:se,normal:ce,uv:pe}=ie.attributes;for(let te=0;te<se.count;te++){let de=ce.getX(te)?se.getZ(te)*ft:se.getX(te)*N,Fe=ce.getY(te)?se.getZ(te)*ft:se.getY(te)*dt;pe.setXY(te,de/1.63+.5,Fe/1.63+.5)}U.set(Nt,ie)}return U.get(Nt)}function F(N,dt,ft,Nt,ie,se,ce,pe=!0){let te=N===ct?k(ie,se,ce):w,de=O(te,typeof N=="number"?p(N):N,dt,ft,Nt,ie,se,ce);return de.castShadow=pe,de.receiveShadow=!0,de}function J(N,dt){let ft=N+":"+dt;return C.has(ft)||C.set(ft,h(N,dt)),C.get(ft)}let ot=J("pavers"),gt=J("stone",[631,4,619,618]),ct=d(ee(gt,1,1));ct.color.setRGB(1.28,1.47,1.6);let Tt=J("calce"),Dt=J("stone",[629,629,623,623]);function ee(N,dt,ft){let Nt=c(N.clone());return Nt.wrapT=Nt.wrapS=N===ot?bi:Ln,Nt.repeat.set(dt,ft),Nt}function j(N,dt,ft,Nt,ie,se=ot){let ce=se===ot?4:3,pe=O(v,d(ee(se,(dt-N)/ce,(Nt-ft)/ce)),(N+dt)/2,ie,(ft+Nt)/2,dt-N,Nt-ft);return pe.receiveShadow=!0,pe.rotation.x=-jn/2,g.push(pe),pe}function H(N,dt,ft,Nt,ie,se,ce=0){let pe=O(v,f(N),dt,ft+se/2,Nt,ie,se);return pe.rotation.y=ce,M.push(pe.material),pe}function tt(N,dt,ft,Nt,ie,se){let ce=H(N,dt,ft,Nt,ie,se);ce.material.transparent=!0,ce.material.alphaMap=xt(256,256,pe=>{for(let te of[!0,!1]){let de=pe.createLinearGradient(0,0,te?256:0,te?0:256);de.addColorStop(0,"#000"),de.addColorStop(te?.052:.095,"#fff"),(te||ft>0)&&(de.addColorStop(.94,"#fff"),de.addColorStop(1,"#000")),pe.fillStyle=de,pe.fillRect(0,0,256,256),pe.globalCompositeOperation="multiply"}})}function $(N,dt,ft,Nt,ie=0,se=Tt){let ce=O(v,d(ee(se,(dt-N)/5,Nt/5)),(N+dt)/2,ft+Nt/2,ie,dt-N,Nt);return ce.material.color.setRGB(1.24,1.02,1.12),ce.receiveShadow=!0,R===T.street&&(ce.userData.solid=!0),ce}function lt(){let N=document.createElement("canvas");N.width=N.height=128;let dt=N.getContext("2d"),ft=dt.createRadialGradient(64,64,0,64,64,64);return ft.addColorStop(0,"#fff"),ft.addColorStop(.36,"#ffffff99"),ft.addColorStop(1,"#ffffff00"),dt.fillStyle=ft,dt.fillRect(0,0,128,128),c(new Dn(N))}let St=lt();function Ut(N,dt=R){let ft=new Rr(c(new tr({map:St,color:16764527,transparent:!0,depthWrite:!1,opacity:0,blending:fi})));return ft.scale.set(N,N,1),dt.add(ft),ft}function Y(N,dt,ft,Nt,ie){let se=u(v,f(St,{color:3676468,opacity:.48,transparent:!0,depthWrite:!1}),N,ie+.027,dt,R);return se.rotation.x=-jn/2,se.scale.set(ft,Nt,1),se}function rt(N,dt,ft,Nt,ie,se="",ce=!0,pe=0){let te=pe||ie*N.image.width/N.image.height,de=O(v,f(N,{alphaTest:.45,side:_e}),dt,ft+ie/2,Nt,te,ie);if(ce||(de.material.side=Ii),M.push(de.material),se&&(de.userData.id=se,A.push(de)),ce){let Fe=Y(dt,Nt,te*.93,te*.38,ft),Ge=O(v,f(N,{alphaTest:.45,side:_e,colorWrite:!1,depthWrite:!1}),dt,ft+ie/2,Nt,te,ie);Ge.castShadow=!0,Ge.rotation.y=Math.atan2(Sn.x,Sn.z),de.userData.figure=!0,de.material.transparent=!0,S.push({m:de,base:Fe,proxy:Ge,width:te})}return de}let Q=[[0,33,510,465],[516,0,502,504],[1026,0,510,497],[0,522,512,420],[520,520,493,493],[1026,518,510,471]].map(N=>J("lemon",N)),z=12615980,Z=2310215,_t=16768936,mt=c(new Un([[.085,0],[.08,.05],[.05,.09],[.06,.13],[.1,.21],[.1,.27],[.05,.34],[.034,.44],[.065,.47],[.065,.5]].map(([N,dt])=>new It(N,dt)),10));function Ct(...N){let dt=F(...N);return dt.userData.solid=!0,dt}function at(N,dt,ft,Nt){let ie=dt-N,se=N+ie/2;Ct(ct,se,Nt+.12,ft,ie,.24,.34,!1),Ct(ct,se,Nt+.81,ft,ie,.14,.36);let ce=Math.floor(ie/.37),pe=c(new Is(mt,ct,ce));for(let te=0;te<ce;te++)pe.setMatrixAt(te,new Re().makeTranslation(N+(te+.5)*ie/ce,Nt+.24,ft));pe.castShadow=pe.receiveShadow=!0,pe.userData.solid=!0,R.add(pe);for(let te=N;te<dt;te+=5.7)Ct(ct,te,Nt+.46,ft,.4,.92,.4),Ct(ct,te,Nt+.92,ft,.5,.12,.51),K(te,Nt+.19,ft-.15,1.08)}function At(N,dt,ft,Nt){let ie=ft-dt;Ct(ct,N,Nt+.11,(dt+ft)/2,.24,.22,ie,!1),Ct(ct,N,Nt+.83,(dt+ft)/2,.31,.133,ie);for(let se=dt;se<=ft;se+=.44)O(mt,ct,N,Nt+.24,se,1,1,1).userData.solid=!0;for(let se of[dt,ft])Ct(ct,N,Nt+.46,se,.34,.92,.34),Ct(ct,N,Nt+.91,se,.42,.13,.42)}function Yt(N,dt){for(let ft=0;ft<12;ft++){let Nt=dt+(ft+1)*1.6/12,ie=F(ct,N+(ft+.5)/3,Nt-.8,1,1/3,1.6,14,!1);g.push(ie),F(_t,N+ft/3,Nt-.04,1,.047,.07,14,!1).userData.solid=!0}}let V=J("shutters"),Kt=J("doorway"),Wt=J("porters",[224,0,310,494]),P=q1({part:O,own:c,map:J,contact:Y,touch:A});P.sprigs=[[0,70,618,500],[625,0,629,617],[0,630,619,624],[625,628,629,626]].map(N=>J("bloom",N));let{pot:E,vine:K}=W1(P,Q);function it(N,dt,ft,Nt,ie,se=!1){let ce=O(v,f(null,{colorWrite:!1,depthWrite:!1,side:_e}),N,dt+1,ft,ie,2);return ce.userData.id=Nt,A.push(ce),F1(P,N,dt,ft,Nt,ie,se)}let ut=J("supper",[45,75,314,738]);function Gt(N,dt,ft,Nt=.53){let ie=H(Dt,N,dt-Nt*.5,ft,Nt,Nt);return ie.rotation.z=jn/4,ie}D("street"),X1(P,wn),G1(P),k1(P,ct),O(new ne(Oe[1]-Oe[0],8).rotateX(-jn/2),new bn({uniforms:b.material.uniforms,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 shore;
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
      }`}),(Oe[0]+Oe[1])/2,-9,4,1,1).renderOrder=-2,j(-6,6,-6,8,-1.6),Yt(6,-1.6),j(10,42,-6,8,0),Yt(42,0),j(46,49,-6,8,1.6),j(56.2,63,-6,8,1.6),at(-6,6,7.91,-1.6),at(10,42,7.91,0),at(46,49,7.91,1.6),at(56.2,63,7.91,1.6),At(62.84,.28,7.9,1.6);for(let N of[48.86,56.34])At(N,4.51,7.89,1.6);for(let N of[6,42]){let dt=la(N);F(ct,N+2,dt+1.28,7.86,4.74,.19,.34,!1).rotation.z=Math.atan(.4);for(let ft=0;ft<=10;ft++)F(Z,N+ft*.4,dt+.16*ft+.29,7.86,.042,.58,.042,!1)}H(Kt,-5.14,-1.6,4,8,5,jn/2).userData.solid=!0,H(V,.3,-1.6,0,11,6.49).userData.solid=!0;let Zt=J("porters",[1020,0,280,498]),bt=f(Zt,{color:1839666,transparent:!0,opacity:.63,depthWrite:!1}),wt=O(v,bt,-1.8,-.59,.015,-1.14,2.02);wt.userData.id="echo",A.push(wt);let kt=Me(-1.49,-.08,.07),fe=rt(ut,-2.49,-1.6,5.51,1.98,"rosa"),G=Rf({group:R,own:c,map:J,contact:Y,touch:A},-.55,-1.6,5.84);E(-4.42,6.77,-1.6,1,2.5),E(-4.3,6.1,-1.6,0,.94),E(3.45,1,-1.6,1,2.64),E(4.14,6.92,-1.6,0,1.06),E(3.36,7.09,-1.6,2,.87),$(5.8,10,-1.6,7),K(7.4,2.3,.21,2.8);for(let N of[6.5,7.5,8.5,9.5])Gt(N,la(N)+1.27,.024,.37);$(10,22,0,wn);for(let N of[13.84,16.18,20.63])Gt(N,1.18,.014,.35);tt(J("bottega",[0,82,465,859]),11.74,2.72,.017,2.42,2.59),K(10.2,3.47,.214,2.03),K(14.34,4.1,.24,1.52,3),E(10.75,6.77,0,1,2.13),E(11.55,6.86,0,0,.83),H1(P);let nt=kd(P,16.71,1.047,.398,"handle"),ht=rt(J("props",[42,17,742,455]),18.2,3.9,.26,1.26,"linen",!1);F(Z,19.15,wn,.08,4.62,.06,.1,!1);for(let N of[16.91,21.39])F(z,N,wn,.08,.12,.13,.15,!1);let Rt=J("props",[1200,510,270,328]),Xt=Array.from({length:4},(N,dt)=>J("walkcat",[Math.floor(dt*443.5),444,443,443])),q=rt(Rt,15.23,zi(15.23),.22,.63,"cat",!1);q.material.side=_e;function Lt(N,dt,ft,Nt,ie){let se=[];for(let de=0;de<Nt;de++){let Fe=N+ft*(de+.5)/Nt,Ge=de%2?_t:ie,yn=F(Ge,Fe,dt,0,ft/Nt+.003,.036,1,!1);yn.rotation.x=Math.atan(.17);let Xe=F(Ge,Fe,dt,0,ft/Nt+.003,.18,.042,!1),zn=O(c(new jt(.5,.5,1,20)),p(Ge),Fe,dt,0,ft/Nt,.25,.037);zn.rotation.x=jn/2,zn.scale.set(ft/Nt,.04,.239),se.push({top:yn,edge:Xe,hem:zn})}let ce=16298052,pe=P.model(N,dt,0,"",({box:de,curve:Fe,bead:Ge,add:yn})=>{for(let Xe of[.042,ft-.042]){de(Z,Xe,-.233,.048,.062,.55,.07);let zn=new jt(.022,.022,1.014,8).rotateX(jn/2+Math.atan(.17));yn(Z,zn,Xe,-.119,.499),Fe(Z,.021,[[Xe,-.475,.063],[Xe,-.439,.231],[Xe,-.231,.55],[Xe,-.195,.854],[Xe,-.194,.98]]),Fe(z,.015,[[Xe,-.371,.326],[Xe,-.185,.253],[Xe,-.182,.136],[Xe,-.282,.12],[Xe,-.269,.193]]),Ge(ce,Xe,-.453,.075,.043)}yn(z,new jt(.052,.052,ft+.139,12).rotateZ(jn/2),ft/2,.018,.086)},!1),te=P.model(N,dt,0,"",({add:de,bead:Fe,curve:Ge})=>{de(Z,new jt(.032,.032,ft+.089,14).rotateZ(jn/2),ft/2,0,0);for(let yn of[-.065,ft+.065])Fe(ce,yn,0,0,.054,.052,.052);for(let yn=0;yn<Nt;yn++){let Xe=[];for(let zn=0;zn<10;zn++){let vi=zn*jn/9;Xe.push([(yn+.5-.5*Math.cos(vi))*ft/Nt,-.16-.119*Math.sin(vi),.021])}Ge(16765317,.01,Xe,12)}},!1);return(de,Fe=0,Ge=$t.rise)=>{let yn=dt+Fe*Ge;for(let[Xe,{top:zn,edge:vi,hem:Xs}]of se.entries())zn.position.x=vi.position.x=Xs.position.x=N+ft*(Xe+.5)/Nt+Fe,zn.scale.z=de*Math.hypot(1,.17),zn.position.z=de/2,zn.position.y=yn-.085*de,vi.position.z=de,vi.position.y=yn-.17*de-.09,Xs.position.z=de,Xs.position.y=vi.position.y-.07;for(let Xe of pe)Xe.position.set(N+Fe,yn,0),Xe.scale.z=de;for(let Xe of te)Xe.position.set(N+Fe,yn-.17*de,de)}}function xt(N,dt,ft){let Nt=document.createElement("canvas");Nt.width=N,Nt.height=dt;let ie=Nt.getContext("2d");return ie.fillStyle="#fff",ft(ie),c(new Dn(Nt))}function Ft(N){return xt(60*N,60,dt=>{dt.fillRect(0,0,60*N,35);for(let ft=0;ft<N;ft++)dt.beginPath(),dt.ellipse(60*ft+30,34,30,26,0,0,jn),dt.fill()})}let Ot=xt(720,388,N=>{N.fillRect(0,0,720,388);for(let[dt,ft]of[[14,54],[76,54],[148,121],[283,121],[418,121],[553,121],[688,23]])N.globalCompositeOperation="destination-out",N.beginPath(),N.roundRect(dt,44,ft,172,[12,12,4,4]),N.fill(),N.globalCompositeOperation="source-over",N.fillRect(dt,94,ft,7),ft>100&&N.fillRect(dt+ft/2-3,44,6,172)}),Et=N=>f(N,{color:2693445,transparent:!0,opacity:.58,depthWrite:!1});function qt(N,dt=null,ft=0){let Nt=c(new ne),ie=O(Nt,Et(dt),0,0,.04,1,1),se=ft?O(v,Et(Ft(ft)),0,0,.04,1,df):null;return ie.userData.solid=!0,se&&(se.userData.solid=!0),ie.frustumCulled=!1,ie.userData.id=N,A.push(ie),(ce,pe,te,de,Fe,Ge,yn=!0)=>{if(ie.visible=yn,se){se.visible=yn;let zn=Fe>0?ce:te;se.position.set(zn+Fe/2,Math.min(pe,de)-df/2,.04),se.scale.x=Math.abs(Fe)}let Xe=Nt.attributes.position;Xe.setXYZ(0,ce,pe,0),Xe.setXYZ(1,te,de,0),Xe.setXYZ(2,ce+Fe,pe-Ge,0),Xe.setXYZ(3,te+Fe,de-Ge,0),Xe.needsUpdate=!0,Nt.computeBoundingSphere()}}let Jt=Lt(Cn,zi(Cn),1.97,7,14628129),me=Lt(Or,wn,2.06,7,1144420),ve=qt("slope",null,7),dn=qt("linen",null,7),X=Me(Cn,zi(Cn),.1),yt=Me(0,0,.11),Bt=xt(128,128,N=>{let dt=N.createRadialGradient(64,64,5,64,64,64);dt.addColorStop(0,"#fff8ba"),dt.addColorStop(1,"#ffcf4900"),N.fillStyle=dt,N.fillRect(0,0,128,128),N.translate(64,64),N.rotate(jn/4),N.fillStyle="#8b400d",N.fillRect(-14,-14,28,28),N.fillStyle="#fffad5",N.fillRect(-10,-10,20,20)});for(let N of[X,yt])N.material.map=Bt,N.material.blending=Qs,N.material.depthTest=!1,N.renderOrder=10,N.material.color.set(16777215);let ae=Me(0,0,0);function Me(N,dt,ft){let Nt=new Rr(c(new tr({map:St,color:16770183,blending:fi,transparent:!0,depthWrite:!1})));return R.add(Nt),Nt.position.set(N,dt,ft),Nt.scale.setScalar(.65),Nt}let ke=qt("climb",Ot),ye=_f(P,"train",0,0,$t.depth-.65),tn=Math.atan($t.rise);S1(P);let We=[],Qn=or.map((N,dt)=>{let ft=dt===2?1.82:1.46,Nt=N.x-(N.night?ft:0),ie=Lt(Nt,N.y,ft,6,[1476473,13582373,2185601][dt]),se;if(dt===2){let pe=Nt+ft/2;for(let te of[0,.081])F(te?z:Z,pe,N.y+.168+te,.134,4.51*Math.hypot(1,$t.rise),te?.036:.11,.092,!1).rotation.z=tn;for(let te of[-2.27,2.27])F(z,pe+te,N.y+.185+te*$t.rise,.134,.16,.24,.18,!1);se=F(z,pe,N.y+.1,.19,.18,.37,.18,!1)}Gt(N.from,N.bottom,.062,.54),We.push(Me(N.from,N.bottom,.14));let ce=qt("canvas"+dt,null,6);return(pe,te)=>{let de=dt===2?te:0;ie(N.depth,de);let Fe=gf(N,pe,de),Ge=N.y+de*$t.rise;se&&se.position.set(Nt+ft/2+de,Ge+.1,.19),pe?ce(Nt+de+ft,Ge,Nt+ft+Fe.x-N.x,Fe.y,-ft,0):ce(Nt+Fe.x-N.x,Fe.y,Nt+de,Ge,ft,0)}}),yi=or.at(-1).y,ti=new qe;R.add(ti);let Bn=p(12461090);function li(N,dt,ft,Nt,ie,se,ce,pe){let te=u(N,dt,ft,Nt,ie,ti);return te.scale.set(se,ce,pe),te.userData.id="parcel",te.receiveShadow=!0,A.push(te),te}li(w,p(14656092),0,0,0,.87,.36,.52),li(w,p(16767635),0,.14,0,.89,.098,.54),li(w,Bn,0,0,0,.076,.39,.55),li(w,Bn,0,.01,0,.9,.069,.56);let mr=c(new oe(.12,.024,7,24));for(let N of[1,-1])li(mr,Bn,.125*N,.267,0,1.11,.55,1).rotation.z=N*.36,li(w,Bn,.134*N,.21,N*.052,.28,.018,.068).rotation.y=-.42;li(c(new Ve(.056,10,8)),Bn,0,.235,0,1,1,1),ti.rotation.x=-Math.atan(.17);let Hs=Me(ar-.69,yi+.26,.64),Ws=rt(Wt,29.55,.57,.31,1.19,"call",!1),Hi=rt(Wt,0,0,.28,.79,"ring",!1);Hi.userData.solid=!0,Ws.userData.solid=!0,$(22,25.46,0,5.56),$(25.46,28.28,0,7.08),$(28.28,42,0,10.54);for(let[N,dt,ft]of[[22,25.46,5.56],[25.46,28.28,7.08],[28.28,42,10.54]])F(ct,(N+dt)/2,ft,.018,dt-N+.084,.12,.23,!1);K(25.65,5.51,.23,1.85,3),K(29.17,7.49,.24,1.94,4),K(37.83,7.07,.12,2.32,4),K(40.3,7.56,.29,1.92,3),$(42,63,0,6.22);let gr=z1(P),_a=it(22.48,0,.24,"gate",1.12);E(22.23,6.58,0,1,2.55),E(25.29,.64,0,2,.88),E(28.69,.47,0,0,.94),rt(J("concert"),27.95,.74,.12,1.05,"poster",!1);for(let N of[23.4,27.2,30.02,35.85,41.73])N!==35.85&&K(N,N<29.5?4.21:5.07,.2,1.89,N===27.2?3:4),N>29.5&&E(N,6.8,0,1,N===35.85?2.47:1.63);for(let N of[30.55,41.16])Gt(N,4.02,.022,.38);it(40.05,ai(38.6),.23,"board",1.44),F(ct,40.27,ai(38.6)-.11,.42,3.46,.22,1,!1);let I=[8,738,1458].map(N=>J("details",[N,30,706,214])).map((N,dt)=>{let ft=Oe[0]+dt*2.4,Nt=1.92,ie=rt(N,ft+Sn.x*Nt+1.2,3,Nt,.82,"rig",!1,2.48),se=xt(672,190,te=>{te.drawImage(N.image,28,18,644,193,0,0,672,190),te.globalCompositeOperation="source-in",te.fillRect(0,0,672,190),te.globalCompositeOperation="source-over",te.fillRect(0,0,672,22)}),ce=qt("rig",se);ie.material.side=_e;let pe=[.019,2.381].map(te=>F(Z,ft+Sn.x*Nt+te,5,Nt,.019,3,.019,!1));return te=>{let de=1.6-.218*te;ie.position.y=de+Sn.y*Nt-.34;for(let Fe of pe)Fe.scale.y=6.03-(ie.position.y+.33),Fe.position.y=6.03-Fe.scale.y/2;ce(ft,de,ft+2.4,de,0,.72)}});$(49,56.2,-9,9);for(let[N,dt]of[[49,1],[56.2,-1]]){let ft=O(v,d(ee(gt,2.1,3),15577992),N,-3.7,4,8,10.6);ft.rotation.y=dt*jn/2,ft.receiveShadow=!0;let Nt=O(v,ct,N+dt*.007,1.49,4,8,.22);Nt.rotation.y=dt*jn/2}let et=kd(P,48.6,2.25,.475,"rig");Y1(P);let vt=[0,1,2].map(N=>{let dt=J("bandmates",[N*716,0,716,732]),ft=rt(dt,46+N,1.6,.45,1.72,"trio"),Nt=[J("parade",[512*N,5,512,470]),J("parade",[512*N,523,512,489])],ie,se;function ce(pe,te){return ie||(ie=Lf(t.bandmates,N),se=c(new Dn(ie.frame)),se.colorSpace=en,se.generateMipmaps=!1,se.minFilter=Gn),ie.pose(pe,te)&&(se.needsUpdate=!0),se}return{m:ft,idle:dt,strides:Nt,perform:ce}});for(let N of[45.78,48.41,56.6,61.74])K(N,4.4,.51,1.85),E(N,6.77,1.6,0,1.41);V1(P),H(V,59.6,1.6,.024,6.7,4.62),F(d(ee(gt,1.78,.86),15248242),59.45,1.625,1.42,5.98,.061,2.8,!1),F(z,59.45,1.62,2.845,5.99,.064,.05,!1);for(let N of[56.67,62.24]){for(let dt of[.35,2.78]){F(Z,N,4.055,dt,.093,4.862,.093);for(let ft of[1.82,2.05,5.911,6.343])F(z,N,ft,dt,.15,.098,.15,!1);for(let ft of[-1,1])F(Z,N+.224*ft,6.093,dt,.047,.686,.055,!1).rotation.z=ft*.8}E(N,2.16,1.66,2,.89)}F(Z,59.45,6.41,1.58,6.33,.16,3.29,!1),F(z,59.45,6.5,1.58,6.39,.066,3.32,!1);for(let[N,dt]of[[-1.56,1],[1.56,-1]])F(d(ee(ot,1.88,1.4),15175783),59.45+N,6.9,1.57,3.35,.13,3.19,!1).rotation.z=.245*dt;for(let N=0;N<17;N++){let dt=56.46+.374*N,ft=O(c(new Ve(.041,8,6)),f(null,{color:16774067}),dt,6.251-.177*Math.sin(jn*N/16),3.11,1,1);F(Z,dt,ft.position.y,ft.position.z-.055,.38,.013,.013,!1).rotation.z=-.093*Math.cos(jn*N/16)}let L=J1(P,[[-3.14,-1.6,1.52,3.99,2.67],[-3,-1.6,6.52,3.55,2.3],[2.28,-1.6,6.53,5.2,2.65],[2.59,-1.6,1.25,3.77,2.12],[12.58,0,6.25,4.65,3.29],[16.51,0,6.62,4.13,2.44],[21.76,0,6.02,6.1,3.52],[22.52,0,1.03,5.22,1.85],[26.53,0,1.43,4.32,2.7],[29.21,0,6.17,5.74,2.85],[35.7,0,6.5,5.67,2.68],[40.05,0,6.53,3.76,2.52],[47.5,1.6,6.5,2.77,2.46],[59.45,1.6,6.37,6.23,2.88]]);D("roof"),A1({kit:P,ground:j,plaster:ct,mural:H,tile:Dt,roof:wn});let B=it(20.55,wn,-5.4,"gate",1.87,!0);D("shop");let st=L1({kit:P,ground:j,wall:$,repeat:ee,mural:H,flat:f}),pt=T1({kit:P,zone:D,ground:j,pietra:gt,plaster:ct,flat:f,block:F,silhouette:xt,sprite:rt,girl:Zt,bushes:Q,pot:E});R=n;let Mt=v1(n,i,s,g,c),zt=oa(J),Pt=O(v,f(null,{alphaTest:.47,side:_e}),0,0,0,1,1),Qt=O(v,f(null,{alphaTest:.47,side:_e,colorWrite:!1,depthWrite:!1}),0,0,0,1,1);Qt.castShadow=!0,M.push(Pt.material);let Vt=Y(0,0,.66,.33,0),Ht=[-1,1].map(()=>Y(0,0,.425,.231,0)),ue=Ut(.21),Le=Array.from({length:64},(N,dt)=>{let ft=O(c(new Ve(1,6,4)),p([14683477,16728691,16761911,15732838][dt%4]),0,0,0,.027,.008,.039);return ft.userData.phase=dt*.193%1,ft});Z1(n,ee(Tt,1,1));let Ie=new ir,Ae=new W;function He(N,dt,ft,Nt){return Nt.startsWith("gallery-")&&(s.position.x-N)*Math.sign(7-N)<.25?{visible:!1}:(Ae.set(N,dt,ft).project(s),Nt!=="player"&&Mt.cleared({point:new W(N,dt,ft)},Ae.x,Ae.y)?{visible:!1}:{x:(Ae.x+1)*50,y:(1-Ae.y)*50,visible:Ae.z>=-1&&Ae.z<=1})}function le(N,dt){Ie.setFromCamera({x:N,y:dt},s);let ft=Ie.intersectObjects([...A,...g],!1);for(let Nt of ft){let ie=Nt.object;if(!(!ie.visible||!ie.parent.visible||ie.parent.parent?.visible===!1)&&!(ie.userData.id&&Mt.cleared(Nt,N,dt)))return ie.userData.id||{x:Nt.point.x,z:Nt.point.z}}}let On=new re(9740250),Ce=new re(16777215),Pn=new re,_i=new re(16767412),vs=new re(2570089),xr=new re(12702207),Je=new re(16772832),xn=new re(11585020),Ms=new re(16758141),je=new re(15256063),bs=new re(16767431);function yr(N,dt,ft,Nt,ie){ao(e);let se=kr(N),ce=Nt,pe=!N.room&&!N.path&&(N.x>6&&N.x<10||N.x>42&&N.x<46)?.127:0,te=N.room==="night"?1:N.dusk,de=ca(N),Fe=!N.room||N.room==="garden",Ge=N.camera;s.position.set(Ge.x,Ge.y,Ge.z),s.rotation.set(-Ge.pitch,Ge.yaw,0,"YXZ");let yn=(Ge.x-N.x)*Math.sin(Ge.yaw)+(Ge.z-N.z)*Math.cos(Ge.yaw),zn=1-.34*(ft.embroidery?0:we((4-yn)/3,0,1));s.zoom!==zn&&(s.zoom=zn,s.updateProjectionMatrix()),s.updateMatrixWorld(),Mt.frame(N.x,se,N.z,N.room!=="shop"&&!ft.embroidery&&!["awning","rig","line","crank"].includes(ie)),b.material.uniforms.day.value=dt.supper?y:m,b.material.uniforms.port.value=dt.supper?x:_,b.material.uniforms.late.value=Number(dt.supper),b.material.uniforms.time.value=ce,b.material.uniforms.dusk.value=te,r.target.position.set(N.x,se,N.z),r.position.set(N.x+Sn.x*(cr(N)?-11:11),se+Sn.y*11,N.z+Sn.z*11),n.fog.color.lerpColors(_i,vs,te),r.color.lerpColors(dt.supper?Ms:Je,xn,te),o.color.lerpColors(dt.supper?je:xr,On,te),o.intensity=1.56-.31*te,r.intensity=3.31-2.15*te,Pn.lerpColors(dt.supper?bs:Ce,On,te);for(let Se of M)Se.color.copy(Pn);T.street.visible=Fe,T.roof.visible=Fe,T.shop.visible=N.room==="shop",b.visible=!T.shop.visible,n.background.setHex(T.shop.visible?1453612:16764554),T.shop.visible&&st(dt),T.night.visible=N.room==="night",T.day.visible=N.room==="station",T.station.visible=T.night.visible||T.day.visible;let vi=Math.sin(Ge.yaw),Xs=Math.cos(Ge.yaw);for(let Se of pt)Se(dt);if(Fe){L(te),B(dt.gate,ce),_a(dt.gate,ce),gr(ce),wt.visible=kt.visible=dt.supper,kt.material.opacity=(ft.chime||0)*.96+.12+.1*Math.cos(3*ce),kt.scale.setScalar(.53+(ft.chime||0)*.56),G(dt.laid,dt.placed,dt.platesOut),fe.scale.x=Math.abs(fe.scale.x)*((N.x-fe.position.x)*Xs-(N.z-fe.position.z)*vi>0?-1:1);let Se=Ac(ft.crank),pn=Pc(ft.crank);Jt(Se);let nn=zr(ft.line);if(me(nn.depth,nn.x-Or,0),cr(N)?(ve(Cn+1.97,zi(Cn),2*Cn-pn.x+1.97,pn.y,-1.97,0),dn(nn.x+2.06,wn,2*nn.x-nn.end.x+2.06,nn.end.y,-2.06,0)):(ve(pn.x,pn.y,Cn,zi(Cn),1.97,0),dn(nn.end.x,nn.end.y,nn.x,wn,2.06,0)),X.visible=ie==="line",yt.visible=X.visible&&!nn.joined,X.material.opacity=yt.material.opacity=.86+.14*Math.sin(5*ce),X.scale.setScalar(nn.joined?.85:.62),yt.scale.setScalar(.62),yt.position.set(nn.end.x,nn.end.y,.14),nt(-ft.crank*1.52),et(ft.levels[0]*.61-ft.levels[1]*.34+ft.levels[2]*.26),ht.visible=!dt.cloth||ft.flight<1,ht.visible){let kn=dt.cloth?ft.flight:0;ht.position.set(18.33+(N.x-18.33)*kn,4.58+(se-4.44)*kn+Math.sin(kn*jn)*.49,.32),ht.scale.setScalar(1),ht.scale.x=2.06*(1-kn*.94),ht.scale.y=1.26*(1-kn*.94),ht.rotation.z=.034*Math.sin(ce*1.6)+kn}let _r=ie==="pet";N.stroke=1;let Ss=ft.cat<1&&ce>0,vr=Ss?15.23-(15.23-pn.x-.14)*(1-ft.cat):15.23;q.material.map=Ss?Xt[Math.floor(ft.cat*12)%4]:Rt,q.position.set(vr,zi(vr)+(Ss?.19:.274),.22),q.rotation.y=Ge.yaw;let Of=N.path==="linen"&&N.x>vr+.12,va=_r?.071+.013*Math.sin(ce*7.2):0;q.rotation.z=_r?.221+.032*Math.sin(ce*7.2):0,q.position.x-=va*.84,q.position.y+=va*.46,q.scale.set((Ss?.86:Of?-.519:.519)*Math.sign(Xs||1),Ss?.86:.63+va,1);let{x:zf,y:Xd}=Ic(N.lift);ye(zf+$t.length/2,Xd+$t.length/2*$t.rise);let Ci=$t.foot+$t.travel*N.lift,Ma=cr(N),ba=Ma?Ci+2*$t.depth*Sn.x:Ci;ke(ba,ai(Ci),ba+$t.length,ai(Ci+$t.length),0,1.94),Ws.visible=dt.mirrors===4,Hi.visible=N.path==="car",Hi.position.set(Ci+2.1,ai(Ci+2.1)+1.01,.4);let Sa=mf(N.runner);for(let kn of Qn)kn(Ma,Sa);Hs.position.x=ar-.69+Sa,Hs.position.y=yi+.39+Sa*$t.rise,ti.position.set(ar-.69+Sa,yi+.11+Sa*$t.rise,.6),ti.visible=Hs.visible=dt.loggia&&!dt.spoon,Hs.material.opacity=.54+.43*Math.sin(ce*3),We.forEach((kn,wa)=>{kn.visible=dt.loggia&&(!dt.spoon||!!N.path),kn.material.opacity=.39+.24*Math.sin(ce*2.1-wa)});let Yd=de==="wall"?pn:{x:Ci,y:ai(Ci)};ae.visible=de==="wall"&&!dt.cloth&&!N.path||de==="piazza"&&dt.mirrors===4&&!N.path,ae.position.set(Yd.x,Yd.y+.1,.14),ae.material.opacity=.61+.35*Math.sin(ce*3),I.forEach((kn,wa)=>kn(ft.levels[wa])),vt.forEach(({m:kn,idle:wa,strides:am,perform:cm},kf)=>{let tl=we((ft.band-(2-kf)*.13)/.74,0,1),Gf=we((tl-.86)/.14,0,1),qd=tl*11.55+Gf*(.76+.21*kf),Zd=Math.floor(qd/.438)%4,Vf=tl>0&&tl<1,el=Vf&&Zd%2===0,nl=46.23+.78*kf+qd,lm=Vf&&!el?.049:0,hm=ce&&!Vf&&Math.abs(N.x-nl)<14;kn.material.map=hm?cm(ce,ft.score):el?am[Zd/2]:wa,kn.scale.set(el?1.68:1.72*716/732,el?1.61:1.72,1);let fm=.45+Gf*1.08,um=we(Math.min(nl-Oe[0]+.75,Oe[1]+.75-nl)/.75,0,1);kn.position.set(nl,1.6+kn.scale.y/2+Gf*.056+lm*.45,fm-um*.315),kn.userData.id=dt.concert?"encore":"trio"})}for(let{m:Se,base:pn,proxy:nn,width:_r}of S){if(!Se.parent.visible||Se===fe&&(nn.visible=pn.visible=Se.visible=!dt.indoors,dt.indoors))continue;Se.rotation.y=Ge.yaw,nn.rotation.y=Math.atan2(r.position.x-N.x,Sn.z*11),nn.material.map=Se.material.map,nn.position.copy(Se.position),nn.scale.copy(Se.scale),pn.position.set(Se.position.x,Se.position.y-Se.scale.y/2+.027,Se.position.z);let Ss=Se.position.x-N.x,vr=Se.position.z-N.z,Of=Ss*vi+vr*Xs,va=Math.abs(Ss*Xs-vr*vi),zf=we((va-Math.abs(_r)*.27-.08)/.35,0,1),Ci=1-we((Of-.12)*3,0,1)*(1-zf);if(Se.material.opacity=Ci,Se.material.alphaTest=.45*Ci,Se.visible=Ci>.03,pn.material.opacity=.48*Ci,Se.userData.id==="trio"||Se.userData.id==="encore"){let Ma=.5*Se.scale.x*Math.abs(vi)+.064-Se.position.z;if(Ma>0&&s.position.z>Se.position.z){let ba=we(Ma/(s.position.z-Se.position.z),0,.88);Se.position.lerp(s.position,ba),Se.scale.multiplyScalar(1-ba)}}}let Qc=de==="band"&&N.x>Oe[0]&&N.x<Oe[1],Bf=ie==="pet";N.tentative=ie==="balance"&&ft.wonder,N.lookingUp=ft.wonder&&!N.walking;let Wd=zt(Pt,N,se+pe,Ge.yaw,Bf),om=Math.atan2(r.position.x-N.x,r.position.z-N.z);if(zt(Qt,N,se+pe,om,Bf),N.path||Qc){Bf&&(Pt.position.x+=.059),N.path&&N.path!=="moon"&&(Pt.position.z-=.192);let Se=Qc?1:N.path==="linen"?we(1-Math.abs(N.x-q.position.x),0,1):0,pn=we((.77*Math.abs(vi)-N.z+.294+Se*.58)/(s.position.z-N.z),0,.26);Pt.position.lerp(s.position,pn),Pt.scale.multiplyScalar(1-pn)}Vt.position.set(N.x,se+pe+.024,N.z),Qt.visible=!ft.embroidery,Pt.visible=!ft.embroidery&&yn>.31,Pt.material.opacity=we((yn-.31)/.23,0,1),Pt.material.transparent=Pt.material.opacity<1,Pt.material.alphaTest=.47*Pt.material.opacity,Vt.visible=!N.path&&!Qc&&!ft.embroidery,Vt.material.opacity=Wd?.09:.48,Ht.forEach((Se,pn)=>{if(Se.visible=Vt.visible&&Wd,!Se.visible)return;let nn=(pn?1:-1)*.407;Se.material.opacity=.67,Se.position.set(N.x+nn*Xs,se+pe+.026,N.z-nn*vi)}),ue.visible=!!N.path||Qc,ue.position.set(N.x,se+.023,.102),ue.material.opacity=ft.wonder?.91:.46+.31*Math.sin(ce*4),ue.scale.setScalar(ft.wonder?.71+.1*Math.sin(ce*5):.38),Le.forEach((Se,pn)=>{let nn=(ce*.097+Se.userData.phase)%1,_r=N.room?(N.room==="garden"?11:1)+10*(pn*.573%1):-4+66*(pn*.613%1),Ss=(N.room==="garden"?-6.8:.3)+6.5*Math.abs(Math.sin(pn*23));if(Se.visible=N.room!=="shop"&&(!N.room||pn<13)&&Math.abs(_r-N.x)<14,!Se.visible)return;let vr=N.room?se:la(_r);Se.position.set(_r+Math.sin(ce+pn)*.36,vr+.021+(1-nn)*4.46,Ss+.26*Math.cos(ce+pn)),Se.rotation.set(ce*1.24,pn+ce*.81,pn),Se.scale.setScalar(.034*Math.min(1,(1-nn)*9,nn*9)),Se.scale.y*=.22,Se.scale.z*=.72}),e.render(n,s)}function jc(){for(let N of a)N.dispose();r.dispose(),e.dispose(),e.forceContextLoss()}let Ff;function rm(...N){return Ff||(R=new qe,Ff=C1({renderer:e,bay:b,line:R,kit:P,pot:E,plaster:ct,bushes:Q}),R=n),Mt.frame(0,0,0,!1),ao(e),Ff(...N)}return{pick:le,project:He,draw:yr,dispose:jc,ride:rm}}var w_=["w","a","s","d","arrowup","arrowleft","arrowdown","arrowright","q","e"],T_={up:"Climb the shadow",back:"Walk down the shadow",board:"Walk to the gate",switch:"Walk to the lemon tile",ring:"Walk to the bell",linen:"Cross the shadows",garden:"Walk up to the garden",parcel:"Climb to the parcel",off:"Walk to the paving"},Xr=matchMedia("(prefers-reduced-motion: reduce)").matches,pr=i=>document.getElementById(i),Vd=(i,t)=>{i.textContent!==t&&(i.textContent=t)};function K1({canvas:i,art:t,keys:e,sound:n,save:s,refresh:r,arrive:o,mode:a,ping:c,talk:h,story:u,names:f}){let d=Df(i,t),l,p,b,m,y,_,x,v=null,w=null,M=0,S=[],g,T=0,A=!1,C=pr("hotspots"),R=pr("walkControls"),D=pr("walkVerb"),O=pr("district");function U(z,Z){p=z,b=Z,l=Nc(p),l.dusk=cr(l)?1:0,l.runner=p.runner,l.camera=null,y=m=w=v=_=null,A=!1,x=!0,F(),i.hidden=!1,document.getElementById("game").classList.add("roaming")}function k(){y=m=l.crossing=null,A=!1,l.walking=!1,v!==null&&(Lc(l,v-l.lift),v=null),F()}function F(){p.high=l.path==="linen",p.position=Ad(l,v),p.x=p.high?Math.round(218+(l.x-di)*97):Math.round(we({home:(l.x+4)*143,wall:(l.x-8)*117,piazza:(l.x-22)*75,band:(l.x-44)*88}[p.area]||l.x*115,65,1590))}function J(z,Z){l.joined=zr(p.line).joined||p.cloth,S=P1(l,p,Z,z),g=null,R.hidden=!1,C.replaceChildren();for(let _t of S){let mt=document.createElement("button");mt.type="button",mt.className="pointTown"+(_t.primary?" urge":""),mt.setAttribute("aria-label",_t.label);let Ct=document.createElement("span");Ct.textContent=_t.label,mt.append(Ct),mt.onclick=()=>tt(_t.action||_t),mt.hidden=!0,C.append(mt),_t.button=mt}i.setAttribute("aria-label",f[p.area]),l.camera&&Y()}function ot(){F(),r(),s()}function gt(z){w=z}function ct(z){_==="encore"&&(_=null),gs(l)||(l.crossing=null),w=null,x=!1,l.yaw=Cc(l,l.yaw+z)}function Tt(z,Z,_t){l.crossing=null;let mt=Dc(l,z,Z,Zi(p));l.path&&(mt.x=we(z,...fa(l)),mt.z=.28),y={...mt,then:_t},e.clear()}function Dt(z){let Z=S.find(_t=>_t.id===z);Z&&tt(Z)}function ee(){v=l.lift?0:1,n.note(2,0,.5),n.spot(12.8,.56,.43),F(),s()}function j(z,Z){Ed(l,p,z)&&(n.step(!0),ot(),Z?Z():Tt(l.x+(z==="car"?1.48:1.16),.28))}function H(z){let{id:Z}=z;if(_=Z,x=z.road,!z.road){if(gt(z.view),l.path==="car"||ci(l)){if(["switch","back","up"].includes(Z)){if(Z==="up"&&l.path==="gold"&&co(p)){l.heading=-Math.PI/2,u("awning",_t=>{l.preview=_t},()=>H(z));return}Sd(l,p)&&(n.note({silk:0,gold:1,moon:2,car:4}[l.path],0,.61),Z==="switch"&&n.song("nocturne",.65),l.path==="car"&&n.song("echo",.65),ot(),Z==="switch"&&u("borrow"),l.path==="car"&&p.spoon&&c("There\u2019s the bell. One ride down, then home.",3.3));return}if(Z==="ring"){ee();return}if(Z==="board"||Z==="parcel"){u(Z);return}}if(Z==="down"||Z==="off"){Cd(l)&&(n.step(!1),ot(),Tt(l.x,2.17));return}if(Z==="call"){ee();return}if(Z==="climb"){j("car");return}if(Z==="train"){if(!p.visits.includes("station")&&p.mirrors===4){h([l.lift?"The bell by the print shop calls the car down.":"Look! The car\u2019s shadow comes right down to the paving."]);return}u(Z);return}if(p.area==="wall"){if(!l.path&&["linen","slope","garden"].includes(Z)){if(p.crank!==8){u("lookUp");return}j("linen",Z==="slope"?null:()=>Dt(Z));return}if(l.path&&Z==="linen"){l.joined?u("takeCloth"):u("line",()=>Dt("linen"));return}if(Z==="cat"&&(l.petSide=-1),l.path&&Z==="garden"){u(Z);return}}if(Z==="table"&&p.spoon){u("supper");return}if(Z==="echo"){u(Z);return}if(Z.startsWith("gallery-")){u("gallery",Z.slice(8));return}z.go&&z.go()}}function tt(z){if(!z||a()!=="world"||v!==null)return;if(z.approach){gt(z.view),Tt(z.stand,z.near);return}let{id:Z}=z;p.area==="wall"&&!l.path&&p.crank===8&&["garden","linen"].includes(Z)&&(z={...z,stand:di,near:.87}),z.road?gt(-Math.sign(z.stand-l.x)*Math.PI/2):(l.path||Z==="lead"||Z==="echo"||Z==="climb"||["slope","linen","handle","table","rosa","encore"].includes(Z))&&gt(z.view),Tt(z.stand,z.near,()=>{!z.road&&Math.hypot(l.x-z.x,l.z-z.z)>.1&&(l.heading=oo(l,z)),H(z)}),z.road&&(y.arrivalView=z.view)}function $(){y||v!==null||(g?tt(g):l.walking||c("Walk closer or click a marker.",2.1,!0))}function lt(z,Z){return z==="shift"?(A=!0,!0):Z?($(),!0):w_.includes(z)?(document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),z==="q"||z==="e"?ct(z==="q"?.07:-.07):(gs(l)||(l.crossing=null),y=w=_=null,x=!1),e.add(z),!0):!1}function St(z){let Z=(Kt,Wt)=>Number(e.has(Kt))-Number(e.has(Wt)),_t=Z("q","e");if(_t&&ct(z*_t*1.62),w!=null){let Kt=y?.arrivalView,Wt=Kt==null?0:we(1-Math.abs(y.x-l.x)/4.6,0,1),P=Wt?w+hn(Kt-w)*Wt:w,E=hn(P-l.yaw);l.yaw=hn(l.yaw+we(E,-z*4.2,z*4.2)),(Math.abs(E)<.031||Xr)&&(l.yaw=P,Kt==null&&(w=null))}if(v!==null){Lc(l,we(v-l.lift,-z*.48,z*.48)),v===l.lift&&(v=null,n.note(4,0,.4),ot(),!l.lift&&!l.path&&c("The shadow touches the paving.",3));return}let mt=Z("d","a")+Z("arrowright","arrowleft"),Ct=Z("w","s")+Z("arrowup","arrowdown"),at={x:l.x,z:l.z},At=gs(l);if(y){let Kt=y.x-l.x,Wt=y.z-l.z;if(!l.room&&Zi(p)){let[K,it]=Oe,ut=l.x<=K&&y.x>K?K:l.x>=it&&y.x<it?it:null;ut!==null&&l.z>1.02?(Kt=ut-l.x,Wt=.82-l.z):At&&(Wt=0)}let P=Math.hypot(Kt,Wt),E=z*(l.path?2.34:P>4.3?4.72:3.37);if(P>0){let K=Math.min(E,P)/P;lo(l,l.x+Kt*K,l.z+Wt*K,Zi(p))}}else Td(l,mt,Ct,z*(l.path?2.34:3.37),Zi(p));let Yt=Math.hypot(l.x-at.x,l.z-at.z);if(l.walking=Yt>1e-4,l.walking){let Kt=!l.path&&!l.room?.47:0,Wt=l.x+(l.x>at.x?Kt:0),P=at.x+(l.x<at.x?Kt:0);l.slope=Math.sign(kr({...l,x:Wt})-kr({...l,x:P})),l.heading=At||gs(l)?Math.sign(l.x-at.x)*Math.PI/2:oo(at,l);let E=Math.floor(l.distance/.471);l.distance+=Yt,Math.floor(l.distance/.471)!==E&&n.step(!!l.path||At)}else(mt||Ct)&&(l.heading=Math.atan2(mt,Ct)-l.yaw);if(!l.room&&!p.concert&&Zi(p)&&(b.band=we((l.x-Oe[0])*.74/11.55,0,.46),l.x>=Oe[1])){y=null,l.walking=!1,gt(-.38),F(),u("cross");return}let V=ca(l);if(V!==p.area&&(p.area=V,F(),o(V),r()),a()==="world"&&!p.walkedShadow&&(l.path==="linen"&&l.x>=di+.94||gs(l)&&l.x>Oe[0]+.98)){l.heading=Math.PI/2,l.yaw=0,w=null,F();let Kt=l.path==="linen";u("balance",Wt=>Tt((Kt?di:Oe[0])+2.75,Kt?.28:.33,()=>{x=!0,Wt()}));return}if(y&&(Math.hypot(y.x-l.x,y.z-l.z)<.014||Yt<1e-6&&z>0)){y.arrivalView!=null&&w!=null&&gt(y.arrivalView);let Kt=y.then;y=null,l.walking=!1,F(),s(),Kt?.()}(l.walking||_t)&&T-M>.77&&(F(),s(),M=T)}function Ut(z){l.yaw=Cc(l,l.yaw);let Z=a()==="talk"&&p.area==="band"&&!p.concert&&!b.wonder,_t=a()==="rig"||Z,mt=a()==="crank",Ct=_t||mt,at=l.room?0:we(Math.min(l.x-8,44-l.x)/2,0,1),At=l.path?7.62:5.54+.57*at,Yt=l.x,V=kr(l),Kt=l.z,Wt=l.yaw,P=.243-.021*at;if(!l.room&&!l.path){let ut=we(Math.min(l.x-9,23-l.x)/2,0,1)*we(Math.cos(Wt)*1.6,0,1);At+=(8.45-At)*ut,P+=(.21-P)*ut}if(l.path&&(P=.233),(ci(l)||l.path==="car"&&p.loggia&&l.lift===1)&&(At=10.32,P=.215,Math.abs(Math.sin(Wt))<.34&&(Yt+=(35.23-l.x)*.62*(1-Math.abs(Math.sin(Wt))/.34))),b.wonder&&(At=4.98,P=.197,l.path==="linen"&&(Wt=1.32,Yt-=.46,Kt+=1.36)),_t&&(Yt=53.58,Kt=.18,At=12.15,V=1.55,P=.136,Wt=0),gs(l)&&!b.wonder&&(At=8.34,P=.257),!l.room&&p.mirrors===4&&!l.path){let ut=we(Math.min(Yt-27.5,43-Yt)/2,0,1);At+=(7.36-At)*ut,P+=(.181-P)*ut}if(a()==="line"&&(Yt=17.17,Kt=.2,At=7.56,V=2.08,P=.203,Wt=0),a()==="awning"&&(Yt=32.35,Kt=.28,At=10.88,P=.252,Wt=0),mt&&(Yt=16.07,Kt=.18,At=10.66,V=.93,P=.064,Wt=0),!l.room&&p.concert&&!Xr){let ut=we(1-Math.abs(l.x-Oe[1])*.46,0,1)*we((3.65-l.z)*.65,0,1)*we(1.95-Math.abs(Wt+.38)*3,0,1);Yt+=ut*1.36}let E=_==="encore"&&!y&&!Xr;E&&(Yt=59.23,At=3.33,P=.203),a()==="echo"&&(Yt=-1.33,Kt=0,At=5.42,V=-1.6,P=.255,Wt=0);let K=b.wonder&&l.path==="linen"?2.16:a()==="echo"?2.34:Ct?2.11:At*.336+1.14,it=Rc(Yt,V,Kt,Wt,P,At,K,!l.room&&!Ec(l)&&!Ct&&a()!=="echo",l.room);if(b.embroidery){l.camera={x:-.55,y:-.77,z:3.63,pitch:.18,yaw:Math.PI};return}if(!l.camera||Xr||Ec(l)&&(l.camera.z<.2||Math.abs(hn(Wt-l.camera.yaw))>.53))l.camera=it;else{let ut=1-Math.exp(-z*(E?4.8:10));for(let Gt of["x","y","z","pitch"])l.camera[Gt]+=(it[Gt]-l.camera[Gt])*ut;l.camera.yaw=hn(l.camera.yaw+hn(Wt-l.camera.yaw)*ut)}}function Y(){let z=d.project(l.x,kr(l)+1.09,l.z,"player");for(let mt of S){let Ct=d.project(mt.x,mt.y,mt.z,mt.id),at=mt.button,At=Ct.visible&&Ct.x>2.4&&Ct.x<97.6&&Ct.y>11.7&&Ct.y<87&&v===null;if(mt.visible=At,at.hidden=!At,At){let Kt=Math.abs(z.x-Ct.x)<2.45&&Math.abs(z.y-Ct.y)<6;at.style.left=Ct.x+"%",at.style.top=(Kt?z.y-9:Ct.y)+"%",at.classList.toggle("east",Ct.x>82),at.classList.toggle("west",Ct.x<18)}let Yt=!!l.path&&!(mt.id==="linen"&&!l.joined)&&Nd(l,mt)>Ud&&T_[mt.id],V=Yt||mt.label;(mt.action||mt).label!==V&&(mt.action=Yt?{...mt,label:V,approach:!0}:null,Vd(at.firstChild,V),at.setAttribute("aria-label",V))}let Z=R1(l,S,x,_);g=Z?.action||Z,C.classList.toggle("inspect",A);let _t=y?"Walking\u2026":v!==null?"Carriage in motion":g?.label;Vd(O,cr(l)?"The moonlit piazza":f[p.area]),pr("walkUse").hidden=!_t,Vd(D,_t||""),pr("walkUse").disabled=!!y||v!==null;for(let mt of S)mt.button.classList.toggle("closeTo",mt===Z&&!y&&!l.walking)}function rt(z,Z){T=Z,(a()==="world"||a()==="stride")&&St(z),p.area==="piazza"&&n.water(.045+.58*Math.exp(-((l.x-24.3)**2+(l.z-.42)**2)/18)),!(a()==="platform"||a()==="loggia")&&(l.dusk+=(Number(cr(l))-l.dusk)*Math.min(1,z*(Xr?30:4)),l.runner+=we(p.runner-l.runner,-z*6,z*6),(Xr||l.path==="moon"||l.preview)&&(l.runner=p.runner),p.area==="wall"&&(l.x>10.45||p.peek)&&(b.cat=Xr?1:Math.min(1,b.cat+z*.74)),Ut(z),d.draw(l,p,b,Xr?0:Z,a()),a()==="world"&&Y())}function Q(z){let Z=i.getBoundingClientRect();return d.pick((z.clientX-Z.left)*2/Z.width-1,1-(z.clientY-Z.top)*2/Z.height)}return i.onpointerdown=z=>{!z.isPrimary||a()!=="world"||(i.setPointerCapture(z.pointerId),m={x:z.clientX,y:z.clientY,moved:!1})},i.onpointermove=z=>{!m||!z.isPrimary||!m.moved&&Math.hypot(z.clientX-m.x,z.clientY-m.y)<5||(m.moved=!0,ct((z.clientX-m.x)*4.22/i.clientWidth),m.x=z.clientX)},i.onpointerup=z=>{if(!m||m.moved||a()!=="world"||v!==null)return;let Z=Q(z);if(p.area==="wall"&&!l.path&&Z==="cat")Dt(p.crank===8?"slope":"linen");else if(typeof Z=="string"&&S.some(_t=>_t.id===Z))Dt(Z);else if(Z&&typeof Z!="string"&&!l.path)_=null,x=!1,Tt(Z.x,Z.z);else if(l.path){let _t=i.getBoundingClientRect(),[mt,Ct]=fa(l);Tt(z.clientX<_t.left+_t.width*.5==Math.cos(l.yaw)>0?mt:Ct,.28)}m=null},i.onlostpointercapture=()=>{m=null},i.onclick=()=>{["talk","balance","release","pet"].includes(a())&&u("advance")},pr("walkUse").onclick=$,pr("turnL").onclick=()=>ct(.32),pr("turnR").onclick=()=>ct(-.32),{enter:U,pause:k,sync:F,update:J,key:lt,tick:rt,highlight:Dt,guide:()=>Dt(S.find(z=>z.primary)?.id),ride:d.ride,lookout:(z,Z)=>_1(d,z,Z,n,p),release:()=>{A=!1}}}var Zc=i=>400+(i-682)*5;function j1(i,t,e){let n=Math.cos(e),s=Math.sin(e),r=1260+(620-t)*n*.24,o=Math.max(-351,Math.min(351,.42*(836-i)*n-.4*(730-t)*s)),a=i+o*n,c=t-o*s;return{x:a+s*r,y:479,z:c+n*r,aimX:a,aimY:181,aimZ:c}}function Nf({box:i,group:t,plane:e,surface:n}){let s=u=>new be({map:n(224,280,f=>{f.translate(112,12),f.scale(2,2),u(f)}),alphaTest:.38,side:_e}),r=s(u=>{u.fillStyle="#392138",u.fill(new Path2D("M-18 17a18 18 0 1 0 36 0a18 18 0 1 0-36 0M-27 16a10 10 0 1 0 20 0a10 10 0 1 0-20 0M-13 29L-31 85Q-2 90 33 85L13 29Z M-49 45L-47 56L0 43L47 56L49 45L0 32Z")),u.fillStyle="#ed2919",u.fill(new Path2D("M-16 29L23 29L-11 39L-55 30L-38 20Z")),u.strokeStyle="#ff946c",u.lineWidth=2,u.stroke(new Path2D("M-47 29L-25 31L-11 35L14 30"))}),o=[!1,!0].map(u=>s(f=>{f.translate(0,5),f.fillStyle="#392138",f.fill(new Path2D("M-6 0H6L0 38H-12Z")),f.translate(-6,39),window.Sunset.paperFoot(f,-1,u,!1)})),a=[];function c(u,f){let d=t(0,0,0,u);e(0,-32,0,56,70,r,d).castShadow=!0,i(0,2,1,3,9,3,15049796,d);for(let l of[-1,1]){let p=t(l*6.5,-40,.5,d),b=e(0,-29.5,0,-l*56,70,o[1],p);b.castShadow=!0,l<0&&a.push({body:d,hinge:p,foot:b,missing:f})}}function h(u,f){for(let{body:d,hinge:l,foot:p,missing:b}of a)l.rotation.z=u*1.1,d.rotation.z=-.03+u*.09,p.material=o[b&&!f?0:1]}return{hang:c,pose:h}}var xi=Math.PI,Yr=xi/2,Q1=i=>Math.min(1,Math.max(0,i)),A_=(i,t,e)=>i+(t-i)*e;function tm(i){let{root:t,box:e,ball:n,cyl:s,plane:r,tex:o,mat:a,contact:c,mark:h,group:u,round:f,surface:d}=i,l=a(16768680,o("calce")),p=a(16772557,o("calce",65,127,727,822)),b=a(16767916,o("booth",388,615,719,160)),m=a(16768940,o("booth",224,506,695,67)),y=a(11396316,o("booth",434,27,706,404)),_=a(16640464,o("atelier",528,727,921,22)),x=a(16777215,o("atelier",241,319,78,76)),v=a(16777215,o("atelier",1649,313,85,81)),w=a(15246137,null,{roughness:.32,metalness:.28}),M=d(384,64,X=>{let yt=X.createLinearGradient(0,0,384,0);for(let[Bt,ae]of[[0,"#9c4927"],[.1,"#f3af5c"],[.2,"#d45319"],[.32,"#90341f"],[.44,"#f3821d"],[.47,"#ffdd86"],[.51,"#f78223"],[.66,"#a5381d"],[.78,"#cf6334"],[.93,"#ffbd6e"],[1,"#9c4927"]])yt.addColorStop(Bt,ae);X.fillStyle=yt,X.fillRect(0,0,384,64);for(let Bt=0;Bt<47;Bt++)X.fillStyle=Bt%2?"#86200619":"#ffb96427",X.fillRect(Bt*41%384,Bt*23%64,94,1)}),S=a(16772307,M,{roughness:.38,metalness:.24}),g=a(16773078,null,{roughness:.36}),T=2184315,A=1532262,C=14915393,R=3484722,D=12132646,O=16768672,U=16762985,k=6433565,F=16774363,J=(X,...yt)=>new be({map:o(X,...yt),alphaTest:.4,side:_e}),ot=X=>new be({color:X,side:_e});function gt(X,yt,Bt=0,ae=0,Me=0,ke=t){return i.mesh(X,Bt,ae,Me,yt,ke)}function ct(X,yt,Bt,ae,Me,ke){return gt(new Un(ae.map(([ye,tn])=>new It(ye,tn)),28),Me,X,yt,Bt,ke)}function Tt(X,yt,Bt,ae,Me,ke,ye){return gt(new oe(ae,Me,6,28),ke,X,yt,Bt,ye)}function Dt(X,yt,Bt,ae){let Me=new si(X.map(ke=>new W(...ke)));return gt(new ri(Me,Math.max(5,X.length*3),yt,7),Bt,0,0,0,ae)}function ee(X,yt,Bt,ae,Me,ke,ye){let tn=new mn(X.map(([We,Qn])=>new It(We,Qn)));return gt(new Nn(tn,{depth:yt,bevelEnabled:!1}),Bt,ae,Me,ke,ye)}function j(X,yt,Bt=0,ae=850){e((X+yt)/2,(Bt+ae)/2,-26,yt-X,ae-Bt,52,p),Bt||(e((X+yt)/2,14,5,yt-X,28,10,A),e((X+yt)/2,30,8,yt-X,5,16,_))}function H(X,yt,Bt){let Me=Bt<100?22:29,ke=[[Bt,Bt],[-Bt,Bt],[-Bt,0]];for(let ye=1;ye<=15;ye++)ke.push([-Bt*Math.cos(ye*xi/15),Bt*Math.sin(ye*xi/15)]);ee(ke,51,14850913,X,yt,-52);for(let ye=0;ye<15;ye++){let tn=ye*xi/15,We=tn+xi/15-.01,Qn=Bt+Me+(ye===7?9:0),yi=[[Bt,tn],[Qn,tn],[Qn,We],[Bt,We]].map(([ti,Bn])=>[ti*Math.cos(Bn),ti*Math.sin(Bn)]);ee(yi,22,[15973509,16238993,15378549,16767650][ye%4],X,yt,-4)}for(let ye of[-1,1]){let tn=X+ye*(Bt+Me*.5);e(tn,yt/2,3,Me,yt,19,15973765),e(tn,yt/2,14,Me*.7,yt,8,16768677);for(let We of[0,yt-31])e(tn,We+15,11,Me+9,29,29,14322010),e(tn,We+31,12,Me+15,9,39,O)}}j(-55,24),j(24,194,439),j(194,562),j(562,1116,0,221),j(562,1116,564),j(1116,1340),j(1340,1632,507),j(1632,1727),H(109,354,85),H(1486,361,146);for(let X of[625,762])e(836,X,26,1672,42,71,b),e(836,X-21,41,1672,8,51,m);for(let X of[66,335,655,981,1306,1601])e(X,663,208,39,50,483,b),e(X,603,30,43,31,73,m),e(X,620,87,34,27,112,b).rotation.x=-.53;let tt=new be({colorWrite:!1,depthWrite:!1,side:_e});function $(X,yt,Bt,ae,Me,ke){let ye=r(yt,Bt,ae,Me,ke,tt,X);ye.castShadow=ye.receiveShadow=!1}let lt=u(0,0,0);$(lt,109,184,3,162,368),e(37,-18,-310,406,36,626,b,lt),e(-97,363,-336,48,741,673,l,lt),e(28,372,-607,377,765,49,l,lt),e(208,370,-316,42,750,549,b,lt);for(let X=0;X<13;X++){let yt=(X+1)*32,Bt=39-47*X;if(e(66,yt/2,Bt,255,yt,48,b,lt),e(66,yt,Bt+1,258,9,55,m,lt),e(66,yt-4,Bt+26,255,4,5,C,lt),X%2===0){let ae=ct(153,yt,Bt,[[8,0],[8,8],[5,14],[9,46],[4,65],[4,89],[8,94],[7,108]],b,lt);ae.rotation.y=X}}Dt([[153,137,50],[153,532,-525]],9,m,lt),n(153,143,50,13,13,13,w,lt),h(109,lt,110,142,37),c(97,.5,54,154,64);let St=u(243,497,38);Dt([[0,39,-39],[0,61,1],[0,68,47],[0,28,47]],4,R,St),s(0,34,47,8,33,27,R,St),s(0,-4,47,26,18,48,ot(16768140),St);for(let X of[-1,1])e(20*X,-3,58,4,49,5,R,St).rotation.z=-X*.14;s(0,-28,47,26,13,9,R,St),n(0,-39,47,8,9,8,w,St);let Ut=d(128,128,X=>{let yt=X.createRadialGradient(64,64,8,64,64,64);yt.addColorStop(0,"#ffeda3b5"),yt.addColorStop(.38,"#ffb94069"),yt.addColorStop(1,"#ff982300"),X.fillStyle=yt,X.fillRect(0,0,128,128)}),Y=new be({map:Ut,transparent:!0,depthWrite:!1,blending:fi});r(0,-2,84,196,196,Y,St);let rt=u(284,0,4);e(0,193,3,118,386,10,b,rt),e(0,186,11,101,365,7,R,rt),e(0,389,15,137,15,39,m,rt);let Q=u(-51,0,20,rt);Q.rotation.y=-.99,e(51,183,0,102,365,15,y,Q);for(let X of[91,264])e(51,X,8,81,153,6,_,Q),e(51,X,12,65,138,10,A,Q);n(90,170,18,8,8,9,w,Q);let z=u(20,241,39,rt);z.rotation.z=-.11,Dt([[-20,50,0],[-15,71,0],[14,71,0],[22,52,0]],4,k,z),e(0,74,-7,10,11,31,w,z),e(0,0,0,58,111,33,D,z);for(let X of[-1,1])e(0,X*37,0,60,10,36,8790308,z),e(0,X*37,19,16,12,4,w,z);e(0,4,19,38,24,3,O,z),Dt([[23,49,16],[39,27,16],[36,-21,15]],2.5,D,z),Tt(36,-27,15,6,2,w,z),e(36,-41,15,4,19,4,w,z),e(33,-47,15,10,5,5,w,z);for(let X of[0,1,2])e(-27+X*6,223,27,5,141,9,U,rt).rotation.z=.1;c(307,1,77,64,62),h(286,rt,301,242,79);let Z=J("marina");for(let X of[-1,0,1])r(737+X*2840,337,-742,2840,1362,Z).scale.x*=X?-1:1;let _t=u(1486,0,-6);e(0,-12,-245,781,24,500,14058849,_t);for(let X=-7;X<=7;X++){let yt=X*54;ct(yt,0,-340,[[12,0],[12,9],[7,17],[8,25],[16,43],[14,65],[6,86],[6,102],[13,108],[13,116]],O,_t)}e(0,118,-340,822,18,41,16768420,_t),e(0,131,-340,822,12,53,F,_t),e(0,5,-22,292,11,55,O,_t);for(let X of[-1,1]){let yt=u(142*X,0,1,_t);yt.rotation.y=-X*1.38,e(-X*68,178,0,136,355,15,A,yt);for(let Bt of[10,122])e(-X*Bt,178,10,18,350,8,_,yt);for(let Bt of[71,245]){e(-X*66,Bt,7,99,131,10,y,yt);for(let ae=0;ae<8;ae++)e(-X*66,Bt+14*ae-49,13,95,12,5,_,yt).rotation.x=.36}n(-X*119,148,20,8,8,8,w,yt)}$(_t,0,187,6,284,374),h(1485,_t,1486,167,8);let mt=u(1325,242,44);e(-14,0,-11,56,18,14,b,mt),e(1,0,3,64,7,8,w,mt),n(27,9,3,6,14,6,w,mt),Dt([[-47,215,2],[-54,44,3],[-44,-22,5],[19,1,8]],2.5,k,mt),Dt([[10,-2,5],[31,19,4],[43,7,6],[40,-11,7],[12,0,5]],4,D,mt);let Ct=u(839,220,5);for(let X of[-1,1]){e(270*X,172,-6,19,340,41,b,Ct);let yt=u(259*X,0,-2,Ct);yt.rotation.y=-X*1.94;for(let Bt of[0,104])e(-X*Bt,171,0,9,333,16,m,yt);for(let Bt of[8,120,230,333])e(-X*52,Bt,0,107,9,14,m,yt)}e(0,343,0,591,25,56,b,Ct),e(0,-2,21,609,19,120,m,Ct),e(0,-14,59,620,9,55,O,Ct),e(0,371,42,634,8,9,w,Ct);for(let X of[-1,1])n(319*X,371,42,11,11,11,w,Ct);function at(X){let yt=new ne(1,1,32,22),{position:Bt,uv:ae}=yt.attributes;for(let ye=0;ye<Bt.count;ye++){let tn=ae.getX(ye),We=1-ae.getY(ye),Qn=Math.cos(tn*9*xi+.6*We),yi=272+11*We-31*Math.cos(We*xi*1.5)+(tn-.5)*(103-57*Math.sin(We*xi));Bt.setXYZ(ye,yi*X,362-(X<0?232:337)*We-32*tn*We,47+12*Qn+23*We),ae.setXY(ye,tn,We)}X>0&&yt.index.array.reverse(),yt.computeVertexNormals();let Me=a(16773076,o("atelier",520,74,39,170),{side:_e});gt(yt,Me,0,0,0,Ct);for(let ye=-2;ye<=2;ye++)Tt(X*(244+ye*18),365,42,10,2.2,w,Ct).rotation.y=Yr;let ke=u(X*291,157,74,Ct);ke.rotation.z=-X*.24,e(0,0,0,58,7,6,C,ke),e(0,6,0,57,4,5,O,ke),s(X*20,-21,0,3,9,33,C,ke)}at(1),at(-1);let At=u(852,489,-65),Yt=Nf(i);for(let X of[-1,1]){let yt=u(0,0,0,At);yt.rotation.y=-.18*X,e(X*101,9,0,207,8,8,m,yt),Dt([[193*X,9,0],[213*X,19,-4],[219*X,70,0]],3,w,yt),e(X*219,70,0,23,8,21,b,yt);for(let Bt=0;Bt<3;Bt++){let ae=u((39+65*Bt)*X,0,6,yt);Yt.hang(ae,X<0&&Bt===0)}}let V=u(1050,275,-77);e(-28,-29,0,156,9,18,b,V);for(let X of[-74,38])e(X,-36,24,13,14,63,w,V),e(X,-50,8,9,31,10,w,V);r(0,30,23,111,111,Y,V),s(0,0,0,18,22,36,w,V),s(0,32,0,17,15,33,ot(16771217),V),s(0,59,0,7,25,20,w,V),n(0,71,0,8,7,8,w,V);for(let X of[-1,1])e(X*15,34,2,4,42,4,R,V);let Kt=a(16639686,o("atelier",520,539,297,34)),Wt=a(9426136,o("atelier",540,543,109,24)),P=u(827,0,235);e(0,78,-1,599,148,157,y,P),e(0,14,1,609,14,160,_,P);for(let X of[-221,-74,74,221]){e(X,72,80,143,80,13,_,P),e(X,70,88,120,58,6,A,P),e(X,70,91,105,45,5,Wt,P);for(let yt of[-1,1])n(X+56*yt,71,92,3,3,2,w,P);e(X,131,80,144,30,15,Kt,P),n(X,130,90,9,4,5,w,P)}for(let X of[-290,-147,0,147,290])e(X,82,84,9,121,12,_,P),e(X,32,85,15,14,16,m,P);e(0,149,0,606,10,169,b,P),f(0,161,0,618,18,185,5,m,P),e(0,158,94,611,4,3,U,P),c(819,0,253,418,170);let E=a(16773076,o("workshop",151,327,43,105));e(-140,153,94,67,16,13,m,P);let K=new ne(1,1,22,15);for(let X=0;X<K.attributes.position.count;X++){let yt=K.attributes.uv.getX(X),Bt=K.attributes.uv.getY(X),ae=Math.sin(yt*xi*7+Bt*.7);K.attributes.position.setXYZ(X,yt*85+Bt*11,(1-Bt)*9*Math.cos(yt*4)+103*Bt,ae*5+Math.sin(Bt*xi)*7)}K.computeVertexNormals(),gt(K,E,-193,53,106,P);let it=u(443,0,182);e(0,85,0,156,162,271,14258783,it);for(let X of[-1,1])e(X*72,76,142,15,140,20,O,it);f(0,78,137,126,112,14,6,R,it),f(0,73,146,98,73,11,5,2499377,it),e(0,69,153,82,55,6,4859422,it),e(0,117,156,85,6,12,w,it);for(let X=0;X<4;X++)n(-42+X*27,77,155,6,4,3,R,it);f(0,156,2,180,17,285,4,R,it);for(let X=-1;X<=1;X++)Tt(0,167,X*86,32,3,2434092,it).rotation.x=Yr;c(423,0,245,152,150);let ut=u(437,170,251);ct(0,0,0,[[0,0],[40,0],[47,6],[50,54],[51,57],[0,57]],S,ut);for(let X of[6,51,57])Tt(0,X,0,X<10?47:50,1.9,w,ut).rotation.x=Yr;for(let X of[-1,1])Dt([[X*46,43,14],[X*65,46,16],[X*68,47,-12],[X*46,42,-15]],3,w,ut);ct(0,56,0,[[51,0],[52,3],[33,10],[12,14],[0,14]],w,ut),n(0,74,0,9,7,9,R,ut),h(437,ut,437,232,290);let Gt=d(64,128,X=>{let yt=X.createRadialGradient(32,64,0,32,64,42);yt.addColorStop(0,"#fffedc9c"),yt.addColorStop(1,"#fff3e400"),X.fillStyle=yt,X.fillRect(0,0,64,128)}),Zt=Array.from({length:6},()=>r(0,0,0,44,88,new be({map:Gt,transparent:!0,depthWrite:!1}),ut)),bt=u(446,0,4);for(let X=0;X<5;X++)for(let yt=0;yt<3;yt++)e(-83+42*X,224+yt*42,0,41,41,12,(X+yt)%2?x:v,bt);e(0,347,19,203,6,23,w,bt);for(let[X,yt]of[[-55,34],[5,22],[58,28]]){let Bt=u(X,277+yt*.26,39,bt);Bt.rotation.z=X*.003,e(0,41,0,8,57,6,b,Bt),Tt(0,64,0,7,2,w,Bt),s(0,0,0,yt,yt*.84,15,S,Bt).rotation.x=Yr,Tt(0,0,9,yt,2,w,Bt),Tt(0,0,8,yt*.74,1,15108678,Bt)}let wt=u(0,65,0,bt);e(0,392,83,207,37,175,m,wt),e(0,374,85,219,11,191,b,wt),e(0,409,76,219,11,182,O,wt),ee([[-96,0],[96,0],[44,139],[44,147],[-44,147],[-44,139]],142,16768689,0,414,0,wt),e(0,550,70,101,13,156,b,wt),e(0,466,146,59,59,9,v,wt);for(let X of[-1,1])e(X*71,479,144,7,132,8,O,wt).rotation.z=X*.365;let kt=u(594,271,40);kt.rotation.y=-.06,f(0,0,-3,131,86,47,12,b,kt),f(0,0,19,124,81,9,8,w,kt),e(0,0,24,119,75,3,a(16777215,o("workshop",146,678,433,244)),kt);for(let X of[-1,1])n(X*41,-23,30,7,7,5,w,kt);let fe=n(29,10,27,16,16,2,new be({color:16768900,transparent:!0,opacity:.6}),kt);h(585,kt,590,281,71);let G=u(759,0,134);r(0,186,0,173,386,J("supper",50,76,326,740),G).castShadow=!0,h(761,G,791,282,148);let nt=u(724,173,276);n(0,10,0,42,15,27,13463075,nt),n(0,15,0,40,14,24,15639368,nt);for(let X of[-17,0,17])n(X,25,0,4,3,15,16768931,nt).rotation.y=-.53;h(725,nt,725,188,306),c(837,170,260,137,63),f(828,175,246,144,9,107,4,m);let ht=Array.from({length:3},(X,yt)=>{let Bt=u(785+yt*33,180,226+yt%2*25);return ct(0,0,0,[[0,0],[9,0],[16,7],[17,16],[13,24],[4,28],[2,34],[0,34]],yt===1?14918237:15842676,Bt),n(-7,19,13,3,6,2,16768410,Bt),s(0,33,0,1,3,7,k,Bt),Bt}),Rt=u(833,183,284);e(-26,0,0,43,4,9,b,Rt),ee([[-5,-6],[66,4],[36,12],[-5,12]],2,12701395,0,0,0,Rt).rotation.x=Yr,Rt.rotation.y=.04;let Xt=u(1011,170,216);h(1008,Xt),f(0,3,0,177,9,102,4,g,Xt),f(0,8,0,148,5,82,2,6786448,Xt),Dt([[4,0,-47],[4,68,-47],[4,76,-10],[4,57,3]],5,w,Xt);for(let X of[-1,1])s(X*24,13,-44,7,9,21,w,Xt),e(X*24,25,-44,26,5,5,g,Xt);let q=n(4,50,3,2,4,2,13232889,Xt),Lt=u(1e3,181,279);for(let X=-1;X<2;X++){let yt=u(X*64,20,0,Lt);yt.rotation.x=.41,s(0,0,0,30,26,6,g,yt).rotation.x=Yr,Tt(0,0,3,26,2,A,yt),X===1&&(ee([[-15,-6],[15,-6],[10,-12],[-11,-12]],1,A,0,0,4,yt),ee([[-3,13],[-3,-4],[-14,-4]],1,A,0,0,4,yt),ee([[3,10],[3,-4],[12,-4]],1,A,0,0,4,yt),e(0,4,5,1.3,24,1,A,yt));for(let Bt of[-1,1])e(Bt*12,-16,8,4,16,5,m,yt)}h(1008,Lt,1008,205,288);let xt=u(1209,0,213);f(0,61,0,135,118,147,7,g,xt);for(let X of[13,107])e(0,X,0,139,8,151,A,xt);f(0,127,0,151,21,157,5,m,xt);let Ft=d(256,128,X=>{X.fillStyle="#205461",X.textAlign="center",X.textBaseline="middle",X.font="italic bold 64px Georgia",X.fillText("Farina",128,66),X.strokeStyle="#976532",X.lineWidth=3,X.beginPath(),X.ellipse(128,64,121,49,0,0,xi*2),X.stroke()});r(0,62,75,118,61,new be({map:Ft,transparent:!0,depthWrite:!1}),xt),c(1211,.4,229,128,136),h(1200,xt,1200,104,286);let Ot=u(1219,0,51);for(let X of[265,403,522]){e(0,X,0,169,14,99,m,Ot),e(0,X-7,47,175,9,14,b,Ot);for(let yt of[-1,1])e(yt*61,X-30,-17,14,12,63,b,Ot).rotation.x=-.73}let Et=o("workshop",884,826,128,111);Et.wrapS=Ln,Et.repeat.x=3;let qt=a(16773072,Et);for(let[X,yt,Bt,ae]of[[-25,410,0,1.05],[31,410,16,.6],[22,529,0,.94]]){let Me=u(X,yt,Bt,Ot);Me.scale.setScalar(ae),ct(0,0,0,[[0,0],[24,0],[23,5],[29,29],[24,50],[15,62],[16,69],[20,73],[18,77],[14,77],[11,62],[0,54]],qt,Me);for(let[ke,ye]of[[21,6],[17,71]])Tt(0,ye,0,ke,2,T,Me).rotation.x=Yr;Dt([[18,58,0],[37,61,0],[37,45,0],[24,31,0]],3,g,Me)}let Jt=u(-39,529,4,Ot);s(0,13,0,25,20,26,S,Jt),s(0,27,0,28,28,7,S,Jt);for(let X=0;X<13;X++){let yt=n(18*Math.cos(X*2.4),32+X%3*6,14*Math.sin(X*2.4),13,19,8,X%2?3371082:8492342,Jt);yt.rotation.z=1.6*Math.cos(X*2.4)}for(let X=0;X<7;X++)n(-14-X*5,31-X*X*2,13+X*7,10,13,8,6323764,Jt).rotation.z=-.62;let me=u(4,272,8,Ot);ct(0,0,0,[[0,0],[19,0],[20,5],[42,17],[46,28],[39,26],[33,20],[0,12]],A,me),Tt(0,28,0,45,2,g,me).rotation.x=Yr;for(let X=0;X<6;X++){let yt=2*xi*X/5,Bt=X===5?0:25*Math.cos(yt),ae=X===5?0:23*Math.sin(yt),Me=X===5?49:31;n(Bt,Me,ae,15,12,13,16760084,me).rotation.z=X*.6,n(Bt+7,Me+9,ae,11,4,6,5603645,me).rotation.z=.51}let ve=J("supper",667,204,125,118);for(let X of[1266,1582]){let yt=u(X,0,-129);ct(0,0,0,[[0,0],[24,0],[29,9],[39,56],[45,60],[45,69],[34,69],[0,35]],S,yt);for(let Bt of[-.65,.44])r(1,108,5,132,112,ve,yt).rotation.y=Bt}for(let[X,yt]of[[667,133],[966,120]]){e(X,204,-76,yt,51,43,S);for(let Bt=0;Bt<3;Bt++){let ae=r(X+(Bt-1)*38,247+Bt%2*9,-68+Bt*4,75,61,ve);ae.rotation.z=Bt*.32-.24}}let dn=3367473;Dt([[1312,357,27],[1353,483,29],[1468,528,30],[1577,523,38],[1645,438,31]],3.5,dn);for(let X=0;X<35;X++){let yt=xi*(X+.1)/35,Bt=1486+173*Math.cos(yt),ae=355+183*Math.sin(yt),Me=n(Bt,ae,31,23,11,9,X%2===0?dn:6390577);Me.rotation.z=yt+(X%2?1:-1),X%5===1&&(r(Bt,ae,43,60,53,ve).rotation.z=yt-.7)}return(X,yt,Bt,ae,Me=-99)=>{let{p:ke,s:ye}=X;z.visible=!ye.cloth;let tn=!ye.broadcastDone;fe.visible=tn;let We=134+t.position.z,Qn=(ke.x-759)*(ae.position.z-We)-(ae.position.x-759)*(Zc(ke.y)-We);G.scale.x=Qn>0?-1:1,G.visible=!ye.cloth,G.rotation.y=Math.atan2(ae.position.x-759,ae.position.z-We),G.position.y=Math.sin(yt*2),Lt.visible=!ye.plates&&!ye.set&&!!ke.hello,nt.position.x=ke.crust?744:ke.hello?A_(718,981,ye.reduced?0:Q1(1-(X.t-Bt)*1.8)):981,nt.scale.x=ke.crust?.73:1,At.visible=!!ke.hello;let yi=ye.reduced?0:Math.sin(xi*Q1((X.t-Me)*1.4));Yt.pose(yi,ye.shoe),ht[0].position.x=785+(tn?Math.sin(yt*1.6)*4:0),q.position.y=50-40*(yt*1.2%1)**3,q.visible=!ye.reduced&&yt*1.2%1>.5,Zt.forEach((ti,Bn)=>{let li=(yt*.44+Bn/6)%1;ti.position.set(Math.sin(yt+Bn)*12+(Bn%2?15:-15),72+li*89,8),ti.material.opacity=.44*Math.sin(xi*li)})}}function em(i,t,e,n,s){let{box:r,mat:o,tex:a,plane:c,ball:h,group:u,contact:f,cyl:d,surface:l}=i,p=o(16770247,a("booth",381,507,781,73)),b=o(11396059,a("booth",397,38,774,423)),m=o(15178061,null,{metalness:.18,roughness:.39}),y=16771517,_=16761192,x=4596001,v=2578784,w=(...j)=>o(16777215,a(...j)),M=(...j)=>new be({map:a(...j)});function S(j,H,tt,$,lt,St,...Ut){return c(H,tt,$,lt,St,o(16777215,a(...Ut),{alphaTest:.41,side:_e}),j)}function g(j,H,tt,$,lt,St=0){let[Ut,Y]=[[25,474],[522,486],[1043,486]][St];S(j,H,tt+lt/2,$,lt*Y/505,lt,"lemon",Ut,1,Y,505)}function T(j,H,tt,$,lt,St){let Ut=a(j,H,tt,$,lt);return Ut.wrapS=Ln,Ut.repeat.x=St,Ut}let A=T("stone",636,5,610,612,3),C=o(t?16763827:16772555,A),R=o(t?12975346:16767395,T("booth",t?417:71,t?51:614,t?418:656,t?344:204,12)),D=o(16773591,T("stone",633,634,611,611,65)),O=l(64,256,j=>{let H=j.createLinearGradient(0,0,0,256);for(let[tt,$]of[[0,"#38101aa8"],[.15,"#30151f32"],[.56,"#fff0ca00"],[.89,"#7128232d"],[1,"#240d20a8"]])H.addColorStop(tt,$);j.fillStyle=H,j.fillRect(0,0,64,256)}),U=new be({map:O,transparent:!0,depthWrite:!1}),k=[];for(let j of[e,n,s]){let H=u(j===s?0:j===e?-876:876,0,0,j);k.push(H),r(0,480,-14,3272,960,28,C,H).castShadow=!1,r(0,67,4,3272,134,8,R,H).castShadow=!1,t||(c(0,154,5,3272,50,D,H).castShadow=!1);let tt=t?136:183;for(let[$,lt,St,Ut]of[[10,20,16,x],[22,4,19,m],[tt-5,16,16,p],[tt+4,4,19,_],[614,42,25,p],[588,11,22,m]])r(0,$,St/2,3272,lt,St,Ut,H).castShadow=!1;c(0,362,10,3272,498,U,H)}for(let j of[-1e3,2672])r(j,488,-31,2e3,976,50,C).castShadow=!1,r(j,26,-1,2e3,52,14,p);for(let j of[-48,1720]){r(j,371,8,85,742,41,p),r(j,371,30,56,742,8,b);for(let H of[48,575])r(j,H,20,92,9,45,m)}for(let[j,H]of[[e,717],[e,-688],[n,-717],[n,688],[s,-874],[s,874]]){r(H,327,17,54,654,34,p,j),r(H,337,36,31,590,5,b,j);for(let tt of[44,568])r(H,tt,22,66,14,42,m,j)}function F(j,H,tt,$,lt,St){r(H,tt,10,$+38,lt+38,23,x,j),r(H,tt,20,$+29,lt+29,12,p,j),r(H,tt,26,$+16,lt+16,6,m,j),r(H,tt,29,$+8,lt+8,4,y,j),c(H,tt,32,$,lt,St,j)}let J=new be({transparent:!0,depthWrite:!1,blending:fi,map:l(256,256,j=>{let H=j.createRadialGradient(128,128,8,128,128,127);H.addColorStop(0,"#ffdd8bb2"),H.addColorStop(.33,"#ffb34b5c"),H.addColorStop(1,"#ff873700"),j.fillStyle=H,j.fillRect(0,0,256,256)})});function ot(j,H,tt){let $=u(H,tt,52,j);r(0,8,-39,32,88,14,p,$),r(0,69,-18,8,8,78,x,$),d(0,50,0,9,9,43,m,$),d(0,37,0,6,32,24,m,$),d(0,0,0,25,18,53,new be({color:16770988}),$);for(let lt of[-1,1])r(lt*19,0,13,4,58,5,x,$).rotation.z=-lt*.12;d(0,-29,0,22,12,9,m,$),h(0,-41,0,8,11,8,m,$),c(0,6,-31,321,381,J,$),c(0,0,31,148,148,J,$)}function gt(j,H,tt,$,lt){let St=u(H,0,5,j);f(0,1,59,tt*.85,149,St),r(0,$/2,14,tt,$,27,b,St),c(0,$/2,29,tt-10,$-11,w("atelier",lt,27,387,713),St);for(let Ut of[-1,1])r(Ut*(tt/2-3),$/2,49,18,$,98,p,St),r(Ut*(tt/2-4),$/2,99,5,$,3,m,St);for(let Ut of[0,.205,.342,.58,.74,1])r(0,$*Ut+6,53,tt+22,14,112,p,St),r(0,$*Ut+4,110,tt+22,3,4,_,St);r(0,$+19,54,tt+43,13,121,b,St),S(St,-tt*.22,$-24,119,171,134,"lemon",0,516,507,505)}function ct(j,H,tt,$){let lt=u(H,0,0,j);r(0,368,13,tt+54,374,22,b,lt),c(0,368,25,tt,334,$,lt);for(let St of[-1,1])r(St*(tt/2+10),368,36,26,358,42,p,lt),r(St*(tt/2+1),368,59,6,353,6,_,lt),r(St*tt*.215,368,36,12,339,17,p,lt),r(St*tt*.215,368,45,3,339,4,m,lt),r(St*(tt/2+79),565,43,12,21,29,m,lt),h(St*(tt/2+95),563,69,12,12,12,_,lt);for(let St of[191,545])r(0,St,36,tt+82,18,65,p,lt);r(0,445,34,tt,8,12,p,lt),r(0,194,51,tt+109,16,114,p,lt),r(0,189,107,tt+110,5,7,_,lt),r(0,563,68,tt+186,8,10,m,lt);for(let St of[-1,1]){let Ut=new ne(1,1,28,19),{position:Y,uv:rt}=Ut.attributes;for(let Q=0;Q<Y.count;Q++){let z=rt.getX(Q),Z=1-rt.getY(Q),_t=Math.cos(z*8*Math.PI+Z),mt=Math.sin(Z*2.2);Y.setXYZ(Q,St*(tt*.5+45*mt-18)+(z-.5)*(134-74*mt),558-Z*(373+34*(z-.5)*St)+_t*4,74+9*_t)}Ut.computeVertexNormals(),i.mesh(Ut,0,0,0,o(16771798,a("atelier",St<0?508:1425,75,59,379),{side:_e}),lt),r(St*(tt*.5+27),315,87,67,9,7,m,lt).rotation.z=-St*.16}g(lt,-tt*.32,202,84,115,0),g(lt,tt*.32,202,76,92,2),S(lt,tt*.33,510,61,252,190,"lemon",514,516,490,504)}let Tt=l(1024,584,j=>{let H=j.createLinearGradient(0,0,0,548);H.addColorStop(0,"#ffd78914"),H.addColorStop(.65,"#ffd78350"),H.addColorStop(1,"#ffdfa82d"),j.fillStyle=H,j.transform(1,-.071,.59,1,24,91),j.filter="blur(5px)";for(let tt of[0,205,475])for(let $ of[0,263])j.fillRect(tt,$,tt===205?254:190,$===0?245:202)});function Dt(j,H,tt,$,lt){let St=new be({map:Tt,transparent:!0,depthWrite:!1,blending:fi});return c(j,.66,H,tt,$,St,i.ground).rotation.set(-Math.PI/2,0,lt),St}Dt(952,994,901,483,Math.PI),t||Dt(1309,524,552,526,-Math.PI/2);let ee=Dt(760,475,638,380,0);if(t){F(e,513,428,246,166,w("lens")),ot(e,287,393);let j=u(-12,362,21,e);r(0,0,0,414,282,32,p,j),r(0,0,18,397,265,12,b,j);for(let[$,lt,St,Ut,Y,rt,Q]of[[-65,17,218,146,.08,26,"rooftops"],[105,29,118,79,-.095,28,"stamp"],[71,-61,156,104,.042,30,"proof"]]){let z=u($,lt,rt,j);z.rotation.z=Y,r(0,0,0,St+14,Ut+14,2,y,z),c(0,0,2,St,Ut,w(Q),z),h(0,Ut/2,6,5,5,5,m,z)}gt(e,-444,295,522,1518),F(n,-505,343,275,184,w("card")),ot(n,-280,369),F(n,33,410,311,155,w("afterglow")),F(n,55,211,168,110,w("passage"));let H=u(433,0,91,n);f(0,0,0,252,127,H),S(H,0,199,10,318,405,"workshop",929,0,440,560),g(H,155,2,59,125,0),ct(s,-60,660,M("limonaia")),gt(s,584,321,515,77),ot(s,-563,404);let tt=u(-66,0,75,s);f(0,1,0,510,168,tt),r(0,81,0,700,138,147,b,tt),c(0,82,75,690,139,w("atelier",531,525,920,194),tt);for(let $ of[12,157])r(0,$,0,728,17,167,p,tt);for(let $ of[-1,1])r($*349,82,73,11,140,11,m,tt);S(s,-591,140,163,170,290,"orchard",1010,499,302,510),f(-591,0,165,150,81,s),g(s,-735,0,81,145,2)}else{ot(e,497,425),gt(e,-406,350,536,77);for(let[H,tt,$]of[[-11,393,142],[172,437,113],[310,329,91],[138,288,79]]){d(H,tt,22,$*.49,$*.53,13,v,e).rotation.x=Math.PI/2,d(H,tt,31,$*.44,$*.45,8,y,e).rotation.x=Math.PI/2;let lt=new vn($*.39,44);i.mesh(lt,H,tt,36,w("stone",640,642,601,601),e)}r(120,222,38,453,14,84,p,e),g(e,1,229,59,93,2),g(e,290,229,59,137,1),ct(n,-202,475,M("porto")),ot(n,201,412),F(n,442,372,234,156,w("stamp")),g(n,370,0,82,316,1),f(370,1,92,192,115,n),ct(s,0,677,M("garden"));for(let H of[-1,1])F(s,H*628,377,231,154,w(H<0?"vespers":"proof")),g(s,H*652,0,102,212,H<0?2:0),f(H*652,0,99,166,111,s);let j=u(0,0,212,s);j.scale.setScalar(188),Rf({group:j,own:H=>H,touch:[],map:(H,tt)=>a(H,...tt),contact:(H,tt,$,lt)=>f(188*H,0,212+188*tt,118*$,128*lt,s)},0,0,0)(!1,!1,!1)}return(j,H)=>{ee.opacity=t?H:.76,k[0].position.x=-876-j,k[1].position.x=876+j}}var{PI:Vi}=Math;function nm(i){let{root:t,box:e,ball:n,cyl:s,plane:r,tex:o,mat:a,group:c,round:h,mark:u,contact:f,surface:d}=i,l=a(16760404,null,{metalness:.18,roughness:.36}),p=a(16767928,o("booth",89,623,627,173)),b=a(16773337,o("booth",249,514,776,66)),m=a(3234658),y=14584139,_=a(16768963,o("stone",637,7,603,602)),x=(...Y)=>a(16777215,o(...Y)),v=(...Y)=>a(16777215,o(...Y),{alphaTest:.4,side:_e});function w(Y,rt,Q,z,Z){s(Y,rt+z/2,Q,10,7,z,p,Z);for(let _t of[.09,.83])n(Y,rt+z*_t,Q,12,11,12,y,Z)}e(253,550,-18,506,1100,36,_),e(1124,550,-18,456,1100,36,_),e(701,106,-18,390,212,36,_),e(701,879,-18,390,442,36,_),e(1516,865,-18,328,470,36,_),e(1656,315,-18,32,630,36,_);for(let Y of[697,1001])e(836,Y,10,1672,27,45,b);e(667,24,14,1334,48,28,p);let M=c(701,212,0);u(740,M,717,430,44);let S=new be({map:o("marina")});for(let Y of[-1,0,1])r(703+Y*2124,415,-522,2124,1058,S).scale.x*=Y?-1:1;let g=[];for(let Y of[-1,1]){e(Y*202,223,-20,26,451,116,b,M),e(Y*207,223,42,40,467,18,m,M),e(Y*215,223,52,7,469,4,y,M);let rt=c(Y*187,0,4,M);g.push(rt),e(-Y*93,217,-7,186,434,17,m,rt),r(-Y*93,217,2,186,432,x("shutters",Y<0?151:270,387,114,370),rt);for(let mt=43;mt<402;mt+=26)e(-Y*93,mt,4,139,5,9,2775388,rt).rotation.x=-.33;for(let mt of[68,361])e(-Y*20,mt,9,57,10,11,4729114,rt);n(-Y*171,211,14,6,6,8,l,rt);let Q=20,z=new ne(92,443,Q,12),Z=z.attributes.position;for(let mt=0;mt<Z.count;mt++){let Ct=Z.getX(mt),at=Z.getY(mt);Z.setXYZ(mt,Ct*(.78+.26*Math.sin(at/72))+Y*19*Math.cos(at/73),at+5*Math.sin(Ct/6),11*Math.sin(Ct/4+at/120))}z.computeVertexNormals();let _t=new Ke(z,a(16771798,o("atelier",Y<0?494:1412,73,73,415),{side:_e}));_t.position.set(Y*201,235,76),_t.castShadow=!0,M.add(_t)}e(0,452,38,464,23,79,b,M),e(0,0,14,468,27,144,b,M),e(0,-112,51,419,204,122,m,M),r(0,-106,113,413,181,x("atelier",531,527,913,195),M);for(let Y=0;Y<4;Y++)for(let rt=-1;rt<=1;rt++)n(rt*136,-50-40*Y,116,7,5,7,l,M);e(0,-13,65,447,18,149,b,M),f(695,0,119,355,94);let T=new nr(16768917,0,1060,1.5);T.position.set(666,413,148),t.add(T);let A=c(225,0,0),C=[0,137,242,414,529,669],R=[739,580,484,303,177,30];e(0,334,12,389,668,24,m,A);for(let Y of[-1,1])e(Y*196,334,63,18,668,126,b,A);for(let Y=0;Y<C.length;Y++){let rt=C[Y];if(e(0,rt+6,71,410,12,142,b,A),Y===0)continue;let Q=rt-C[Y-1];r(0,rt-Q/2,35,378,Q,x("atelier",77,R[Y],390,R[Y-1]-R[Y]),A)}for(let Y=0;Y<12;Y++){let rt=59+Y*21%34;e(-170+16*Y,149+rt/2,86,15,rt,72,[11626295,15119228,2446423,10959398][Y%4],A),e(-170+16*Y,156+rt/2,123,14,4,2,l,A)}for(let Y=0;Y<4;Y++){let rt=-100+59*Y,Q=[3237907,11217434,16751887,81e3][Y];s(rt,462,95,20,23,66,Q,A),s(rt,498,95,14,21,10,Q,A),s(rt,508,95,15,16,11,y,A)}let D=c(426,367,149);s(0,0,0,25,20,62,6369062,D),s(0,0,0,26,21,48,new be({color:16762218}),D),s(0,45,0,8,32,26,l,D);for(let Y of[-1,1])s(Y*18,0,16,2,2,58,p,D);let O=new nr(16755526,4700,366,1.43);O.position.set(0,0,48),D.add(O);let U=c(403,503,195);u(470,U,477,460,199),e(0,0,0,440,2,2,15849131,U);let k=Nf(i);for(let Y=0;Y<6;Y++)k.hang(c(-169+Y*67,-3,0,U),Y===2);let F=c(207,0,262);f(0,0,14,355,211,F);for(let Y of[-185,185])for(let rt of[-99,99]){let Q=Y<0?318:192;w(Y,0,rt,Q,F),n(Y,Q,rt,16,21,16,l,F),s(Y,Q-22,rt,14,14,9,y,F)}e(-187,184,0,19,211,184,p,F),e(-176,226,0,8,106,166,l,F),e(-171,226,0,6,96,157,m,F),r(-167,235,0,142,77,x("vespers"),F).rotation.y=Vi/2,e(-187,290,0,29,12,206,b,F);for(let Y of[-82,82])e(-187,182,Y,27,180,7,l,F);e(0,71,0,371,43,211,b,F),h(0,114,0,369,60,210,22,16770233,F),h(-128,164,0,101,53,191,25,16772296,F).rotation.z=-.29;let J=r(-81,193,26,145,107,v("nina",185,503,240,161),F);J.rotation.z=1.21;let ot=c(54,0,0,F),gt=d(768,1344,Y=>{Y.fillStyle="#b2211e",Y.fillRect(0,0,768,1344);for(let rt=0;rt<8;rt++)for(let Q=0;Q<14;Q++){let z=48+96*rt,Z=48+96*Q,_t=(Q+rt)%2,mt=Y.createRadialGradient(z-7,Z-6,5,z,Z,68);if(mt.addColorStop(0,_t?"#ffd087":"#f96c39"),mt.addColorStop(1,_t?"#e48542":"#ae201a"),Y.fillStyle=mt,Y.fillRect(z-47,Z-47,94,94),Y.strokeStyle="#ffedb7",Y.lineWidth=1.8,Y.setLineDash([7,6]),Y.strokeRect(z-43,Z-43,86,86),!_t){Y.fillStyle="#ffedb0";for(let Ct=0;Ct<6;Ct++){let at=Ct*Vi/3+.24;Y.beginPath(),Y.ellipse(z+15*Math.cos(at),Z+15*Math.sin(at),10,5,at,0,2*Vi),Y.fill()}Y.fillStyle="#fca324",Y.beginPath(),Y.arc(z,Z,6,0,Vi*2),Y.fill()}}for(let rt=0;rt<1344;rt++)Y.fillStyle=rt%3?"#ffe2a513":"#52173712",Y.fillRect(0,rt,768,1)}),ct=new ne(1,1,80,122),{position:Tt,uv:Dt}=ct.attributes;for(let Y=0;Y<Tt.count;Y++){let rt=Dt.getX(Y),Q=1-Dt.getY(Y),z=247*(rt-.5),Z=458*(Q-.5),_t=Math.max(0,Math.abs(Z)-85),mt=Math.min(_t/30,Vi/2),Ct=Math.sin(rt*Vi*16)*Math.sin(Q*Vi*28),at=Math.min(Math.abs(Z),85)+30*Math.sin(mt),At=30*(1-Math.cos(mt))+Math.max(0,_t-15*Vi),Yt=14*Math.exp(-((z+50)**2+Z**2)/5900);Tt.setXYZ(Y,z,178+Yt-At+1.6*Ct,Math.sign(Z)*at+Math.sin(mt)*(Ct+Math.cos(z/7)*2.5))}ct.computeVertexNormals(),i.mesh(ct,0,0,0,a(16773846,gt,{side:_e}),ot),h(-104,170,0,46,50,200,21,16769460,ot),h(0,154,0,242,39,198,16,13849897,ot);for(let Y of[-120,120]){let rt=r(0,77,Y,251,70,v("details",18,44,683,198),ot);Y<0&&(rt.rotation.y=Vi)}for(let Y of[-103,103])h(4,52,Y,388,13,9,3,y,F);let ee=c(316,248,157);u(270,ee,316,266,174),ee.rotation.y=.14,ee.rotation.x=-.13,e(0,0,0,128,99,13,p,ee),e(0,0,7,118,89,4,l,ee),r(0,0,10,109,78,x("ferry"),ee),e(316,193,108,129,13,135,b);for(let Y of[269,363])w(Y,0,158,189,t);let j=c(972,0,189);u(1e3,j,968,243,247),f(0,0,10,249,154,j);for(let Y of[-127,127])for(let rt of[-72,72])w(Y,0,rt,159,j);e(0,133,0,273,43,152,p,j),r(0,133,77,264,40,x("workshop",263,350,281,51),j),e(0,161,0,312,19,195,b,j),r(0,171,0,178,129,x("rooftops"),j).rotation.x=-Vi/2;let H=r(9,250,7,128,158,v("props",1200,510,270,328),j),tt=e(89,175,26,74,5,5,16166695,j);tt.rotation.y=-1.35,s(118,198,-44,19,16,55,m,j);for(let Y=0;Y<6;Y++)s(119+(Y-3)*4,245,-43,2,2,89,Y%2?y:l,j).rotation.z=(Y-3)*.14;e(995,486,8,132,134,17,b),r(995,486,18,114,112,x("atelier",1652,302,91,87)),e(995,355,47,196,19,102,b);for(let Y of[941,1002,1058]){let rt=Y===941?23:Y===1002?31:17;n(Y,365+rt,48,22,rt,21,16768963),s(Y,372+rt*2,48,15,10,18,m),s(Y,381+rt*2,48,16,16,3,l),s(Y,368+rt,48,22,22,7,1463158)}let $=c(1221,0,100);u(1226,$,1226,324,202),e(0,253,0,217,474,176,m,$),r(0,253,89,211,464,x("doorway",540,360,446,657),$);for(let Y of[-100,100]){let rt=c(Math.sign(Y)*109,247,0,$);rt.rotation.y=Math.sign(Y)*Vi/2,e(0,0,0,158,401,4,1591113,rt);for(let Q of[-1,1])e(Q*71,0,4,6,380,4,11896135,rt),e(0,Q*187,4,148,6,4,11896135,rt),e(0,Q*93,3,122,163,7,3694686,rt);e(Y,249,94,12,448,18,b,$);for(let Q of[-54,54])n(Y,19,Q,16,21,16,p,$)}for(let Y of[37,472,494])e(0,Y,1,242,16,205,b,$);for(let Y of[-11,11])n(Y,228,105,8,8,11,l,$);f(0,0,42,196,195,$);let lt=c(1496,0,0);u(1486,lt,1496,249,13),e(0,325,-421,326,922,36,_,lt),e(0,147,-395,171,124,24,p,lt),r(0,147,-382,153,109,x("vespers"),lt);for(let Y of[-1,1])e(154*Y,254,-207,21,769,415,_,lt),e(145*Y,317,22,24,634,78,b,lt),e(145*Y,311,65,13,606,10,y,lt);e(0,625,14,339,47,102,b,lt),e(0,645,15,355,17,121,y,lt);for(let Y=0;Y<9;Y++){let rt=-23*Y,Q=-20-Y*42;e(0,rt-14,Q,287,28,44,b,lt),s(113,rt+63,Q,5,6,129,p,lt),n(113,rt+127,Q,8,8,8,l,lt)}e(113,47,-164,14,14,399,y,lt).rotation.x=-.5,e(0,0,9,286,7,57,b,lt);let St=new nr(16756051,6400,611,1.38);St.position.set(0,160,-220),lt.add(St);let Ut=d(720,432,Y=>{Y.fillStyle="#94301e",Y.fillRect(0,0,720,432);for(let[rt,Q,z]of[[7,"#ffb854",3],[17,"#502134",10],[28,"#ffdc92",6],[58,"#ec8a42",3],[66,"#ffbe5b",5]])Y.strokeStyle=Q,Y.lineWidth=z,Y.strokeRect(rt,rt,720-rt*2,432-rt*2);for(let rt=45;rt<708;rt+=30)for(let Q=45;Q<406;Q+=31){Y.save(),Y.translate(rt,Q),Y.rotate(Vi/4);let z=rt<70||rt>650||Q<70||Q>362;Y.fillStyle=z?"#ffdd91":"#ae4928",Y.fillRect(-7,-7,14,14),Y.restore()}for(let rt of[164,360,556]){Y.save(),Y.translate(rt,216),Y.rotate(Math.PI/4);for(let[Q,z]of[[130,"#f4b351"],[123,"#4d2530"],[113,"#ffdb83"],[105,"#225a59"],[87,"#fbb461"],[76,"#a42b23"]])Y.fillStyle=z,Y.fillRect(-Q/2,-Q/2,Q,Q);Y.fillStyle="#ffeab4";for(let Q=0;Q<8;Q++)Y.rotate(Math.PI/4),Y.beginPath(),Y.ellipse(20,0,12,4,0,0,Math.PI*2),Y.fill();Y.restore()}for(let rt=0;rt<432;rt++)Y.fillStyle=rt%3?"#ffe2a50c":"#52173728",Y.fillRect(0,rt,720,1)});return r(579,.35,605,651,389,a(16771794,Ut),i.ground).rotation.x=-Vi/2,(Y,rt,Q,z,Z,_t)=>{g[0].rotation.y=Z*1.97,g[1].rotation.y=-Z*1.97,T.intensity=Z*44e3,U.visible=!Y.s.down,k.pose(0,!Y.p.kick||Y.s.shoe),H.visible=!Y.p.pipGone,H.rotation.y=Math.atan2(z.position.x-981,z.position.z-t.position.z-196),tt.visible=!Y.s.pencil,J.visible=_t>=.58}}var{sin:C_,cos:R_,PI:ya}=Math,{clamp:im,lerp:xa,smoothstep:P_}=Ti,Jc=1672,$c=941,I_=new Pe,L_=new ne,D_=new Ve(1,20,12);function Hd(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),n);let s=new Dn(n);return s.colorSpace=en,s.anisotropy=4,s}function N_(i){let t=new Map,e=[];function n(o,a,c,h,u){let f=[o,a,c,h,u].join("/");if(!t.has(f)){let l=function(){let p=i.art(o);if(!p)return!1;if(d.dispose(),h){let b=d.image;b.width=h,b.height=u,b.getContext("2d").drawImage(p,a,c,h,u,0,0,h,u)}else d.image=p;return d.needsUpdate=!0,!0},d=Hd(1,1,()=>{});l()||e.push(l),t.set(f,d)}return t.get(f)}function s(){for(let o=e.length-1;o>=0;o--)e[o]()&&e.splice(o,1)}let r=oa((o,a)=>n(o,...a));return{tex:n,load:s,nina:r}}function U_({tex:i}){let t=new qe,e=new qe,n=new Map,s=new Map,r=(_=16777215,x=null,v={})=>new no({color:_,map:x,roughness:.83,...v});function o(_,x,v,w,M){return x.position.set(v,w,M),(_||t).add(x),x}function a(_,x,v,w,M,S){typeof M=="number"&&(s.has(M)||s.set(M,r(M)),M=s.get(M));let g=o(S,new Ke(_,M),x,v,w);return g.castShadow=g.receiveShadow=!M.transparent&&!M.isMeshBasicMaterial,g}function c(_,x,v,w){return o(w,new qe,_,x,v)}function h(_,x,v,w,M,S,g,T,A){let C=a(_,x,v,w,T,A);return C.scale.set(M,S,g),C}let u=(_,x,v,w,M,S,g,T)=>h(I_,_,x,v,w,M,S,g,T),f=(_,x,v,w,M,S,g,T,A)=>a(new po(w,M,S,3,g),_,x,v,T,A),d=(_,x,v,w,M,S,g,T)=>h(D_,_,x,v,w,M,S,g,T),l=(_,x,v,w,M,S,g)=>h(L_,_,x,v,w,M,1,S,g),p=(_,x,v,w,M,S,g,T)=>a(new jt(w,M,S,24),_,x,v,g,T),b=new be({map:Hd(128,128,_=>{let x=_.createRadialGradient(64,64,2,64,64,64);x.addColorStop(0,"#230e22ac"),x.addColorStop(.55,"#2b102c81"),x.addColorStop(1,"#30092200"),_.fillStyle=x,_.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1});function m(_,x,v,w,M,S){let g=l(_,x+1,v,2*w,2*M,b,S);return g.rotation.x=-ya/2,g}function y(_,x,v,w,M){return x.userData.spot=_,v!==void 0&&n.set(_,new W(v,w,M)),x}return{root:t,ground:e,group:c,tex:i,mat:r,box:u,round:f,ball:d,cyl:p,plane:l,mesh:a,contact:m,mark:y,spots:n,surface:Hd}}function F_(i,t){let e=U_(i),{root:n,ground:s,group:r,tex:o,box:a,plane:c,mat:h,contact:u,spots:f}=e,d=new Di;d.background=new re(16767917),d.add(n,s);let l=new Si(16769201,2.25);l.target.position.set(836,150,170),l.position.set(128,1110,885),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-1160,right:1160,top:920,bottom:-920,near:10,far:3200}),l.shadow.bias=-28e-5,l.shadow.normalBias=.95,l.shadow.radius=3;let p=new Bi(16773613,16755604,1.83);d.add(l,l.target,p);let b=o("pavers");b.wrapS=b.wrapT=bi,b.repeat.set(4,4);let m=a(836,-12,800,3200,24,3200,h(15588038,b),s);m.castShadow=!1;let y=(t?nm:tm)(e);function _(k,F,J,ot){let gt=new qe;return d.add(gt),gt.rotation.y=J,{panel:gt,x:k,z:F,clearance:ot,nx:C_(J),nz:R_(J)}}let x=_(-96,760,ya/2,202),v=_(1768,760,-ya/2,202),w=_(836,1490,ya,335),M=[{panel:n,x:0,z:0,nx:0,nz:1,clearance:392},x,v,w],S=em(e,t,x.panel,v.panel,w.panel),g=r(0,0,0,s),T=u(0,0,0,115,55,g),A=r(0,0,0,g);A.scale.setScalar(172);let C=c(0,0,0,1,1,new be({alphaTest:.36,side:_e}),A);C.castShadow=!0;let R=ya/2,D=0;function O(k,F,J,ot,gt,ct,Tt,Dt,ee){i.load();let{p:j}=k,H=!t||!!j.awake,tt=Zc(j.y),$=ot.getWorldDirection(new W),lt=Math.max(0,477-tt)*P_(Math.abs($.x),.44,.91);for(let{panel:Y,x:rt,z:Q,nx:z,nz:Z,clearance:_t}of M){let mt=(ot.position.x-rt)*z+(ot.position.z-Q)*Z,Ct=Math.max(Y===n?lt:0,_t-mt);Y.position.set(rt-z*Ct,0,Q-Z*Ct),Y.visible=$.x*z+$.z*Z<.55}S(n.position.z,ct),g.visible=H&&Tt<.58;let St=j.x-g.position.x,Ut=tt-g.position.z;gt?(R=Math.atan2(St,-Ut),D+=Math.hypot(St,Ut)/A.scale.x):!t&&!k.s.cloth&&(k.busy||Math.abs(j.x-761)<93)?R=Math.atan2(759-j.x,tt-134):j.y<680&&(R=0),g.position.set(j.x,0,tt),T.rotation.z=ee,i.nina(C,{x:0,z:0,heading:R,distance:D,walking:gt},0,ee),C.material.color.setHex(t&&!j.open?15058626:16774894),T.scale.x=gt?213:170,l.intensity=t?1.18+ct*1.25:2.15,p.intensity=t?1.46+ct*.58:1.91,y(k,F,J,ot,t?ct:Dt,Tt)}function U(k,F){let J=f.get(k)?.clone().add(n.position).project(F);if(J&&Math.abs(J.z)<=1)return J}return{scene:d,marker:U,pose:O,shell:n}}function sm(){let i=document.createElement("canvas"),t=i.getContext("webgl2",{antialias:!0,alpha:!1});if(!t)return null;let e=new Fs({canvas:i,context:t});e.setSize(Jc,$c,!1),e.shadowMap.enabled=!0,e.shadowMap.type=Oi;let n=new an(33,Jc/$c,5,5500),s=[],r=new ir,o=new Mi(new W(0,1,0),0),a,c;function h(f,d,l){if(!a)return null;if(r.setFromCamera(new It(f*2/Jc-1,1-d*2/$c),n),a.shell.visible)for(let b of l){let m=a.marker(b[0],n);if(m&&Math.hypot((m.x+1)*Jc/2-f,(1-m.y)*$c/2-d)<26)return{item:b}}if(a.shell.visible)for(let b of r.intersectObject(a.shell)){let m=b.object,y;for(;m&&m.visible;)y??=m.userData.spot,m=m.parent;if(m)continue;let _=l.find(([x])=>x===y);if(_)return{item:_}}let p=r.ray.intersectPlane(o,new W);return p?{x:im(p.x,75,1580),y:im(682+(p.z-400)/5,682,784)}:null}function u(f,d,l,p,b,m,y,_,x,v){if(t.isContextLost())return!1;c??=N_(f),a=s[+d]??=F_(c,d);let{p:w,c:M}=f,S=_*_*(3-2*_),g=j1(w.x,Zc(w.y),b);if(n.position.set(xa(g.x,490,S),xa(g.y,384,S),xa(g.z,893,S)),n.lookAt(xa(g.aimX,200,S),xa(g.aimY,188,S),xa(g.aimZ,273,S)),n.updateMatrixWorld(),a.pose(f,l,x,n,m,y,_,v,b),e.render(a.scene,n),M.drawImage(i,0,0),a.shell.visible&&!w.view&&!f.busy&&(!d||w.awake))for(let[T]of p){if(Math.abs(w.x-T)>=110&&!f.keys.has("shift"))continue;let A=a.marker(T,n);if(A)for(let[C,R]of[[12,"#421c27"],[8,"#fff1c9"],[4,"#bd5817"]])M.fillStyle=R,M.beginPath(),M.arc((A.x+1)*Jc/2,(1-A.y)*$c/2,C,0,2*ya),M.fill()}return!0}return{pick:h,draw:u}}var ns=Math.PI,B_=ns*2,Uf=Ti.clamp;function O_(i,t,e,n,s){let r=new Fs({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),o=new Di,a=new an(51,1672/941,.065,280);r.setSize(1536,864,!1),r.shadowMap.enabled=!0,r.shadowMap.type=Oi,o.fog=new Xa(10403812,.0108),o.background=new re(5749503);let c=new Si(16772557,2.45);c.position.set(25,24,10),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-24,right:24,top:24,bottom:-24,far:94}),c.shadow.mapSize.set(2048,2048),c.shadow.normalBias=.023,c.shadow.bias=-31e-5;let h=new Bi(16776191,16365210,1.68);o.add(c,h,c.target);let u=new qe;o.add(u);let f=new qe;o.add(f);let d=707,l=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296,p=G=>G[Math.floor(l()*G.length)],b={block:new Pe,globe:new Ve(.5,14,10),tube:new jt(.5,.5,1,16),cone:new ii(.5,1,16),leaf:new eo(.5,1),ring:new oe(.45,.05,8,24)},m=new mn;m.moveTo(-.5,0),m.lineTo(0,1),m.lineTo(.5,0),m.closePath(),b.roof=new Nn(m,{depth:1,bevelEnabled:!1});let y=new Map,_=new Map,x=(G,nt=0,ht=0,Rt=0)=>{let Xt=new qe;return G.add(Xt),Xt.position.set(nt,ht,Rt),Xt},v=new En;function w(G,nt,ht,Rt,Xt,q,Lt,xt,Ft,Ot=0,Et=0,qt=0){let Jt=nt===f;y.has(ht)||y.set(ht,new no({color:ht,roughness:.87}));let me=Jt?v:new Ke(b[G],y.get(ht));if(me.position.set(Rt,Xt,q),me.rotation.set(Ot,Et,qt),me.scale.set(Lt,xt,Ft),Jt){let ve=G+ht;_.has(ve)||_.set(ve,{type:G,color:ht,items:[]}),me.updateMatrix(),_.get(ve).items.push(me.matrix.clone())}else nt.add(me),me.castShadow=me.receiveShadow=!0;return me}let M=(...G)=>w("block",...G),S=(...G)=>w("globe",...G),g=(...G)=>w("tube",...G),T=(...G)=>w("cone",...G),A=(...G)=>w("leaf",...G),C=(...G)=>w("ring",...G),R=16770734,D=1204069,O=12203300,U=7484958,k=14981678,F=2504251,J=16775128,ot=new Ke(new Ve(184,64,32),new bn({side:Jn,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;
      float hash(vec2 x){return fract(sin(dot(x,vec2(42.13,133.3)))*43758.5);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      void main(){vec3 v=normalize(dir);float y=max(.0,v.y);
      vec3 col=mix(vec3(1.,.88,.77),vec3(.14,.58,.97),smoothstep(-.12,.24,y));
      vec2 p=v.xz/(y+.07)*1.6;
      float a=.6*noise(p)+.28*noise(2.4*p)+.12*noise(p*5.5);
      col=mix(col,vec3(1.,.975,.925),smoothstep(.53,.71,a)*smoothstep(.01,.15,y));
      gl_FragColor=vec4(col,1.);}`}));o.add(ot);let gt=new Ke(new ne(350,350),new bn({uniforms:{t:{value:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform float t;varying vec3 p;
    void main(){vec3 v=p-cameraPosition;float d=length(v);float q=sin(3.1*p.x+2.*sin(p.z*1.7)+t)*sin(14.*p.z+3.*sin(p.x*1.63)-t*1.7);
    float r=sin(p.z*4.+p.x*1.4+.48*t);
    vec3 blue=mix(vec3(.045,.72,.73),vec3(.045,.38,.74),smoothstep(7.,50.,d)+.12*r);
    blue+=.08*q+smoothstep(.83,1.,q)*vec3(1.,.91,.68);
    blue=mix(blue,vec3(.96,.87,.73),smoothstep(58.,183.,d)*.88);gl_FragColor=vec4(blue,1.);}`}));gt.rotation.x=-ns/2,gt.position.y=-6.3,o.add(gt);function ct(G,nt,ht,Rt){g(f,U,G,nt+Rt*.13,ht,.16,Rt*.26,.16);for(let Xt=0;Xt<3;Xt++)A(f,[1790272,3170874,4748597][Xt],G+Xt*.07,nt+Rt*(.54+Xt*.08),ht,Rt*(.18-Xt*.02),Rt*.8,Rt*.19)}function Tt(G,nt,ht,Rt=1){for(let Xt=0;Xt<21;Xt++){let q=l()*B_,Lt=Rt*l()*.45,xt=l()*.32*Rt+.1;A(f,p([2186034,6329394,4550958]),G+Math.sin(q)*Lt,nt+xt*.4,ht+Math.cos(q)*Lt,.27*Rt,xt,.27*Rt),A(f,p([12982596,16728695,16760362,J]),G+Math.sin(q)*Lt,nt+xt,ht+Math.cos(q)*Lt,.145*Rt,.145*Rt,.145*Rt)}}function Dt(G,nt,ht,Rt,Xt,q,Lt=!1){let xt=p([16764035,16756836,16617565,16768920,16772542,15965556]);M(f,xt,G,nt+Xt/2,ht,Rt,Xt,q),w("roof",f,xt,G-Rt/2,nt+Xt,ht,q,q*.234,Rt,0,ns/2);for(let Ft of[-1,1]){if(M(f,O,G,nt+Xt+.23*q/2,ht+Ft*q*.25,Rt+.32,.22,q*.61,Ft*.44),Lt)for(let Ot=-Rt/2;Ot<Rt/2;Ot+=.21)g(f,13984054,G+Ot,nt+Xt+.23*q/2+.1,ht+Ft*q*.25,.145,q*.61,.145,ns/2+Ft*.44);for(let Ot=1;Ot<=Math.min(3,Math.floor(Xt/2.2));Ot++){let Et=nt+Xt+1-Ot*2.25,qt=G+Ft*Rt*.5;M(f,R,qt,Et,ht,.15,1.38,.91),M(f,F,qt+Ft*.08,Et,ht,.09,1.21,.72);for(let Jt of[-1,1])M(f,D,qt+Ft*.09,Et,ht+Jt*.53,.07,1.19,.32)}for(let Ot=0;Ot<(Lt?3:2);Ot++){let Et=G+Rt*(Ot/(Lt?3:2)-(Lt?.333:.25)),qt=ht+Ft*(q/2+.03);for(let Jt=1;Jt<=Math.min(3,Math.floor(Xt/2.2));Jt++){let me=nt+Xt+1-Jt*2.25;M(f,R,Et,me,qt,.91,1.38,.14),M(f,F,Et,me,qt+Ft*.09,.72,1.21,.09);for(let ve of[-1,1])M(f,D,Et+ve*.53,me,qt+Ft*.11,.32,1.19,.07);Lt&&(M(f,R,Et,me,qt+Ft*.15,.04,1.16,.05),M(f,R,Et,me+.11,qt+Ft*.15,.78,.04,.05),M(f,U,Et,me-.62,qt+Ft*.26,.94,.22,.35),Tt(Et,me-.55,qt+Ft*.25,.84))}}}}for(let G=0;G<49;G++){let nt=G*2.4,ht=76+25*l(),Rt=6+l()*18;A(f,4548249,Math.cos(nt)*ht,-6,Math.sin(nt)*ht,30+l()*27,Rt,25)}for(let G=0;G<20;G++){let nt=-27+l()*17,ht=-27-l()*16;A(f,13273184,nt,-6,ht,10,5+l()*5,10),nt<-16&&(Dt(nt,-4,ht,3,4+l()*4,3),ct(nt+1.6,-3,ht,6))}let ee=-9,j=-36;g(f,R,ee,-3.2,j,5,6,5);for(let G=0;G<5;G++)g(f,G%2?O:J,ee,.66+G*1.36,j,2.55-G*.18,1.38,2.55-G*.18);g(f,U,ee,6.8,j,2.74,.31,2.74),g(f,16768867,ee,7.46,j,1.43,1.1,1.43);for(let G=0;G<8;G++)g(f,F,ee+.75*Math.sin(G*ns/4),7.47,j+.75*Math.cos(G*ns/4),.07,1.2,.07);T(f,O,ee,8.49,j,2.44,1.16,2.44),S(f,k,ee,9.12,j,.3,.38,.3);for(let G=0;G<11;G++){let nt=-7+l()*51,ht=-14-l()*45;S(f,U,nt,-6.22,ht,3.6,.65,1.15),g(f,U,nt,-4.67,ht,.055,3.45,.055),T(f,G%4===0?16225612:J,nt+.45,-4.75,ht,1,2.6,.2,0,0,.28),T(f,R,nt-.46,-5.1,ht,1.12,1.98,.18,0,0,-.42)}for(let G=0;G<4;G++)for(let nt=0;nt<9;nt++){let ht=-36+nt*4.55,Rt=-13+G*6.05;ht>-9||(Dt(ht,-6.4,Rt,4.24,(G>0?4+1.95*G:2.8)+1.4*l(),4.32),ct(ht-2,-5,Rt+.6,9))}for(let G=0;G<7;G++)Dt(-14+G*6,-1,9+l(),5.94,6+l()*4,5,!0);for(let G=0;G<8;G++)Dt(16+G*4,-6.4,-10-l()*7,4,4+G*.28+3*l(),4.5);for(let G=0;G<18;G++){let nt=9+3.55*G,ht=-53+Math.sin(G*.48)*2.4,Rt=2.4+3*l();A(f,11827020,nt,-6,ht,8,Rt,10),Dt(nt,-6+Rt*.37,ht,3.37,3+l()*3,3.5),G%3===0&&ct(nt+1.55,-5,ht+1.8,6.4),G>2&&G<14&&Dt(nt-2,-5,ht-5,3.6,6+l()*4,3.8)}M(f,R,31.5,3,-57,2.3,13,2.3),M(f,J,31.5,9.5,-57,2.65,.35,2.65),M(f,F,31.5,8.2,-55.84,1.08,1.72,.085),T(f,O,31.5,11,-57,3.4,3,3.4),S(f,k,31.5,12.6,-57,.44,.55,.44);let H=Array.from({length:6},()=>{let G=x(u);return{gull:G,wings:[-1,1].map(nt=>{let ht=x(G);return S(ht,J,nt*.51,0,0,1.1,.074,.24),S(ht,J,nt*1.2,-.06,0,.5,.055,.17,0,0,-nt*.27),ht})}}),tt=44.4,$=t?tt:0,lt=t?26*.305:0;function St(G,nt){M(f,14459760,G-1,nt-5,0,14,9.91,10.5);for(let ht=0;ht<15;ht++)for(let Rt=0;Rt<20;Rt++)M(f,p([14847073,15111266,15637349,15773308]),G-7.65+Rt*.7,nt-.048,-4.9+ht*.7,.684,.095,.684);for(let ht=0;ht<15;ht++){let Rt=G-8+ht;g(f,R,Rt,nt+.5,-5,.22,1,.22),S(f,R,Rt,nt+.43,-5,.39,.51,.39),ht%7===0&&(M(f,R,Rt,nt+.7,-5,.5,1.4,.55),S(f,R,Rt,nt+1.62,-5,.46,.46,.46))}M(f,R,G-1,nt+1.02,-5,14.2,.22,.46);for(let ht of[-7,5])for(let Rt of[-4.35,4.28]){g(f,D,G+ht,nt+2.1,Rt,.21,4.2,.21);for(let Xt of[.17,3.75,4.1])g(f,k,G+ht,nt+Xt,Rt,.34,.16,.34);M(f,D,G+ht,nt+4.23,0,.34,.29,9.15)}for(let ht=0;ht<10;ht++)M(f,U,G-1,nt+4.38,ht-4.5,12.6,.22,.18);for(let ht=0;ht<76;ht++){let Rt=l()*12.5-7.25,Xt=-4.47+l()*.7,q=l()*.72;A(f,4682027,G+Rt,nt+3.97+q,Xt,1.1,.84,1.4),ht%4===0&&S(f,16761113,G+Rt,nt+3.46+q,Xt,.28,.4,.28),ht%3===0&&Tt(G+Rt,nt+3.5+q,Xt+.45,1)}for(let ht of[-6.35,4.35,2.95,-4.98]){let Rt=-4.25+l()*.5;g(f,12076838,G+ht,nt+.38,Rt,.74,.8,.74),g(f,15961418,G+ht,nt+.72,Rt,.88,.2,.88),Tt(G+ht,nt+.8,Rt,1.55)}for(let ht of[-7.35,5.36])ct(G+ht,nt,-2.96,5.3),ct(G+ht,nt,3.62,4.9);M(f,D,G-5.8,nt+1.63,-2.1,.15,3.26,.15),M(f,D,G-5.5,nt+3.12,-2.1,.99,.15,.15),g(f,k,G-5.14,nt+2.74,-2.1,.15,.77,.15),T(f,k,G-5.14,nt+2.2,-2.1,.8,.88,.8),g(f,k,G-5.14,nt+1.83,-2.1,.9,.12,.9),S(f,U,G-5.14,nt+1.71,-2.1,.19,.2,.19)}St(0,0),St(tt,26*.305);let Ut=Math.atan(.305);for(let G of[-1.13,1.13])M(f,F,21,13*.305-.7,G,34,.2,.15,0,0,Ut);for(let G=0;G<43;G++)M(f,U,5+G*.75,(G*.75-3)*.305-.87,0,.22,.23,3.1,0,0,Ut);let Y=x(u,t?34:8,lt,0);M(Y,U,0,-.14,0,4.8,.3,3.4),M(Y,O,0,3.01,0,5.12,.31,3.75),M(Y,R,0,2.77,0,4.84,.25,3.48),g(Y,k,0,3.43,0,.53,.55,.53),S(Y,R,0,3.8,0,.44,.58,.44);for(let G of[-1,1]){M(Y,O,0,.52,G*1.6,4.8,1.04,.18);for(let nt=0;nt<=4;nt++)M(Y,R,-2.34+nt*1.17,1.86,G*1.6,.13,1.69,.16);M(Y,k,0,1.05,G*1.6,4.9,.1,.29);for(let nt of[-1,1])M(Y,O,G*2.33,.53,nt*1.18,.15,1.03,.94),M(Y,R,G*2.33,1.37,nt*.77,.17,2.71,.16),g(Y,k,G*2.46,.51,nt*1.17,.4,.11,.4,0,0,ns/2);M(Y,U,0,.45,G*1.22,4.45,.12,.53)}for(let{type:G,color:nt,items:ht}of _.values()){let Rt=new Is(b[G],y.get(nt),ht.length);ht.forEach((Xt,q)=>Rt.setMatrixAt(q,Xt)),Rt.castShadow=Rt.receiveShadow=!0,f.add(Rt)}_.clear();let rt=x(u,$,lt+.011,1),Q=x(rt),z=x(Q,0,1.38,0),Z=new Ke(new vn(1,32),new be({color:4397358,transparent:!0,opacity:.24,depthWrite:!1}));Z.rotation.x=-ns/2,Z.scale.set(.32,.23,1),Z.position.set(0,-.006,.015),rt.add(Z);let _t=16101252,mt=4596258,Ct=14101789,at=[],At=[];S(Q,J,0,.92,0,.48,.56,.38),g(Q,D,0,.81,0,.5,.44,.4),T(Q,D,0,.846,0,.72,.64,.61),S(Q,D,0,.65,0,.622,.26,.51);for(let G of[-1,1]){let nt=x(Q,G*.139,.615,0);g(nt,_t,0,-.24,0,.133,.48,.133),g(nt,J,0,-.416,0,.15,.187,.15),S(nt,U,0,-.525,.042,.18,.18,.293),at.push(nt);let ht=x(Q,.25*G,1,0);S(ht,J,0,-.084,0,.177,.224,.185),g(ht,_t,0,-.26,0,.114,.27,.114),S(ht,_t,0,-.394,0,.132,.154,.127),At.push(ht),S(z,_t,G*.345,-.02,0,.12,.165,.12),S(z,F,G*.129,-.033,.307,.071,.106,.031),S(z,J,G*.129+.012,-.006,.325,.026,.03,.012),S(z,15958632,G*.2,-.105,.251,.117,.059,.03,0,G*.7)}S(z,_t,0,0,0,.714,.668,.68),S(z,_t,0,-.078,.338,.062,.058,.052);for(let G of[-1,1])S(z,U,G*.023,-.144,.306,.058,.013,.013,0,0,G*.27);S(z,mt,0,.11,-.072,.825,.704,.772),S(z,5910056,-.154,.23,.208,.536,.218,.251,.26,-.1,.3);for(let G=0;G<13;G++){let nt=-2.2+G*4.4/12;S(z,G%3===0?5711910:mt,Math.sin(nt)*.31,-.008,-.305*Math.cos(nt),.229,.64,.19,-.15,0,-.17*Math.sin(nt))}g(Q,Ct,0,1.125,0,.496,.121,.452);let Yt=[0,1].map(G=>{let nt=x(Q,.1*G,1.11,-.19);return S(nt,Ct,0,-.02,-.34,.145,.069,.76),nt});M(Q,14516761,.221,.685,-.17,.322,.264,.174,0,.24,-.12),M(Q,U,.225,.735,-.173,.33,.018,.2,0,.24,-.12),M(Q,U,.04,.938,-.194,.045,.61,.031,0,0,.647),M(Q,k,.225,.714,-.28,.079,.086,.032),rt.rotation.y=ns;let V=t?.35:.04,Kt=.19,Wt=null,P=0,E=0,K=-1,it=!1,ut=!1,Gt=new Set(["arrowleft","arrowright","arrowup","arrowdown","a","d","w","s","q","e"]),Zt=new W,bt=document.getElementById("lookHint"),wt=matchMedia("(prefers-reduced-motion: reduce)").matches,kt="WASD to walk \xB7 Q/E or drag to turn";i.onpointerdown=G=>{i.setPointerCapture(G.pointerId),Wt=[G.clientX,G.clientY]},i.onpointermove=G=>{Wt&&(V-=(G.clientX-Wt[0])*5/i.clientWidth,Kt=Uf(Kt+(G.clientY-Wt[1])*3/i.clientHeight,-.09,.76),Wt=[G.clientX,G.clientY])},i.onlostpointercapture=()=>{Wt=null};let fe={key:G=>Gt.has(G),get riding(){return K>=0},ride(){K=0,V=0,Kt=.19,rt.visible=!1},update(G,nt){if(ut)return;P+=G,gt.material.uniforms.t.value=wt?0:P,H.forEach(({gull:Lt,wings:xt},Ft)=>{let Ot=Ft*.36+(wt?0:P*.103);Lt.position.set(14+29*Math.sin(Ot),4+Ft*.71+Math.sin(Ot*4),-32+7*Math.cos(Ot+Ft)),Lt.rotation.y=Math.atan2(7*Math.sin(Ot+Ft),29*Math.cos(Ot)),xt.forEach((Et,qt)=>Et.rotation.z=(qt?1:-1)*(.24+.25*Math.cos(Ot*38)))});let ht=(Lt,xt)=>Number(nt.has(Lt))-Number(nt.has(xt));V+=ht("q","e")*G*1.85;let Rt=rt.position,Xt=Math.cos(V),q=Math.sin(V);if(K<0){let Lt=ht("d","a")+ht("arrowright","arrowleft"),xt=ht("s","w")+ht("arrowdown","arrowup"),Ft=Math.max(1,Math.hypot(Lt,xt)),Ot=(Xt*Lt+q*xt)/Ft,Et=(Xt*xt-q*Lt)/Ft,qt=Uf(Rt.x+G*Ot*3.65,$-6.96,$+4.8),Jt=Uf(Rt.z+G*Et*3.65,-3.17,4.34),me=Math.hypot(qt-Rt.x,Jt-Rt.z);if(me>1e-4){let ae=Math.atan2(Ot,Et)-rt.rotation.y;rt.rotation.y+=Math.atan2(Math.sin(ae),Math.cos(ae))*Math.min(1,G*15);let Me=Math.floor(E/ns);E+=me*4.16,Math.floor(E/ns)!==Me&&n(),Rt.set(qt,lt+.011,Jt)}let ve=me>1e-4?1:0;for(let ae=0;ae<2;ae++)at[ae].rotation.x=ve*Math.sin(E+ae*ns)*.55,At[ae].rotation.x=-at[ae].rotation.x*.77,Yt[ae].rotation.x=-.32+.14*ae+.19*ve+(wt?0:.092*Math.sin(P*4+ae)),Yt[ae].rotation.y=.43-.21*ae+(wt?0:.13*Math.sin(P*3));Q.position.y=Math.abs(Math.sin(E))*.055*ve+(wt?0:.009*Math.sin(P*2.6));let dn=Math.hypot(qt-$+5.14,Jt+2.1)<1.35;dn!==it&&(dn&&s(),bt.textContent=dn?"The bell carries all the way across Mirella Bay.":kt,it=dn);let X=Math.cos(Kt),yt=5.15;!t&&q>.01&&(yt=Math.min(yt,($+5.25-qt)/(X*q))),t&&q<-.01&&(yt=Math.min(yt,($-7.74-qt)/(X*q))),Kt>.1&&(yt=Math.min(yt,2.57/Math.sin(Kt))),Xt>.01&&(yt=Math.min(yt,(5.8-Jt)/(X*Xt))),yt=Math.max(yt,.39);let Bt=1.16+Math.max(0,2.2-yt)*.22;Zt.set(qt,Rt.y+Bt,Jt),a.position.set(qt+q*X*yt,Rt.y+Bt+Math.sin(Kt)*yt,Jt+Xt*X*yt),rt.visible=yt>1.1}else{K+=G;let Lt=Uf(K/7,0,1),xt=Lt*Lt*(3-2*Lt),Ft=(t?1-xt:xt)*26;if(Y.position.set(8+Ft,Ft*.305,0),a.position.set(Y.position.x+.585,Y.position.y+1.86,.02),Zt.set(a.position.x-q,a.position.y-Math.sin(Kt),a.position.z-Xt),Lt===1){e();return}}a.lookAt(Zt),ot.position.copy(a.position),c.position.set(a.position.x+25,24+lt,10),c.target.position.set(a.position.x,lt,0),r.render(o,a)},stop(){ut=!0;for(let G of Object.values(b))G.dispose();for(let G of y.values())G.dispose();for(let G of[ot,gt])G.geometry.dispose(),G.material.dispose();f.children.forEach(G=>G.dispose()),Z.geometry.dispose(),Z.material.dispose(),c.dispose(),r.dispose(),r.forceContextLoss()}};return fe.update(0,new Set),fe}return xm(z_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
