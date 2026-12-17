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
var Platform=(()=>{var zf=Object.defineProperty;var lm=Object.getOwnPropertyDescriptor;var hm=Object.getOwnPropertyNames;var fm=Object.prototype.hasOwnProperty;var qd=(n,t)=>{for(var e in t)zf(n,e,{get:t[e],enumerable:!0})},um=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of hm(t))!fm.call(n,s)&&s!==e&&zf(n,s,{get:()=>t[s],enumerable:!(i=lm(t,s))||i.enumerable});return n};var dm=n=>um(zf({},"__esModule",{value:!0}),n);var L_={};qd(L_,{create:()=>I_,interior:()=>tm,loadArt:()=>Bd,loggia:()=>u1,musician:()=>Cf,streets:()=>Td,town:()=>$1,view:()=>Rf});var E0=0,Tu=1,C0=2;var Fi=1,R0=2,Qo=3,Ri=0,jn=1,we=2,Is=0,js=1,Wi=2,Au=3,Eu=4,P0=5;var Ar=100,I0=101,L0=102,D0=103,N0=104,U0=200,F0=201,B0=202,O0=203,Al=204,El=205,z0=206,k0=207,G0=208,V0=209,H0=210,W0=211,X0=212,Y0=213,q0=214,Cl=0,Rl=1,Pl=2,jr=3,Il=4,Ll=5,Dl=6,Nl=7,hc=0,Z0=1,J0=2,hs=0,Cu=1,Ru=2,Pu=3,Iu=4,Lu=5,Du=6,Nu=7;var Uu=300,Lr=301,no=302,ah=303,ch=304,fc=306,vi=1e3,ws=1001,Yn=1002,qn=1003,$0=1004;var uc=1005;var Gn=1006,lh=1007;var Dr=1008;var bi=1009,Fu=1010,Bu=1011,ta=1012,hh=1013,fs=1014,Xi=1015,Ls=1016,fh=1017,uh=1018,ea=1020,Ou=35902,zu=35899,ku=1021,Gu=1022,Yi=1023,Es=1026,Nr=1027,dh=1028,ph=1029,Ur=1030,mh=1031;var gh=1033,dc=33776,pc=33777,mc=33778,gc=33779,xh=35840,yh=35841,_h=35842,vh=35843,Mh=36196,bh=37492,Sh=37496,wh=37488,Th=37489,xc=37490,Ah=37491,Eh=37808,Ch=37809,Rh=37810,Ph=37811,Ih=37812,Lh=37813,Dh=37814,Nh=37815,Uh=37816,Fh=37817,Bh=37818,Oh=37819,zh=37820,kh=37821,Gh=36492,Vh=36494,Hh=36495,Wh=36283,Xh=36284,yc=36285,Yh=36286;var Fa=2300,Ul=2301,Tl=2302,uu=2303,du=2400,pu=2401,mu=2402;var K0=3200;var na=0,j0=1,ir="",en="srgb",Ba="srgb-linear",Oa="linear",qe="srgb";var $r=7680;var gu=519,Q0=512,tp=513,ep=514,qh=515,np=516,ip=517,Zh=518,sp=519,Fl=35044;var Vu="300 es",os=2e3,Oo=2001;function pm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function mm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rp(){let n=za("canvas");return n.style.display="block",n}var Zd={},zo=null;function ka(...n){let t="THREE."+n.shift();zo?zo("log",t,...n):console.log(t,...n)}function op(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function _e(...n){n=op(n);let t="THREE."+n.shift();if(zo)zo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ye(...n){n=op(n);let t="THREE."+n.shift();if(zo)zo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Kr(...n){let t=n.join(" ");t in Zd||(Zd[t]=!0,_e(...n))}function ap(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var cp={[Cl]:Rl,[Pl]:Dl,[Il]:Nl,[jr]:Ll,[Rl]:Cl,[Dl]:Pl,[Nl]:Il,[Ll]:jr},Cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jd=1234567,La=Math.PI/180,ko=180/Math.PI;function As(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]+"-"+ni[t&255]+ni[t>>8&255]+"-"+ni[t>>16&15|64]+ni[t>>24&255]+"-"+ni[e&63|128]+ni[e>>8&255]+"-"+ni[e>>16&255]+ni[e>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function Ne(n,t,e){return Math.max(t,Math.min(e,n))}function Hu(n,t){return(n%t+t)%t}function gm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function xm(n,t,e){return n!==t?(e-n)/(t-n):0}function Da(n,t,e){return(1-e)*n+e*t}function ym(n,t,e,i){return Da(n,t,1-Math.exp(-e*i))}function _m(n,t=1){return t-Math.abs(Hu(n,t*2)-t)}function vm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Mm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function bm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Sm(n,t){return n+Math.random()*(t-n)}function wm(n){return n*(.5-Math.random())}function Tm(n){n!==void 0&&(Jd=n);let t=Jd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Am(n){return n*La}function Em(n){return n*ko}function Cm(n){return(n&n-1)===0&&n!==0}function Rm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Pm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Im(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+i)/2),u=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),l=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*f,c*d,a*h);break;case"YZY":n.set(c*d,a*u,c*f,a*h);break;case"ZXZ":n.set(c*f,c*d,a*u,a*h);break;case"XZX":n.set(a*u,c*p,c*l,a*h);break;case"YXY":n.set(c*l,a*u,c*p,a*h);break;case"ZYZ":n.set(c*p,c*l,a*u,a*h);break;default:_e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Si={DEG2RAD:La,RAD2DEG:ko,generateUUID:As,clamp:Ne,euclideanModulo:Hu,mapLinear:gm,inverseLerp:xm,lerp:Da,damp:ym,pingpong:_m,smoothstep:vm,smootherstep:Mm,randInt:bm,randFloat:Sm,randFloatSpread:wm,seededRandom:Tm,degToRad:Am,radToDeg:Em,isPowerOfTwo:Cm,ceilPowerOfTwo:Rm,floorPowerOfTwo:Pm,setQuaternionFromProperEuler:Im,normalize:Je,denormalize:rs},Et=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],h=i[s+1],u=i[s+2],f=i[s+3],d=r[o+0],l=r[o+1],p=r[o+2],S=r[o+3];if(f!==S||c!==d||h!==l||u!==p){let m=c*d+h*l+u*p+f*S;m<0&&(d=-d,l=-l,p=-p,S=-S,m=-m);let x=1-a;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);x=Math.sin(x*_)/y,a=Math.sin(a*_)/y,c=c*x+d*a,h=h*x+l*a,u=u*x+p*a,f=f*x+S*a}else{c=c*x+d*a,h=h*x+l*a,u=u*x+p*a,f=f*x+S*a;let _=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=_,h*=_,u*=_,f*=_}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o],d=r[o+1],l=r[o+2],p=r[o+3];return t[e]=a*p+u*f+c*l-h*d,t[e+1]=c*p+u*d+h*f-a*l,t[e+2]=h*p+u*l+a*d-c*f,t[e+3]=u*p-a*f-c*d-h*l,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(i/2),u=a(s/2),f=a(r/2),d=c(i/2),l=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*u*f+h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f-d*l*p;break;case"YXZ":this._x=d*u*f+h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f+d*l*p;break;case"ZXY":this._x=d*u*f-h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f-d*l*p;break;case"ZYX":this._x=d*u*f-h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f+d*l*p;break;case"YZX":this._x=d*u*f+h*l*p,this._y=h*l*f+d*u*p,this._z=h*u*p-d*l*f,this._w=h*u*f-d*l*p;break;case"XZY":this._x=d*u*f-h*l*p,this._y=h*l*f-d*u*p,this._z=h*u*p+d*l*f,this._w=h*u*f+d*l*p;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],u=e[6],f=e[10],d=i+a+f;if(d>0){let l=.5/Math.sqrt(d+1);this._w=.25/l,this._x=(u-c)*l,this._y=(r-h)*l,this._z=(o-s)*l}else if(i>a&&i>f){let l=2*Math.sqrt(1+i-a-f);this._w=(u-c)/l,this._x=.25*l,this._y=(s+o)/l,this._z=(r+h)/l}else if(a>f){let l=2*Math.sqrt(1+a-i-f);this._w=(r-h)/l,this._x=(s+o)/l,this._y=.25*l,this._z=(c+u)/l}else{let l=2*Math.sqrt(1+f-i-a);this._w=(o-s)/l,this._x=(r+h)/l,this._y=(c+u)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,u=e._w;return this._x=i*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-i*h,this._z=r*u+o*h+i*c-s*a,this._w=o*u-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let h=Math.acos(a),u=Math.sin(h);c=Math.sin(c*h)/u,e=Math.sin(e*h)/u,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($d.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*h+o*f-a*u,this.y=i+c*u+a*h-r*f,this.z=s+c*f+r*u-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return kf.copy(this).projectOnVector(t),this.sub(kf)}reflect(t){return this.sub(kf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kf=new V,$d=new Hi,Se=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h)}set(t,e,i,s,r,o,a,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],u=i[4],f=i[7],d=i[2],l=i[5],p=i[8],S=s[0],m=s[3],x=s[6],_=s[1],y=s[4],v=s[7],w=s[2],M=s[5],b=s[8];return r[0]=o*S+a*_+c*w,r[3]=o*m+a*y+c*M,r[6]=o*x+a*v+c*b,r[1]=h*S+u*_+f*w,r[4]=h*m+u*y+f*M,r[7]=h*x+u*v+f*b,r[2]=d*S+l*_+p*w,r[5]=d*m+l*y+p*M,r[8]=d*x+l*v+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8];return e*o*u-e*a*h-i*r*u+i*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=u*o-a*h,d=a*c-u*r,l=h*r-o*c,p=e*f+i*d+s*l;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/p;return t[0]=f*S,t[1]=(s*h-u*i)*S,t[2]=(a*i-s*o)*S,t[3]=d*S,t[4]=(u*e-s*c)*S,t[5]=(s*r-a*e)*S,t[6]=l*S,t[7]=(i*c-h*e)*S,t[8]=(o*e-i*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return Kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gf.makeScale(t,e)),this}rotate(t){return Kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gf.makeRotation(-t)),this}translate(t,e){return Kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gf=new Se,Kd=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jd=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lm(){let n={enabled:!0,workingColorSpace:Ba,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qe&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qe&&(s.r=Bo(s.r),s.g=Bo(s.g),s.b=Bo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ir?Oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Kr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Kr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ba]:{primaries:t,whitePoint:i,transfer:Oa,toXYZ:Kd,fromXYZ:jd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:i,transfer:qe,toXYZ:Kd,fromXYZ:jd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}var Oe=Lm();function Ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vo,Bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vo===void 0&&(vo=za("canvas")),vo.width=t.width,vo.height=t.height;let s=vo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=vo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=za("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ks(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ks(e[i]/255)*255):e[i]=Ks(e[i]);return{data:e,width:t.width,height:t.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dm=0,Go=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=As(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vf(s[o].image)):r.push(Vf(s[o]))}else r=Vf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Vf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}var Nm=0,Hf=new V,Vn=class n extends Cs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ws,s=ws,r=Gn,o=Dr,a=Yi,c=bi,h=n.DEFAULT_ANISOTROPY,u=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=As(),this.name="",this.source=new Go(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Hf).x}get height(){return this.source.getSize(Hf).y}get depth(){return this.source.getSize(Hf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){_e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vi:t.x=t.x-Math.floor(t.x);break;case ws:t.x=t.x<0?0:1;break;case Yn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vi:t.y=t.y-Math.floor(t.y);break;case ws:t.y=t.y<0?0:1;break;case Yn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Uu;Vn.DEFAULT_ANISOTROPY=1;var sn=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,h=c[0],u=c[4],f=c[8],d=c[1],l=c[5],p=c[9],S=c[2],m=c[6],x=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-S)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+S)<.1&&Math.abs(p+m)<.1&&Math.abs(h+l+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,v=(l+1)/2,w=(x+1)/2,M=(u+d)/4,b=(f+S)/4,g=(p+m)/4;return y>v&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=b/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=g/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=b/r,s=g/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-S)*(f-S)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-S)/_,this.z=(d-u)/_,this.w=Math.acos((h+l+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends Cs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Vn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Go(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ga=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ce=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,h,u,f,d,l,p,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h,u,f,d,l,p,S,m)}set(t,e,i,s,r,o,a,c,h,u,f,d,l,p,S,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=h,x[6]=u,x[10]=f,x[14]=d,x[3]=l,x[7]=p,x[11]=S,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Mo.setFromMatrixColumn(t,0).length(),r=1/Mo.setFromMatrixColumn(t,1).length(),o=1/Mo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,l=o*f,p=a*u,S=a*f;e[0]=c*u,e[4]=-c*f,e[8]=h,e[1]=l+p*h,e[5]=d-S*h,e[9]=-a*c,e[2]=S-d*h,e[6]=p+l*h,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,l=c*f,p=h*u,S=h*f;e[0]=d+S*a,e[4]=p*a-l,e[8]=o*h,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=l*a-p,e[6]=S+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,l=c*f,p=h*u,S=h*f;e[0]=d-S*a,e[4]=-o*f,e[8]=p+l*a,e[1]=l+p*a,e[5]=o*u,e[9]=S-d*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,l=o*f,p=a*u,S=a*f;e[0]=c*u,e[4]=p*h-l,e[8]=d*h+S,e[1]=c*f,e[5]=S*h+d,e[9]=l*h-p,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,l=o*h,p=a*c,S=a*h;e[0]=c*u,e[4]=S-d*f,e[8]=p*f+l,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-h*u,e[6]=l*f+p,e[10]=d-S*f}else if(t.order==="XZY"){let d=o*c,l=o*h,p=a*c,S=a*h;e[0]=c*u,e[4]=-f,e[8]=h*u,e[1]=d*f+S,e[5]=o*u,e[9]=l*f-p,e[2]=p*f-l,e[6]=a*u,e[10]=S*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Um,t,Fm)}lookAt(t,e,i){let s=this.elements;return Ei.subVectors(t,e),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),vr.crossVectors(i,Ei),vr.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),vr.crossVectors(i,Ei)),vr.normalize(),Qc.crossVectors(Ei,vr),s[0]=vr.x,s[4]=Qc.x,s[8]=Ei.x,s[1]=vr.y,s[5]=Qc.y,s[9]=Ei.y,s[2]=vr.z,s[6]=Qc.z,s[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],u=i[1],f=i[5],d=i[9],l=i[13],p=i[2],S=i[6],m=i[10],x=i[14],_=i[3],y=i[7],v=i[11],w=i[15],M=s[0],b=s[4],g=s[8],T=s[12],A=s[1],C=s[5],R=s[9],D=s[13],F=s[2],U=s[6],k=s[10],O=s[14],q=s[3],at=s[7],ut=s[11],nt=s[15];return r[0]=o*M+a*A+c*F+h*q,r[4]=o*b+a*C+c*U+h*at,r[8]=o*g+a*R+c*k+h*ut,r[12]=o*T+a*D+c*O+h*nt,r[1]=u*M+f*A+d*F+l*q,r[5]=u*b+f*C+d*U+l*at,r[9]=u*g+f*R+d*k+l*ut,r[13]=u*T+f*D+d*O+l*nt,r[2]=p*M+S*A+m*F+x*q,r[6]=p*b+S*C+m*U+x*at,r[10]=p*g+S*R+m*k+x*ut,r[14]=p*T+S*D+m*O+x*nt,r[3]=_*M+y*A+v*F+w*q,r[7]=_*b+y*C+v*U+w*at,r[11]=_*g+y*R+v*k+w*ut,r[15]=_*T+y*D+v*O+w*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],u=t[2],f=t[6],d=t[10],l=t[14],p=t[3],S=t[7],m=t[11],x=t[15],_=c*l-h*d,y=a*l-h*f,v=a*d-c*f,w=o*l-h*u,M=o*d-c*u,b=o*f-a*u;return e*(S*_-m*y+x*v)-i*(p*_-m*w+x*M)+s*(p*y-S*w+x*b)-r*(p*v-S*M+m*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],h=t[6],u=t[10];return e*(o*u-a*h)-i*(r*u-a*c)+s*(r*h-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],u=t[8],f=t[9],d=t[10],l=t[11],p=t[12],S=t[13],m=t[14],x=t[15],_=e*a-i*o,y=e*c-s*o,v=e*h-r*o,w=i*c-s*a,M=i*h-r*a,b=s*h-r*c,g=u*S-f*p,T=u*m-d*p,A=u*x-l*p,C=f*m-d*S,R=f*x-l*S,D=d*x-l*m,F=_*D-y*R+v*C+w*A-M*T+b*g;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/F;return t[0]=(a*D-c*R+h*C)*U,t[1]=(s*R-i*D-r*C)*U,t[2]=(S*b-m*M+x*w)*U,t[3]=(d*M-f*b-l*w)*U,t[4]=(c*A-o*D-h*T)*U,t[5]=(e*D-s*A+r*T)*U,t[6]=(m*v-p*b-x*y)*U,t[7]=(u*b-d*v+l*y)*U,t[8]=(o*R-a*A+h*g)*U,t[9]=(i*A-e*R-r*g)*U,t[10]=(p*M-S*v+x*_)*U,t[11]=(f*v-u*M-l*_)*U,t[12]=(a*T-o*C-c*g)*U,t[13]=(e*C-i*T+s*g)*U,t[14]=(S*y-p*w-m*_)*U,t[15]=(u*w-f*y+d*_)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,h=r*o,u=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+i,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,u=o+o,f=a+a,d=r*h,l=r*u,p=r*f,S=o*u,m=o*f,x=a*f,_=c*h,y=c*u,v=c*f,w=i.x,M=i.y,b=i.z;return s[0]=(1-(S+x))*w,s[1]=(l+v)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(l-v)*M,s[5]=(1-(d+x))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+y)*b,s[9]=(m-_)*b,s[10]=(1-(d+S))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Mo.set(s[0],s[1],s[2]).length(),a=Mo.set(s[4],s[5],s[6]).length(),c=Mo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ns.copy(this);let h=1/o,u=1/a,f=1/c;return ns.elements[0]*=h,ns.elements[1]*=h,ns.elements[2]*=h,ns.elements[4]*=u,ns.elements[5]*=u,ns.elements[6]*=u,ns.elements[8]*=f,ns.elements[9]*=f,ns.elements[10]*=f,e.setFromRotationMatrix(ns),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=os,c=!1){let h=this.elements,u=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),l=(i+s)/(i-s),p,S;if(c)p=r/(o-r),S=o*r/(o-r);else if(a===os)p=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Oo)p=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=f,h[9]=l,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=os,c=!1){let h=this.elements,u=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),l=-(i+s)/(i-s),p,S;if(c)p=1/(o-r),S=o/(o-r);else if(a===os)p=-2/(o-r),S=-(o+r)/(o-r);else if(a===Oo)p=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=f,h[9]=0,h[13]=l,h[2]=0,h[6]=0,h[10]=p,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Mo=new V,ns=new Ce,Um=new V(0,0,0),Fm=new V(1,1,1),vr=new V,Qc=new V,Ei=new V,Qd=new Ce,t0=new Hi,as=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],f=s[2],d=s[6],l=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,l),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,l),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,l),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,l));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,l),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return t0.setFromEuler(this),this.setFromQuaternion(t0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bm=0,e0=new V,bo=new Hi,Xs=new Ce,tl=new V,ba=new V,Om=new V,zm=new Hi,n0=new V(1,0,0),i0=new V(0,1,0),s0=new V(0,0,1),r0={type:"added"},km={type:"removed"},So={type:"childadded",child:null},Wf={type:"childremoved",child:null},En=class n extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new as,i=new Hi,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Se}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bo.setFromAxisAngle(t,e),this.quaternion.multiply(bo),this}rotateOnWorldAxis(t,e){return bo.setFromAxisAngle(t,e),this.quaternion.premultiply(bo),this}rotateX(t){return this.rotateOnAxis(n0,t)}rotateY(t){return this.rotateOnAxis(i0,t)}rotateZ(t){return this.rotateOnAxis(s0,t)}translateOnAxis(t,e){return e0.copy(t).applyQuaternion(this.quaternion),this.position.add(e0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(n0,t)}translateY(t){return this.translateOnAxis(i0,t)}translateZ(t){return this.translateOnAxis(s0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?tl.copy(t):tl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xs.lookAt(ba,tl,this.up):Xs.lookAt(tl,ba,this.up),this.quaternion.setFromRotationMatrix(Xs),s&&(Xs.extractRotation(s.matrixWorld),bo.setFromRotationMatrix(Xs),this.quaternion.premultiply(bo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(r0),So.child=t,this.dispatchEvent(So),So.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(km),Wf.child=t,this.dispatchEvent(Wf),Wf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(r0),So.child=t,this.dispatchEvent(So),So.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,t,Om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,zm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),l=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),l.length>0&&(i.animations=l),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};En.DEFAULT_UP=new V(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gm={type:"move"},Ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,i),x=this._getHandJoint(h,S);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),l=.02,p=.005;h.inputState.pinching&&d>l+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=l-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $e;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},el={h:0,s:0,l:0};function Xf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Oe.workingColorSpace){if(t=Hu(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Xf(o,r,t+1/3),this.g=Xf(o,r,t),this.b=Xf(o,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function i(r){r!==void 0&&parseFloat(r)<1&&_e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:_e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);_e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let i=lp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):_e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}copyLinearToSRGB(t){return this.r=Bo(t.r),this.g=Bo(t.g),this.b=Bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Oe.workingToColorSpace(ii.copy(this),t),Math.round(Ne(ii.r*255,0,255))*65536+Math.round(Ne(ii.g*255,0,255))*256+Math.round(Ne(ii.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(ii.copy(this),e);let i=ii.r,s=ii.g,r=ii.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let f=o-a;switch(h=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(ii.copy(this),e),t.r=ii.r,t.g=ii.g,t.b=ii.b,t}getStyle(t=en){Oe.workingToColorSpace(ii.copy(this),t);let e=ii.r,i=ii.g,s=ii.b;return t!==en?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Mr),this.setHSL(Mr.h+t,Mr.s+e,Mr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mr),t.getHSL(el);let i=Da(Mr.h,el.h,e),s=Da(Mr.s,el.s,e),r=Da(Mr.l,el.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new re;re.NAMES=lp;var Va=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ha=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ii=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},is=new V,Ys=new V,Yf=new V,qs=new V,wo=new V,To=new V,o0=new V,qf=new V,Zf=new V,Jf=new V,$f=new sn,Kf=new sn,jf=new sn,$s=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),is.subVectors(t,e),s.cross(is);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){is.subVectors(s,e),Ys.subVectors(i,e),Yf.subVectors(t,e);let o=is.dot(is),a=is.dot(Ys),c=is.dot(Yf),h=Ys.dot(Ys),u=Ys.dot(Yf),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,l=(h*c-a*u)*d,p=(o*u-a*c)*d;return r.set(1-l-p,p,l)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qs)===null?!1:qs.x>=0&&qs.y>=0&&qs.x+qs.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,qs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qs.x),c.addScaledVector(o,qs.y),c.addScaledVector(a,qs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return $f.setScalar(0),Kf.setScalar(0),jf.setScalar(0),$f.fromBufferAttribute(t,e),Kf.fromBufferAttribute(t,i),jf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($f,r.x),o.addScaledVector(Kf,r.y),o.addScaledVector(jf,r.z),o}static isFrontFacing(t,e,i,s){return is.subVectors(i,e),Ys.subVectors(t,e),is.cross(Ys).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return is.subVectors(this.c,this.b),Ys.subVectors(this.a,this.b),is.cross(Ys).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;wo.subVectors(s,i),To.subVectors(r,i),qf.subVectors(t,i);let c=wo.dot(qf),h=To.dot(qf);if(c<=0&&h<=0)return e.copy(i);Zf.subVectors(t,s);let u=wo.dot(Zf),f=To.dot(Zf);if(u>=0&&f<=u)return e.copy(s);let d=c*f-u*h;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(wo,o);Jf.subVectors(t,r);let l=wo.dot(Jf),p=To.dot(Jf);if(p>=0&&l<=p)return e.copy(r);let S=l*h-c*p;if(S<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(i).addScaledVector(To,a);let m=u*p-l*f;if(m<=0&&f-u>=0&&l-p>=0)return o0.subVectors(r,s),a=(f-u)/(f-u+(l-p)),e.copy(s).addScaledVector(o0,a);let x=1/(m+S+d);return o=S*x,a=d*x,e.copy(i).addScaledVector(wo,o).addScaledVector(To,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rs=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ss.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ss.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ss.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ss):ss.fromBufferAttribute(r,o),ss.applyMatrix4(t.matrixWorld),this.expandByPoint(ss);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nl.copy(i.boundingBox)),nl.applyMatrix4(t.matrixWorld),this.union(nl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ss),ss.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sa),il.subVectors(this.max,Sa),Ao.subVectors(t.a,Sa),Eo.subVectors(t.b,Sa),Co.subVectors(t.c,Sa),br.subVectors(Eo,Ao),Sr.subVectors(Co,Eo),Yr.subVectors(Ao,Co);let e=[0,-br.z,br.y,0,-Sr.z,Sr.y,0,-Yr.z,Yr.y,br.z,0,-br.x,Sr.z,0,-Sr.x,Yr.z,0,-Yr.x,-br.y,br.x,0,-Sr.y,Sr.x,0,-Yr.y,Yr.x,0];return!Qf(e,Ao,Eo,Co,il)||(e=[1,0,0,0,1,0,0,0,1],!Qf(e,Ao,Eo,Co,il))?!1:(sl.crossVectors(br,Sr),e=[sl.x,sl.y,sl.z],Qf(e,Ao,Eo,Co,il))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ss).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ss).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zs=[new V,new V,new V,new V,new V,new V,new V,new V],ss=new V,nl=new Rs,Ao=new V,Eo=new V,Co=new V,br=new V,Sr=new V,Yr=new V,Sa=new V,il=new V,sl=new V,qr=new V;function Qf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){qr.fromArray(n,r);let a=s.x*Math.abs(qr.x)+s.y*Math.abs(qr.y)+s.z*Math.abs(qr.z),c=t.dot(qr),h=e.dot(qr),u=i.dot(qr);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var Ln=new V,rl=new Et,Vm=0,An=class extends Cs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fl,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)rl.fromBufferAttribute(this,e),rl.applyMatrix3(t),this.setXY(e,rl.x,rl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix3(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=rs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fl&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}};var Wa=class extends An{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xa=class extends An{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ae=class extends An{constructor(t,e,i){super(new Float32Array(t),e,i)}},Hm=new Rs,wa=new V,tu=new V,Er=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Hm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wa.subVectors(t,this.center);let e=wa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(wa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wa.copy(t.center).add(tu)),this.expandByPoint(wa.copy(t.center).sub(tu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wm=0,Vi=new Ce,eu=new En,Ro=new V,Ci=new Rs,Ta=new Rs,Xn=new V,cn=class n extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pm(t)?Xa:Wa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,i){return Vi.makeTranslation(t,e,i),this.applyMatrix4(Vi),this}scale(t,e,i){return Vi.makeScale(t,e,i),this.applyMatrix4(Vi),this}lookAt(t){return eu.lookAt(t),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ae(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Xn.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Xn),Xn.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Xn)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ta.setFromBufferAttribute(a),this.morphTargetsRelative?(Xn.addVectors(Ci.min,Ta.min),Ci.expandByPoint(Xn),Xn.addVectors(Ci.max,Ta.max),Ci.expandByPoint(Xn)):(Ci.expandByPoint(Ta.min),Ci.expandByPoint(Ta.max))}Ci.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Xn.fromBufferAttribute(a,h),c&&(Ro.fromBufferAttribute(t,h),Xn.add(Ro)),s=Math.max(s,i.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new An(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let g=0;g<i.count;g++)a[g]=new V,c[g]=new V;let h=new V,u=new V,f=new V,d=new Et,l=new Et,p=new Et,S=new V,m=new V;function x(g,T,A){h.fromBufferAttribute(i,g),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,A),d.fromBufferAttribute(r,g),l.fromBufferAttribute(r,T),p.fromBufferAttribute(r,A),u.sub(h),f.sub(h),l.sub(d),p.sub(d);let C=1/(l.x*p.y-p.x*l.y);isFinite(C)&&(S.copy(u).multiplyScalar(p.y).addScaledVector(f,-l.y).multiplyScalar(C),m.copy(f).multiplyScalar(l.x).addScaledVector(u,-p.x).multiplyScalar(C),a[g].add(S),a[T].add(S),a[A].add(S),c[g].add(m),c[T].add(m),c[A].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let g=0,T=_.length;g<T;++g){let A=_[g],C=A.start,R=A.count;for(let D=C,F=C+R;D<F;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new V,v=new V,w=new V,M=new V;function b(g){w.fromBufferAttribute(s,g),M.copy(w);let T=a[g];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),v.crossVectors(M,T);let C=v.dot(c[g])<0?-1:1;o.setXYZW(g,y.x,y.y,y.z,C)}for(let g=0,T=_.length;g<T;++g){let A=_[g],C=A.start,R=A.count;for(let D=C,F=C+R;D<F;D+=3)b(t.getX(D+0)),b(t.getX(D+1)),b(t.getX(D+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,l=i.count;d<l;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,h=new V,u=new V,f=new V;if(t)for(let d=0,l=t.count;d<l;d+=3){let p=t.getX(d+0),S=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,m),a.add(u),c.add(u),h.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,l=e.count;d<l;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(a,c){let h=a.array,u=a.itemSize,f=a.normalized,d=new h.constructor(c.length*u),l=0,p=0;for(let S=0,m=c.length;S<m;S++){a.isInterleavedBufferAttribute?l=c[S]*a.data.stride+a.offset:l=c[S]*u;for(let x=0;x<u;x++)d[p++]=h[l++]}return new An(d,u,f)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,f=h.length;u<f;u++){let d=h[u],l=t(d,i);c.push(l)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,d=h.length;f<d;f++){let l=h[f];u.push(l.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,l=f.length;d<l;d++)u.push(f[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,u=o.length;h<u;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ya=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=As()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=As()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=As()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hi=new V,Wo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=rs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Je(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=rs(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=rs(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=rs(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=rs(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xm=0,cs=class extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=As(),this.name="",this.type="Material",this.blending=js,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=El,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){_e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Al&&(i.blendSrc=this.blendSrc),this.blendDst!==El&&(i.blendDst=this.blendDst),this.blendEquation!==Ar&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==jr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Et().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qs=class extends cs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Po,Aa=new V,Io=new V,Lo=new V,Do=new Et,Ea=new Et,hp=new Ce,ol=new V,Ca=new V,al=new V,a0=new Et,nu=new Et,c0=new Et,Cr=class extends En{constructor(t=new Qs){if(super(),this.isSprite=!0,this.type="Sprite",Po===void 0){Po=new cn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ya(e,5);Po.setIndex([0,1,2,0,2,3]),Po.setAttribute("position",new Wo(i,3,0,!1)),Po.setAttribute("uv",new Wo(i,2,3,!1))}this.geometry=Po,this.material=t,this.center=new Et(.5,.5),this.count=1}raycast(t,e){t.camera===null&&ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Io.setFromMatrixScale(this.matrixWorld),hp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Lo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Io.multiplyScalar(-Lo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;cl(ol.set(-.5,-.5,0),Lo,o,Io,s,r),cl(Ca.set(.5,-.5,0),Lo,o,Io,s,r),cl(al.set(.5,.5,0),Lo,o,Io,s,r),a0.set(0,0),nu.set(1,0),c0.set(1,1);let a=t.ray.intersectTriangle(ol,Ca,al,!1,Aa);if(a===null&&(cl(Ca.set(-.5,.5,0),Lo,o,Io,s,r),nu.set(0,1),a=t.ray.intersectTriangle(ol,al,Ca,!1,Aa),a===null))return;let c=t.ray.origin.distanceTo(Aa);c<t.near||c>t.far||e.push({distance:c,point:Aa.clone(),uv:$s.getInterpolation(Aa,ol,Ca,al,a0,nu,c0,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function cl(n,t,e,i,s,r){Do.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ea.x=r*Do.x-s*Do.y,Ea.y=s*Do.x+r*Do.y):Ea.copy(Do),n.copy(t),n.x+=Ea.x,n.y+=Ea.y,n.applyMatrix4(hp)}var Js=new V,iu=new V,ll=new V,wr=new V,su=new V,hl=new V,ru=new V,qa=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Js)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Js.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Js.copy(this.origin).addScaledVector(this.direction,e),Js.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){iu.copy(t).add(e).multiplyScalar(.5),ll.copy(e).sub(t).normalize(),wr.copy(this.origin).sub(iu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ll),a=wr.dot(this.direction),c=-wr.dot(ll),h=wr.lengthSq(),u=Math.abs(1-o*o),f,d,l,p;if(u>0)if(f=o*c-a,d=o*a-c,p=r*u,f>=0)if(d>=-p)if(d<=p){let S=1/u;f*=S,d*=S,l=f*(f+o*d+2*a)+d*(o*f+d+2*c)+h}else d=r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;else d=-r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),l=-f*f+d*(d+2*c)+h):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),l=d*(d+2*c)+h):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),l=-f*f+d*(d+2*c)+h);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),l=-f*f+d*(d+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(iu).addScaledVector(ll,d),l}intersectSphere(t,e){Js.subVectors(t.center,this.origin);let i=Js.dot(this.direction),s=Js.dot(Js)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Js)!==null}intersectTriangle(t,e,i,s,r){su.subVectors(e,t),hl.subVectors(i,t),ru.crossVectors(su,hl);let o=this.direction.dot(ru),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wr.subVectors(this.origin,t);let c=a*this.direction.dot(hl.crossVectors(wr,hl));if(c<0)return null;let h=a*this.direction.dot(su.cross(wr));if(h<0||c+h>o)return null;let u=-a*wr.dot(ru);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},l0=new Ce,Zr=new qa,fl=new Er,h0=new V,ul=new V,dl=new V,pl=new V,ou=new V,ml=new V,f0=new V,gl=new V,Ke=class extends En{constructor(t=new cn,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ml.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],f=r[c];u!==0&&(ou.fromBufferAttribute(f,t),o?ml.addScaledVector(ou,u):ml.addScaledVector(ou.sub(e),u))}e.add(ml)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fl.copy(i.boundingSphere),fl.applyMatrix4(r),Zr.copy(t.ray).recast(t.near),!(fl.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(fl,h0)===null||Zr.origin.distanceToSquared(h0)>(t.far-t.near)**2))&&(l0.copy(r).invert(),Zr.copy(t.ray).applyMatrix4(l0),!(i.boundingBox!==null&&Zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,l=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,S=d.length;p<S;p++){let m=d[p],x=o[m.materialIndex],_=Math.max(m.start,l.start),y=Math.min(a.count,Math.min(m.start+m.count,l.start+l.count));for(let v=_,w=y;v<w;v+=3){let M=a.getX(v),b=a.getX(v+1),g=a.getX(v+2);s=xl(this,x,t,i,h,u,f,M,b,g),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),S=Math.min(a.count,l.start+l.count);for(let m=p,x=S;m<x;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=xl(this,o,t,i,h,u,f,_,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,S=d.length;p<S;p++){let m=d[p],x=o[m.materialIndex],_=Math.max(m.start,l.start),y=Math.min(c.count,Math.min(m.start+m.count,l.start+l.count));for(let v=_,w=y;v<w;v+=3){let M=v,b=v+1,g=v+2;s=xl(this,x,t,i,h,u,f,M,b,g),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,l.start),S=Math.min(c.count,l.start+l.count);for(let m=p,x=S;m<x;m+=3){let _=m,y=m+1,v=m+2;s=xl(this,o,t,i,h,u,f,_,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ym(n,t,e,i,s,r,o,a){let c;if(t.side===jn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ri,a),c===null)return null;gl.copy(a),gl.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(gl);return h<e.near||h>e.far?null:{distance:h,point:gl.clone(),object:n}}function xl(n,t,e,i,s,r,o,a,c,h){n.getVertexPosition(a,ul),n.getVertexPosition(c,dl),n.getVertexPosition(h,pl);let u=Ym(n,t,e,i,ul,dl,pl,f0);if(u){let f=new V;$s.getBarycoord(f0,ul,dl,pl,f),s&&(u.uv=$s.getInterpolatedAttribute(s,a,c,h,f,new Et)),r&&(u.uv1=$s.getInterpolatedAttribute(r,a,c,h,f,new Et)),o&&(u.normal=$s.getInterpolatedAttribute(o,a,c,h,f,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new V,materialIndex:0};$s.getNormal(ul,dl,pl,d.normal),u.face=d,u.barycoord=f}return u}var Za=class extends Vn{constructor(t=null,e=1,i=1,s,r,o,a,c,h=qn,u=qn,f,d){super(null,o,a,c,h,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xo=class extends An{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},No=new Ce,u0=new Ce,yl=[],d0=new Rs,qm=new Ce,Ra=new Ke,Pa=new Er,Ps=class extends Ke{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,qm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,No),d0.copy(t.boundingBox).applyMatrix4(No),this.boundingBox.union(d0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Er),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,No),Pa.copy(t.boundingSphere).applyMatrix4(No),this.boundingSphere.union(Pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(i),t.ray.intersectsSphere(Pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,No),u0.multiplyMatrices(i,No),Ra.matrixWorld=u0,Ra.raycast(t,yl);for(let o=0,a=yl.length;o<a;o++){let c=yl[o];c.instanceId=r,c.object=this,e.push(c)}yl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Za(new Float32Array(s*this.count),s,this.count,dh,Xi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},au=new V,Zm=new V,Jm=new Se,_i=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=au.subVectors(i,e).cross(Zm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Jm.getNormalMatrix(t),s=this.coplanarPoint(au).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jr=new Er,$m=new Et(.5,.5),_l=new V,Yo=class{constructor(t=new _i,e=new _i,i=new _i,s=new _i,r=new _i,o=new _i){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=os,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],h=r[3],u=r[4],f=r[5],d=r[6],l=r[7],p=r[8],S=r[9],m=r[10],x=r[11],_=r[12],y=r[13],v=r[14],w=r[15];if(s[0].setComponents(h-o,l-u,x-p,w-_).normalize(),s[1].setComponents(h+o,l+u,x+p,w+_).normalize(),s[2].setComponents(h+a,l+f,x+S,w+y).normalize(),s[3].setComponents(h-a,l-f,x-S,w-y).normalize(),i)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(h-c,l-d,x-m,w-v).normalize();else if(s[4].setComponents(h-c,l-d,x-m,w-v).normalize(),e===os)s[5].setComponents(h+c,l+d,x+m,w+v).normalize();else if(e===Oo)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(t){Jr.center.set(0,0,0);let e=$m.distanceTo(t.center);return Jr.radius=.7071067811865476+e,Jr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(_l.x=s.normal.x>0?t.max.x:t.min.x,_l.y=s.normal.y>0?t.max.y:t.min.y,_l.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_l)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ja=class extends Vn{constructor(t=[],e=Lr,i,s,r,o,a,c,h,u){super(t,e,i,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dn=class extends Vn{constructor(t,e,i,s,r,o,a,c,h){super(t,e,i,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var tr=class extends Vn{constructor(t,e,i=fs,s,r,o,a=qn,c=qn,h,u=Es,f=1){if(u!==Es&&u!==Nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Go(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kl=class extends tr{constructor(t,e=fs,i=Lr,s,r,o=qn,a=qn,c,h=Es){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,c,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$a=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Re=class n extends cn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],f=[],d=0,l=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(f,2));function p(S,m,x,_,y,v,w,M,b,g,T){let A=v/b,C=w/g,R=v/2,D=w/2,F=M/2,U=b+1,k=g+1,O=0,q=0,at=new V;for(let ut=0;ut<k;ut++){let nt=ut*C-D;for(let bt=0;bt<U;bt++){let Dt=bt*A-R;at[S]=Dt*_,at[m]=nt*y,at[x]=F,h.push(at.x,at.y,at.z),at[S]=0,at[m]=0,at[x]=M>0?1:-1,u.push(at.x,at.y,at.z),f.push(bt/b),f.push(1-ut/g),O+=1}}for(let ut=0;ut<g;ut++)for(let nt=0;nt<b;nt++){let bt=d+nt+U*ut,Dt=d+nt+U*(ut+1),ne=d+(nt+1)+U*(ut+1),gt=d+(nt+1)+U*ut;c.push(bt,Dt,gt),c.push(Dt,ne,gt),q+=6}a.addGroup(l,q,T),l+=q,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Cn=class n extends cn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],h=new V,u=new Et;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let l=i+f/e*s;h.x=t*Math.cos(l),h.y=t*Math.sin(l),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(a,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jt=class n extends cn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],l=[],p=0,S=[],m=i/2,x=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(l,2));function _(){let v=new V,w=new V,M=0,b=(e-t)/i;for(let g=0;g<=r;g++){let T=[],A=g/r,C=A*(e-t)+t;for(let R=0;R<=s;R++){let D=R/s,F=D*c+a,U=Math.sin(F),k=Math.cos(F);w.x=C*U,w.y=-A*i+m,w.z=C*k,f.push(w.x,w.y,w.z),v.set(U,b,k).normalize(),d.push(v.x,v.y,v.z),l.push(D,1-A),T.push(p++)}S.push(T)}for(let g=0;g<s;g++)for(let T=0;T<r;T++){let A=S[T][g],C=S[T+1][g],R=S[T+1][g+1],D=S[T][g+1];(t>0||T!==0)&&(u.push(A,C,D),M+=3),(e>0||T!==r-1)&&(u.push(C,R,D),M+=3)}h.addGroup(x,M,0),x+=M}function y(v){let w=p,M=new Et,b=new V,g=0,T=v===!0?t:e,A=v===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,m*A,0),d.push(0,A,0),l.push(.5,.5),p++;let C=p;for(let R=0;R<=s;R++){let F=R/s*c+a,U=Math.cos(F),k=Math.sin(F);b.x=T*k,b.y=m*A,b.z=T*U,f.push(b.x,b.y,b.z),d.push(0,A,0),M.x=U*.5+.5,M.y=k*.5*A+.5,l.push(M.x,M.y),p++}for(let R=0;R<s;R++){let D=w+R,F=C+R;v===!0?u.push(F,F+1,D):u.push(F+1,F,D),g+=3}h.addGroup(x,g,v===!0?1:2),x+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},si=class n extends jt{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ka=class n extends cn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),h(i),u(),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(r.slice(),3)),this.setAttribute("uv",new Ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new V,v=new V,w=new V;for(let M=0;M<e.length;M+=3)l(e[M+0],y),l(e[M+1],v),l(e[M+2],w),c(y,v,w,_)}function c(_,y,v,w){let M=w+1,b=[];for(let g=0;g<=M;g++){b[g]=[];let T=_.clone().lerp(v,g/M),A=y.clone().lerp(v,g/M),C=M-g;for(let R=0;R<=C;R++)R===0&&g===M?b[g][R]=T:b[g][R]=T.clone().lerp(A,R/C)}for(let g=0;g<M;g++)for(let T=0;T<2*(M-g)-1;T++){let A=Math.floor(T/2);T%2===0?(d(b[g][A+1]),d(b[g+1][A]),d(b[g][A])):(d(b[g][A+1]),d(b[g+1][A+1]),d(b[g+1][A]))}}function h(_){let y=new V;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){let _=new V;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=m(_)/2/Math.PI+.5,w=x(_)/Math.PI+.5;o.push(v,1-w)}p(),f()}function f(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],w=o[_+4],M=Math.max(y,v,w),b=Math.min(y,v,w);M>.9&&b<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function l(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){let _=new V,y=new V,v=new V,w=new V,M=new Et,b=new Et,g=new Et;for(let T=0,A=0;T<r.length;T+=9,A+=6){_.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),M.set(o[A+0],o[A+1]),b.set(o[A+2],o[A+3]),g.set(o[A+4],o[A+5]),w.copy(_).add(y).add(v).divideScalar(3);let C=m(w);S(M,A+0,_,C),S(b,A+2,y,C),S(g,A+4,v,C)}}function S(_,y,v,w){w<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},ja=class n extends Ka{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_e("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,l=(o-u)/d;return(s+l)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Et:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],o=[],a=new V,c=new Ce;for(let l=0;l<=t;l++){let p=l/t;s[l]=this.getTangentAt(p,new V)}r[0]=new V,o[0]=new V;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let l=1;l<=t;l++){if(r[l]=r[l-1].clone(),o[l]=o[l-1].clone(),a.crossVectors(s[l-1],s[l]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ne(s[l-1].dot(s[l]),-1,1));r[l].applyMatrix4(c.makeRotationAxis(a,p))}o[l].crossVectors(s[l],r[l])}if(e===!0){let l=Math.acos(Ne(r[0].dot(r[t]),-1,1));l/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(l=-l);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],l*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qo=class extends Li{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,l=h-this.aY;c=d*u-l*f+this.aX,h=d*f+l*u+this.aY}return i.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gl=class extends qo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,u,f){let d=(o-r)/h-(a-r)/(h+u)+(a-o)/u,l=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,l*=u,s(o,a,d,l)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var p0=new V,m0=new V,cu=new Wu,lu=new Wu,hu=new Wu,ri=class extends Li{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(m0.subVectors(s[0],s[1]).add(s[0]),h=m0);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(p0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=p0),this.curveType==="centripetal"||this.curveType==="chordal"){let l=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(f),l),S=Math.pow(f.distanceToSquared(d),l),m=Math.pow(d.distanceToSquared(u),l);S<1e-4&&(S=1),p<1e-4&&(p=S),m<1e-4&&(m=S),cu.initNonuniformCatmullRom(h.x,f.x,d.x,u.x,p,S,m),lu.initNonuniformCatmullRom(h.y,f.y,d.y,u.y,p,S,m),hu.initNonuniformCatmullRom(h.z,f.z,d.z,u.z,p,S,m)}else this.curveType==="catmullrom"&&(cu.initCatmullRom(h.x,f.x,d.x,u.x,this.tension),lu.initCatmullRom(h.y,f.y,d.y,u.y,this.tension),hu.initCatmullRom(h.z,f.z,d.z,u.z,this.tension));return i.set(cu.calc(c),lu.calc(c),hu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function g0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Km(n,t){let e=1-n;return e*e*t}function jm(n,t){return 2*(1-n)*n*t}function Qm(n,t){return n*n*t}function Na(n,t,e,i){return Km(n,t)+jm(n,e)+Qm(n,i)}function t2(n,t){let e=1-n;return e*e*e*t}function e2(n,t){let e=1-n;return 3*e*e*n*t}function n2(n,t){return 3*(1-n)*n*n*t}function i2(n,t){return n*n*n*t}function Ua(n,t,e,i,s){return t2(n,t)+e2(n,e)+n2(n,i)+i2(n,s)}var Qa=class extends Li{constructor(t=new Et,e=new Et,i=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ua(t,s.x,r.x,o.x,a.x),Ua(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends Li{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ua(t,s.x,r.x,o.x,a.x),Ua(t,s.y,r.y,o.y,a.y),Ua(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tc=class extends Li{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends Li{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ec=class extends Li{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Na(t,s.x,r.x,o.x),Na(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends Li{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Na(t,s.x,r.x,o.x),Na(t,s.y,r.y,o.y),Na(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends Li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(g0(a,c.x,h.x,u.x,f.x),g0(a,c.y,h.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:ri,CubicBezierCurve:Qa,CubicBezierCurve3:Vl,EllipseCurve:qo,LineCurve:tc,LineCurve3:Zo,QuadraticBezierCurve:ec,QuadraticBezierCurve3:nc,SplineCurve:ic}),Wl=class extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let u=c[h];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Hl[s.type]().fromJSON(s))}return this}},sc=class extends Wl{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new tc(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ec(this.currentPoint.clone(),new Et(t,e),new Et(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Qa(this.currentPoint.clone(),new Et(t,e),new Et(i,s),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ic(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let h=new qo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},pn=class extends sc{constructor(t){super(t),this.uuid=As(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new sc().fromJSON(s))}return this}};function s2(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=fp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h;if(i&&(r=l2(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let u=a,f=c;for(let d=e;d<s;d+=e){let l=n[d],p=n[d+1];l<a&&(a=l),p<c&&(c=p),l>u&&(u=l),p>f&&(f=p)}h=Math.max(u-a,f-c),h=h!==0?32767/h:0}return rc(r,o,e,a,c,h,0),o}function fp(n,t,e,i,s){let r;if(s===v2(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=x0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=x0(o/i|0,n[o],n[o+1],r);return r&&Jo(r,r.next)&&(ac(r),r=r.next),r}function Qr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Jo(e,e.next)||yn(e.prev,e,e.next)===0)){if(ac(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function rc(n,t,e,i,s,r,o){if(!n)return;!o&&r&&p2(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,h=n.next;if(r?o2(n,i,s,r):r2(n)){t.push(c.i,n.i,h.i),ac(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=a2(Qr(n),t),rc(n,t,e,i,s,r,2)):o===2&&c2(n,t,e,i,s,r):rc(Qr(n),t,e,i,s,r,1);break}}}function r2(n){let t=n.prev,e=n,i=n.next;if(yn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,h=i.y,u=Math.min(s,r,o),f=Math.min(a,c,h),d=Math.max(s,r,o),l=Math.max(a,c,h),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=l&&Ia(s,a,r,c,o,h,p.x,p.y)&&yn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function o2(n,t,e,i){let s=n.prev,r=n,o=n.next;if(yn(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,u=s.y,f=r.y,d=o.y,l=Math.min(a,c,h),p=Math.min(u,f,d),S=Math.max(a,c,h),m=Math.max(u,f,d),x=xu(l,p,t,e,i),_=xu(S,m,t,e,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=x&&v&&v.z<=_;){if(y.x>=l&&y.x<=S&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Ia(a,u,c,f,h,d,y.x,y.y)&&yn(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=l&&v.x<=S&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Ia(a,u,c,f,h,d,v.x,v.y)&&yn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=x;){if(y.x>=l&&y.x<=S&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Ia(a,u,c,f,h,d,y.x,y.y)&&yn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=l&&v.x<=S&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&Ia(a,u,c,f,h,d,v.x,v.y)&&yn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function a2(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Jo(i,s)&&dp(i,e,e.next,s)&&oc(i,s)&&oc(s,i)&&(t.push(i.i,e.i,s.i),ac(e),ac(e.next),e=n=s),e=e.next}while(e!==n);return Qr(e)}function c2(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&x2(o,a)){let c=pp(o,a);o=Qr(o,o.next),c=Qr(c,c.next),rc(o,t,e,i,s,r,0),rc(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function l2(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,h=fp(n,a,c,i,!1);h===h.next&&(h.steiner=!0),s.push(g2(h))}s.sort(h2);for(let r=0;r<s.length;r++)e=f2(s[r],e);return e}function h2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function f2(n,t){let e=u2(n,t);if(!e)return t;let i=pp(e,n);return Qr(i,i.next),Qr(e,e.next)}function u2(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Jo(n,e))return e;do{if(Jo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,h=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&up(s<h?i:r,s,c,h,s<h?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);oc(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&d2(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function d2(n,t){return yn(n.prev,n,t.prev)<0&&yn(t.next,n,n.next)<0}function p2(n,t,e,i){let s=n;do s.z===0&&(s.z=xu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,m2(s)}function m2(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function xu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function g2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function up(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ia(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&up(n,t,e,i,s,r,o,a)}function x2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!y2(n,t)&&(oc(n,t)&&oc(t,n)&&_2(n,t)&&(yn(n.prev,n,t.prev)||yn(n,t.prev,t))||Jo(n,t)&&yn(n.prev,n,n.next)>0&&yn(t.prev,t,t.next)>0)}function yn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Jo(n,t){return n.x===t.x&&n.y===t.y}function dp(n,t,e,i){let s=Ml(yn(n,t,e)),r=Ml(yn(n,t,i)),o=Ml(yn(e,i,n)),a=Ml(yn(e,i,t));return!!(s!==r&&o!==a||s===0&&vl(n,e,t)||r===0&&vl(n,i,t)||o===0&&vl(e,n,i)||a===0&&vl(e,t,i))}function vl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ml(n){return n>0?1:n<0?-1:0}function y2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&dp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function oc(n,t){return yn(n.prev,n,n.next)<0?yn(n,t,n.next)>=0&&yn(n,n.prev,t)>=0:yn(n,t,n.prev)<0||yn(n,n.next,t)<0}function _2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function pp(n,t){let e=yu(n.i,n.x,n.y),i=yu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function x0(n,t,e,i){let s=yu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ac(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function v2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var _u=class{static triangulate(t,e,i=2){return s2(t,e,i)}},Ts=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];y0(t),_0(i,t);let o=t.length;e.forEach(y0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,_0(i,e[c]);let a=_u.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function y0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function _0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Nn=class n extends cn{constructor(t=new pn([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let h=t[a];o(h)}this.setAttribute("position",new Ae(s,3)),this.setAttribute("uv",new Ae(r,2)),this.computeVertexNormals();function o(a){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,l=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:l-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:M2,y,v=!1,w,M,b,g;if(x){y=x.getSpacedPoints(u),v=!0,d=!1;let ht=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(u,ht),M=new V,b=new V,g=new V}d||(m=0,l=0,p=0,S=0);let T=a.extractPoints(h),A=T.shape,C=T.holes;if(!Ts.isClockWise(A)){A=A.reverse();for(let ht=0,Y=C.length;ht<Y;ht++){let Z=C[ht];Ts.isClockWise(Z)&&(C[ht]=Z.reverse())}}function D(ht){let Z=10000000000000001e-36,wt=ht[0];for(let vt=1;vt<=ht.length;vt++){let Pt=vt%ht.length,ot=ht[Pt],St=ot.x-wt.x,qt=ot.y-wt.y,H=St*St+qt*qt,Yt=Math.max(Math.abs(ot.x),Math.abs(ot.y),Math.abs(wt.x),Math.abs(wt.y)),Vt=Z*Yt*Yt;if(H<=Vt){ht.splice(Pt,1),vt--;continue}wt=ot}}D(A),C.forEach(D);let F=C.length,U=A;for(let ht=0;ht<F;ht++){let Y=C[ht];A=A.concat(Y)}function k(ht,Y,Z){return Y||ye("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Y,Z)}let O=A.length;function q(ht,Y,Z){let wt,vt,Pt,ot=ht.x-Y.x,St=ht.y-Y.y,qt=Z.x-ht.x,H=Z.y-ht.y,Yt=ot*ot+St*St,Vt=ot*H-St*qt;if(Math.abs(Vt)>Number.EPSILON){let P=Math.sqrt(Yt),E=Math.sqrt(qt*qt+H*H),J=Y.x-St/P,et=Y.y+ot/P,rt=Z.x-H/E,Nt=Z.y+qt/E,Zt=((rt-J)*H-(Nt-et)*qt)/(ot*H-St*qt);wt=J+ot*Zt-ht.x,vt=et+St*Zt-ht.y;let _t=wt*wt+vt*vt;if(_t<=2)return new Et(wt,vt);Pt=Math.sqrt(_t/2)}else{let P=!1;ot>Number.EPSILON?qt>Number.EPSILON&&(P=!0):ot<-Number.EPSILON?qt<-Number.EPSILON&&(P=!0):Math.sign(St)===Math.sign(H)&&(P=!0),P?(wt=-St,vt=ot,Pt=Math.sqrt(Yt)):(wt=ot,vt=St,Pt=Math.sqrt(Yt/2))}return new Et(wt/Pt,vt/Pt)}let at=[];for(let ht=0,Y=U.length,Z=Y-1,wt=ht+1;ht<Y;ht++,Z++,wt++)Z===Y&&(Z=0),wt===Y&&(wt=0),at[ht]=q(U[ht],U[Z],U[wt]);let ut=[],nt,bt=at.concat();for(let ht=0,Y=F;ht<Y;ht++){let Z=C[ht];nt=[];for(let wt=0,vt=Z.length,Pt=vt-1,ot=wt+1;wt<vt;wt++,Pt++,ot++)Pt===vt&&(Pt=0),ot===vt&&(ot=0),nt[wt]=q(Z[wt],Z[Pt],Z[ot]);ut.push(nt),bt=bt.concat(nt)}let Dt;if(m===0)Dt=Ts.triangulateShape(U,C);else{let ht=[],Y=[];for(let Z=0;Z<m;Z++){let wt=Z/m,vt=l*Math.cos(wt*Math.PI/2),Pt=p*Math.sin(wt*Math.PI/2)+S;for(let ot=0,St=U.length;ot<St;ot++){let qt=k(U[ot],at[ot],Pt);j(qt.x,qt.y,-vt),wt===0&&ht.push(qt)}for(let ot=0,St=F;ot<St;ot++){let qt=C[ot];nt=ut[ot];let H=[];for(let Yt=0,Vt=qt.length;Yt<Vt;Yt++){let P=k(qt[Yt],nt[Yt],Pt);j(P.x,P.y,-vt),wt===0&&H.push(P)}wt===0&&Y.push(H)}}Dt=Ts.triangulateShape(ht,Y)}let ne=Dt.length,gt=p+S;for(let ht=0;ht<O;ht++){let Y=d?k(A[ht],bt[ht],gt):A[ht];v?(b.copy(w.normals[0]).multiplyScalar(Y.x),M.copy(w.binormals[0]).multiplyScalar(Y.y),g.copy(y[0]).add(b).add(M),j(g.x,g.y,g.z)):j(Y.x,Y.y,0)}for(let ht=1;ht<=u;ht++)for(let Y=0;Y<O;Y++){let Z=d?k(A[Y],bt[Y],gt):A[Y];v?(b.copy(w.normals[ht]).multiplyScalar(Z.x),M.copy(w.binormals[ht]).multiplyScalar(Z.y),g.copy(y[ht]).add(b).add(M),j(g.x,g.y,g.z)):j(Z.x,Z.y,f/u*ht)}for(let ht=m-1;ht>=0;ht--){let Y=ht/m,Z=l*Math.cos(Y*Math.PI/2),wt=p*Math.sin(Y*Math.PI/2)+S;for(let vt=0,Pt=U.length;vt<Pt;vt++){let ot=k(U[vt],at[vt],wt);j(ot.x,ot.y,f+Z)}for(let vt=0,Pt=C.length;vt<Pt;vt++){let ot=C[vt];nt=ut[vt];for(let St=0,qt=ot.length;St<qt;St++){let H=k(ot[St],nt[St],wt);v?j(H.x,H.y+y[u-1].y,y[u-1].x+Z):j(H.x,H.y,f+Z)}}}K(),Ct();function K(){let ht=s.length/3;if(d){let Y=0,Z=O*Y;for(let wt=0;wt<ne;wt++){let vt=Dt[wt];yt(vt[2]+Z,vt[1]+Z,vt[0]+Z)}Y=u+m*2,Z=O*Y;for(let wt=0;wt<ne;wt++){let vt=Dt[wt];yt(vt[0]+Z,vt[1]+Z,vt[2]+Z)}}else{for(let Y=0;Y<ne;Y++){let Z=Dt[Y];yt(Z[2],Z[1],Z[0])}for(let Y=0;Y<ne;Y++){let Z=Dt[Y];yt(Z[0]+O*u,Z[1]+O*u,Z[2]+O*u)}}i.addGroup(ht,s.length/3-ht,0)}function Ct(){let ht=s.length/3,Y=0;z(U,Y),Y+=U.length;for(let Z=0,wt=C.length;Z<wt;Z++){let vt=C[Z];z(vt,Y),Y+=vt.length}i.addGroup(ht,s.length/3-ht,1)}function z(ht,Y){let Z=ht.length;for(;--Z>=0;){let wt=Z,vt=Z-1;vt<0&&(vt=ht.length-1);for(let Pt=0,ot=u+m*2;Pt<ot;Pt++){let St=O*Pt,qt=O*(Pt+1),H=Y+wt+St,Yt=Y+vt+St,Vt=Y+vt+qt,P=Y+wt+qt;kt(H,Yt,Vt,P)}}}function j(ht,Y,Z){c.push(ht),c.push(Y),c.push(Z)}function yt(ht,Y,Z){te(ht),te(Y),te(Z);let wt=s.length/3,vt=_.generateTopUV(i,s,wt-3,wt-2,wt-1);Wt(vt[0]),Wt(vt[1]),Wt(vt[2])}function kt(ht,Y,Z,wt){te(ht),te(Y),te(wt),te(Y),te(Z),te(wt);let vt=s.length/3,Pt=_.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);Wt(Pt[0]),Wt(Pt[1]),Wt(Pt[3]),Wt(Pt[1]),Wt(Pt[2]),Wt(Pt[3])}function te(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function Wt(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return b2(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hl[s.type]().fromJSON(s)),new n(i,t.options)}},M2={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],h=t[s*3],u=t[s*3+1];return[new Et(r,o),new Et(a,c),new Et(h,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[i*3],u=t[i*3+1],f=t[i*3+2],d=t[s*3],l=t[s*3+1],p=t[s*3+2],S=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-u)<Math.abs(o-h)?[new Et(o,1-c),new Et(h,1-f),new Et(d,1-p),new Et(S,1-x)]:[new Et(a,1-c),new Et(u,1-f),new Et(l,1-p),new Et(m,1-x)]}};function b2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var to=class n extends Ka{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Un=class n extends cn{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],u=1/e,f=new V,d=new Et,l=new V,p=new V,S=new V,m=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,l.x=x*1,l.y=-m,l.z=x*0,S.copy(l),l.normalize(),c.push(l.x,l.y,l.z);break;case t.length-1:c.push(S.x,S.y,S.z);break;default:m=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,l.x=x*1,l.y=-m,l.z=x*0,p.copy(l),l.x+=S.x,l.y+=S.y,l.z+=S.z,l.normalize(),c.push(l.x,l.y,l.z),S.copy(p)}for(let _=0;_<=e;_++){let y=i+_*u*s,v=Math.sin(y),w=Math.cos(y);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*v,f.y=t[M].y,f.z=t[M].x*w,o.push(f.x,f.y,f.z),d.x=_/e,d.y=M/(t.length-1),a.push(d.x,d.y);let b=c[3*M+0]*v,g=c[3*M+1],T=c[3*M+0]*w;h.push(b,g,T)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let v=y+_*t.length,w=v,M=v+t.length,b=v+t.length+1,g=v+1;r.push(w,M,g),r.push(b,g,M)}this.setIndex(r),this.setAttribute("position",new Ae(o,3)),this.setAttribute("uv",new Ae(a,2)),this.setAttribute("normal",new Ae(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ae=class n extends cn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),h=a+1,u=c+1,f=t/a,d=e/c,l=[],p=[],S=[],m=[];for(let x=0;x<u;x++){let _=x*d-o;for(let y=0;y<h;y++){let v=y*f-r;p.push(v,-_,0),S.push(0,0,1),m.push(y/a),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let _=0;_<a;_++){let y=_+h*x,v=_+h*(x+1),w=_+1+h*(x+1),M=_+1+h*x;l.push(y,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new Ae(p,3)),this.setAttribute("normal",new Ae(S,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ls=class n extends cn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],h=[],u=[],f=t,d=(e-t)/s,l=new V,p=new Et;for(let S=0;S<=s;S++){for(let m=0;m<=i;m++){let x=r+m/i*o;l.x=f*Math.cos(x),l.y=f*Math.sin(x),c.push(l.x,l.y,l.z),h.push(0,0,1),p.x=(l.x/e+1)/2,p.y=(l.y/e+1)/2,u.push(p.x,p.y)}f+=d}for(let S=0;S<s;S++){let m=S*(i+1);for(let x=0;x<i;x++){let _=x+m,y=_,v=_+i+1,w=_+i+2,M=_+1;a.push(y,v,M),a.push(v,w,M)}}this.setIndex(a),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},$o=class n extends cn{constructor(t=new pn([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(r,3)),this.setAttribute("uv",new Ae(o,2));function h(u){let f=s.length/3,d=u.extractPoints(e),l=d.shape,p=d.holes;Ts.isClockWise(l)===!1&&(l=l.reverse());for(let m=0,x=p.length;m<x;m++){let _=p[m];Ts.isClockWise(_)===!0&&(p[m]=_.reverse())}let S=Ts.triangulateShape(l,p);for(let m=0,x=p.length;m<x;m++){let _=p[m];l=l.concat(_)}for(let m=0,x=l.length;m<x;m++){let _=l[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,x=S.length;m<x;m++){let _=S[m],y=_[0]+f,v=_[1]+f,w=_[2]+f;i.push(y,v,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return S2(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function S2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Ve=class n extends cn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,u=[],f=new V,d=new V,l=[],p=[],S=[],m=[];for(let x=0;x<=i;x++){let _=[],y=x/i,v=o+y*a,w=t*Math.cos(v),M=Math.sqrt(t*t-w*w),b=0;x===0&&o===0?b=.5/e:x===i&&c===Math.PI&&(b=-.5/e);for(let g=0;g<=e;g++){let T=g/e,A=s+T*r;f.x=-M*Math.cos(A),f.y=w,f.z=M*Math.sin(A),p.push(f.x,f.y,f.z),d.copy(f).normalize(),S.push(d.x,d.y,d.z),m.push(T+b,1-y),_.push(h++)}u.push(_)}for(let x=0;x<i;x++)for(let _=0;_<e;_++){let y=u[x][_+1],v=u[x][_],w=u[x+1][_],M=u[x+1][_+1];(x!==0||o>0)&&l.push(y,v,M),(x!==i-1||c<Math.PI)&&l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new Ae(p,3)),this.setAttribute("normal",new Ae(S,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oe=class n extends cn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],f=[],d=new V,l=new V,p=new V;for(let S=0;S<=i;S++){let m=o+S/i*a;for(let x=0;x<=s;x++){let _=x/s*r;l.x=(t+e*Math.cos(m))*Math.cos(_),l.y=(t+e*Math.cos(m))*Math.sin(_),l.z=e*Math.sin(m),h.push(l.x,l.y,l.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(l,d).normalize(),u.push(p.x,p.y,p.z),f.push(x/s),f.push(S/i)}}for(let S=1;S<=i;S++)for(let m=1;m<=s;m++){let x=(s+1)*S+m-1,_=(s+1)*(S-1)+m-1,y=(s+1)*(S-1)+m,v=(s+1)*S+m;c.push(x,_,v),c.push(_,y,v)}this.setIndex(c),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var oi=class n extends cn{constructor(t=new nc(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,c=new V,h=new Et,u=new V,f=[],d=[],l=[],p=[];S(),this.setIndex(p),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(l,2));function S(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),_(),x()}function m(y){u=t.getPointAt(y/e,u);let v=o.normals[y],w=o.binormals[y];for(let M=0;M<=s;M++){let b=M/s*Math.PI*2,g=Math.sin(b),T=-Math.cos(b);c.x=T*v.x+g*w.x,c.y=T*v.y+g*w.y,c.z=T*v.z+g*w.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,f.push(a.x,a.y,a.z)}}function x(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let w=(s+1)*(y-1)+(v-1),M=(s+1)*y+(v-1),b=(s+1)*y+v,g=(s+1)*(y-1)+v;p.push(w,M,g),p.push(M,b,g)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)h.x=y/e,h.y=v/s,l.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function io(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(v0(s))s.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(v0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ai(n){let t={};for(let e=0;e<n.length;e++){let i=io(n[e]);for(let s in i)t[s]=i[s]}return t}function v0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function w2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Xu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var mp={clone:io,merge:ai},T2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T2,this.fragmentShader=A2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=io(t.uniforms),this.uniformsGroups=w2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(s.value);break;case"v2":this.uniforms[i].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xl=class extends Mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},eo=class extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Zn=class extends cs{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new re(16777215),this.specular=new re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Di=class extends cs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Yl=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=K0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}var Rr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zl=class extends Rr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pu:r=t,a=2*e-i;break;case mu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case pu:o=t,c=2*i-e;break;case mu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,l=this._weightNext,p=(i-e)/(s-e),S=p*p,m=S*p,x=-d*m+2*d*S-d*p,_=(1+d)*m+(-1.5-2*d)*S+(-.5+d)*p+1,y=(-1-l)*m+(1.5+l)*S+.5*p,v=l*m-l*S;for(let w=0;w!==a;++w)r[w]=x*o[u+w]+_*o[h+w]+y*o[c+w]+v*o[f+w];return r}},Jl=class extends Rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=(i-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[h+d]*f+o[c+d]*u;return r}},$l=class extends Rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kl=class extends Rr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-e)/(s-e),S=1-p;for(let m=0;m!==a;++m)r[m]=o[h+m]*S+o[c+m]*p;return r}let d=a*2,l=t-1;for(let p=0;p!==a;++p){let S=o[h+p],m=o[c+p],x=l*d+p*2,_=f[x],y=f[x+1],v=t*d+p*2,w=u[v],M=u[v+1],b=(i-e)/(s-e),g,T,A,C,R;for(let D=0;D<8;D++){g=b*b,T=g*b,A=1-b,C=A*A,R=C*A;let U=R*e+3*C*b*_+3*A*g*w+T*s-i;if(Math.abs(U)<1e-10)break;let k=3*C*(_-e)+6*A*b*(w-_)+3*g*(s-w);if(Math.abs(k)<1e-10)break;b=b-U/k,b=Math.max(0,Math.min(1,b))}r[p]=R*S+3*C*b*y+3*A*g*M+T*m}return r}},Ni=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bl(e,this.TimeBufferType),this.values=bl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:bl(t.times,Array),values:bl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Kl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case Ul:e=this.InterpolantFactoryMethodLinear;break;case Tl:e=this.InterpolantFactoryMethodSmooth;break;case uu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return _e("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return Tl;case this.InterpolantFactoryMethodBezier:return uu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){ye("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ye("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&mm(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){ye("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Tl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)c=!0;else{let f=a*i,d=f-i,l=f+i;for(let p=0;p!==i;++p){let S=e[f+p];if(S!==e[d+p]||S!==e[l+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let l=0;l!==i;++l)e[d+l]=e[f+l]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Ul;var Pr=class extends Ni{constructor(t,e,i){super(t,e,i)}};Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=Fa;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Ni{constructor(t,e,i,s){super(t,e,i,s)}};jl.prototype.ValueTypeName="color";var Ql=class extends Ni{constructor(t,e,i,s){super(t,e,i,s)}};Ql.prototype.ValueTypeName="number";var th=class extends Rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),h=t*a;for(let u=h+a;h!==u;h+=4)Hi.slerpFlat(r,0,o,h-a,o,h,c);return r}},cc=class extends Ni{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new th(this.times,this.values,this.getValueSize(),t)}};cc.prototype.ValueTypeName="quaternion";cc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ir=class extends Ni{constructor(t,e,i){super(t,e,i)}};Ir.prototype.ValueTypeName="string";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=Fa;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends Ni{constructor(t,e,i,s){super(t,e,i,s)}};eh.prototype.ValueTypeName="vector";var nh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let l=h[f],p=h[f+1];if(l.global&&(l.lastIndex=0),l.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gp=new nh,ih=class{constructor(t){this.manager=t!==void 0?t:gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ih.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends En{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ui=class extends Ko{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fu=new Ce,M0=new V,b0=new V,sh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yo,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;M0.setFromMatrixPosition(t.matrixWorld),e.position.copy(M0),b0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(b0),e.updateMatrixWorld(),fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fu,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===Oo||e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(fu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sl=new V,wl=new Hi,Ss=new V,lc=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=os,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sl,wl,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,wl,Ss.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Sl,wl,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,wl,Ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Tr=new V,S0=new Et,w0=new Et,an=class extends lc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tr.x,Tr.y).multiplyScalar(-t/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-t/Tr.z)}getViewSize(t,e){return this.getViewBounds(t,S0,w0),e.subVectors(w0,S0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(La*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var vu=class extends sh{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},er=class extends Ko{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},jo=class extends lc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mu=class extends sh{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mi=class extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new Mu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Uo=-90,Fo=1,rh=class extends En{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Uo,Fo,t,e);s.layers=this.layers,this.add(s);let r=new an(Uo,Fo,t,e);r.layers=this.layers,this.add(r);let o=new an(Uo,Fo,t,e);o.layers=this.layers,this.add(o);let a=new an(Uo,Fo,t,e);a.layers=this.layers,this.add(a);let c=new an(Uo,Fo,t,e);c.layers=this.layers,this.add(c);let h=new an(Uo,Fo,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===os)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),l=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.generateMipmaps=S,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,l),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},oh=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Yu="\\[\\]\\.:\\/",E2=new RegExp("["+Yu+"]","g"),qu="[^"+Yu+"]",C2="[^"+Yu.replace("\\.","")+"]",R2=/((?:WC+[\/:])*)/.source.replace("WC",qu),P2=/(WCOD+)?/.source.replace("WCOD",C2),I2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qu),L2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qu),D2=new RegExp("^"+R2+P2+I2+L2+"$"),N2=["material","materials","bones","map"],bu=class{constructor(t,e,i){let s=i||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},on=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E2,"")}static parseTrackName(t){let e=D2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);N2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_e("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=bu;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N_=new Float32Array(1);var T0=new Ce,nr=class{constructor(t,e,i=0,s=1/0){this.ray=new qa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return T0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(T0),this}intersectObject(t,e=!0,i=[]){return Su(t,this,i,e),i.sort(A0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Su(t[s],this,i,e);return i.sort(A0),i}};function A0(n,t){return n.distance-t.distance}function Su(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Su(r[o],t,e,!0)}}var wu=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Zu(n,t,e,i){let s=U2(i);switch(e){case ku:return n*t;case dh:return n*t/s.components*s.byteLength;case ph:return n*t/s.components*s.byteLength;case Ur:return n*t*2/s.components*s.byteLength;case mh:return n*t*2/s.components*s.byteLength;case Gu:return n*t*3/s.components*s.byteLength;case Yi:return n*t*4/s.components*s.byteLength;case gh:return n*t*4/s.components*s.byteLength;case dc:case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mc:case gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yh:case vh:return Math.max(n,16)*Math.max(t,8)/4;case xh:case _h:return Math.max(n,8)*Math.max(t,8)/2;case Mh:case bh:case wh:case Th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sh:case xc:case Ah:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case kh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gh:case Vh:case Hh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Wh:case Xh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case yc:case Yh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function U2(n){switch(n){case bi:case Fu:return{byteLength:1,components:1};case ta:case Bu:case Ls:return{byteLength:2,components:1};case fh:case uh:return{byteLength:2,components:4};case fs:case hh:case Xi:return{byteLength:4,components:1};case Ou:case zu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"185"}}));typeof window<"u"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="185");function zp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function k2(n){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),a.onUploadCallback();let l;if(h instanceof Float32Array)l=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)l=n.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?l=n.HALF_FLOAT:l=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)l=n.SHORT;else if(h instanceof Uint32Array)l=n.UNSIGNED_INT;else if(h instanceof Int32Array)l=n.INT;else if(h instanceof Int8Array)l=n.BYTE;else if(h instanceof Uint8Array)l=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)l=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:l,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,a),f.length===0)n.bufferSubData(h,0,u);else{f.sort((l,p)=>l.start-p.start);let d=0;for(let l=1;l<f.length;l++){let p=f[d],S=f[l];S.start<=p.start+p.count+1?p.count=Math.max(p.count,S.start+S.count-p.start):(++d,f[d]=S)}f.length=d+1;for(let l=0,p=f.length;l<p;l++){let S=f[l];n.bufferSubData(h,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var G2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V2=`#ifdef USE_ALPHAHASH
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
#endif`,H2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q2=`#ifdef USE_AOMAP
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
#endif`,Z2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J2=`#ifdef USE_BATCHING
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
#endif`,$2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tg=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hg=`#define PI 3.141592653589793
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
} // validated`,fg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ug=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cg=`#ifdef USE_GRADIENTMAP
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
}`,Rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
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
#endif`,zg=`uniform sampler2D dfgLUT;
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
}`,kg=`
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i3=`#ifdef USE_MORPHTARGETS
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
#endif`,s3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h3=`#ifdef USE_NORMALMAP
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
#endif`,f3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A3=`float getShadowMask() {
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
}`,E3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C3=`#ifdef USE_SKINNING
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
#endif`,R3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P3=`#ifdef USE_SKINNING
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
#endif`,I3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U3=`#ifdef USE_TRANSMISSION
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
#endif`,F3=`#ifdef USE_TRANSMISSION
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
#endif`,B3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V3=`uniform sampler2D t2D;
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
}`,H3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q3=`#include <common>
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
}`,Z3=`#if DEPTH_PACKING == 3200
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
}`,J3=`#define DISTANCE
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
}`,$3=`#define DISTANCE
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
}`,K3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q3=`uniform float scale;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define MATCAP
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
}`,ox=`#define MATCAP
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
}`,ax=`#define NORMAL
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
}`,cx=`#define NORMAL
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
}`,lx=`#define PHONG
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
}`,hx=`#define PHONG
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
}`,fx=`#define STANDARD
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
}`,ux=`#define STANDARD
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
}`,dx=`#define TOON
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
}`,px=`#define TOON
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
}`,mx=`uniform float size;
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,yx=`uniform vec3 color;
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
}`,_x=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:G2,alphahash_pars_fragment:V2,alphamap_fragment:H2,alphamap_pars_fragment:W2,alphatest_fragment:X2,alphatest_pars_fragment:Y2,aomap_fragment:q2,aomap_pars_fragment:Z2,batching_pars_vertex:J2,batching_vertex:$2,begin_vertex:K2,beginnormal_vertex:j2,bsdfs:Q2,iridescence_fragment:tg,bumpmap_pars_fragment:eg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:og,color_pars_fragment:ag,color_pars_vertex:cg,color_vertex:lg,common:hg,cube_uv_reflection_fragment:fg,defaultnormal_vertex:ug,displacementmap_pars_vertex:dg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:xg,colorspace_pars_fragment:yg,envmap_fragment:_g,envmap_common_pars_fragment:vg,envmap_pars_fragment:Mg,envmap_pars_vertex:bg,envmap_physical_pars_fragment:Dg,envmap_vertex:Sg,fog_vertex:wg,fog_pars_vertex:Tg,fog_fragment:Ag,fog_pars_fragment:Eg,gradientmap_pars_fragment:Cg,lightmap_pars_fragment:Rg,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Lg,lights_toon_fragment:Ng,lights_toon_pars_fragment:Ug,lights_phong_fragment:Fg,lights_phong_pars_fragment:Bg,lights_physical_fragment:Og,lights_physical_pars_fragment:zg,lights_fragment_begin:kg,lights_fragment_maps:Gg,lights_fragment_end:Vg,lightprobes_pars_fragment:Hg,logdepthbuf_fragment:Wg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:Yg,logdepthbuf_vertex:qg,map_fragment:Zg,map_pars_fragment:Jg,map_particle_fragment:$g,map_particle_pars_fragment:Kg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:Qg,morphinstance_vertex:t3,morphcolor_vertex:e3,morphnormal_vertex:n3,morphtarget_pars_vertex:i3,morphtarget_vertex:s3,normal_fragment_begin:r3,normal_fragment_maps:o3,normal_pars_fragment:a3,normal_pars_vertex:c3,normal_vertex:l3,normalmap_pars_fragment:h3,clearcoat_normal_fragment_begin:f3,clearcoat_normal_fragment_maps:u3,clearcoat_pars_fragment:d3,iridescence_pars_fragment:p3,opaque_fragment:m3,packing:g3,premultiplied_alpha_fragment:x3,project_vertex:y3,dithering_fragment:_3,dithering_pars_fragment:v3,roughnessmap_fragment:M3,roughnessmap_pars_fragment:b3,shadowmap_pars_fragment:S3,shadowmap_pars_vertex:w3,shadowmap_vertex:T3,shadowmask_pars_fragment:A3,skinbase_vertex:E3,skinning_pars_vertex:C3,skinning_vertex:R3,skinnormal_vertex:P3,specularmap_fragment:I3,specularmap_pars_fragment:L3,tonemapping_fragment:D3,tonemapping_pars_fragment:N3,transmission_fragment:U3,transmission_pars_fragment:F3,uv_pars_fragment:B3,uv_pars_vertex:O3,uv_vertex:z3,worldpos_vertex:k3,background_vert:G3,background_frag:V3,backgroundCube_vert:H3,backgroundCube_frag:W3,cube_vert:X3,cube_frag:Y3,depth_vert:q3,depth_frag:Z3,distance_vert:J3,distance_frag:$3,equirect_vert:K3,equirect_frag:j3,linedashed_vert:Q3,linedashed_frag:tx,meshbasic_vert:ex,meshbasic_frag:nx,meshlambert_vert:ix,meshlambert_frag:sx,meshmatcap_vert:rx,meshmatcap_frag:ox,meshnormal_vert:ax,meshnormal_frag:cx,meshphong_vert:lx,meshphong_frag:hx,meshphysical_vert:fx,meshphysical_frag:ux,meshtoon_vert:dx,meshtoon_frag:px,points_vert:mx,points_frag:gx,shadow_vert:xx,shadow_frag:yx,sprite_vert:_x,sprite_frag:vx},he={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new V},probesMax:{value:new V},probesResolution:{value:new V}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Ns={basic:{uniforms:ai([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:ai([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:ai([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:ai([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:ai([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new re(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:ai([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:ai([he.points,he.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:ai([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:ai([he.common,he.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:ai([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:ai([he.sprite,he.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:ai([he.common,he.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:ai([he.lights,he.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};Ns.physical={uniforms:ai([Ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var Jh={r:0,b:0,g:0},Mx=new Ce,kp=new Se;kp.set(-1,0,0,0,1,0,0,0,1);function bx(n,t,e,i,s,r){let o=new re(0),a=s===!0?0:1,c,h,u=null,f=0,d=null;function l(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let v=_.backgroundBlurriness>0;y=t.get(y,v)}return y}function p(_){let y=!1,v=l(_);v===null?m(o,a):v&&v.isColor&&(m(v,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(_,y){let v=l(y);v&&(v.isCubeTexture||v.mapping===fc)?(h===void 0&&(h=new Ke(new Re(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:io(Ns.backgroundCube.uniforms),vertexShader:Ns.backgroundCube.vertexShader,fragmentShader:Ns.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(kp),h.material.toneMapped=Oe.getTransfer(v.colorSpace)!==qe,(u!==v||f!==v.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ke(new ae(2,2),new Mn({name:"BackgroundMaterial",uniforms:io(Ns.background.uniforms),vertexShader:Ns.background.vertexShader,fragmentShader:Ns.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Oe.getTransfer(v.colorSpace)!==qe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(Jh,Xu(n)),e.buffers.color.setClear(Jh.r,Jh.g,Jh.b,y,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:p,addToRenderList:S,dispose:x}}function Sx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(C,R,D,F,U){let k=!1,O=f(C,F,D,R);r!==O&&(r=O,h(r.object)),k=l(C,F,D,U),k&&p(C,F,D,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(C,R,D,F),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return n.createVertexArray()}function h(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function f(C,R,D,F){let U=F.wireframe===!0,k=i[R.id];k===void 0&&(k={},i[R.id]=k);let O=C.isInstancedMesh===!0?C.id:0,q=k[O];q===void 0&&(q={},k[O]=q);let at=q[D.id];at===void 0&&(at={},q[D.id]=at);let ut=at[U];return ut===void 0&&(ut=d(c()),at[U]=ut),ut}function d(C){let R=[],D=[],F=[];for(let U=0;U<e;U++)R[U]=0,D[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:F,object:C,attributes:{},index:null}}function l(C,R,D,F){let U=r.attributes,k=R.attributes,O=0,q=D.getAttributes();for(let at in q)if(q[at].location>=0){let nt=U[at],bt=k[at];if(bt===void 0&&(at==="instanceMatrix"&&C.instanceMatrix&&(bt=C.instanceMatrix),at==="instanceColor"&&C.instanceColor&&(bt=C.instanceColor)),nt===void 0||nt.attribute!==bt||bt&&nt.data!==bt.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function p(C,R,D,F){let U={},k=R.attributes,O=0,q=D.getAttributes();for(let at in q)if(q[at].location>=0){let nt=k[at];nt===void 0&&(at==="instanceMatrix"&&C.instanceMatrix&&(nt=C.instanceMatrix),at==="instanceColor"&&C.instanceColor&&(nt=C.instanceColor));let bt={};bt.attribute=nt,nt&&nt.data&&(bt.data=nt.data),U[at]=bt,O++}r.attributes=U,r.attributesNum=O,r.index=F}function S(){let C=r.newAttributes;for(let R=0,D=C.length;R<D;R++)C[R]=0}function m(C){x(C,0)}function x(C,R){let D=r.newAttributes,F=r.enabledAttributes,U=r.attributeDivisors;D[C]=1,F[C]===0&&(n.enableVertexAttribArray(C),F[C]=1),U[C]!==R&&(n.vertexAttribDivisor(C,R),U[C]=R)}function _(){let C=r.newAttributes,R=r.enabledAttributes;for(let D=0,F=R.length;D<F;D++)R[D]!==C[D]&&(n.disableVertexAttribArray(D),R[D]=0)}function y(C,R,D,F,U,k,O){O===!0?n.vertexAttribIPointer(C,R,D,U,k):n.vertexAttribPointer(C,R,D,F,U,k)}function v(C,R,D,F){S();let U=F.attributes,k=D.getAttributes(),O=R.defaultAttributeValues;for(let q in k){let at=k[q];if(at.location>=0){let ut=U[q];if(ut===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(ut=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(ut=C.instanceColor)),ut!==void 0){let nt=ut.normalized,bt=ut.itemSize,Dt=t.get(ut);if(Dt===void 0)continue;let ne=Dt.buffer,gt=Dt.type,K=Dt.bytesPerElement,Ct=gt===n.INT||gt===n.UNSIGNED_INT||ut.gpuType===hh;if(ut.isInterleavedBufferAttribute){let z=ut.data,j=z.stride,yt=ut.offset;if(z.isInstancedInterleavedBuffer){for(let kt=0;kt<at.locationSize;kt++)x(at.location+kt,z.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let kt=0;kt<at.locationSize;kt++)m(at.location+kt);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let kt=0;kt<at.locationSize;kt++)y(at.location+kt,bt/at.locationSize,gt,nt,j*K,(yt+bt/at.locationSize*kt)*K,Ct)}else{if(ut.isInstancedBufferAttribute){for(let z=0;z<at.locationSize;z++)x(at.location+z,ut.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let z=0;z<at.locationSize;z++)m(at.location+z);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let z=0;z<at.locationSize;z++)y(at.location+z,bt/at.locationSize,gt,nt,bt*K,bt/at.locationSize*z*K,Ct)}}else if(O!==void 0){let nt=O[q];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(at.location,nt);break;case 3:n.vertexAttrib3fv(at.location,nt);break;case 4:n.vertexAttrib4fv(at.location,nt);break;default:n.vertexAttrib1fv(at.location,nt)}}}}_()}function w(){T();for(let C in i){let R=i[C];for(let D in R){let F=R[D];for(let U in F){let k=F[U];for(let O in k)u(k[O].object),delete k[O];delete F[U]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;let R=i[C.id];for(let D in R){let F=R[D];for(let U in F){let k=F[U];for(let O in k)u(k[O].object),delete k[O];delete F[U]}}delete i[C.id]}function b(C){for(let R in i){let D=i[R];for(let F in D){let U=D[F];if(U[C.id]===void 0)continue;let k=U[C.id];for(let O in k)u(k[O].object),delete k[O];delete U[C.id]}}}function g(C){for(let R in i){let D=i[R],F=C.isInstancedMesh===!0?C.id:0,U=D[F];if(U!==void 0){for(let k in U){let O=U[k];for(let q in O)u(O[q].object),delete O[q];delete U[k]}delete D[F],Object.keys(D).length===0&&delete i[R]}}}function T(){A(),o=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:g,releaseStatesOfProgram:b,initAttributes:S,enableAttribute:m,disableUnusedAttributes:_}}function wx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let l=0;l<u;l++)d+=h[l];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Tx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Yi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let g=b===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==bi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Xi&&!g)}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(_e("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let l=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:l,maxVertexTextures:p,maxTextureSize:S,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,maxSamples:w,samples:M}}function Ax(n){let t=this,e=null,i=0,s=!1,r=!1,o=new _i,a=new Se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let l=f.length!==0||d||i!==0||s;return s=d,i=f.length,l},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,l){let p=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,x=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):h();else{let _=r?0:i,y=_*4,v=x.clippingState||null;c.value=v,v=u(p,d,y,l);for(let w=0;w!==y;++w)v[w]=e[w];x.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,l,p){let S=f!==null?f.length:0,m=null;if(S!==0){if(m=c.value,p!==!0||m===null){let x=l+S*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<x)&&(m=new Float32Array(x));for(let y=0,v=l;y!==S;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}var Fr=4,xp=[.125,.215,.35,.446,.526,.582],so=20,Ex=256,_c=new jo,yp=new re,Ju=null,$u=0,Ku=0,ju=!1,Cx=new V,Kh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Cx}=r;Ju=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Ju,$u,Ku),this._renderer.xr.enabled=ju,t.scissorTest=!1,ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Lr||t.mapping===no?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ju=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Ls,format:Yi,colorSpace:Ba,depthBuffer:!1},s=_p(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_p(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Rx(r)),this._blurMaterial=Ix(r,t,e),this._ggxMaterial=Px(r,t,e)}return s}_compileMaterial(t){let e=new Ke(new cn,t);this._renderer.compile(e,_c)}_sceneToCubeUV(t,e,i,s,r){let c=new an(90,1,e,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,l=f.toneMapping;f.getClearColor(yp),f.toneMapping=hs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ke(new Re,new Ue({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,m=S.material,x=!1,_=t.background;_?_.isColor&&(m.color.copy(_),t.background=null,x=!0):(m.color.copy(yp),x=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,h[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):v===1?(c.up.set(0,0,h[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,h[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let w=this._cubeSize;ia(s,v*w,y>2?w:0,w,w),f.setRenderTarget(s),x&&f.render(S,c),f.render(t,c)}f.toneMapping=l,f.autoClear=d,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Lr||t.mapping===no;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ia(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,_c)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,h=i/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),f=Math.sqrt(h*h-u*u),d=0+h*1.25,l=f*d,{_lodMax:p}=this,S=this._sizeLods[i],m=3*S*(i>p-Fr?i-p+Fr:0),x=4*(this._cubeSize-S);c.envMap.value=t.texture,c.roughness.value=l,c.mipInt.value=p-e,ia(r,m,x,3*S,2*S),s.setRenderTarget(r),s.render(a,_c),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=p-i,ia(t,m,x,3*S,2*S),s.setRenderTarget(t),s.render(a,_c)}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ye("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[s];f.material=h;let d=h.uniforms,l=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*l):2*Math.PI/(2*so-1),S=r/p,m=isFinite(r)?1+Math.floor(u*S):so;m>so&&_e(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${so}`);let x=[],_=0;for(let b=0;b<so;++b){let g=b/S,T=Math.exp(-g*g/2);x.push(T),b===0?_+=T:b<m&&(_+=2*T)}for(let b=0;b<x.length;b++)x[b]=x[b]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=x,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-i;let v=this._sizeLods[s],w=3*v*(s>y-Fr?s-y+Fr:0),M=4*(this._cubeSize-v);ia(e,w,M,3*v,2*v),c.setRenderTarget(e),c.render(f,_c)}};function Rx(n){let t=[],e=[],i=[],s=n,r=n-Fr+1+xp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Fr?c=xp[o-n+Fr-1]:o===0&&(c=0),e.push(c);let h=1/(a-2),u=-h,f=1+h,d=[u,u,f,u,f,f,u,u,f,f,u,f],l=6,p=6,S=3,m=2,x=1,_=new Float32Array(S*p*l),y=new Float32Array(m*p*l),v=new Float32Array(x*p*l);for(let M=0;M<l;M++){let b=M%3*2/3-1,g=M>2?0:-1,T=[b,g,0,b+2/3,g,0,b+2/3,g+1,0,b,g,0,b+2/3,g+1,0,b,g+1,0];_.set(T,S*p*M),y.set(d,m*p*M);let A=[M,M,M,M,M,M];v.set(A,x*p*M)}let w=new cn;w.setAttribute("position",new An(_,S)),w.setAttribute("uv",new An(y,m)),w.setAttribute("faceIndex",new An(v,x)),i.push(new Ke(w,null)),s>Fr&&s--}return{lodMeshes:i,sizeLods:t,sigmas:e}}function _p(n,t,e){let i=new Pi(n,t,e);return i.texture.mapping=fc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ia(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Px(n,t,e){return new Mn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ex,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Ix(n,t,e){let i=new Float32Array(so),s=new V(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:so,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function vp(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Mp(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Is,depthTest:!1,depthWrite:!1})}function Qh(){return`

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
	`}var jh=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ja(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:io(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jn,blending:Is});r.uniforms.tEquirect.value=e;let o=new Ke(s,r),a=e.minFilter;return e.minFilter===Dr&&(e.minFilter=Gn),new rh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function Lx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,l=!1){return d==null?null:l?o(d):r(d)}function r(d){if(d&&d.isTexture){let l=d.mapping;if(l===ah||l===ch)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let S=new jh(p.height);return S.fromEquirectangularTexture(n,d),t.set(d,S),d.addEventListener("dispose",h),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let l=d.mapping,p=l===ah||l===ch,S=l===Lr||l===no;if(p||S){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Kh(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||S&&_&&c(_)?(i===null&&(i=new Kh(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,l){return l===ah?d.mapping=Lr:l===ch&&(d.mapping=no),d}function c(d){let l=0,p=6;for(let S=0;S<p;S++)d[S]!==void 0&&l++;return l===p}function h(d){let l=d.target;l.removeEventListener("dispose",h);let p=t.get(l);p!==void 0&&(t.delete(l),p.dispose())}function u(d){let l=d.target;l.removeEventListener("dispose",u);let p=e.get(l);p!==void 0&&(e.delete(l),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Dx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Kr("WebGLRenderer: "+i+" extension not supported."),s}}}function Nx(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let l=r.get(d);l&&(t.remove(l),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let l in d)t.update(d[l],n.ARRAY_BUFFER)}function h(f){let d=[],l=f.index,p=f.attributes.position,S=0;if(p===void 0)return;if(l!==null){let _=l.array;S=l.version;for(let y=0,v=_.length;y<v;y+=3){let w=_[y+0],M=_[y+1],b=_[y+2];d.push(w,M,M,b,b,w)}}else{let _=p.array;S=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let w=y+0,M=y+1,b=y+2;d.push(w,M,M,b,b,w)}}let m=new(p.count>=65535?Xa:Wa)(d,1);m.version=S;let x=r.get(f);x&&t.remove(x),r.set(f,m)}function u(f){let d=r.get(f);if(d){let l=f.index;l!==null&&d.version<l.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Ux(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function h(f,d,l){l!==0&&(n.drawElementsInstanced(i,d,r,f*o,l),e.update(d,i,l))}function u(f,d,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,l);let S=0;for(let m=0;m<l;m++)S+=d[m];e.update(S,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function Fx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Bx(n,t,e){let i=new WeakMap,s=new sn;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let T=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let l=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;l===!0&&(y=1),p===!0&&(y=2),S===!0&&(y=3);let v=a.attributes.position.count*y,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*w*4*f),b=new Ga(M,v,w,f);b.type=Xi,b.needsUpdate=!0;let g=y*4;for(let A=0;A<f;A++){let C=m[A],R=x[A],D=_[A],F=v*w*4*A;for(let U=0;U<C.count;U++){let k=U*g;l===!0&&(s.fromBufferAttribute(C,U),M[F+k+0]=s.x,M[F+k+1]=s.y,M[F+k+2]=s.z,M[F+k+3]=0),p===!0&&(s.fromBufferAttribute(R,U),M[F+k+4]=s.x,M[F+k+5]=s.y,M[F+k+6]=s.z,M[F+k+7]=0),S===!0&&(s.fromBufferAttribute(D,U),M[F+k+8]=s.x,M[F+k+9]=s.y,M[F+k+10]=s.z,M[F+k+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:b,size:new Et(v,w)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let l=0;for(let S=0;S<h.length;S++)l+=h[S];let p=a.morphTargetsRelative?1:1-l;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Ox(n,t,e,i,s){let r=new WeakMap;function o(h){let u=s.render.frame,f=h.geometry,d=t.get(h,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==u&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let l=h.skeleton;r.get(l)!==u&&(l.update(),r.set(l,u))}return d}function a(){r=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var zx={[Cu]:"LINEAR_TONE_MAPPING",[Ru]:"REINHARD_TONE_MAPPING",[Pu]:"CINEON_TONE_MAPPING",[Iu]:"ACES_FILMIC_TONE_MAPPING",[Du]:"AGX_TONE_MAPPING",[Nu]:"NEUTRAL_TONE_MAPPING",[Lu]:"CUSTOM_TONE_MAPPING"};function kx(n,t,e,i,s,r){let o=new Pi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,depthTexture:s?new tr(t,e):void 0}),a=new Pi(t,e,{type:Ls,depthBuffer:!1,stencilBuffer:!1}),c=new cn;c.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let h=new Xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ke(c,h),f=new jo(-1,1,1,-1,0,1),d=null,l=null,p=!1,S,m=null,x=[],_=!1;this.setSize=function(y,v){o.setSize(y,v),a.setSize(y,v);for(let w=0;w<x.length;w++){let M=x[w];M.setSize&&M.setSize(y,v)}},this.setEffects=function(y){x=y,_=x.length>0&&x[0].isRenderPass===!0;let v=o.width,w=o.height;for(let M=0;M<x.length;M++){let b=x[M];b.setSize&&b.setSize(v,w)}},this.begin=function(y,v){if(p||y.toneMapping===hs&&x.length===0)return!1;if(m=v,v!==null){let w=v.width,M=v.height;(o.width!==w||o.height!==M)&&this.setSize(w,M)}return _===!1&&y.setRenderTarget(o),S=y.toneMapping,y.toneMapping=hs,!0},this.hasRenderPass=function(){return _},this.end=function(y,v){y.toneMapping=S,p=!0;let w=o,M=a;for(let b=0;b<x.length;b++){let g=x[b];if(g.enabled!==!1&&(g.render(y,M,w,v),g.needsSwap!==!1)){let T=w;w=M,M=T}}if(d!==y.outputColorSpace||l!==y.toneMapping){d=y.outputColorSpace,l=y.toneMapping,h.defines={},Oe.getTransfer(d)===qe&&(h.defines.SRGB_TRANSFER="");let b=zx[l];b&&(h.defines[b]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(m),y.render(u,f),m=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),a.dispose(),c.dispose(),h.dispose()}}var Gp=new Vn,ed=new tr(1,1),Vp=new Ga,Hp=new zl,Wp=new Ja,bp=[],Sp=[],wp=new Float32Array(16),Tp=new Float32Array(9),Ap=new Float32Array(4);function ra(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=bp[s];if(r===void 0&&(r=new Float32Array(s),bp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Hn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Wn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function tf(n,t){let e=Sp[t];e===void 0&&(e=new Int32Array(t),Sp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Gx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;n.uniform2fv(this.addr,t),Wn(e,t)}}function Hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Hn(e,t))return;n.uniform3fv(this.addr,t),Wn(e,t)}}function Wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;n.uniform4fv(this.addr,t),Wn(e,t)}}function Xx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Hn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Wn(e,t)}else{if(Hn(e,i))return;Ap.set(i),n.uniformMatrix2fv(this.addr,!1,Ap),Wn(e,i)}}function Yx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Hn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Wn(e,t)}else{if(Hn(e,i))return;Tp.set(i),n.uniformMatrix3fv(this.addr,!1,Tp),Wn(e,i)}}function qx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Hn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Wn(e,t)}else{if(Hn(e,i))return;wp.set(i),n.uniformMatrix4fv(this.addr,!1,wp),Wn(e,i)}}function Zx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;n.uniform2iv(this.addr,t),Wn(e,t)}}function $x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;n.uniform3iv(this.addr,t),Wn(e,t)}}function Kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;n.uniform4iv(this.addr,t),Wn(e,t)}}function jx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;n.uniform2uiv(this.addr,t),Wn(e,t)}}function t4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;n.uniform3uiv(this.addr,t),Wn(e,t)}}function e4(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;n.uniform4uiv(this.addr,t),Wn(e,t)}}function n4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ed.compareFunction=e.isReversedDepthBuffer()?Zh:qh,r=ed):r=Gp,e.setTexture2D(t||r,s)}function i4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Hp,s)}function s4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Wp,s)}function r4(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Vp,s)}function o4(n){switch(n){case 5126:return Gx;case 35664:return Vx;case 35665:return Hx;case 35666:return Wx;case 35674:return Xx;case 35675:return Yx;case 35676:return qx;case 5124:case 35670:return Zx;case 35667:case 35671:return Jx;case 35668:case 35672:return $x;case 35669:case 35673:return Kx;case 5125:return jx;case 36294:return Qx;case 36295:return t4;case 36296:return e4;case 35678:case 36198:case 36298:case 36306:case 35682:return n4;case 35679:case 36299:case 36307:return i4;case 35680:case 36300:case 36308:case 36293:return s4;case 36289:case 36303:case 36311:case 36292:return r4}}function a4(n,t){n.uniform1fv(this.addr,t)}function c4(n,t){let e=ra(t,this.size,2);n.uniform2fv(this.addr,e)}function l4(n,t){let e=ra(t,this.size,3);n.uniform3fv(this.addr,e)}function h4(n,t){let e=ra(t,this.size,4);n.uniform4fv(this.addr,e)}function f4(n,t){let e=ra(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function u4(n,t){let e=ra(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function d4(n,t){let e=ra(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function p4(n,t){n.uniform1iv(this.addr,t)}function m4(n,t){n.uniform2iv(this.addr,t)}function g4(n,t){n.uniform3iv(this.addr,t)}function x4(n,t){n.uniform4iv(this.addr,t)}function y4(n,t){n.uniform1uiv(this.addr,t)}function _4(n,t){n.uniform2uiv(this.addr,t)}function v4(n,t){n.uniform3uiv(this.addr,t)}function M4(n,t){n.uniform4uiv(this.addr,t)}function b4(n,t,e){let i=this.cache,s=t.length,r=tf(e,s);Hn(i,r)||(n.uniform1iv(this.addr,r),Wn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ed:o=Gp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function S4(n,t,e){let i=this.cache,s=t.length,r=tf(e,s);Hn(i,r)||(n.uniform1iv(this.addr,r),Wn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hp,r[o])}function w4(n,t,e){let i=this.cache,s=t.length,r=tf(e,s);Hn(i,r)||(n.uniform1iv(this.addr,r),Wn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wp,r[o])}function T4(n,t,e){let i=this.cache,s=t.length,r=tf(e,s);Hn(i,r)||(n.uniform1iv(this.addr,r),Wn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vp,r[o])}function A4(n){switch(n){case 5126:return a4;case 35664:return c4;case 35665:return l4;case 35666:return h4;case 35674:return f4;case 35675:return u4;case 35676:return d4;case 5124:case 35670:return p4;case 35667:case 35671:return m4;case 35668:case 35672:return g4;case 35669:case 35673:return x4;case 5125:return y4;case 36294:return _4;case 36295:return v4;case 36296:return M4;case 35678:case 36198:case 36298:case 36306:case 35682:return b4;case 35679:case 36299:case 36307:return S4;case 35680:case 36300:case 36308:case 36293:return w4;case 36289:case 36303:case 36311:case 36292:return T4}}var nd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=o4(e.type)}},id=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A4(e.type)}},sd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Qu=/(\w+)(\])?(\[|\.)?/g;function Ep(n,t){n.seq.push(t),n.map[t.id]=t}function E4(n,t,e){let i=n.name,s=i.length;for(Qu.lastIndex=0;;){let r=Qu.exec(i),o=Qu.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Ep(e,h===void 0?new nd(a,n,t):new id(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new sd(a),Ep(e,f)),e=f}}}var sa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);E4(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Cp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var C4=37297,R4=0;function P4(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Rp=new Se;function I4(n){Oe._getMatrix(Rp,Oe.workingColorSpace,n);let t=`mat3( ${Rp.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(n)){case Oa:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Pp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+P4(n.getShaderSource(t),a)}else return r}function L4(n,t){let e=I4(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var D4={[Cu]:"Linear",[Ru]:"Reinhard",[Pu]:"Cineon",[Iu]:"ACESFilmic",[Du]:"AgX",[Nu]:"Neutral",[Lu]:"Custom"};function N4(n,t){let e=D4[t];return e===void 0?(_e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $h=new V;function U4(){Oe.getLuminanceCoefficients($h);let n=$h.x.toFixed(4),t=$h.y.toFixed(4),e=$h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F4(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mc).join(`
`)}function B4(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function O4(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Mc(n){return n!==""}function Ip(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var z4=/^[ \t]*#include +<([\w\d./]+)>/gm;function rd(n){return n.replace(z4,G4)}var k4=new Map;function G4(n,t){let e=Le[t];if(e===void 0){let i=k4.get(t);if(i!==void 0)e=Le[i],_e('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return rd(e)}var V4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(n){return n.replace(V4,H4)}function H4(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Np(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var W4={[Fi]:"SHADOWMAP_TYPE_PCF",[Qo]:"SHADOWMAP_TYPE_VSM"};function X4(n){return W4[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y4={[Lr]:"ENVMAP_TYPE_CUBE",[no]:"ENVMAP_TYPE_CUBE",[fc]:"ENVMAP_TYPE_CUBE_UV"};function q4(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Y4[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Z4={[no]:"ENVMAP_MODE_REFRACTION"};function J4(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Z4[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $4={[hc]:"ENVMAP_BLENDING_MULTIPLY",[Z0]:"ENVMAP_BLENDING_MIX",[J0]:"ENVMAP_BLENDING_ADD"};function K4(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$4[n.combine]||"ENVMAP_BLENDING_NONE"}function j4(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Q4(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=X4(e),h=q4(e),u=J4(e),f=K4(e),d=j4(e),l=F4(e),p=B4(r),S=s.createProgram(),m,x,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Mc).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Mc).join(`
`),x.length>0&&(x+=`
`)):(m=[Np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mc).join(`
`),x=[Np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?Le.tonemapping_pars_fragment:"",e.toneMapping!==hs?N4("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,L4("linearToOutputTexel",e.outputColorSpace),U4(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mc).join(`
`)),o=rd(o),o=Ip(o,e),o=Lp(o,e),a=rd(a),a=Ip(a,e),a=Lp(a,e),o=Dp(o),a=Dp(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=_+m+o,v=_+x+a,w=Cp(s,s.VERTEX_SHADER,y),M=Cp(s,s.FRAGMENT_SHADER,v);s.attachShader(S,w),s.attachShader(S,M),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function b(C){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(S)||"",D=s.getShaderInfoLog(w)||"",F=s.getShaderInfoLog(M)||"",U=R.trim(),k=D.trim(),O=F.trim(),q=!0,at=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,S,w,M);else{let ut=Pp(s,w,"vertex"),nt=Pp(s,M,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+ut+`
`+nt)}else U!==""?_e("WebGLProgram: Program Info Log:",U):(k===""||O==="")&&(at=!1);at&&(C.diagnostics={runnable:q,programLog:U,vertexShader:{log:k,prefix:m},fragmentShader:{log:O,prefix:x}})}s.deleteShader(w),s.deleteShader(M),g=new sa(s,S),T=O4(s,S)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(S,C4)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R4++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=w,this.fragmentShader=M,this}var ty=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ad(t),e.set(t,i)),i}},ad=class{constructor(t){this.id=ty++,this.code=t,this.usedTimes=0}};function ey(n){return n===Ur||n===xc||n===yc}function ny(n,t,e,i,s,r){let o=new Vo,a=new od,c=new Set,h=[],u=new Map,f=i.logarithmicDepthBuffer,d=i.precision,l={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function S(g,T,A,C,R,D){let F=C.fog,U=R.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,q=t.get(g.envMap||k,O),at=q&&q.mapping===fc?q.image.height:null,ut=l[g.type];g.precision!==null&&(d=i.getMaxPrecision(g.precision),d!==g.precision&&_e("WebGLProgram.getParameters:",g.precision,"not supported, using",d,"instead."));let nt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,bt=nt!==void 0?nt.length:0,Dt=0;U.morphAttributes.position!==void 0&&(Dt=1),U.morphAttributes.normal!==void 0&&(Dt=2),U.morphAttributes.color!==void 0&&(Dt=3);let ne,gt,K,Ct;if(ut){let Jt=Ns[ut];ne=Jt.vertexShader,gt=Jt.fragmentShader}else{ne=g.vertexShader,gt=g.fragmentShader;let Jt=a.getVertexShaderStage(g),ge=a.getFragmentShaderStage(g);a.update(g,Jt,ge),K=Jt.id,Ct=ge.id}let z=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),yt=R.isInstancedMesh===!0,kt=R.isBatchedMesh===!0,te=!!g.map,Wt=!!g.matcap,ht=!!q,Y=!!g.aoMap,Z=!!g.lightMap,wt=!!g.bumpMap&&g.wireframe===!1,vt=!!g.normalMap,Pt=!!g.displacementMap,ot=!!g.emissiveMap,St=!!g.metalnessMap,qt=!!g.roughnessMap,H=g.anisotropy>0,Yt=g.clearcoat>0,Vt=g.dispersion>0,P=g.iridescence>0,E=g.sheen>0,J=g.transmission>0,et=H&&!!g.anisotropyMap,rt=Yt&&!!g.clearcoatMap,Nt=Yt&&!!g.clearcoatNormalMap,Zt=Yt&&!!g.clearcoatRoughnessMap,_t=P&&!!g.iridescenceMap,xt=P&&!!g.iridescenceThicknessMap,Ot=E&&!!g.sheenColorMap,fe=E&&!!g.sheenRoughnessMap,G=!!g.specularMap,Q=!!g.specularColorMap,it=!!g.specularIntensityMap,Tt=J&&!!g.transmissionMap,Ht=J&&!!g.thicknessMap,X=!!g.gradientMap,Rt=!!g.alphaMap,ft=g.alphaTest>0,Lt=!!g.alphaHash,Ut=!!g.extensions,Mt=hs;g.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Mt=n.toneMapping);let Xt={shaderID:ut,shaderType:g.type,shaderName:g.name,vertexShader:ne,fragmentShader:gt,defines:g.defines,customVertexShaderID:K,customFragmentShaderID:Ct,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:d,batching:kt,batchingColor:kt&&R._colorsTexture!==null,instancing:yt,instancingColor:yt&&R.instanceColor!==null,instancingMorph:yt&&R.morphTexture!==null,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:te,matcap:Wt,envMap:ht,envMapMode:ht&&q.mapping,envMapCubeUVHeight:at,aoMap:Y,lightMap:Z,bumpMap:wt,normalMap:vt,displacementMap:Pt,emissiveMap:ot,normalMapObjectSpace:vt&&g.normalMapType===j0,normalMapTangentSpace:vt&&g.normalMapType===na,packedNormalMap:vt&&g.normalMapType===na&&ey(g.normalMap.format),metalnessMap:St,roughnessMap:qt,anisotropy:H,anisotropyMap:et,clearcoat:Yt,clearcoatMap:rt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:Zt,dispersion:Vt,iridescence:P,iridescenceMap:_t,iridescenceThicknessMap:xt,sheen:E,sheenColorMap:Ot,sheenRoughnessMap:fe,specularMap:G,specularColorMap:Q,specularIntensityMap:it,transmission:J,transmissionMap:Tt,thicknessMap:Ht,gradientMap:X,opaque:g.transparent===!1&&g.blending===js&&g.alphaToCoverage===!1,alphaMap:Rt,alphaTest:ft,alphaHash:Lt,combine:g.combine,mapUv:te&&p(g.map.channel),aoMapUv:Y&&p(g.aoMap.channel),lightMapUv:Z&&p(g.lightMap.channel),bumpMapUv:wt&&p(g.bumpMap.channel),normalMapUv:vt&&p(g.normalMap.channel),displacementMapUv:Pt&&p(g.displacementMap.channel),emissiveMapUv:ot&&p(g.emissiveMap.channel),metalnessMapUv:St&&p(g.metalnessMap.channel),roughnessMapUv:qt&&p(g.roughnessMap.channel),anisotropyMapUv:et&&p(g.anisotropyMap.channel),clearcoatMapUv:rt&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Zt&&p(g.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:fe&&p(g.sheenRoughnessMap.channel),specularMapUv:G&&p(g.specularMap.channel),specularColorMapUv:Q&&p(g.specularColorMap.channel),specularIntensityMapUv:it&&p(g.specularIntensityMap.channel),transmissionMapUv:Tt&&p(g.transmissionMap.channel),thicknessMapUv:Ht&&p(g.thicknessMap.channel),alphaMapUv:Rt&&p(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(vt||H),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(te||Rt),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&vt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:j,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Dt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Mt,decodeVideoTexture:te&&g.map.isVideoTexture===!0&&Oe.getTransfer(g.map.colorSpace)===qe,decodeVideoTextureEmissive:ot&&g.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(g.emissiveMap.colorSpace)===qe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===we,flipSided:g.side===jn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ut&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&g.extensions.multiDraw===!0||kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function m(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)T.push(A),T.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(x(T,g),_(T,g),T.push(n.outputColorSpace)),T.push(g.customProgramCacheKey),T.join()}function x(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapCubeUVHeight),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.morphAttributeCount),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbes),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function _(g,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let T=l[g.type],A;if(T){let C=Ns[T];A=mp.clone(C.uniforms)}else A=g.uniforms;return A}function v(g,T){let A=u.get(T);return A!==void 0?++A.usedTimes:(A=new Q4(n,T,g,s),h.push(A),u.set(T,A)),A}function w(g){if(--g.usedTimes===0){let T=h.indexOf(g);h[T]=h[h.length-1],h.pop(),u.delete(g.cacheKey),g.destroy()}}function M(g){a.remove(g)}function b(){a.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:y,acquireProgram:v,releaseProgram:w,releaseShaderCache:M,programs:h,dispose:b}}function iy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function sy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Up(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Fp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let l=0;return d.isInstancedMesh&&(l+=2),d.isSkinnedMesh&&(l+=1),l}function a(d,l,p,S,m,x){let _=n[t];return _===void 0?(_={id:d.id,object:d,geometry:l,material:p,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:m,group:x},n[t]=_):(_.id=d.id,_.object=d,_.geometry=l,_.material=p,_.materialVariant=o(d),_.groupOrder=S,_.renderOrder=d.renderOrder,_.z=m,_.group=x),t++,_}function c(d,l,p,S,m,x){let _=a(d,l,p,S,m,x);p.transmission>0?i.push(_):p.transparent===!0?s.push(_):e.push(_)}function h(d,l,p,S,m,x){let _=a(d,l,p,S,m,x);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(d,l,p){e.length>1&&e.sort(d||sy),i.length>1&&i.sort(l||Up),s.length>1&&s.sort(l||Up),p&&(e.reverse(),i.reverse(),s.reverse())}function f(){for(let d=t,l=n.length;d<l;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:h,finish:f,sort:u}}function ry(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Fp,n.set(i,[o])):s>=r.length?(o=new Fp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function oy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new re};break;case"SpotLight":e={position:new V,direction:new V,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function ay(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var cy=0;function ly(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function hy(n){let t=new oy,e=ay(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new V);let s=new V,r=new Ce,o=new Ce;function a(h){let u=0,f=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let l=0,p=0,S=0,m=0,x=0,_=0,y=0,v=0,w=0,M=0,b=0;h.sort(ly);for(let T=0,A=h.length;T<A;T++){let C=h[T],R=C.color,D=C.intensity,F=C.distance,U=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ur?U=C.shadow.map.texture:U=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=R.r*D,f+=R.g*D,d+=R.b*D;else if(C.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(C.sh.coefficients[k],D);b++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,q=e.get(C);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,i.directionalShadow[l]=q,i.directionalShadowMap[l]=U,i.directionalShadowMatrix[l]=C.shadow.matrix,_++}i.directional[l]=k,l++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(R).multiplyScalar(D),k.distance=F,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[S]=k;let O=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,O.updateMatrices(C),C.castShadow&&M++),i.spotLightMatrix[S]=O.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,i.spotShadow[S]=q,i.spotShadowMap[S]=U,v++}S++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(R).multiplyScalar(D),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=k,m++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let O=C.shadow,q=e.get(C);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,q.shadowCameraNear=O.camera.near,q.shadowCameraFar=O.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=U,i.pointShadowMatrix[p]=C.shadow.matrix,y++}i.point[p]=k,p++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(D),k.groundColor.copy(C.groundColor).multiplyScalar(D),i.hemi[x]=k,x++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let g=i.hash;(g.directionalLength!==l||g.pointLength!==p||g.spotLength!==S||g.rectAreaLength!==m||g.hemiLength!==x||g.numDirectionalShadows!==_||g.numPointShadows!==y||g.numSpotShadows!==v||g.numSpotMaps!==w||g.numLightProbes!==b)&&(i.directional.length=l,i.spot.length=S,i.rectArea.length=m,i.point.length=p,i.hemi.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=b,g.directionalLength=l,g.pointLength=p,g.spotLength=S,g.rectAreaLength=m,g.hemiLength=x,g.numDirectionalShadows=_,g.numPointShadows=y,g.numSpotShadows=v,g.numSpotMaps=w,g.numLightProbes=b,i.version=cy++)}function c(h,u){let f=0,d=0,l=0,p=0,S=0,m=u.matrixWorldInverse;for(let x=0,_=h.length;x<_;x++){let y=h[x];if(y.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isSpotLight){let v=i.spot[l];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),l++}else if(y.isRectAreaLight){let v=i.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=i.hemi[S];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),S++}}}return{setup:a,setupView:c,state:i}}function Bp(n){let t=new hy(n),e=[],i=[],s=[];function r(d){f.camera=d,e.length=0,i.length=0,s.length=0}function o(d){e.push(d)}function a(d){i.push(d)}function c(d){s.push(d)}function h(){t.setup(e)}function u(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function fy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Bp(n),t.set(s,[a])):r>=o.length?(a=new Bp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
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
}`,py=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],my=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Op=new Ce,vc=new V,td=new V;function gy(n,t,e){let i=new Yo,s=new Et,r=new Et,o=new sn,a=new Yl,c=new ql,h={},u=e.maxTextureSize,f={[Ri]:jn,[jn]:Ri,[we]:we},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:uy,fragmentShader:dy}),l=d.clone();l.defines.HORIZONTAL_PASS=1;let p=new cn;p.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ke(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fi;let x=this.type;this.render=function(M,b,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===R0&&(_e("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Fi);let T=n.getRenderTarget(),A=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Is),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=x!==this.type;D&&b.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(U=>U.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,U=M.length;F<U;F++){let k=M[F],O=k.shadow;if(O===void 0){_e("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let q=O.getFrameExtents();s.multiply(q),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,O.mapSize.y=r.y));let at=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=at,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Qo){if(k.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Pi(s.x,s.y,{format:Ur,type:Ls,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new tr(s.x,s.y,Xi),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=Es,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=qn,O.map.depthTexture.magFilter=qn}else k.isPointLight?(O.map=new jh(s.x),O.map.depthTexture=new kl(s.x,fs)):(O.map=new Pi(s.x,s.y),O.map.depthTexture=new tr(s.x,s.y,fs)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=Es,this.type===Fi?(O.map.depthTexture.compareFunction=at?Zh:qh,O.map.depthTexture.minFilter=Gn,O.map.depthTexture.magFilter=Gn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=qn,O.map.depthTexture.magFilter=qn);O.camera.updateProjectionMatrix()}let ut=O.map.isWebGLCubeRenderTarget?6:1;for(let nt=0;nt<ut;nt++){if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,nt),n.clear();else{nt===0&&(n.setRenderTarget(O.map),n.clear());let bt=O.getViewport(nt);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),R.viewport(o)}if(k.isPointLight){let bt=O.camera,Dt=O.matrix,ne=k.distance||bt.far;ne!==bt.far&&(bt.far=ne,bt.updateProjectionMatrix()),vc.setFromMatrixPosition(k.matrixWorld),bt.position.copy(vc),td.copy(bt.position),td.add(py[nt]),bt.up.copy(my[nt]),bt.lookAt(td),bt.updateMatrixWorld(),Dt.makeTranslation(-vc.x,-vc.y,-vc.z),Op.multiplyMatrices(bt.projectionMatrix,bt.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Op,bt.coordinateSystem,bt.reversedDepth)}else O.updateMatrices(k);i=O.getFrustum(),v(b,g,O.camera,k,this.type)}O.isPointLightShadow!==!0&&this.type===Qo&&_(O,g),O.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(T,A,C)};function _(M,b){let g=t.update(S);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,l.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,l.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Pi(s.x,s.y,{format:Ur,type:Ls})),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(b,null,g,d,S,null),l.uniforms.shadow_pass.value=M.mapPass.texture,l.uniforms.resolution.value=M.mapSize,l.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(b,null,g,l,S,null)}function y(M,b,g,T){let A=null,C=g.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)A=C;else if(A=g.isPointLight===!0?c:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let R=A.uuid,D=b.uuid,F=h[R];F===void 0&&(F={},h[R]=F);let U=F[D];U===void 0&&(U=A.clone(),F[D]=U,b.addEventListener("dispose",w)),A=U}if(A.visible=b.visible,A.wireframe=b.wireframe,T===Qo?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:f[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,g.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=n.properties.get(A);R.light=g}return A}function v(M,b,g,T,A){if(M.visible===!1)return;if(M.layers.test(b.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&A===Qo)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,M.matrixWorld);let D=t.update(M),F=M.material;if(Array.isArray(F)){let U=D.groups;for(let k=0,O=U.length;k<O;k++){let q=U[k],at=F[q.materialIndex];if(at&&at.visible){let ut=y(M,at,T,A);M.onBeforeShadow(n,M,b,g,D,ut,q),n.renderBufferDirect(g,null,D,ut,M,q),M.onAfterShadow(n,M,b,g,D,ut,q)}}}else if(F.visible){let U=y(M,F,T,A);M.onBeforeShadow(n,M,b,g,D,U,null),n.renderBufferDirect(g,null,D,U,M,null),M.onAfterShadow(n,M,b,g,D,U,null)}}let R=M.children;for(let D=0,F=R.length;D<F;D++)v(R[D],b,g,T,A)}function w(M){M.target.removeEventListener("dispose",w);for(let g in h){let T=h[g],A=M.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}function xy(n,t){function e(){let X=!1,Rt=new sn,ft=null,Lt=new sn(0,0,0,0);return{setMask:function(Ut){ft!==Ut&&!X&&(n.colorMask(Ut,Ut,Ut,Ut),ft=Ut)},setLocked:function(Ut){X=Ut},setClear:function(Ut,Mt,Xt,Jt,ge){ge===!0&&(Ut*=Jt,Mt*=Jt,Xt*=Jt),Rt.set(Ut,Mt,Xt,Jt),Lt.equals(Rt)===!1&&(n.clearColor(Ut,Mt,Xt,Jt),Lt.copy(Rt))},reset:function(){X=!1,ft=null,Lt.set(-1,0,0,0)}}}function i(){let X=!1,Rt=!1,ft=null,Lt=null,Ut=null;return{setReversed:function(Mt){if(Rt!==Mt){let Xt=t.get("EXT_clip_control");Mt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Rt=Mt;let Jt=Ut;Ut=null,this.setClear(Jt)}},getReversed:function(){return Rt},setTest:function(Mt){Mt?z(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(Mt){ft!==Mt&&!X&&(n.depthMask(Mt),ft=Mt)},setFunc:function(Mt){if(Rt&&(Mt=cp[Mt]),Lt!==Mt){switch(Mt){case Cl:n.depthFunc(n.NEVER);break;case Rl:n.depthFunc(n.ALWAYS);break;case Pl:n.depthFunc(n.LESS);break;case jr:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Ll:n.depthFunc(n.GEQUAL);break;case Dl:n.depthFunc(n.GREATER);break;case Nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Lt=Mt}},setLocked:function(Mt){X=Mt},setClear:function(Mt){Ut!==Mt&&(Ut=Mt,Rt&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){X=!1,ft=null,Lt=null,Ut=null,Rt=!1}}}function s(){let X=!1,Rt=null,ft=null,Lt=null,Ut=null,Mt=null,Xt=null,Jt=null,ge=null;return{setTest:function(ve){X||(ve?z(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(ve){Rt!==ve&&!X&&(n.stencilMask(ve),Rt=ve)},setFunc:function(ve,un,W){(ft!==ve||Lt!==un||Ut!==W)&&(n.stencilFunc(ve,un,W),ft=ve,Lt=un,Ut=W)},setOp:function(ve,un,W){(Mt!==ve||Xt!==un||Jt!==W)&&(n.stencilOp(ve,un,W),Mt=ve,Xt=un,Jt=W)},setLocked:function(ve){X=ve},setClear:function(ve){ge!==ve&&(n.clearStencil(ve),ge=ve)},reset:function(){X=!1,Rt=null,ft=null,Lt=null,Ut=null,Mt=null,Xt=null,Jt=null,ge=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,h=new WeakMap,u={},f={},d={},l=new WeakMap,p=[],S=null,m=!1,x=null,_=null,y=null,v=null,w=null,M=null,b=null,g=new re(0,0,0),T=0,A=!1,C=null,R=null,D=null,F=null,U=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,at=n.getParameter(n.VERSION);at.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(at)[1]),O=q>=1):at.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),O=q>=2);let ut=null,nt={},bt=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),ne=new sn().fromArray(bt),gt=new sn().fromArray(Dt);function K(X,Rt,ft,Lt){let Ut=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(X,Mt),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<ft;Xt++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Rt,0,n.RGBA,1,1,Lt,0,n.RGBA,n.UNSIGNED_BYTE,Ut):n.texImage2D(Rt+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ut);return Mt}let Ct={};Ct[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(n.DEPTH_TEST),o.setFunc(jr),wt(!1),vt(Tu),z(n.CULL_FACE),Y(Is);function z(X){u[X]!==!0&&(n.enable(X),u[X]=!0)}function j(X){u[X]!==!1&&(n.disable(X),u[X]=!1)}function yt(X,Rt){return d[X]!==Rt?(n.bindFramebuffer(X,Rt),d[X]=Rt,X===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Rt),X===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Rt),!0):!1}function kt(X,Rt){let ft=p,Lt=!1;if(X){ft=l.get(Rt),ft===void 0&&(ft=[],l.set(Rt,ft));let Ut=X.textures;if(ft.length!==Ut.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Xt=Ut.length;Mt<Xt;Mt++)ft[Mt]=n.COLOR_ATTACHMENT0+Mt;ft.length=Ut.length,Lt=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,Lt=!0);Lt&&n.drawBuffers(ft)}function te(X){return S!==X?(n.useProgram(X),S=X,!0):!1}let Wt={[Ar]:n.FUNC_ADD,[I0]:n.FUNC_SUBTRACT,[L0]:n.FUNC_REVERSE_SUBTRACT};Wt[D0]=n.MIN,Wt[N0]=n.MAX;let ht={[U0]:n.ZERO,[F0]:n.ONE,[B0]:n.SRC_COLOR,[Al]:n.SRC_ALPHA,[H0]:n.SRC_ALPHA_SATURATE,[G0]:n.DST_COLOR,[z0]:n.DST_ALPHA,[O0]:n.ONE_MINUS_SRC_COLOR,[El]:n.ONE_MINUS_SRC_ALPHA,[V0]:n.ONE_MINUS_DST_COLOR,[k0]:n.ONE_MINUS_DST_ALPHA,[W0]:n.CONSTANT_COLOR,[X0]:n.ONE_MINUS_CONSTANT_COLOR,[Y0]:n.CONSTANT_ALPHA,[q0]:n.ONE_MINUS_CONSTANT_ALPHA};function Y(X,Rt,ft,Lt,Ut,Mt,Xt,Jt,ge,ve){if(X===Is){m===!0&&(j(n.BLEND),m=!1);return}if(m===!1&&(z(n.BLEND),m=!0),X!==P0){if(X!==x||ve!==A){if((_!==Ar||w!==Ar)&&(n.blendEquation(n.FUNC_ADD),_=Ar,w=Ar),ve)switch(X){case js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wi:n.blendFunc(n.ONE,n.ONE);break;case Au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ye("WebGLState: Invalid blending: ",X);break}else switch(X){case js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Au:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eu:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",X);break}y=null,v=null,M=null,b=null,g.set(0,0,0),T=0,x=X,A=ve}return}Ut=Ut||Rt,Mt=Mt||ft,Xt=Xt||Lt,(Rt!==_||Ut!==w)&&(n.blendEquationSeparate(Wt[Rt],Wt[Ut]),_=Rt,w=Ut),(ft!==y||Lt!==v||Mt!==M||Xt!==b)&&(n.blendFuncSeparate(ht[ft],ht[Lt],ht[Mt],ht[Xt]),y=ft,v=Lt,M=Mt,b=Xt),(Jt.equals(g)===!1||ge!==T)&&(n.blendColor(Jt.r,Jt.g,Jt.b,ge),g.copy(Jt),T=ge),x=X,A=!1}function Z(X,Rt){X.side===we?j(n.CULL_FACE):z(n.CULL_FACE);let ft=X.side===jn;Rt&&(ft=!ft),wt(ft),X.blending===js&&X.transparent===!1?Y(Is):Y(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Lt=X.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ot(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function wt(X){C!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),C=X)}function vt(X){X!==E0?(z(n.CULL_FACE),X!==R&&(X===Tu?n.cullFace(n.BACK):X===C0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),R=X}function Pt(X){X!==D&&(O&&n.lineWidth(X),D=X)}function ot(X,Rt,ft){X?(z(n.POLYGON_OFFSET_FILL),(F!==Rt||U!==ft)&&(F=Rt,U=ft,o.getReversed()&&(Rt=-Rt),n.polygonOffset(Rt,ft))):j(n.POLYGON_OFFSET_FILL)}function St(X){X?z(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function qt(X){X===void 0&&(X=n.TEXTURE0+k-1),ut!==X&&(n.activeTexture(X),ut=X)}function H(X,Rt,ft){ft===void 0&&(ut===null?ft=n.TEXTURE0+k-1:ft=ut);let Lt=nt[ft];Lt===void 0&&(Lt={type:void 0,texture:void 0},nt[ft]=Lt),(Lt.type!==X||Lt.texture!==Rt)&&(ut!==ft&&(n.activeTexture(ft),ut=ft),n.bindTexture(X,Rt||Ct[X]),Lt.type=X,Lt.texture=Rt)}function Yt(){let X=nt[ut];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Vt(){try{n.compressedTexImage2D(...arguments)}catch(X){ye("WebGLState:",X)}}function P(){try{n.compressedTexImage3D(...arguments)}catch(X){ye("WebGLState:",X)}}function E(){try{n.texSubImage2D(...arguments)}catch(X){ye("WebGLState:",X)}}function J(){try{n.texSubImage3D(...arguments)}catch(X){ye("WebGLState:",X)}}function et(){try{n.compressedTexSubImage2D(...arguments)}catch(X){ye("WebGLState:",X)}}function rt(){try{n.compressedTexSubImage3D(...arguments)}catch(X){ye("WebGLState:",X)}}function Nt(){try{n.texStorage2D(...arguments)}catch(X){ye("WebGLState:",X)}}function Zt(){try{n.texStorage3D(...arguments)}catch(X){ye("WebGLState:",X)}}function _t(){try{n.texImage2D(...arguments)}catch(X){ye("WebGLState:",X)}}function xt(){try{n.texImage3D(...arguments)}catch(X){ye("WebGLState:",X)}}function Ot(X){return f[X]!==void 0?f[X]:n.getParameter(X)}function fe(X,Rt){f[X]!==Rt&&(n.pixelStorei(X,Rt),f[X]=Rt)}function G(X){ne.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),ne.copy(X))}function Q(X){gt.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),gt.copy(X))}function it(X,Rt){let ft=h.get(Rt);ft===void 0&&(ft=new WeakMap,h.set(Rt,ft));let Lt=ft.get(X);Lt===void 0&&(Lt=n.getUniformBlockIndex(Rt,X.name),ft.set(X,Lt))}function Tt(X,Rt){let Lt=h.get(Rt).get(X);c.get(Rt)!==Lt&&(n.uniformBlockBinding(Rt,Lt,X.__bindingPointIndex),c.set(Rt,Lt))}function Ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},ut=null,nt={},d={},l=new WeakMap,p=[],S=null,m=!1,x=null,_=null,y=null,v=null,w=null,M=null,b=null,g=new re(0,0,0),T=0,A=!1,C=null,R=null,D=null,F=null,U=null,ne.set(0,0,n.canvas.width,n.canvas.height),gt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:j,bindFramebuffer:yt,drawBuffers:kt,useProgram:te,setBlending:Y,setMaterial:Z,setFlipSided:wt,setCullFace:vt,setLineWidth:Pt,setPolygonOffset:ot,setScissorTest:St,activeTexture:qt,bindTexture:H,unbindTexture:Yt,compressedTexImage2D:Vt,compressedTexImage3D:P,texImage2D:_t,texImage3D:xt,pixelStorei:fe,getParameter:Ot,updateUBOMapping:it,uniformBlockBinding:Tt,texStorage2D:Nt,texStorage3D:Zt,texSubImage2D:E,texSubImage3D:J,compressedTexSubImage2D:et,compressedTexSubImage3D:rt,scissor:G,viewport:Q,reset:Ht}}function yy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Et,u=new WeakMap,f=new Set,d,l=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(P,E){return p?new OffscreenCanvas(P,E):za("canvas")}function m(P,E,J){let et=1,rt=Vt(P);if((rt.width>J||rt.height>J)&&(et=J/Math.max(rt.width,rt.height)),et<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Nt=Math.floor(et*rt.width),Zt=Math.floor(et*rt.height);d===void 0&&(d=S(Nt,Zt));let _t=E?S(Nt,Zt):d;return _t.width=Nt,_t.height=Zt,_t.getContext("2d").drawImage(P,0,0,Nt,Zt),_e("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Nt+"x"+Zt+")."),_t}else return"data"in P&&_e("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function x(P){return P.generateMipmaps}function _(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,E,J,et,rt,Nt=!1){if(P!==null){if(n[P]!==void 0)return n[P];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Zt;et&&(Zt=t.get("EXT_texture_norm16"),Zt||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=E;if(E===n.RED&&(J===n.FLOAT&&(_t=n.R32F),J===n.HALF_FLOAT&&(_t=n.R16F),J===n.UNSIGNED_BYTE&&(_t=n.R8),J===n.UNSIGNED_SHORT&&Zt&&(_t=Zt.R16_EXT),J===n.SHORT&&Zt&&(_t=Zt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(_t=n.R8UI),J===n.UNSIGNED_SHORT&&(_t=n.R16UI),J===n.UNSIGNED_INT&&(_t=n.R32UI),J===n.BYTE&&(_t=n.R8I),J===n.SHORT&&(_t=n.R16I),J===n.INT&&(_t=n.R32I)),E===n.RG&&(J===n.FLOAT&&(_t=n.RG32F),J===n.HALF_FLOAT&&(_t=n.RG16F),J===n.UNSIGNED_BYTE&&(_t=n.RG8),J===n.UNSIGNED_SHORT&&Zt&&(_t=Zt.RG16_EXT),J===n.SHORT&&Zt&&(_t=Zt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(_t=n.RG8UI),J===n.UNSIGNED_SHORT&&(_t=n.RG16UI),J===n.UNSIGNED_INT&&(_t=n.RG32UI),J===n.BYTE&&(_t=n.RG8I),J===n.SHORT&&(_t=n.RG16I),J===n.INT&&(_t=n.RG32I)),E===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(_t=n.RGB8UI),J===n.UNSIGNED_SHORT&&(_t=n.RGB16UI),J===n.UNSIGNED_INT&&(_t=n.RGB32UI),J===n.BYTE&&(_t=n.RGB8I),J===n.SHORT&&(_t=n.RGB16I),J===n.INT&&(_t=n.RGB32I)),E===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(_t=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(_t=n.RGBA16UI),J===n.UNSIGNED_INT&&(_t=n.RGBA32UI),J===n.BYTE&&(_t=n.RGBA8I),J===n.SHORT&&(_t=n.RGBA16I),J===n.INT&&(_t=n.RGBA32I)),E===n.RGB&&(J===n.UNSIGNED_SHORT&&Zt&&(_t=Zt.RGB16_EXT),J===n.SHORT&&Zt&&(_t=Zt.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(_t=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(_t=n.R11F_G11F_B10F)),E===n.RGBA){let xt=Nt?Oa:Oe.getTransfer(rt);J===n.FLOAT&&(_t=n.RGBA32F),J===n.HALF_FLOAT&&(_t=n.RGBA16F),J===n.UNSIGNED_BYTE&&(_t=xt===qe?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Zt&&(_t=Zt.RGBA16_EXT),J===n.SHORT&&Zt&&(_t=Zt.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(_t=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(_t=n.RGB5_A1)}return(_t===n.R16F||_t===n.R32F||_t===n.RG16F||_t===n.RG32F||_t===n.RGBA16F||_t===n.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function w(P,E){let J;return P?E===null||E===fs||E===ea?J=n.DEPTH24_STENCIL8:E===Xi?J=n.DEPTH32F_STENCIL8:E===ta&&(J=n.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===fs||E===ea?J=n.DEPTH_COMPONENT24:E===Xi?J=n.DEPTH_COMPONENT32F:E===ta&&(J=n.DEPTH_COMPONENT16),J}function M(P,E){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==qn&&P.minFilter!==Gn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function b(P){let E=P.target;E.removeEventListener("dispose",b),T(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&f.delete(E)}function g(P){let E=P.target;E.removeEventListener("dispose",g),C(E)}function T(P){let E=i.get(P);if(E.__webglInit===void 0)return;let J=P.source,et=l.get(J);if(et){let rt=et[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&A(P),Object.keys(et).length===0&&l.delete(J)}i.remove(P)}function A(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let J=P.source,et=l.get(J);delete et[E.__cacheKey],o.memory.textures--}function C(P){let E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let rt=0;rt<E.__webglFramebuffer[et].length;rt++)n.deleteFramebuffer(E.__webglFramebuffer[et][rt]);else n.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)n.deleteFramebuffer(E.__webglFramebuffer[et]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let J=P.textures;for(let et=0,rt=J.length;et<rt;et++){let Nt=i.get(J[et]);Nt.__webglTexture&&(n.deleteTexture(Nt.__webglTexture),o.memory.textures--),i.remove(J[et])}i.remove(P)}let R=0;function D(){R=0}function F(){return R}function U(P){R=P}function k(){let P=R;return P>=s.maxTextures&&_e("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function O(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function q(P,E){let J=i.get(P);if(P.isVideoTexture&&H(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){let et=P.image;if(et===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{j(J,P,E);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+E)}function at(P,E){let J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){j(J,P,E);return}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+E)}function ut(P,E){let J=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){j(J,P,E);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+E)}function nt(P,E){let J=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&J.__version!==P.version){yt(J,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+E)}let bt={[vi]:n.REPEAT,[ws]:n.CLAMP_TO_EDGE,[Yn]:n.MIRRORED_REPEAT},Dt={[qn]:n.NEAREST,[$0]:n.NEAREST_MIPMAP_NEAREST,[uc]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[lh]:n.LINEAR_MIPMAP_NEAREST,[Dr]:n.LINEAR_MIPMAP_LINEAR},ne={[Q0]:n.NEVER,[sp]:n.ALWAYS,[tp]:n.LESS,[qh]:n.LEQUAL,[ep]:n.EQUAL,[Zh]:n.GEQUAL,[np]:n.GREATER,[ip]:n.NOTEQUAL};function gt(P,E){if(E.type===Xi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Gn||E.magFilter===lh||E.magFilter===uc||E.magFilter===Dr||E.minFilter===Gn||E.minFilter===lh||E.minFilter===uc||E.minFilter===Dr)&&_e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,bt[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,bt[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,bt[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Dt[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Dt[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ne[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qn||E.minFilter!==uc&&E.minFilter!==Dr||E.type===Xi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function K(P,E){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",b));let et=E.source,rt=l.get(et);rt===void 0&&(rt={},l.set(et,rt));let Nt=O(E);if(Nt!==P.__cacheKey){rt[Nt]===void 0&&(rt[Nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),rt[Nt].usedTimes++;let Zt=rt[P.__cacheKey];Zt!==void 0&&(rt[P.__cacheKey].usedTimes--,Zt.usedTimes===0&&A(E)),P.__cacheKey=Nt,P.__webglTexture=rt[Nt].texture}return J}function Ct(P,E,J){return Math.floor(Math.floor(P/J)/E)}function z(P,E,J,et){let Nt=P.updateRanges;if(Nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,J,et,E.data);else{Nt.sort((fe,G)=>fe.start-G.start);let Zt=0;for(let fe=1;fe<Nt.length;fe++){let G=Nt[Zt],Q=Nt[fe],it=G.start+G.count,Tt=Ct(Q.start,E.width,4),Ht=Ct(G.start,E.width,4);Q.start<=it+1&&Tt===Ht&&Ct(Q.start+Q.count-1,E.width,4)===Tt?G.count=Math.max(G.count,Q.start+Q.count-G.start):(++Zt,Nt[Zt]=Q)}Nt.length=Zt+1;let _t=e.getParameter(n.UNPACK_ROW_LENGTH),xt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ot=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let fe=0,G=Nt.length;fe<G;fe++){let Q=Nt[fe],it=Math.floor(Q.start/4),Tt=Math.ceil(Q.count/4),Ht=it%E.width,X=Math.floor(it/E.width),Rt=Tt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(n.UNPACK_SKIP_ROWS,X),e.texSubImage2D(n.TEXTURE_2D,0,Ht,X,Rt,ft,J,et,E.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,_t),e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function j(P,E,J){let et=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=n.TEXTURE_3D);let rt=K(P,E),Nt=E.source;e.bindTexture(et,P.__webglTexture,n.TEXTURE0+J);let Zt=i.get(Nt);if(Nt.version!==Zt.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ft=Oe.getPrimaries(Oe.workingColorSpace),Lt=E.colorSpace===ir?null:Oe.getPrimaries(E.colorSpace),Ut=E.colorSpace===ir||ft===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let xt=m(E.image,!1,s.maxTextureSize);xt=Yt(E,xt);let Ot=r.convert(E.format,E.colorSpace),fe=r.convert(E.type),G=v(E.internalFormat,Ot,fe,E.normalized,E.colorSpace,E.isVideoTexture);gt(et,E);let Q,it=E.mipmaps,Tt=E.isVideoTexture!==!0,Ht=Zt.__version===void 0||rt===!0,X=Nt.dataReady,Rt=M(E,xt);if(E.isDepthTexture)G=w(E.format===Nr,E.type),Ht&&(Tt?e.texStorage2D(n.TEXTURE_2D,1,G,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,G,xt.width,xt.height,0,Ot,fe,null));else if(E.isDataTexture)if(it.length>0){Tt&&Ht&&e.texStorage2D(n.TEXTURE_2D,Rt,G,it[0].width,it[0].height);for(let ft=0,Lt=it.length;ft<Lt;ft++)Q=it[ft],Tt?X&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,Ot,fe,Q.data):e.texImage2D(n.TEXTURE_2D,ft,G,Q.width,Q.height,0,Ot,fe,Q.data);E.generateMipmaps=!1}else Tt?(Ht&&e.texStorage2D(n.TEXTURE_2D,Rt,G,xt.width,xt.height),X&&z(E,xt,Ot,fe)):e.texImage2D(n.TEXTURE_2D,0,G,xt.width,xt.height,0,Ot,fe,xt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Tt&&Ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,G,it[0].width,it[0].height,xt.depth);for(let ft=0,Lt=it.length;ft<Lt;ft++)if(Q=it[ft],E.format!==Yi)if(Ot!==null)if(Tt){if(X)if(E.layerUpdates.size>0){let Ut=Zu(Q.width,Q.height,E.format,E.type);for(let Mt of E.layerUpdates){let Xt=Q.data.subarray(Mt*Ut/Q.data.BYTES_PER_ELEMENT,(Mt+1)*Ut/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Mt,Q.width,Q.height,1,Ot,Xt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,xt.depth,Ot,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,G,Q.width,Q.height,xt.depth,0,Q.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?X&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,xt.depth,Ot,fe,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,G,Q.width,Q.height,xt.depth,0,Ot,fe,Q.data)}else{Tt&&Ht&&e.texStorage2D(n.TEXTURE_2D,Rt,G,it[0].width,it[0].height);for(let ft=0,Lt=it.length;ft<Lt;ft++)Q=it[ft],E.format!==Yi?Ot!==null?Tt?X&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,Ot,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,G,Q.width,Q.height,0,Q.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?X&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,Ot,fe,Q.data):e.texImage2D(n.TEXTURE_2D,ft,G,Q.width,Q.height,0,Ot,fe,Q.data)}else if(E.isDataArrayTexture)if(Tt){if(Ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,G,xt.width,xt.height,xt.depth),X)if(E.layerUpdates.size>0){let ft=Zu(xt.width,xt.height,E.format,E.type);for(let Lt of E.layerUpdates){let Ut=xt.data.subarray(Lt*ft/xt.data.BYTES_PER_ELEMENT,(Lt+1)*ft/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Lt,xt.width,xt.height,1,Ot,fe,Ut)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ot,fe,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,G,xt.width,xt.height,xt.depth,0,Ot,fe,xt.data);else if(E.isData3DTexture)Tt?(Ht&&e.texStorage3D(n.TEXTURE_3D,Rt,G,xt.width,xt.height,xt.depth),X&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ot,fe,xt.data)):e.texImage3D(n.TEXTURE_3D,0,G,xt.width,xt.height,xt.depth,0,Ot,fe,xt.data);else if(E.isFramebufferTexture){if(Ht)if(Tt)e.texStorage2D(n.TEXTURE_2D,Rt,G,xt.width,xt.height);else{let ft=xt.width,Lt=xt.height;for(let Ut=0;Ut<Rt;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,G,ft,Lt,0,Ot,fe,null),ft>>=1,Lt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let ft=n.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),xt.parentNode!==ft){ft.appendChild(xt),f.add(E),ft.onpaint=Lt=>{let Ut=Lt.changedElements;for(let Mt of f)Ut.includes(Mt.image)&&(Mt.needsUpdate=!0)},ft.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,xt);else{let Ut=n.RGBA,Mt=n.RGBA,Xt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ut,Mt,Xt,xt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(Tt&&Ht){let ft=Vt(it[0]);e.texStorage2D(n.TEXTURE_2D,Rt,G,ft.width,ft.height)}for(let ft=0,Lt=it.length;ft<Lt;ft++)Q=it[ft],Tt?X&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Ot,fe,Q):e.texImage2D(n.TEXTURE_2D,ft,G,Ot,fe,Q);E.generateMipmaps=!1}else if(Tt){if(Ht){let ft=Vt(xt);e.texStorage2D(n.TEXTURE_2D,Rt,G,ft.width,ft.height)}X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ot,fe,xt)}else e.texImage2D(n.TEXTURE_2D,0,G,Ot,fe,xt);x(E)&&_(et),Zt.__version=Nt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function yt(P,E,J){if(E.image.length!==6)return;let et=K(P,E),rt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+J);let Nt=i.get(rt);if(rt.version!==Nt.__version||et===!0){e.activeTexture(n.TEXTURE0+J);let Zt=Oe.getPrimaries(Oe.workingColorSpace),_t=E.colorSpace===ir?null:Oe.getPrimaries(E.colorSpace),xt=E.colorSpace===ir||Zt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Ot=E.isCompressedTexture||E.image[0].isCompressedTexture,fe=E.image[0]&&E.image[0].isDataTexture,G=[];for(let Mt=0;Mt<6;Mt++)!Ot&&!fe?G[Mt]=m(E.image[Mt],!0,s.maxCubemapSize):G[Mt]=fe?E.image[Mt].image:E.image[Mt],G[Mt]=Yt(E,G[Mt]);let Q=G[0],it=r.convert(E.format,E.colorSpace),Tt=r.convert(E.type),Ht=v(E.internalFormat,it,Tt,E.normalized,E.colorSpace),X=E.isVideoTexture!==!0,Rt=Nt.__version===void 0||et===!0,ft=rt.dataReady,Lt=M(E,Q);gt(n.TEXTURE_CUBE_MAP,E);let Ut;if(Ot){X&&Rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Ht,Q.width,Q.height);for(let Mt=0;Mt<6;Mt++){Ut=G[Mt].mipmaps;for(let Xt=0;Xt<Ut.length;Xt++){let Jt=Ut[Xt];E.format!==Yi?it!==null?X?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,0,0,Jt.width,Jt.height,it,Jt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,Ht,Jt.width,Jt.height,0,Jt.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,0,0,Jt.width,Jt.height,it,Tt,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,Ht,Jt.width,Jt.height,0,it,Tt,Jt.data)}}}else{if(Ut=E.mipmaps,X&&Rt){Ut.length>0&&Lt++;let Mt=Vt(G[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,Ht,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(fe){X?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,G[Mt].width,G[Mt].height,it,Tt,G[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Ht,G[Mt].width,G[Mt].height,0,it,Tt,G[Mt].data);for(let Xt=0;Xt<Ut.length;Xt++){let ge=Ut[Xt].image[Mt].image;X?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,0,0,ge.width,ge.height,it,Tt,ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,Ht,ge.width,ge.height,0,it,Tt,ge.data)}}else{X?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,it,Tt,G[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,Ht,it,Tt,G[Mt]);for(let Xt=0;Xt<Ut.length;Xt++){let Jt=Ut[Xt];X?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,0,0,it,Tt,Jt.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,Ht,it,Tt,Jt.image[Mt])}}}x(E)&&_(n.TEXTURE_CUBE_MAP),Nt.__version=rt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function kt(P,E,J,et,rt,Nt){let Zt=r.convert(J.format,J.colorSpace),_t=r.convert(J.type),xt=v(J.internalFormat,Zt,_t,J.normalized,J.colorSpace),Ot=i.get(E),fe=i.get(J);if(fe.__renderTarget=E,!Ot.__hasExternalTextures){let G=Math.max(1,E.width>>Nt),Q=Math.max(1,E.height>>Nt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,Nt,xt,G,Q,E.depth,0,Zt,_t,null):e.texImage2D(rt,Nt,xt,G,Q,0,Zt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),qt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,rt,fe.__webglTexture,0,St(E)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,rt,fe.__webglTexture,Nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(P,E,J){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let et=E.depthTexture,rt=et&&et.isDepthTexture?et.type:null,Nt=w(E.stencilBuffer,rt),Zt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;qt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(E),Nt,E.width,E.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(E),Nt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Zt,n.RENDERBUFFER,P)}else{let et=E.textures;for(let rt=0;rt<et.length;rt++){let Nt=et[rt],Zt=r.convert(Nt.format,Nt.colorSpace),_t=r.convert(Nt.type),xt=v(Nt.internalFormat,Zt,_t,Nt.normalized,Nt.colorSpace);qt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(E),xt,E.width,E.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(E),xt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,xt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(P,E,J){let et=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(E.depthTexture);if(rt.__renderTarget=E,(!rt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),et){if(rt.__webglInit===void 0&&(rt.__webglInit=!0,E.depthTexture.addEventListener("dispose",b)),rt.__webglTexture===void 0){rt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),gt(n.TEXTURE_CUBE_MAP,E.depthTexture);let Ot=r.convert(E.depthTexture.format),fe=r.convert(E.depthTexture.type),G;E.depthTexture.format===Es?G=n.DEPTH_COMPONENT24:E.depthTexture.format===Nr&&(G=n.DEPTH24_STENCIL8);for(let Q=0;Q<6;Q++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,G,E.width,E.height,0,Ot,fe,null)}}else q(E.depthTexture,0);let Nt=rt.__webglTexture,Zt=St(E),_t=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,xt=E.depthTexture.format===Nr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Es)qt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,_t,Nt,0,Zt):n.framebufferTexture2D(n.FRAMEBUFFER,xt,_t,Nt,0);else if(E.depthTexture.format===Nr)qt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,_t,Nt,0,Zt):n.framebufferTexture2D(n.FRAMEBUFFER,xt,_t,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(P){let E=i.get(P),J=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let et=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){let rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",rt)};et.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=et}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(J)for(let et=0;et<6;et++)Wt(E.__webglFramebuffer[et],P,et);else{let et=P.texture.mipmaps;et&&et.length>0?Wt(E.__webglFramebuffer[0],P,0):Wt(E.__webglFramebuffer,P,0)}else if(J){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=n.createRenderbuffer(),te(E.__webglDepthbuffer[et],P,!1);else{let rt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=E.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,Nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Nt)}}else{let et=P.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),te(E.__webglDepthbuffer,P,!1);else{let rt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Nt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(P,E,J){let et=i.get(P);E!==void 0&&kt(et.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&ht(P)}function Z(P){let E=P.texture,J=i.get(P),et=i.get(E);P.addEventListener("dispose",g);let rt=P.textures,Nt=P.isWebGLCubeRenderTarget===!0,Zt=rt.length>1;if(Zt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=E.version,o.memory.textures++),Nt){J.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer[_t]=[];for(let xt=0;xt<E.mipmaps.length;xt++)J.__webglFramebuffer[_t][xt]=n.createFramebuffer()}else J.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer=[];for(let _t=0;_t<E.mipmaps.length;_t++)J.__webglFramebuffer[_t]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Zt)for(let _t=0,xt=rt.length;_t<xt;_t++){let Ot=i.get(rt[_t]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&qt(P)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let _t=0;_t<rt.length;_t++){let xt=rt[_t];J.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[_t]);let Ot=r.convert(xt.format,xt.colorSpace),fe=r.convert(xt.type),G=v(xt.internalFormat,Ot,fe,xt.normalized,xt.colorSpace,P.isXRRenderTarget===!0),Q=St(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,G,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,J.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),te(J.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),gt(n.TEXTURE_CUBE_MAP,E);for(let _t=0;_t<6;_t++)if(E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)kt(J.__webglFramebuffer[_t][xt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,xt);else kt(J.__webglFramebuffer[_t],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);x(E)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Zt){for(let _t=0,xt=rt.length;_t<xt;_t++){let Ot=rt[_t],fe=i.get(Ot),G=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(G=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(G,fe.__webglTexture),gt(G,Ot),kt(J.__webglFramebuffer,P,Ot,n.COLOR_ATTACHMENT0+_t,G,0),x(Ot)&&_(G)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_t=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,et.__webglTexture),gt(_t,E),E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)kt(J.__webglFramebuffer[xt],P,E,n.COLOR_ATTACHMENT0,_t,xt);else kt(J.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,_t,0);x(E)&&_(_t),e.unbindTexture()}P.depthBuffer&&ht(P)}function wt(P){let E=P.textures;for(let J=0,et=E.length;J<et;J++){let rt=E[J];if(x(rt)){let Nt=y(P),Zt=i.get(rt).__webglTexture;e.bindTexture(Nt,Zt),_(Nt),e.unbindTexture()}}}let vt=[],Pt=[];function ot(P){if(P.samples>0){if(qt(P)===!1){let E=P.textures,J=P.width,et=P.height,rt=n.COLOR_BUFFER_BIT,Nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Zt=i.get(P),_t=E.length>1;if(_t)for(let Ot=0;Ot<E.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer);let xt=P.texture.mipmaps;xt&&xt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Ot=0;Ot<E.length;Ot++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Zt.__webglColorRenderbuffer[Ot]);let fe=i.get(E[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,fe,0)}n.blitFramebuffer(0,0,J,et,0,0,J,et,rt,n.NEAREST),c===!0&&(vt.length=0,Pt.length=0,vt.push(n.COLOR_ATTACHMENT0+Ot),P.depthBuffer&&P.resolveDepthBuffer===!1&&(vt.push(Nt),Pt.push(Nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Ot=0;Ot<E.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Zt.__webglColorRenderbuffer[Ot]);let fe=i.get(E[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,fe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function St(P){return Math.min(s.maxSamples,P.samples)}function qt(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function H(P){let E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function Yt(P,E){let J=P.colorSpace,et=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==Ba&&J!==ir&&(Oe.getTransfer(J)===qe?(et!==Yi||rt!==bi)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",J)),E}function Vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.getTextureUnits=F,this.setTextureUnits=U,this.setTexture2D=q,this.setTexture2DArray=at,this.setTexture3D=ut,this.setTextureCube=nt,this.rebindTextures=Y,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=qt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function _y(n,t){function e(i,s=ir){let r,o=Oe.getTransfer(s);if(i===bi)return n.UNSIGNED_BYTE;if(i===fh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fu)return n.BYTE;if(i===Bu)return n.SHORT;if(i===ta)return n.UNSIGNED_SHORT;if(i===hh)return n.INT;if(i===fs)return n.UNSIGNED_INT;if(i===Xi)return n.FLOAT;if(i===Ls)return n.HALF_FLOAT;if(i===ku)return n.ALPHA;if(i===Gu)return n.RGB;if(i===Yi)return n.RGBA;if(i===Es)return n.DEPTH_COMPONENT;if(i===Nr)return n.DEPTH_STENCIL;if(i===dh)return n.RED;if(i===ph)return n.RED_INTEGER;if(i===Ur)return n.RG;if(i===mh)return n.RG_INTEGER;if(i===gh)return n.RGBA_INTEGER;if(i===dc||i===pc||i===mc||i===gc)if(o===qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===dc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xh||i===yh||i===_h||i===vh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mh||i===bh||i===Sh||i===wh||i===Th||i===xc||i===Ah)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mh||i===bh)return o===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wh)return r.COMPRESSED_R11_EAC;if(i===Th)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xc)return r.COMPRESSED_RG11_EAC;if(i===Ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eh||i===Ch||i===Rh||i===Ph||i===Ih||i===Lh||i===Dh||i===Nh||i===Uh||i===Fh||i===Bh||i===Oh||i===zh||i===kh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ch)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ph)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ih)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kh)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gh||i===Vh||i===Hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gh)return o===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wh||i===Xh||i===yc||i===Yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,My=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new $a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Mn({vertexShader:vy,fragmentShader:My,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new ae(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends Cs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,f=null,d=null,l=null,p=null,S=typeof XRWebGLBinding<"u",m=new cd,x={},_=e.getContextAttributes(),y=null,v=null,w=[],M=[],b=new Et,g=null,T=new an;T.viewport=new sn;let A=new an;A.viewport=new sn;let C=[T,A],R=new oh,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Ct=w[K];return Ct===void 0&&(Ct=new Ho,w[K]=Ct),Ct.getTargetRaySpace()},this.getControllerGrip=function(K){let Ct=w[K];return Ct===void 0&&(Ct=new Ho,w[K]=Ct),Ct.getGripSpace()},this.getHand=function(K){let Ct=w[K];return Ct===void 0&&(Ct=new Ho,w[K]=Ct),Ct.getHandSpace()};function U(K){let Ct=M.indexOf(K.inputSource);if(Ct===-1)return;let z=w[Ct];z!==void 0&&(z.update(K.inputSource,K.frame,h||o),z.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",O);for(let K=0;K<w.length;K++){let Ct=M[K];Ct!==null&&(M[K]=null,w[K].disconnect(Ct))}D=null,F=null,m.reset();for(let K in x)delete x[K];t.setRenderTarget(y),l=null,d=null,f=null,s=null,v=null,gt.stop(),i.isPresenting=!1,t.setPixelRatio(g),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return d!==null?d:l},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await e.makeXRCompatible(),g=t.getPixelRatio(),t.getSize(b),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,j=null,yt=null;_.depth&&(yt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=_.stencil?Nr:Es,j=_.stencil?ea:fs);let kt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Pi(d.textureWidth,d.textureHeight,{format:Yi,type:bi,depthTexture:new tr(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};l=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:l}),t.setPixelRatio(1),t.setSize(l.framebufferWidth,l.framebufferHeight,!1),v=new Pi(l.framebufferWidth,l.framebufferHeight,{format:Yi,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(K){for(let Ct=0;Ct<K.removed.length;Ct++){let z=K.removed[Ct],j=M.indexOf(z);j>=0&&(M[j]=null,w[j].disconnect(z))}for(let Ct=0;Ct<K.added.length;Ct++){let z=K.added[Ct],j=M.indexOf(z);if(j===-1){for(let kt=0;kt<w.length;kt++)if(kt>=M.length){M.push(z),j=kt;break}else if(M[kt]===null){M[kt]=z,j=kt;break}if(j===-1)break}let yt=w[j];yt&&yt.connect(z)}}let q=new V,at=new V;function ut(K,Ct,z){q.setFromMatrixPosition(Ct.matrixWorld),at.setFromMatrixPosition(z.matrixWorld);let j=q.distanceTo(at),yt=Ct.projectionMatrix.elements,kt=z.projectionMatrix.elements,te=yt[14]/(yt[10]-1),Wt=yt[14]/(yt[10]+1),ht=(yt[9]+1)/yt[5],Y=(yt[9]-1)/yt[5],Z=(yt[8]-1)/yt[0],wt=(kt[8]+1)/kt[0],vt=te*Z,Pt=te*wt,ot=j/(-Z+wt),St=ot*-Z;if(Ct.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(St),K.translateZ(ot),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),yt[10]===-1)K.projectionMatrix.copy(Ct.projectionMatrix),K.projectionMatrixInverse.copy(Ct.projectionMatrixInverse);else{let qt=te+ot,H=Wt+ot,Yt=vt-St,Vt=Pt+(j-St),P=ht*Wt/H*qt,E=Y*Wt/H*qt;K.projectionMatrix.makePerspective(Yt,Vt,P,E,qt,H),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function nt(K,Ct){Ct===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Ct.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Ct=K.near,z=K.far;m.texture!==null&&(m.depthNear>0&&(Ct=m.depthNear),m.depthFar>0&&(z=m.depthFar)),R.near=A.near=T.near=Ct,R.far=A.far=T.far=z,(D!==R.near||F!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,F=R.far),R.layers.mask=K.layers.mask|6,T.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let j=K.parent,yt=R.cameras;nt(R,j);for(let kt=0;kt<yt.length;kt++)nt(yt[kt],j);yt.length===2?ut(R,T,A):R.projectionMatrix.copy(T.projectionMatrix),bt(K,R,j)};function bt(K,Ct,z){z===null?K.matrix.copy(Ct.matrixWorld):(K.matrix.copy(z.matrixWorld),K.matrix.invert(),K.matrix.multiply(Ct.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Ct.projectionMatrix),K.projectionMatrixInverse.copy(Ct.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ko*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&l===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(K){return x[K]};let Dt=null;function ne(K,Ct){if(u=Ct.getViewerPose(h||o),p=Ct,u!==null){let z=u.views;l!==null&&(t.setRenderTargetFramebuffer(v,l.framebuffer),t.setRenderTarget(v));let j=!1;z.length!==R.cameras.length&&(R.cameras.length=0,j=!0);for(let Wt=0;Wt<z.length;Wt++){let ht=z[Wt],Y=null;if(l!==null)Y=l.getViewport(ht);else{let wt=f.getViewSubImage(d,ht);Y=wt.viewport,Wt===0&&(t.setRenderTargetTextures(v,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(v))}let Z=C[Wt];Z===void 0&&(Z=new an,Z.layers.enable(Wt),Z.viewport=new sn,C[Wt]=Z),Z.matrix.fromArray(ht.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ht.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Y.x,Y.y,Y.width,Y.height),Wt===0&&(R.matrix.copy(Z.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),j===!0&&R.cameras.push(Z)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=i.getBinding();let Wt=f.getDepthInformation(z[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(yt&&yt.includes("camera-access")&&S){t.state.unbindTexture(),f=i.getBinding();for(let Wt=0;Wt<z.length;Wt++){let ht=z[Wt].camera;if(ht){let Y=x[ht];Y||(Y=new $a,x[ht]=Y);let Z=f.getCameraImage(ht);Y.sourceTexture=Z}}}}for(let z=0;z<w.length;z++){let j=M[z],yt=w[z];j!==null&&yt!==void 0&&yt.update(j,Ct,h||o)}Dt&&Dt(K,Ct),Ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ct}),p=null}let gt=new zp;gt.setAnimationLoop(ne),this.setAnimationLoop=function(K){Dt=K},this.dispose=function(){}}},by=new Ce,Xp=new Se;Xp.set(-1,0,0,0,1,0,0,0,1);function Sy(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,Xu(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,_,y,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&l(m,x,v)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),S(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?c(m,x,_,y):x.isSpriteMaterial?h(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===jn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===jn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let _=t.get(x),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(by.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xp),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,_,y){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*_,m.scale.value=y*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function l(m,x,_){m.ior.value=x.ior,x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===jn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function S(m,x){let _=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let M=w.program;i.uniformBlockBinding(v,M)}function h(v,w){let M=s[v.id];M===void 0&&(m(v),M=u(v),s[v.id]=M,v.addEventListener("dispose",_));let b=w.program;i.updateUBOMapping(v,b);let g=t.render.frame;r[v.id]!==g&&(d(v),r[v.id]=g)}function u(v){let w=f();v.__bindingPointIndex=w;let M=n.createBuffer(),b=v.__size,g=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,b,g),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,M),M}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return ye("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=s[v.id],M=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let g=0,T=M.length;g<T;g++){let A=M[g];if(Array.isArray(A))for(let C=0,R=A.length;C<R;C++)l(A[C],g,C,b);else l(A,g,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(v,w,M,b){if(S(v,w,M,b)===!0){let g=v.__offset,T=v.value;if(Array.isArray(T)){let A=0;for(let C=0;C<T.length;C++){let R=T[C],D=x(R);p(R,v.__data,A),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(A+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(T,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,g,v.__data)}}function p(v,w,M){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,M)}function S(v,w,M,b){let g=v.value,T=w+"_"+M;if(b[T]===void 0)return typeof g=="number"||typeof g=="boolean"?b[T]=g:ArrayBuffer.isView(g)?b[T]=g.slice():b[T]=g.clone(),!0;{let A=b[T];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return b[T]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(A.equals(g)===!1)return A.copy(g),!0}}return!1}function m(v){let w=v.uniforms,M=0,b=16;for(let T=0,A=w.length;T<A;T++){let C=Array.isArray(w[T])?w[T]:[w[T]];for(let R=0,D=C.length;R<D;R++){let F=C[R],U=Array.isArray(F.value)?F.value:[F.value];for(let k=0,O=U.length;k<O;k++){let q=U[k],at=x(q),ut=M%b,nt=ut%at.boundary,bt=ut+nt;M+=nt,bt!==0&&b-bt<at.storage&&(M+=b-bt),F.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=at.storage}}}let g=M%b;return g>0&&(M+=b-g),v.__size=M,v.__cache={},this}function x(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",v),w}function _(v){let w=v.target;w.removeEventListener("dispose",_);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function y(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:h,dispose:y}}var Ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ds=null;function Ay(){return Ds===null&&(Ds=new Za(Ty,16,16,Ur,Ls),Ds.name="DFG_LUT",Ds.minFilter=Gn,Ds.magFilter=Gn,Ds.wrapS=ws,Ds.wrapT=ws,Ds.generateMipmaps=!1,Ds.needsUpdate=!0),Ds}var Us=class{constructor(t={}){let{canvas:e=rp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:l=bi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let S=l,m=new Set([gh,mh,ph]),x=new Set([bi,fs,ta,ea,fh,uh]),_=new Uint32Array(4),y=new Int32Array(4),v=new V,w=null,M=null,b=[],g=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,R=null,D=null,F=null,U=null;this._outputColorSpace=en;let k=0,O=0,q=null,at=-1,ut=null,nt=new sn,bt=new sn,Dt=null,ne=new re(0),gt=0,K=e.width,Ct=e.height,z=1,j=null,yt=null,kt=new sn(0,0,K,Ct),te=new sn(0,0,K,Ct),Wt=!1,ht=new Yo,Y=!1,Z=!1,wt=new Ce,vt=new V,Pt=new sn,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function qt(){return q===null?z:1}let H=i;function Yt(I,$){return e.getContext(I,$)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"185"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",un,!1),H===null){let $="webgl2";if(H=Yt($,I),H===null)throw Yt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(I){throw ye("WebGLRenderer: "+I.message),I}let Vt,P,E,J,et,rt,Nt,Zt,_t,xt,Ot,fe,G,Q,it,Tt,Ht,X,Rt,ft,Lt,Ut,Mt;function Xt(){Vt=new Dx(H),Vt.init(),Lt=new _y(H,Vt),P=new Tx(H,Vt,t,Lt),E=new xy(H,Vt),P.reversedDepthBuffer&&d&&E.buffers.depth.setReversed(!0),D=H.createFramebuffer(),F=H.createFramebuffer(),U=H.createFramebuffer(),J=new Fx(H),et=new iy,rt=new yy(H,Vt,E,et,P,Lt,J),Nt=new Lx(A),Zt=new k2(H),Ut=new Sx(H,Zt),_t=new Nx(H,Zt,J,Ut),xt=new Ox(H,_t,Zt,Ut,J),X=new Bx(H,P,rt),it=new Ax(et),Ot=new ny(A,Nt,Vt,P,Ut,it),fe=new Sy(A,et),G=new ry,Q=new fy(Vt),Ht=new bx(A,Nt,E,xt,p,c),Tt=new gy(A,xt,P),Mt=new wy(H,J,P,E),Rt=new wx(H,Vt,J),ft=new Ux(H,Vt,J),J.programs=Ot.programs,A.capabilities=P,A.extensions=Vt,A.properties=et,A.renderLists=G,A.shadowMap=Tt,A.state=E,A.info=J}Xt(),S!==bi&&(T=new kx(S,e.width,e.height,a,s,r));let Jt=new ld(A,H);this.xr=Jt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let I=Vt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Vt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(I){I!==void 0&&(z=I,this.setSize(K,Ct,!1))},this.getSize=function(I){return I.set(K,Ct)},this.setSize=function(I,$,pt=!0){if(Jt.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}K=I,Ct=$,e.width=Math.floor(I*z),e.height=Math.floor($*z),pt===!0&&(e.style.width=I+"px",e.style.height=$+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,I,$)},this.getDrawingBufferSize=function(I){return I.set(K*z,Ct*z).floor()},this.setDrawingBufferSize=function(I,$,pt){K=I,Ct=$,z=pt,e.width=Math.floor(I*pt),e.height=Math.floor($*pt),this.setViewport(0,0,I,$)},this.setEffects=function(I){if(S===bi){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let $=0;$<I.length;$++)if(I[$].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(nt)},this.getViewport=function(I){return I.copy(kt)},this.setViewport=function(I,$,pt,L){I.isVector4?kt.set(I.x,I.y,I.z,I.w):kt.set(I,$,pt,L),E.viewport(nt.copy(kt).multiplyScalar(z).round())},this.getScissor=function(I){return I.copy(te)},this.setScissor=function(I,$,pt,L){I.isVector4?te.set(I.x,I.y,I.z,I.w):te.set(I,$,pt,L),E.scissor(bt.copy(te).multiplyScalar(z).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(I){E.setScissorTest(Wt=I)},this.setOpaqueSort=function(I){j=I},this.setTransparentSort=function(I){yt=I},this.getClearColor=function(I){return I.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(I=!0,$=!0,pt=!0){let L=0;if(I){let B=!1;if(q!==null){let tt=q.texture.format;B=m.has(tt)}if(B){let tt=q.texture.type,lt=x.has(tt),mt=Ht.getClearColor(),Bt=Ht.getClearAlpha(),At=mt.r,Qt=mt.g,zt=mt.b;lt?(_[0]=At,_[1]=Qt,_[2]=zt,_[3]=Bt,H.clearBufferuiv(H.COLOR,0,_)):(y[0]=At,y[1]=Qt,y[2]=zt,y[3]=Bt,H.clearBufferiv(H.COLOR,0,y))}else L|=H.COLOR_BUFFER_BIT}$&&(L|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(L|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L!==0&&H.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",un,!1),Ht.dispose(),G.dispose(),Q.dispose(),et.dispose(),Nt.dispose(),xt.dispose(),Ut.dispose(),Mt.dispose(),Ot.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",xe),Jt.removeEventListener("sessionend",tn),Ye.stop()};function ge(I){I.preventDefault(),ka("WebGLRenderer: Context Lost."),C=!0}function ve(){ka("WebGLRenderer: Context Restored."),C=!1;let I=J.autoReset,$=Tt.enabled,pt=Tt.autoUpdate,L=Tt.needsUpdate,B=Tt.type;Xt(),J.autoReset=I,Tt.enabled=$,Tt.autoUpdate=pt,Tt.needsUpdate=L,Tt.type=B}function un(I){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function W(I){let $=I.target;$.removeEventListener("dispose",W),dt($)}function dt(I){Ft(I),et.remove(I)}function Ft(I){let $=et.get(I).programs;$!==void 0&&($.forEach(function(pt){Ot.releaseProgram(pt)}),I.isShaderMaterial&&Ot.releaseShaderCache(I))}this.renderBufferDirect=function(I,$,pt,L,B,tt){$===null&&($=ot);let lt=B.isMesh&&B.matrixWorld.determinantAffine()<0,mt=mr(I,$,pt,L,B);E.setMaterial(L,lt);let Bt=pt.index,At=1;if(L.wireframe===!0){if(Bt=_t.getWireframeAttribute(pt),Bt===void 0)return;At=2}let Qt=pt.drawRange,zt=pt.attributes.position,Gt=Qt.start*At,ue=(Qt.start+Qt.count)*At;tt!==null&&(Gt=Math.max(Gt,tt.start*At),ue=Math.min(ue,(tt.start+tt.count)*At)),Bt!==null?(Gt=Math.max(Gt,0),ue=Math.min(ue,Bt.count)):zt!=null&&(Gt=Math.max(Gt,0),ue=Math.min(ue,zt.count));let Ie=ue-Gt;if(Ie<0||Ie===1/0)return;Ut.setup(B,L,mt,pt,Bt);let Pe,Te=Rt;if(Bt!==null&&(Pe=Zt.get(Bt),Te=ft,Te.setIndex(Pe)),B.isMesh)L.wireframe===!0?(E.setLineWidth(L.wireframeLinewidth*qt()),Te.setMode(H.LINES)):Te.setMode(H.TRIANGLES);else if(B.isLine){let He=L.linewidth;He===void 0&&(He=1),E.setLineWidth(He*qt()),B.isLineSegments?Te.setMode(H.LINES):B.isLineLoop?Te.setMode(H.LINE_LOOP):Te.setMode(H.LINE_STRIP)}else B.isPoints?Te.setMode(H.POINTS):B.isSprite&&Te.setMode(H.TRIANGLES);if(B.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Te.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let He=B._multiDrawStarts,le=B._multiDrawCounts,On=B._multiDrawCount,Ee=Bt?Zt.get(Bt).bytesPerElement:1,In=et.get(L).currentProgram.getUniforms();for(let xi=0;xi<On;xi++)In.setValue(H,"_gl_DrawID",xi),Te.render(He[xi]/Ee,le[xi])}else if(B.isInstancedMesh)Te.renderInstances(Gt,Ie,B.count);else if(pt.isInstancedBufferGeometry){let He=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,le=Math.min(pt.instanceCount,He);Te.renderInstances(Gt,Ie,le)}else Te.render(Gt,Ie)};function Kt(I,$,pt){I.transparent===!0&&I.side===we&&I.forceSinglePass===!1?(I.side=jn,I.needsUpdate=!0,pr(I,$,pt),I.side=Ri,I.needsUpdate=!0,pr(I,$,pt),I.side=we):pr(I,$,pt)}this.compile=function(I,$,pt=null){pt===null&&(pt=I),M=Q.get(pt),M.init($),g.push(M),pt.traverseVisible(function(B){B.isLight&&B.layers.test($.layers)&&(M.pushLight(B),B.castShadow&&M.pushShadow(B))}),I!==pt&&I.traverseVisible(function(B){B.isLight&&B.layers.test($.layers)&&(M.pushLight(B),B.castShadow&&M.pushShadow(B))}),M.setupLights();let L=new Set;return I.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let tt=B.material;if(tt)if(Array.isArray(tt))for(let lt=0;lt<tt.length;lt++){let mt=tt[lt];Kt(mt,pt,B),L.add(mt)}else Kt(tt,pt,B),L.add(tt)}),M=g.pop(),L},this.compileAsync=function(I,$,pt=null){let L=this.compile(I,$,pt);return new Promise(B=>{function tt(){if(L.forEach(function(lt){et.get(lt).currentProgram.isReady()&&L.delete(lt)}),L.size===0){B(I);return}setTimeout(tt,10)}Vt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let pe=null;function De(I){pe&&pe(I)}function xe(){Ye.stop()}function tn(){Ye.start()}let Ye=new zp;Ye.setAnimationLoop(De),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(I){pe=I,Jt.setAnimationLoop(I),I===null?Ye.stop():Ye.start()},Jt.addEventListener("sessionstart",xe),Jt.addEventListener("sessionend",tn),this.render=function(I,$){if($!==void 0&&$.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(I,$);let pt=Jt.enabled===!0&&Jt.isPresenting===!0,L=T!==null&&(q===null||pt)&&T.begin(A,q);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera($),$=Jt.getCamera()),I.isScene===!0&&I.onBeforeRender(A,I,$,q),M=Q.get(I,g.length),M.init($),M.state.textureUnits=rt.getTextureUnits(),g.push(M),wt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ht.setFromProjectionMatrix(wt,os,$.reversedDepth),Z=this.localClippingEnabled,Y=it.init(this.clippingPlanes,Z),w=G.get(I,b.length),w.init(),b.push(w),Jt.enabled===!0&&Jt.isPresenting===!0){let lt=A.xr.getDepthSensingMesh();lt!==null&&$n(lt,$,-1/0,A.sortObjects)}$n(I,$,0,A.sortObjects),w.finish(),A.sortObjects===!0&&w.sort(j,yt,$.reversedDepth),St=Jt.enabled===!1||Jt.isPresenting===!1||Jt.hasDepthSensing()===!1,St&&Ht.addToRenderList(w,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Y===!0&&it.beginShadows();let B=M.state.shadowsArray;if(Tt.render(B,I,$),Y===!0&&it.endShadows(),(L&&T.hasRenderPass())===!1){let lt=w.opaque,mt=w.transmissive;if(M.setupLights(),$.isArrayCamera){let Bt=$.cameras;if(mt.length>0)for(let At=0,Qt=Bt.length;At<Qt;At++){let zt=Bt[At];Bn(lt,mt,I,zt)}St&&Ht.render(I);for(let At=0,Qt=Bt.length;At<Qt;At++){let zt=Bt[At];Kn(w,I,zt,zt.viewport)}}else mt.length>0&&Bn(lt,mt,I,$),St&&Ht.render(I),Kn(w,I,$)}q!==null&&O===0&&(rt.updateMultisampleRenderTarget(q),rt.updateRenderTargetMipmap(q)),L&&T.end(A),I.isScene===!0&&I.onAfterRender(A,I,$),Ut.resetDefaultState(),at=-1,ut=null,g.pop(),g.length>0?(M=g[g.length-1],rt.setTextureUnits(M.state.textureUnits),Y===!0&&it.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,R!==null&&R.renderEnd()};function $n(I,$,pt,L){if(I.visible===!1)return;if(I.layers.test($.layers)){if(I.isGroup)pt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update($);else if(I.isLightProbeGrid)M.pushLightProbeGrid(I);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ht.intersectsSprite(I)){L&&Pt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(wt);let lt=xt.update(I),mt=I.material;mt.visible&&w.push(I,lt,mt,pt,Pt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ht.intersectsObject(I))){let lt=xt.update(I),mt=I.material;if(L&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Pt.copy(I.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Pt.copy(lt.boundingSphere.center)),Pt.applyMatrix4(I.matrixWorld).applyMatrix4(wt)),Array.isArray(mt)){let Bt=lt.groups;for(let At=0,Qt=Bt.length;At<Qt;At++){let zt=Bt[At],Gt=mt[zt.materialIndex];Gt&&Gt.visible&&w.push(I,lt,Gt,pt,Pt.z,zt)}}else mt.visible&&w.push(I,lt,mt,pt,Pt.z,null)}}let tt=I.children;for(let lt=0,mt=tt.length;lt<mt;lt++)$n(tt[lt],$,pt,L)}function Kn(I,$,pt,L){let{opaque:B,transmissive:tt,transparent:lt}=I;M.setupLightsView(pt),Y===!0&&it.setGlobalState(A.clippingPlanes,pt),L&&E.viewport(nt.copy(L)),B.length>0&&Tn(B,$,pt),tt.length>0&&Tn(tt,$,pt),lt.length>0&&Tn(lt,$,pt),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Bn(I,$,pt,L){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[L.id]===void 0){let Gt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[L.id]=new Pi(1,1,{generateMipmaps:!0,type:Gt?Ls:bi,minFilter:Dr,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let tt=M.state.transmissionRenderTarget[L.id],lt=L.viewport||nt;tt.setSize(lt.z*A.transmissionResolutionScale,lt.w*A.transmissionResolutionScale);let mt=A.getRenderTarget(),Bt=A.getActiveCubeFace(),At=A.getActiveMipmapLevel();A.setRenderTarget(tt),A.getClearColor(ne),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),St&&Ht.render(pt);let Qt=A.toneMapping;A.toneMapping=hs;let zt=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),M.setupLightsView(L),Y===!0&&it.setGlobalState(A.clippingPlanes,L),Tn(I,pt,L),rt.updateMultisampleRenderTarget(tt),rt.updateRenderTargetMipmap(tt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let ue=0,Ie=$.length;ue<Ie;ue++){let Pe=$[ue],{object:Te,geometry:He,material:le,group:On}=Pe;if(le.side===we&&Te.layers.test(L.layers)){let Ee=le.side;le.side=jn,le.needsUpdate=!0,ki(Te,pt,L,He,le,On),le.side=Ee,le.needsUpdate=!0,Gt=!0}}Gt===!0&&(rt.updateMultisampleRenderTarget(tt),rt.updateRenderTargetMipmap(tt))}A.setRenderTarget(mt,Bt,At),A.setClearColor(ne,gt),zt!==void 0&&(L.viewport=zt),A.toneMapping=Qt}function Tn(I,$,pt){let L=$.isScene===!0?$.overrideMaterial:null;for(let B=0,tt=I.length;B<tt;B++){let lt=I[B],{object:mt,geometry:Bt,group:At}=lt,Qt=lt.material;Qt.allowOverride===!0&&L!==null&&(Qt=L),mt.layers.test(pt.layers)&&ki(mt,$,pt,Bt,Qt,At)}}function ki(I,$,pt,L,B,tt){I.onBeforeRender(A,$,pt,L,B,tt),I.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),B.onBeforeRender(A,$,pt,L,I,tt),B.transparent===!0&&B.side===we&&B.forceSinglePass===!1?(B.side=jn,B.needsUpdate=!0,A.renderBufferDirect(pt,$,L,B,I,tt),B.side=Ri,B.needsUpdate=!0,A.renderBufferDirect(pt,$,L,B,I,tt),B.side=we):A.renderBufferDirect(pt,$,L,B,I,tt),I.onAfterRender(A,$,pt,L,B,tt)}function pr(I,$,pt){$.isScene!==!0&&($=ot);let L=et.get(I),B=M.state.lights,tt=M.state.shadowsArray,lt=B.state.version,mt=Ot.getParameters(I,B.state,tt,$,pt,M.state.lightProbeGridArray),Bt=Ot.getProgramCacheKey(mt),At=L.programs;L.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?$.environment:null,L.fog=$.fog;let Qt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;L.envMap=Nt.get(I.envMap||L.environment,Qt),L.envMapRotation=L.environment!==null&&I.envMap===null?$.environmentRotation:I.envMapRotation,At===void 0&&(I.addEventListener("dispose",W),At=new Map,L.programs=At);let zt=At.get(Bt);if(zt!==void 0){if(L.currentProgram===zt&&L.lightsStateVersion===lt)return Hs(I,mt),zt}else mt.uniforms=Ot.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,pt,mt),I.onBeforeCompile(mt,A),zt=Ot.acquireProgram(mt,Bt),At.set(Bt,zt),L.uniforms=mt.uniforms;let Gt=L.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Gt.clippingPlanes=it.uniform),Hs(I,mt),L.needsLights=qc(I),L.lightsStateVersion=lt,L.needsLights&&(Gt.ambientLightColor.value=B.state.ambient,Gt.lightProbe.value=B.state.probe,Gt.directionalLights.value=B.state.directional,Gt.directionalLightShadows.value=B.state.directionalShadow,Gt.spotLights.value=B.state.spot,Gt.spotLightShadows.value=B.state.spotShadow,Gt.rectAreaLights.value=B.state.rectArea,Gt.ltc_1.value=B.state.rectAreaLTC1,Gt.ltc_2.value=B.state.rectAreaLTC2,Gt.pointLights.value=B.state.point,Gt.pointLightShadows.value=B.state.pointShadow,Gt.hemisphereLights.value=B.state.hemi,Gt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Gt.spotLightMatrix.value=B.state.spotLightMatrix,Gt.spotLightMap.value=B.state.spotLightMap,Gt.pointShadowMatrix.value=B.state.pointShadowMatrix),L.lightProbeGrid=M.state.lightProbeGridArray.length>0,L.currentProgram=zt,L.uniformsList=null,zt}function Vs(I){if(I.uniformsList===null){let $=I.currentProgram.getUniforms();I.uniformsList=sa.seqWithValue($.seq,I.uniforms)}return I.uniformsList}function Hs(I,$){let pt=et.get(I);pt.outputColorSpace=$.outputColorSpace,pt.batching=$.batching,pt.batchingColor=$.batchingColor,pt.instancing=$.instancing,pt.instancingColor=$.instancingColor,pt.instancingMorph=$.instancingMorph,pt.skinning=$.skinning,pt.morphTargets=$.morphTargets,pt.morphNormals=$.morphNormals,pt.morphColors=$.morphColors,pt.morphTargetsCount=$.morphTargetsCount,pt.numClippingPlanes=$.numClippingPlanes,pt.numIntersection=$.numClipIntersection,pt.vertexAlphas=$.vertexAlphas,pt.vertexTangents=$.vertexTangents,pt.toneMapping=$.toneMapping}function Gi(I,$){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;v.setFromMatrixPosition($.matrixWorld);for(let pt=0,L=I.length;pt<L;pt++){let B=I[pt];if(B.texture!==null&&B.boundingBox.containsPoint(v))return B}return null}function mr(I,$,pt,L,B){$.isScene!==!0&&($=ot),rt.resetTextureUnits();let tt=$.fog,lt=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?$.environment:null,mt=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Oe.workingColorSpace,Bt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,At=Nt.get(L.envMap||lt,Bt),Qt=L.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,zt=!!pt.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),Gt=!!pt.morphAttributes.position,ue=!!pt.morphAttributes.normal,Ie=!!pt.morphAttributes.color,Pe=hs;L.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Pe=A.toneMapping);let Te=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,He=Te!==void 0?Te.length:0,le=et.get(L),On=M.state.lights;if(Y===!0&&(Z===!0||I!==ut)){let je=I===ut&&L.id===at;it.setState(L,I,je)}let Ee=!1;L.version===le.__version?(le.needsLights&&le.lightsStateVersion!==On.state.version||le.outputColorSpace!==mt||B.isBatchedMesh&&le.batching===!1||!B.isBatchedMesh&&le.batching===!0||B.isBatchedMesh&&le.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&le.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&le.instancing===!1||!B.isInstancedMesh&&le.instancing===!0||B.isSkinnedMesh&&le.skinning===!1||!B.isSkinnedMesh&&le.skinning===!0||B.isInstancedMesh&&le.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&le.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&le.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&le.instancingMorph===!1&&B.morphTexture!==null||le.envMap!==At||L.fog===!0&&le.fog!==tt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==it.numPlanes||le.numIntersection!==it.numIntersection)||le.vertexAlphas!==Qt||le.vertexTangents!==zt||le.morphTargets!==Gt||le.morphNormals!==ue||le.morphColors!==Ie||le.toneMapping!==Pe||le.morphTargetsCount!==He||!!le.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(Ee=!0):(Ee=!0,le.__version=L.version);let In=le.currentProgram;Ee===!0&&(In=pr(L,$,B),R&&L.isNodeMaterial&&R.onUpdateProgram(L,In,le));let xi=!1,_s=!1,gr=!1,Ze=In.getUniforms(),gn=le.uniforms;if(E.useProgram(In.program)&&(xi=!0,_s=!0,gr=!0),L.id!==at&&(at=L.id,_s=!0),le.needsLights){let je=Gi(M.state.lightProbeGridArray,B);le.lightProbeGrid!==je&&(le.lightProbeGrid=je,_s=!0)}if(xi||ut!==I){E.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ze.setValue(H,"projectionMatrix",I.projectionMatrix),Ze.setValue(H,"viewMatrix",I.matrixWorldInverse);let Ms=Ze.map.cameraPosition;Ms!==void 0&&Ms.setValue(H,vt.setFromMatrixPosition(I.matrixWorld)),P.logarithmicDepthBuffer&&Ze.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&Ze.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),ut!==I&&(ut=I,_s=!0,gr=!0)}if(le.needsLights&&(On.state.directionalShadowMap.length>0&&Ze.setValue(H,"directionalShadowMap",On.state.directionalShadowMap,rt),On.state.spotShadowMap.length>0&&Ze.setValue(H,"spotShadowMap",On.state.spotShadowMap,rt),On.state.pointShadowMap.length>0&&Ze.setValue(H,"pointShadowMap",On.state.pointShadowMap,rt)),B.isSkinnedMesh){Ze.setOptional(H,B,"bindMatrix"),Ze.setOptional(H,B,"bindMatrixInverse");let je=B.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Ze.setValue(H,"boneTexture",je.boneTexture,rt))}B.isBatchedMesh&&(Ze.setOptional(H,B,"batchingTexture"),Ze.setValue(H,"batchingTexture",B._matricesTexture,rt),Ze.setOptional(H,B,"batchingIdTexture"),Ze.setValue(H,"batchingIdTexture",B._indirectTexture,rt),Ze.setOptional(H,B,"batchingColorTexture"),B._colorsTexture!==null&&Ze.setValue(H,"batchingColorTexture",B._colorsTexture,rt));let vs=pt.morphAttributes;if((vs.position!==void 0||vs.normal!==void 0||vs.color!==void 0)&&X.update(B,pt,In),(_s||le.receiveShadow!==B.receiveShadow)&&(le.receiveShadow=B.receiveShadow,Ze.setValue(H,"receiveShadow",B.receiveShadow)),(L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial)&&L.envMap===null&&$.environment!==null&&(gn.envMapIntensity.value=$.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=Ay()),_s){if(Ze.setValue(H,"toneMappingExposure",A.toneMappingExposure),le.needsLights&&ga(gn,gr),tt&&L.fog===!0&&fe.refreshFogUniforms(gn,tt),fe.refreshMaterialUniforms(gn,L,z,Ct,M.state.transmissionRenderTarget[I.id]),le.needsLights&&le.lightProbeGrid){let je=le.lightProbeGrid;gn.probesSH.value=je.texture,gn.probesMin.value.copy(je.boundingBox.min),gn.probesMax.value.copy(je.boundingBox.max),gn.probesResolution.value.copy(je.resolution)}sa.upload(H,Vs(le),gn,rt)}if(L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(sa.upload(H,Vs(le),gn,rt),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&Ze.setValue(H,"center",B.center),Ze.setValue(H,"modelViewMatrix",B.modelViewMatrix),Ze.setValue(H,"normalMatrix",B.normalMatrix),Ze.setValue(H,"modelMatrix",B.matrixWorld),L.uniformsGroups!==void 0){let je=L.uniformsGroups;for(let Ms=0,xr=je.length;Ms<xr;Ms++){let Zc=je[Ms];Mt.update(Zc,In),Mt.bind(Zc,In)}}return In}function ga(I,$){I.ambientLightColor.needsUpdate=$,I.lightProbe.needsUpdate=$,I.directionalLights.needsUpdate=$,I.directionalLightShadows.needsUpdate=$,I.pointLights.needsUpdate=$,I.pointLightShadows.needsUpdate=$,I.spotLights.needsUpdate=$,I.spotLightShadows.needsUpdate=$,I.rectAreaLights.needsUpdate=$,I.hemisphereLights.needsUpdate=$}function qc(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(I,$,pt){let L=et.get(I);L.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),et.get(I.texture).__webglTexture=$,et.get(I.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:pt,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,$){let pt=et.get(I);pt.__webglFramebuffer=$,pt.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(I,$=0,pt=0){q=I,k=$,O=pt;let L=null,B=!1,tt=!1;if(I){let mt=et.get(I);if(mt.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(H.FRAMEBUFFER,mt.__webglFramebuffer),nt.copy(I.viewport),bt.copy(I.scissor),Dt=I.scissorTest,E.viewport(nt),E.scissor(bt),E.setScissorTest(Dt),at=-1;return}else if(mt.__webglFramebuffer===void 0)rt.setupRenderTarget(I);else if(mt.__hasExternalTextures)rt.rebindTextures(I,et.get(I.texture).__webglTexture,et.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Qt=I.depthTexture;if(mt.__boundDepthTexture!==Qt){if(Qt!==null&&et.has(Qt)&&(I.width!==Qt.image.width||I.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(I)}}let Bt=I.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(tt=!0);let At=et.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(At[$])?L=At[$][pt]:L=At[$],B=!0):I.samples>0&&rt.useMultisampledRTT(I)===!1?L=et.get(I).__webglMultisampledFramebuffer:Array.isArray(At)?L=At[pt]:L=At,nt.copy(I.viewport),bt.copy(I.scissor),Dt=I.scissorTest}else nt.copy(kt).multiplyScalar(z).floor(),bt.copy(te).multiplyScalar(z).floor(),Dt=Wt;if(pt!==0&&(L=D),E.bindFramebuffer(H.FRAMEBUFFER,L)&&E.drawBuffers(I,L),E.viewport(nt),E.scissor(bt),E.setScissorTest(Dt),B){let mt=et.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt.__webglTexture,pt)}else if(tt){let mt=$;for(let Bt=0;Bt<I.textures.length;Bt++){let At=et.get(I.textures[Bt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Bt,At.__webglTexture,pt,mt)}}else if(I!==null&&pt!==0){let mt=et.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mt.__webglTexture,pt)}at=-1},this.readRenderTargetPixels=function(I,$,pt,L,B,tt,lt,mt=0){if(!(I&&I.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=et.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&lt!==void 0&&(Bt=Bt[lt]),Bt){E.bindFramebuffer(H.FRAMEBUFFER,Bt);try{let At=I.textures[mt],Qt=At.format,zt=At.type;if(I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+mt),!P.textureFormatReadable(Qt)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!P.textureTypeReadable(zt)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=I.width-L&&pt>=0&&pt<=I.height-B&&H.readPixels($,pt,L,B,Lt.convert(Qt),Lt.convert(zt),tt)}finally{let At=q!==null?et.get(q).__webglFramebuffer:null;E.bindFramebuffer(H.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(I,$,pt,L,B,tt,lt,mt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=et.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&lt!==void 0&&(Bt=Bt[lt]),Bt)if($>=0&&$<=I.width-L&&pt>=0&&pt<=I.height-B){E.bindFramebuffer(H.FRAMEBUFFER,Bt);let At=I.textures[mt],Qt=At.format,zt=At.type;if(I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+mt),!P.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Gt),H.bufferData(H.PIXEL_PACK_BUFFER,tt.byteLength,H.STREAM_READ),H.readPixels($,pt,L,B,Lt.convert(Qt),Lt.convert(zt),0);let ue=q!==null?et.get(q).__webglFramebuffer:null;E.bindFramebuffer(H.FRAMEBUFFER,ue);let Ie=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ap(H,Ie,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Gt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,tt),H.deleteBuffer(Gt),H.deleteSync(Ie),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,$=null,pt=0){let L=Math.pow(2,-pt),B=Math.floor(I.image.width*L),tt=Math.floor(I.image.height*L),lt=$!==null?$.x:0,mt=$!==null?$.y:0;rt.setTexture2D(I,0),H.copyTexSubImage2D(H.TEXTURE_2D,pt,0,0,lt,mt,B,tt),E.unbindTexture()},this.copyTextureToTexture=function(I,$,pt=null,L=null,B=0,tt=0){let lt,mt,Bt,At,Qt,zt,Gt,ue,Ie,Pe=I.isCompressedTexture?I.mipmaps[tt]:I.image;if(pt!==null)lt=pt.max.x-pt.min.x,mt=pt.max.y-pt.min.y,Bt=pt.isBox3?pt.max.z-pt.min.z:1,At=pt.min.x,Qt=pt.min.y,zt=pt.isBox3?pt.min.z:0;else{let gn=Math.pow(2,-B);lt=Math.floor(Pe.width*gn),mt=Math.floor(Pe.height*gn),I.isDataArrayTexture?Bt=Pe.depth:I.isData3DTexture?Bt=Math.floor(Pe.depth*gn):Bt=1,At=0,Qt=0,zt=0}L!==null?(Gt=L.x,ue=L.y,Ie=L.z):(Gt=0,ue=0,Ie=0);let Te=Lt.convert($.format),He=Lt.convert($.type),le;$.isData3DTexture?(rt.setTexture3D($,0),le=H.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(rt.setTexture2DArray($,0),le=H.TEXTURE_2D_ARRAY):(rt.setTexture2D($,0),le=H.TEXTURE_2D),E.activeTexture(H.TEXTURE0),E.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,$.flipY),E.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),E.pixelStorei(H.UNPACK_ALIGNMENT,$.unpackAlignment);let On=E.getParameter(H.UNPACK_ROW_LENGTH),Ee=E.getParameter(H.UNPACK_IMAGE_HEIGHT),In=E.getParameter(H.UNPACK_SKIP_PIXELS),xi=E.getParameter(H.UNPACK_SKIP_ROWS),_s=E.getParameter(H.UNPACK_SKIP_IMAGES);E.pixelStorei(H.UNPACK_ROW_LENGTH,Pe.width),E.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Pe.height),E.pixelStorei(H.UNPACK_SKIP_PIXELS,At),E.pixelStorei(H.UNPACK_SKIP_ROWS,Qt),E.pixelStorei(H.UNPACK_SKIP_IMAGES,zt);let gr=I.isDataArrayTexture||I.isData3DTexture,Ze=$.isDataArrayTexture||$.isData3DTexture;if(I.isDepthTexture){let gn=et.get(I),vs=et.get($),je=et.get(gn.__renderTarget),Ms=et.get(vs.__renderTarget);E.bindFramebuffer(H.READ_FRAMEBUFFER,je.__webglFramebuffer),E.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ms.__webglFramebuffer);for(let xr=0;xr<Bt;xr++)gr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,et.get(I).__webglTexture,B,zt+xr),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,et.get($).__webglTexture,tt,Ie+xr)),H.blitFramebuffer(At,Qt,lt,mt,Gt,ue,lt,mt,H.DEPTH_BUFFER_BIT,H.NEAREST);E.bindFramebuffer(H.READ_FRAMEBUFFER,null),E.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(B!==0||I.isRenderTargetTexture||et.has(I)){let gn=et.get(I),vs=et.get($);E.bindFramebuffer(H.READ_FRAMEBUFFER,F),E.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let je=0;je<Bt;je++)gr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,gn.__webglTexture,B,zt+je):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,gn.__webglTexture,B),Ze?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vs.__webglTexture,tt,Ie+je):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vs.__webglTexture,tt),B!==0?H.blitFramebuffer(At,Qt,lt,mt,Gt,ue,lt,mt,H.COLOR_BUFFER_BIT,H.NEAREST):Ze?H.copyTexSubImage3D(le,tt,Gt,ue,Ie+je,At,Qt,lt,mt):H.copyTexSubImage2D(le,tt,Gt,ue,At,Qt,lt,mt);E.bindFramebuffer(H.READ_FRAMEBUFFER,null),E.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ze?I.isDataTexture||I.isData3DTexture?H.texSubImage3D(le,tt,Gt,ue,Ie,lt,mt,Bt,Te,He,Pe.data):$.isCompressedArrayTexture?H.compressedTexSubImage3D(le,tt,Gt,ue,Ie,lt,mt,Bt,Te,Pe.data):H.texSubImage3D(le,tt,Gt,ue,Ie,lt,mt,Bt,Te,He,Pe):I.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,tt,Gt,ue,lt,mt,Te,He,Pe.data):I.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,tt,Gt,ue,Pe.width,Pe.height,Te,Pe.data):H.texSubImage2D(H.TEXTURE_2D,tt,Gt,ue,lt,mt,Te,He,Pe);E.pixelStorei(H.UNPACK_ROW_LENGTH,On),E.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ee),E.pixelStorei(H.UNPACK_SKIP_PIXELS,In),E.pixelStorei(H.UNPACK_SKIP_ROWS,xi),E.pixelStorei(H.UNPACK_SKIP_IMAGES,_s),tt===0&&$.generateMipmaps&&H.generateMipmap(le),E.unbindTexture()},this.initRenderTarget=function(I){et.get(I).__webglFramebuffer===void 0&&rt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?rt.setTextureCube(I,0):I.isData3DTexture?rt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?rt.setTexture2DArray(I,0):rt.setTexture2D(I,0),E.unbindTexture()},this.resetState=function(){k=0,O=0,q=null,E.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var ef=(n,t,e)=>Math.min(e,Math.max(t,n)),mn={x:.92,z:1.84},hd={x:-6.13,z:2.75},Fn={x:2.58,z:.66},us={x:.28,y:2.24,z:.2},qp=()=>({x:-1.23,z:2.26,yaw:-.074,heading:Math.PI/2}),Fs=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),bc=n=>Fs(n,mn)<.013,ln=n=>Math.atan2(Math.sin(n),Math.cos(n)),nf=(n,t)=>({x:ef(n,-6.13,4.69),z:ef(t,.39,5.16)}),Zp={front:-1.18,back:6.68,edge:6.91},Jp=.202,$p=43;function Kp(n,t,e,i){let s=Math.cos(n.yaw),r=Math.sin(n.yaw),o=i/Math.hypot(t,e),a=n.x+o*(t*s-e*r),c=n.z-o*(t*r+e*s),h=nf(a,c);return a!==h.x&&Math.abs(c-n.z)<i*.35&&(h.z=n.z),c!==h.z&&Math.abs(a-n.x)<i*.35&&(h.x=n.x),h}var ro=(n,t)=>Math.atan2(t.x-n.x,n.z-t.z);function jp(n){let t=Math.round(ln(n.heading+n.yaw)/(Math.PI/4));return{direction:Math.abs(t),side:t<0&&t>-4?-1:1}}function fd({x:n,z:t,yaw:e}){let i=Math.sin(e),s=Math.cos(e),r=.48*n+.24,o=.48*(t-mn.z)+.06,a=ef(5.48-r*i-o*s,4.97,5.63),c=ef(r*s-o*i,-1.52,1.52);return{x:n+a*i-c*s,y:2.47,z:t+a*s+c*i}}var sf=1.62,sr=.55,Yp=fd({...mn,yaw:sr}),ud=Object.fromEntries(Object.keys(us).map(n=>[n,Yp[n]+(us[n]-Yp[n])*sf]));function Qp(n,t,e){let i=ln(n.yaw+t);if(e||!bc(n))return{yaw:i,rang:!1};let s=ln(sr-n.yaw)*Math.sign(t),o=(s<0?s+2*Math.PI:s)<=Math.abs(t)||Math.abs(ln(sr-i))<.046;return{yaw:o?sr:i,rang:o}}function dd(n){return n.found&&!n.read?"print":Fs(n,Fn)<1.12?"kitty":Fs(n,hd)<1.71?"door":n.won&&!n.found?"kitty":n.centered||Fs(n,us)<1?"sun":n.found?"print":"tile"}function pd(n){let t=Math.sin(n)<-.45?-1:1,e=Fn.x-t*.59*Math.cos(n),i=Fn.z+t*.59*Math.sin(n);return{x:e,z:i,side:t}}function t1(n,t,e){let i=t.x-n.x,s=t.z-n.z,r=Math.hypot(i,s);return r<=e?{...t,arrived:!0}:{x:n.x+e*i/r,z:n.z+e*s/r,arrived:!1}}function oo(n){let t=n.domElement,e=Math.round(Math.min(3456,Math.max(1672,t.clientWidth*window.devicePixelRatio)));t.width!==e&&n.setSize(e,Math.round(e*941/1672),!1)}function e1({width:n,height:t}){let e=n/(Math.PI/2+.19);return{x:e/n,y:e/t}}var n1={day:"marina",night:"indigo",town:"campanile",lamps:"campanilenight",port:"porto",boats:"portonight",grove:"limonaia",villa:"limonaianight",cape:"headland",trees:"cypress"},rf=Object.values(n1);function of(n,t,e=!1){let i={late:{value:0},dusk:{value:0},time:{value:0}};for(let[r,o]of Object.entries(n1))i[r]={value:t(o)};i.scale={value:e1(i.day.value.image)};let s=n(new ae(2,2),new Mn({uniforms:i,depthWrite:!1,defines:e?{LOGGIA:1}:{},vertexShader:`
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
      }`,fragmentShader:Ey}),0,0,0);return s.frustumCulled=!1,s.renderOrder=-5,s}var Ey=`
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
  }`;var af=["nina","stroll","amble","skip","stride","marching","backswing","descent"];function cf(n){let t=(d,l,p,S,m,x,_,y)=>({sheet:d,x:l,y:p,w:S,h:m,px:x,py:_,size:1.48/y}),e=[[314,483],[769,484],[1218,484],[324,998],[778,997],[1192,996]].map(([d,l],p)=>{let S=p%3*512,m=p<3?0:512;return t("nina",S,m,512,512,d-S,l-m,p<3?468:479)}),i=(d,l,p,S,m)=>S.map((x,_)=>{let y=Math.floor(_*443.5);return t(d,y,l,443,443,x-y,m[_]-l,p)}),s=[i("stroll",0,395,[260,683,1104,1529],[411,410,410,410]),i("amble",0,409,[238,673,1113,1559],[433,428,429,427]),i("skip",0,414,[246,691,1125,1582],[430,430,429,429]),i("amble",444,404,[247,682,1128,1551],[861,865,857,865]),i("stroll",444,402,[257,678,1099,1524],[861,861,861,861])],[r,,o,a]=i("skip",444,415,[261,668,1061,1507],[868,868,831,833]),c=i("stride",0,394,[237,686,1124,1580],[427,402,421,394]),h=i("stride",444,394,[216,684,1131,1572],[856,854,854,868]),u=(d,l,p)=>{let S=d%3*512,m=d<3?0:512;return t("backswing",S,m,512,512,l-S,p-m,483)},f=(d,l)=>{let p=Math.floor(d*443.5);return t("marching",p,0,443,887,l-p,830,791)};s[0][2]=f(2,1148),s[0][3]=f(3,1587),s[4][2]=f(0,262),s[4][3]=f(1,712),s[1][2]=u(2,1270,506),s[2][2]=u(0,276,498),s[2][3]=u(3,283,1009),s[3][2]=u(5,1254,1008),c[2]=u(1,767,506),h[2]=t("descent",0,0,887,887,365,861,884),h[3]=t("descent",887,0,887,887,346,881,884);for(let d of[...e,...s.flat(),r,o,a,...c,...h])d.map=n(d.sheet,[d.x,d.y,d.w,d.h]);return(d,l,p,S,m=!1)=>{let{direction:x,side:_}=jp({...l,yaw:S}),y=l.slope&&x===2?l.slope>0?c:h:s[x],v=l.walking?y[Math.floor(l.distance/.238)%4]:e[x],w=v;l.tentative?w=e[5]:(l.lookingUp||l.centered&&x===2&&!l.walking)&&(w=r),m&&(w=l.stroke===0?o:a);let M=m?l.petSide:_,b=(w.w/2-w.px)*M*w.size;return d.material.map=w.map,d.scale.set(w.w*w.size*M,w.h*w.size,1),d.position.set(l.x+b*Math.cos(S),p+(w.py-w.h/2)*w.size+.009,l.z-b*Math.sin(S)),d.rotation.y=S,l.walking&&x===2&&v===w&&!l.slope&&(w===y[0]||w===y[2])}}function fi(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new cn,h=0;for(let u=0;u<n.length;++u){let f=n[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let l in f.attributes){if(!i.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+l+'" attribute exists among all geometries, or in none of them.'),null;r[l]===void 0&&(r[l]=[]),r[l].push(f.attributes[l]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let l in f.morphAttributes){if(!s.has(l))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[l]===void 0&&(o[l]=[]),o[l].push(f.morphAttributes[l])}if(t){let l;if(e)l=f.index.count;else if(f.attributes.position!==void 0)l=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,l,u),h+=l}}if(e){let u=0,f=[];for(let d=0;d<n.length;++d){let l=n[d].index;for(let p=0;p<l.count;++p)f.push(l.getX(p)+u);u+=n[d].attributes.position.count}c.setIndex(f)}for(let u in r){let f=i1(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let l=[];for(let S=0;S<o[u].length;++S)l.push(o[u][S][d]);let p=i1(l);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function i1(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let u=n[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new An(o,e,i),c=0;for(let h=0;h<n.length;++h){let u=n[h];if(u.isInterleavedBufferAttribute){let f=c/e;for(let d=0,l=u.count;d<l;d++)for(let p=0;p<e;p++){let S=u.getComponent(d,p);a.setComponent(d+f,p,S)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function s1(n){let t=new ae(8.21,4.95,180,120),e=t.attributes.position,i=t.attributes.uv;for(let s=0;s<e.count;s++){let r=Math.abs(i.getX(s)*720-360),o=(1-i.getY(s))*480,a=0;if(n){let c=Math.hypot(r,Math.min(o-172,0));c<110&&(a=-.09),c>=110&&c<145&&(a=.14),r>=102&&r<=152&&(o>=162&&o<=178||o>=429)&&(a=.19),r>238&&r<337&&o>=253&&o<=267&&(a=.15),r>175&&r<225&&o>121&&o<180&&(a=.2);let h=Math.abs(r-192)/40;h<1&&o>368&&(a=.37*Math.sqrt(1-h*h))}else for(let c of[0,230]){let h=Math.abs(r-c);h<65&&o>357&&o<375&&(a=.22),o>175&&o<357&&((c&&r>176&&r<288||!c&&h<55)&&(a=-.07),(c&&r>243&&r<288||!c&&h>55&&h<90)&&(a=.14))}e.setZ(s,a)}return t.computeVertexNormals(),t}function r1(n){let t=n===1,e=t?[[.117,0],[.138,.02],[.131,.037],[.19,.115],[.202,.205],[.185,.265],[.146,.29],[.159,.329],[.124,.332],[.117,.29],[0,.28]]:[[.143,0],[.172,.026],[.17,.056],[.253,.166],[.26,.277],[.183,.376],[.202,.405],[.145,.411],[.133,.337],[0,.327]],i=new Un(e.map(p=>new Et(...p)),28),s=i.attributes.position,r=i.attributes.uv,o=t?.329:.405;for(let p=0;p<s.count;p++)r.setY(p,Math.min(1,s.getY(p)/o));let a=[];for(let[p,S,m,x]of[[o,t?.154:.194,.012,n===2?2443128:14055491],[o-.025,t?.15:.188,.005,16036704],[.025,t?.137:.17,.009,n===2?2312077:12082226]])a.push(ds(new oe(S,m,6,28).rotateX(Math.PI/2).translate(0,p,0),x));let c=new jt(t?.115:.14,.11,.016,24).translate(0,o-.036,0);a.push(ds(c,4796204));let h=[];for(let p=0;p<4;p++){let S=new ae(t?.78:.89,t?.526:.53,8,5),m=S.attributes.position;for(let x=0;x<m.count;x++){let _=m.getX(x),y=m.getY(x);m.setZ(x,.27-_*_*.94-y*y*1.41)}S.rotateY(p*Math.PI/2+.21).translate(0,t?.738:.608,0),h.push(S)}h.push(new ae(.68,.57).rotateX(-Math.PI/2).translate(0,t?.79:.666,0));let u=fi(a),f=u.attributes.uv;for(let p=0;p<f.count;p++)f.setXY(p,(1272+f.getX(p)*21)/1536,1-(300+f.getY(p)*13)/1024);let d=[u],l;if(t){let p=new oi(new ri([[0,.267,0],[.007,.37,-.009],[-.025,.443,-.006],[-.016,.527,.004],[0,.58,.009]].map(_=>new V(..._))),14,.029,10),S=new jt(.014,.027,.24,9).rotateZ(-.68).translate(.071,.481,0),m=new jt(.01,.021,.205,8).rotateZ(.82).translate(-.094,.505,.01);for(let _ of[p,S,m]){let y=_.attributes.uv;for(let v=0;v<y.count;v++){let w=y.getX(v),M=y.getY(v),b=_===p?M:w,g=_===p?w:M;y.setXY(v,(752+b*14)/1536,1-(277+g*42)/1024)}d.push(ds(_,16774351))}let x=[];for(let _=0;_<5;_++){let y=new ae(.168,.151).rotateX(-.42);y.translate(0,.339,.147).rotateY(_*1.256),x.push(y)}l=fi(x)}return{pot:i,trim:fi(d),crown:fi(h),sprouts:l}}function o1(n,t){let e=document.createElement("canvas"),i=e.width=160,s=e.height=320,r=e.getContext("2d");r.drawImage(n,0,0,i,s);let o=r.getImageData(0,0,i,s).data,a=(d,l)=>d<i&&l<s&&o[(d+l*i)*4+3]>110,c=[],h=.66/i;function u(d,l,p,S){c.push(d,l,0,p,S,0,p,S,-t,d,l,0,p,S,-t,d,l,-t)}for(let d=0;d<=s;d++)for(let l=0;l<=i;l++){let p=l*h-.33,S=.66-d*h,m=a(l,d);m!==(l>0&&a(l-1,d))&&u(p,S,p,S-h),m!==(d>0&&a(l,d-1))&&u(p,S,p+h,S)}let f=new cn;return f.setAttribute("position",new Ae(c,3)),f.computeVertexNormals(),f}function oa(n,t=0){let{position:e,normal:i,uv:s}=n.attributes;for(let r=0;r<e.count;r++){let o=e.getX(r),a=e.getY(r),c=e.getZ(r),h=Math.abs(i.getZ(r))>.72;s.setXY(r,(h?o:c)/1.17+t,(h?a:a*i.getX(r)-o*i.getY(r))/1.17+.35*t)}return n}function ds(n,t){let{position:e}=n.attributes,i=new Float32Array(e.count*3),s=new re(t);for(let r=0;r<e.count;r++)s.toArray(i,r*3);return n.setAttribute("color",new An(i,3)),n}function a1(){let n=[];function i(h,u,f,d,l,p=6){let S=new jt(h,u,f,p).translate(0,d,0);n.push(ds(S,l))}i(.042,.165,.087,.213,2437697),i(.162,.164,.022,.16,16168540),i(.158,.145,.017,.14,2437697),i(.112,.132,.016,-.137,16168540),i(.132,.082,.052,-.17,2437697),i(.065,.041,.038,-.21,16168540);for(let[h,u,f]of[[.262,.033,16168540],[.288,.022,2437697],[-.239,.031,2437697],[-.266,.015,16168540]])n.push(ds(new Ve(u,12,8).translate(0,h,0),f));for(let h=0;h<6;h++){let u=h*Math.PI/3,f=new jt(.012,.009,.28,7).rotateX(.14).translate(0,0,.126).rotateY(u);n.push(ds(f,2437697)),n.push(ds(new Ve(.016,8,5).translate(0,.16,.167).rotateY(u),16168540))}for(let h of[[[0,.284],[.024,.36],[.134,.37],[.296,.24],[.312,.21]],[[.312,-.285],[.312,.32]],[[.315,.19],[.241,.035],[.187,.019],[.16,.072],[.193,.097],[.202,.076]],[[.31,.13],[.298,-.123],[.197,-.25],[.09,-.233],[.078,-.181],[.106,-.175]]]){let u=new ri(h.map(([f,d])=>new V(0,d,-f)));n.push(ds(new oi(u,22,.012,6,!1),2437697))}let s=new jt(.143,.104,.27,6,1,!0),r=s.attributes.uv;for(let h=0;h<r.count;h++)r.setX(h,6*r.getX(h));let o=document.createElement("canvas");o.width=64,o.height=128;let a=o.getContext("2d"),c=a.createRadialGradient(31,72,3,31,67,75);for(let[h,u]of[[0,"#fffde6"],[.17,"#fff0b3"],[.43,"#ffd679"],[.72,"#ee933b"],[1,"#853c20"]])c.addColorStop(h,u);return a.fillStyle=c,a.fillRect(0,0,64,128),a.fillStyle="#fffbea88",a.fillRect(6,11,4,89),a.fillRect(11,14,17,3),a.fillStyle="#84401366",a.fillRect(55,0,9,128),{frame:fi(n),glass:s,panel:o}}function md(n){let t=[],e=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296;function i(h,u,f,d,l,p=16777215){let S=h.attributes.uv;for(let m=0;m<S.count;m++)S.setXY(m,(u+S.getX(m)*d)/1254,1-(f+(1-S.getY(m))*l)/1254);return ds(h,p)}let s=new ri([[0,0,0],[.38,-.065,.1],[.83,-.17,.035],[1.29,-.135,.15],[1.73,-.33,.23],[2.02,-.49,.21]].map(h=>new V(...h)));t.push(i(new oi(s,28,.021,7),1025,747,28,22,8409131));let r=new ae(1,1,2,6),o=r.attributes.position;for(let h=0;h<o.count;h++){let u=o.getX(h),f=o.getY(h)+.5,d=Math.sin(f*Math.PI);o.setXYZ(h,.43*u*d+.06*f*f,-.31*f*f-Math.abs(u)*d*.15,f)}r.computeVertexNormals();let a=new Un([[0,-.107],[.018,-.1],[.024,-.085],[.052,-.065],[.07,-.024],[.069,.018],[.055,.049],[.023,.074],[0,.081]].map(h=>new Et(...h)),14),c=[16771218,16773070,10078390,16772260,16771682,12049021];for(let h=0;h<24;h++){let u=s.getPoint((h+.4)/24),f=h*2.4,d=new V(.083+.064*e(),.11*Math.cos(f)-.084,.21*Math.sin(f)).add(u),l=new Zo(u,d);t.push(i(new oi(l,1,.007,5),1025,747,28,22,9468198));for(let p=0;p<5;p++){let S=.15+e()*.16,m=r.clone().scale(S,S,S);m.rotateZ(e()-.5).rotateX(e()-.54).rotateY(f+1.27*p),m.translate(d.x,d.y,d.z);let x=i(m,109,222,29,76,c[Math.floor(e()*c.length)]),_=x.attributes.color;for(let y=1;y<_.count;y+=3)_.setXYZ(y,_.getX(y)*1.36,_.getY(y)*1.2,_.getZ(y)*1.09);t.push(x)}if(h%6===2)t.push(i(a.clone().rotateZ(e()*.8-.4).translate(d.x,d.y-.069,d.z),319,442,49,65));else if(h%4===0){for(let p=0;p<5;p++){let S=new Ve(1,6,4).scale(.016,.034,.009);S.translate(0,.027,0).rotateZ(1.257*p).rotateX(-.67).translate(d.x,d.y,d.z),t.push(i(S,905,701,15,12))}t.push(i(new Ve(.014,8,5).translate(d.x,d.y-.009,d.z+.007),330,442,32,34))}}return fi(t)}function c1(){let n=[];for(let t=0;t<4;t++){let e=t*Math.PI/2;n.push(ds(new Re(1,.006,.008).translate(0,.018,.511).rotateY(e),16763239));for(let i=-3;i<=4;i++){let s=new Ve(i===4?.024:.011,10,6);s.scale(1,.4,1).translate(i*.125,.019,.497).rotateY(e),n.push(ds(s,i===4?16765299:16431441))}}return fi(n)}var Bs=Math.PI;async function l1(n){let t={},e=["lemon","bloom","stone","pavers",...rf,"meridian","vespers","props","shutters","doorway",...af];return await Promise.all(e.map(async i=>{t[i]=await n(i)})),t}function h1(n,t,e){let i=new Us({canvas:n,antialias:!0,alpha:!1});oo(i),i.shadowMap.enabled=!0,i.shadowMap.type=Fi;let s=new Ii,r=new an($p,1672/941,1,100),o=new Mi(16773083,2.5);o.position.set(7,8.5,-5.9),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-9,right:9,top:8,bottom:-8,far:38}),o.shadow.bias=-16e-5,o.shadow.radius=1.45,o.shadow.normalBias=.012;let a=new Ui(12504063,16163207,1.59),c=new Mi(16770472,.53);c.position.set(-3,.3,5),s.add(c),s.add(o,a,o.target);let h=new Set,u=L=>(h.add(L),L);function f(L,B){let tt=t[L];if(B){let[mt,Bt,At,Qt]=B,zt=document.createElement("canvas");zt.width=At,zt.height=Qt;let Gt=zt.getContext("2d");L==="meridian"?(Gt.translate(627-mt,627),Gt.rotate(Math.PI/12),Gt.drawImage(tt,-627,-627)):Gt.drawImage(tt,mt,Bt,At,Qt,0,0,At,Qt),tt=zt}let lt=u(new Vn(tt));return lt.colorSpace=en,lt.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),lt.needsUpdate=!0,lt}function d(L,B,tt,lt,mt,Bt=s){let At=new Ke(u(L),u(B));return At.position.set(tt,lt,mt),Bt.add(At),At}function l(L,B={}){return u(new Ue({map:L,...B}))}function p(L,B=16777215){return u(new Di({map:L,color:B}))}let S=new Map;function m(L){return S.has(L)||S.set(L,p(null,L)),S.get(L)}let x=of(d,f,!0),_=p(f("stone",[631,4,619,618]));_.color.setRGB(1.45,1.83,2.22),_.map.wrapS=_.map.wrapT=Yn;let y=p(f("stone",[4,632,618,618]));y.map.wrapS=y.map.wrapT=Yn;let{front:v,back:w,edge:M}=Zp,b=f("pavers"),g=3.84;b.wrapS=b.wrapT=vi;let T=d(new ae(1,1),p(b,16775930),0,0,0);T.rotation.x=-Bs/2,T.receiveShadow=!0;function A(){let tt=Y.visible?v:-18,lt=ht.visible?w:22;T.position.set(0/2,0,(tt+lt)/2),T.scale.set(36,lt-tt,1),b.repeat.set(36/g,(lt-tt)/g),b.offset.set(.5+-18/g,(3.3-lt)/g)}let C=f("stone",[629,629,623,623]),R=d(new ae(.962,.962),p(C),mn.x,.009,mn.z);R.rotation.x=-Bs/2,R.receiveShadow=!0,R.material.emissiveMap=C;let D=new Re,F=new Map;function U(L,B,tt,lt,mt,Bt,At){if(L===_||L===y){let zt=[mt,Bt,At,Math.floor(5*Math.abs(Math.sin(B+tt)))].join("/");F.has(zt)||F.set(zt,oa(new Re(mt,Bt,At),B+tt));let Gt=d(F.get(zt),L,B,tt,lt);return Gt.receiveShadow=Gt.castShadow=!0,Gt}let Qt=d(D,typeof L=="number"?m(L):L,B,tt,lt);return Qt.scale.set(mt,Bt,At),Qt.receiveShadow=Qt.castShadow=!0,Qt}let k=11035944,O=16760651,q=p(C);q.emissive.setRGB(.055,.025,.008);for(let L of[-1,1])U(k,mn.x+L*.5,.009,mn.z,.04,.018,1.04),U(k,mn.x,.009,mn.z+L*.5,.99,.018,.04);let at=new Zn({vertexColors:!0,shininess:23,specular:11769711}),ut=d(c1(),at,mn.x,0,mn.z);ut.receiveShadow=!0;let nt=3.32,bt=s.children.length;function Dt(L){let B=(At,Qt,zt)=>[L+Qt*Math.cos(At),2.65+zt*Math.sin(At)],tt=new pn;tt.moveTo(L-3.32,2.62);for(let At=48;At>=0;At--)tt.lineTo(...B(At*Bs/48,3.1,1.36));tt.lineTo(L+3.32,2.62),tt.lineTo(L+3.32,6.8),tt.lineTo(L-3.32,6.8);let lt=d(oa(new Nn(tt,{depth:.4,bevelEnabled:!1})),y,0,0,v-.2);lt.receiveShadow=!0;let mt=[];for(let At=0;At<23;At++){let Qt=Bs*(At+.025)/23,zt=Bs*(At+.975)/23,Gt=new pn;Gt.moveTo(...B(Qt,3.09,1.34)),Gt.lineTo(...B(zt,3.09,1.34));let ue=At===11?1.75:1.64;Gt.lineTo(...B(zt,3.32,ue)),Gt.lineTo(...B(Qt,3.32,ue));let Ie=new Nn(Gt,{depth:.53,bevelThickness:.006,bevelSize:.005,bevelSegments:1});mt.push(oa(Ie,.271*At))}let Bt=d(fi(mt),_,0,0,v-.26);Bt.receiveShadow=!0}for(let L of[-6.64,0,6.64])Dt(L);for(let L of[-1,1])U(y,L*14,3.4,v,8.16,6.8,.4),U(_,L*9.91,1.38,v,.46,2.76,.48);let ne=new Un([[.085,.027],[.085,.054],[.068,.056],[.059,.077],[.052,.11],[.064,.142],[.094,.19],[.105,.225],[.104,.249],[.095,.278],[.058,.339],[.039,.382],[.037,.413],[.046,.438],[.062,.447],[.062,.466]].map(([L,B])=>new Et(L,B)),12),gt=fi([ne,oa(new Re(.17,.034,.17).translate(0,.017,0)),oa(new Re(.14,.039,.14).translate(0,.48,0))]),K=u(new Ps(u(gt),_,51)),Ct=0;for(let L of[-6.64,0,6.64]){U(y,L,.11,v,6.64,.22,.36),U(_,L,.23,v,6.64,.1,.43),U(_,L,.851,v,6.64,.078,.405),U(_,L,.795,v,6.64,.041,.339);for(let B=-8;B<=8;B++)K.setMatrixAt(Ct++,new Ce().makeTranslation(L+B*.359,.275,v))}s.add(K),K.castShadow=K.receiveShadow=!0;let z=[],j=a1(),yt=u(new Dn(j.panel));yt.colorSpace=en,yt.wrapS=vi;let kt=l(yt);function te(L,B,tt){let lt=d(j.frame,at,L,B,tt);lt.castShadow=lt.receiveShadow=!0,z.push({glass:d(j.glass,kt,L,B,tt)})}function Wt(L,B){let{x:tt,y:lt,z:mt}=L.position,Bt=new er(16751932,0,4.7,1.42);Bt.position.set(tt,lt,B?w+v-mt-.25:mt+.25),s.add(Bt);let At=H(1.23,B?ht:Y);return At.position.set(tt,lt,mt+.168),{halo:At,warmth:Bt}}for(let L of[-1,1]){let B=L*nt;for(let lt=0;lt<8;lt++)U(_,B,.18+lt*.335,v,.512,.332,.53);for(let[lt,mt,Bt]of[[.22,.72,.44],[.49,.79,.095],[.59,.62,.11],[2.43,.59,.12],[2.56,.69,.16],[2.68,.82,.09]])U(_,B,lt,v,mt,Bt,mt);te(B,1.895,v+.571);let tt=d(new ae(.36,.36),q,B,1.16,v+.268);tt.rotation.z=Bs/4,tt.receiveShadow=!0}for(let L of[_,y]){let B=s.children.slice(bt).filter(mt=>mt.material===L&&mt.castShadow&&!mt.isInstancedMesh),tt=B.map(mt=>mt.geometry.clone().translate(mt.position.x,mt.position.y,mt.position.z));s.remove(...B);let lt=d(fi(tt),L,0,0,0);lt.castShadow=lt.receiveShadow=!0}let ht=new $e,Y=new $e;ht.position.z=w+v,ht.rotation.y=Bs;for(let L of s.children.slice(bt)){if(L.isLight)continue;let B=L.clone();B.isInstancedMesh&&u(B),ht.add(B),Y.add(L)}s.add(ht,Y);let Z=[],wt=f("stone",[4,632,618,618]);wt.wrapT=wt.wrapS=vi,wt.repeat.y=1.24;for(let L of[-1,1]){let B=L*M,tt=d(s1(L<0),l(f(L<0?"doorway":"shutters")),B,2.475,(v+w)/2),lt=new $e;s.add(lt),lt.position.set(B,0,(v+w)/2),lt.rotation.y=tt.rotation.y=-L*Bs/2,tt.userData.trim=lt,d(new ae(8.21,6.84),p(wt),0,3.42,-.112,lt);let mt=[];tt.userData.wings=mt;for(let Bt of[-1,1]){let At=new $e;lt.add(At),d(new ae(16,6.84),p(wt),Bt*12.1,3.42,-.112,At);for(let[Qt,zt,Gt,ue]of[[2.57,.41,5.2,.38],[.165,.56,.33,.47],[.41,.49,.16,.44],[2.59,.46,.084,.41]])At.add(U(_,Bt*4.13,Qt,-.038,zt,Gt,ue));At.add(U(_,Bt*12.1,.11,-.01,16,.22,.21)),mt.push({wing:At,arcade:Bt===L?ht:Y})}Z.push(tt),tt.userData.sill=L>0?U(_,B-.03,.11,2.75,.16,.22,8):U(_,B+.19,.05,2.75,.4,.1,2.93)}let vt=u(new ae),Pt=[];function ot(L,B,tt,lt,mt,Bt,At=!1){let Qt=At?p(L):l(L);Qt.alphaTest=.43,Qt.side=we;let zt=d(vt,Qt,B,tt,lt);return zt.scale.set(mt,Bt,1),zt.castShadow=!0,zt.receiveShadow=At,At||Pt.push(Qt),zt}function St(){let L=document.createElement("canvas");L.width=L.height=128;let B=L.getContext("2d"),tt=B.createRadialGradient(64,64,0,64,64,64);return tt.addColorStop(0,"#fff"),tt.addColorStop(.36,"#ffffff99"),tt.addColorStop(1,"#ffffff00"),B.fillStyle=tt,B.fillRect(0,0,128,128),u(new Dn(L))}let qt=St();function H(L,B=s){let tt=new Cr(u(new Qs({map:qt,color:16764527,transparent:!0,depthWrite:!1,opacity:0,blending:Wi})));return tt.scale.set(L,L,1),B.add(tt),tt}function Yt(L,B,tt,lt){let mt=d(vt,l(qt,{color:3676468,opacity:.48,transparent:!0,depthWrite:!1}),L,.027,B);return mt.rotation.x=-Bs/2,mt.scale.set(tt,lt,1),mt}let Vt=z.flatMap(({glass:L})=>[Wt(L,!1),Wt(L,!0)]),P=[[0,70,618,500],[625,0,629,617],[625,628,629,626]].map(L=>f("bloom",L)),E=u(new ae(1,1,9,6)),J=E.attributes.position;for(let L=0;L<J.count;L++)J.setZ(L,.16-.43*J.getX(L)**2-.14*J.getY(L));E.computeVertexNormals();let et=[],rt=[0,1,2].map(r1),Nt=[[258,344,106,111],[734,380,104,92],[1217,293,133,154]].map(L=>{let B=f("lemon",L);return B.wrapS=Yn,B.repeat.x=4,B}),Zt=[f("bloom",[0,630,619,624]),f("lemon",[516,2,503,266]),f("lemon",[1043,16,477,249])],_t=f("lemon"),xt=f("lemon",[627,304,119,100]);function Ot(L,B,tt,lt){let{pot:mt,crown:Bt,trim:At,sprouts:Qt}=rt[L],zt=d(mt,p(Nt[L]),B,.008,tt),Gt=d(At,new Di({vertexColors:!0,map:_t}),B,.008,tt),ue=d(Bt,l(Zt[L],{alphaTest:.37,side:we}),B,0,tt);Pt.push(ue.material),ue.rotation.y=B*1.7+tt;let Ie=[zt,ue,Gt];if(Qt){let Pe=d(Qt,l(xt,{alphaTest:.4,side:we}),B,.008,tt);Pt.push(Pe.material),Ie.push(Pe)}for(let Pe of Ie)Pe.scale.setScalar(lt),Pe.material.transparent=!0,Pe.castShadow=!0;zt.material.color.setRGB(1.34,1.25,1.18),zt.rotation.y=B*.83+tt,zt.receiveShadow=Gt.receiveShadow=!0,et.push({body:zt,pieces:Ie,w:lt,base:Yt(B,tt,lt*1.12,lt*1.05)})}let fe=new $e;s.add(fe);let G=(L,B)=>(B<0?Y:fe).add(L);function Q(L){let B=l(L.material.map,{alphaTest:.43,side:we,colorWrite:!1,depthWrite:!1}),tt=d(vt,B,0,0,0);return tt.scale.copy(L.scale),tt.position.copy(L.position),tt.rotation.y=Math.atan2(o.position.x,-o.position.z)*-1,tt.castShadow=!0,L.castShadow=!1,tt}function it(L,B,tt,lt,mt,Bt=0,At=!1){let Qt=P[L-3],zt=mt*Qt.image.height/Qt.image.width,Gt=ot(Qt,B,tt+zt/2,lt,mt,zt);return Gt.geometry=E,Gt.scale.z=mt,Gt.rotation.y=Bt,At&&(Gt.scale.x=-mt),(lt<v+.79||lt>w-.79)&&G(Gt,lt),Gt}let Tt=p(Nt[0],16435608);function Ht(L,B){G(U(Tt,L,.956,B,.717,.146,.312),B),G(U(14513480,L,1.03,B,.76,.04,.358),B),G(U(9782060,L,.898,B,.729,.028,.32),B);let tt=B===w?Math.PI:0,lt=d(rt[0].crown,l(Zt[0],{alphaTest:.4,side:we}),L,.812,B);G(lt,B),lt.scale.set(.767,.468,.47),lt.rotation.y=tt,Pt.push(lt.material)}for(let L of[-1,1]){Ot(1,L*4.35,-.51,2.22-.125*L),Ot(L===1?0:2,L*3.41,-.27,.97),Ot(L===1?2:0,L*5.11,-.21,.76),it(4,L*3.32,2.26+.025*L,v+.47,1.86+.14*L,L*.08,L<0),it(5,L*4.52,2.6,v+.1,1.57,L*.14),it(4,L*4.6,.44,v+.04,1.21),it(3,L*4.68,2.46,1.25,3.3,-L*.54,L>0),Ot(1,L*4.31,6.03,1.85+.21*L),Ot(0,L*3.5,5.91,.9),Ot(2,L*5.73,5.87,1.21),it(5,L*3.32,2.09,w-.42,2.21,0,L===1),it(4,L*4.96,2.25,w-.61,2.77,0,L===-1),it(3,L*2.38,2.79,5.39,2.81,L*.13,L===1);let B=L*2.18;Ht(B,w),it(L===1?4:5,B,.31,w-.07,1.13,Math.PI)}Ot(1,6.11,3.87,2.11),Ot(0,5.72,3.53,.81),Ot(2,6.23,2.51,1.08),it(3,-2.46,2.74,.78,2.93,.13),it(4,2.8,2.55,.58,2.33,-.4),it(5,1.63,3.12,-.44,1.4);for(let L of[-1.84,1.96])Ht(L,v);it(4,-1.84,.29,v+.18,1.12,.23),it(5,1.96,.28,v+.22,1.14,-.15),Ot(0,-2.7,-.23,.63),Ot(2,-5.88,-.23,1.12),Ot(0,5.65,1.35,1.24);let X=p(f("bloom"));X.vertexColors=!0,X.side=we,X.color.setRGB(1.72,1.65,1.55);let Rt=[md(718),md(2003)];for(let[L,B,tt,lt,mt,Bt,At]of[[-4.56,3.42,-.7,.88,-.26,-.06,0],[4.54,3.58,-.56,.84,3.29,.12,1],[5.26,3.94,1.92,1.13,2.49,.03,0],[3.46,4.39,.78,1.06,-.28,-.025,1],[-3.2,3.78,5.92,.97,.13,.01,1],[3.84,3.91,5.73,.87,3.04,-.09,0],[6.35,4.11,2.32,.97,-1.45,.04,0],[-5.74,3.88,1.45,.87,.68,-.19,1]]){let Qt=d(Rt[At],X,L,B,tt);Qt.rotation.set(0,mt,Bt,"YXZ"),Qt.scale.setScalar(lt),Qt.castShadow=Qt.receiveShadow=!0}let ft=[];function Lt(L,B,tt){let lt=new $e;s.add(lt),lt.position.set(L.x,L.y,L.z),lt.scale.setScalar(tt),lt.rotation.y=.095;let mt=ot(f("meridian",[B?0:626,0,628,1254]),0,0,0,.66,1.32);lt.add(mt),mt.position.x=B?-.329:.329;let Bt=.049,At=mt.clone();At.position.z=-Bt,lt.add(At);let Qt=u(new Zn({color:14061616,shininess:34,specular:16765049,side:we}));d(o1(mt.material.map.image,Bt),Qt,mt.position.x,0,0,lt);let zt=B?-.185:.185,Gt=p(null,k),ue=u(new Zn({color:O,specular:16769679,shininess:23}));d(new jt(.008,.008,3.6,8),Gt,zt,2.13,-.015,lt);let Ie=[];for(let He=0;He<7;He++){let le=new oe(.018,.005,6,12);Ie.push(le.scale(1,1.65,1).translate(zt,.616+He*.063,-.015))}for(let He=0;He<4;He++)Ie.push(new Ve(.021,12,8).translate(zt,.58+He*.126,-.015));d(fi(Ie),ue,0,0,0,lt);let Pe=[Gt,ue,Qt,mt.material];for(let He of Pe)He.transparent=!0;let Te=H(1.3,lt);Te.position.set(zt,0,.016),ft.push({group:lt,face:mt,halo:Te,finishes:Pe})}Lt(us,!1,1),Lt(ud,!0,sf);let Ut=H(.68);Ut.position.set(us.x,us.y,us.z+.024);let Mt=f("props",[1200,510,270,328]),Xt=ot(Mt,Fn.x,.244,Fn.z,.448,.54);Yt(Fn.x,Fn.z,.49,.27);let Jt=d(vt,l(f("vespers")),Fn.x-.11,.023,Fn.z+.077);Jt.scale.set(.33,.22,1),Jt.rotation.set(-Bs/2,0,.33);let ge=cf(f),ve=ot(Mt,0,0,0,1,1),un=Q(ve),W=Yt(0,0,.64,.32),dt=H(.42),Ft=u(new Ps(u(new to(1,0)),m(16777215),61)),Kt=new En;Kt.scale.set(.037,.009,.019),s.add(Ft);let pe=Array.from({length:61},(L,B)=>{let tt=Math.sin(B*76.43)*5,lt=1.92+2.12*Math.cos(B*11.2);return Ft.setColorAt(B,new re([14291274,16735867,16772044,15612010][B%4])),Kt.position.set(tt,.017,lt),Kt.rotation.y=B,Kt.updateMatrix(),Ft.setMatrixAt(B,Kt.matrix),{x:tt,z:lt}}).slice(0,17),De=Array.from({length:44},(L,B)=>{let tt=H(.12+.09*Math.sin(B));return tt.position.set(5.54*Math.sin(B*89),1.83+1.65*Math.sin(B*.56),-4.9),tt}),xe=new re(10135515),tn=new re(16777215),Ye=new re(12504063),$n=new re(7900408),Kn=new re(15971214),Bn=new re(8741804),Tn=new re(16769716),ki=new re(10796799),pr=new re(16775930),Vs=new re(13032703),Hs=new re,Gi=new V,mr=new nr,ga=new _i(new V(0,1,0),0);function qc(L,B){mr.setFromCamera({x:L,y:B},r);let tt=mr.intersectObjects([Xt,...ft.map(Bt=>Bt.face)],!1).find(Bt=>Bt.object.visible&&Bt.object.parent.visible);if(tt)return tt.object===Xt?"cat":"sun";let lt=mr.intersectObject(Z[0],!1)[0]?.point;if(Z[0].visible&&lt&&Math.abs(lt.z-2.75)<1.4&&lt.y<3.75&&lt.project(r).z>=-1)return"door";let mt=mr.ray.intersectPlane(ga,Gi);return!mt||mt.z<-1.45||mt.z>w||Math.abs(mt.x)>7?null:Math.hypot(mt.x-Fn.x,mt.z-Fn.z)<.51?"cat":Math.abs(mt.x-mn.x)<.61&&Math.abs(mt.z-mn.z)<.61?"tile":{x:mt.x,z:mt.z}}function I(L,B,tt){return Gi.set(L,B,tt).project(r),{x:(Gi.x+1)*50,y:(1-Gi.y)*50,visible:Gi.z>=-1&&Gi.z<=1}}function $(L){oo(i);let B=e?0:L.time,tt=L.dusk,lt=fd(L);Y.visible=lt.z>v+.4,fe.visible=ht.visible=lt.z<w-.4,A();for(let zt of Z){zt.visible=zt.userData.sill.visible=zt.userData.trim.visible=Math.sign(zt.position.x)*lt.x<M-.22;for(let{wing:Gt,arcade:ue}of zt.userData.wings)Gt.visible=!ue.visible}r.position.set(lt.x,lt.y,lt.z),r.rotation.set(-Jp,L.yaw,0,"YXZ"),r.updateMatrixWorld(),x.material.uniforms.time.value=B,x.material.uniforms.dusk.value=tt,a.color.lerpColors(Ye,$n,tt),a.intensity=1.58-.42*tt,a.groundColor.lerpColors(Kn,Bn,tt),c.intensity=.48*(1-tt),o.color.lerpColors(Tn,ki,tt),o.intensity=3.21-2.47*tt,T.material.color.lerpColors(pr,Vs,tt),Hs.lerpColors(tn,xe,tt);for(let zt of Pt)zt.color.copy(Hs);ve.material.color.setRGB(1-.34*tt,1-.43*tt,1-.29*tt),kt.color.setRGB(.83+.24*tt,.68+.39*tt,.55+.42*tt);for(let zt of Z)zt.material.color.copy(Hs);let mt=Math.hypot(lt.x-L.x,lt.z-L.z),Bt=(lt.x-L.x)/mt,At=(lt.z-L.z)/mt;for(let{body:zt,pieces:Gt,w:ue,base:Ie}of et){let Pe=zt.position.x-L.x,Te=zt.position.z-L.z,He=-(Pe*Bt+Te*At),le=Math.abs(Pe*At-Te*Bt),On=Si.smoothstep(le,ue*.21+.08,ue*.39+.21),Ee=Si.smoothstep(-He*lt.y/mt,ue*.76,ue),In=Math.max(Si.smoothstep(He,-.36,.08),On,Ee);for(let xi of Gt)xi.material.opacity=In;Ie.material.opacity=.48*In}let Qt=ft[1].group;Qt.position.copy(L.won?us:ud),Qt.scale.setScalar(L.won?1:sf);for(let{group:zt,face:Gt,halo:ue,finishes:Ie}of ft){let Pe=zt.position.x-L.x,Te=zt.position.z-L.z,He=Pe*Bt+Te*At,le=Math.abs(Pe*At-Te*Bt),Ee=Math.max(1-Si.smoothstep(He,.28,1.49),Si.smoothstep(le,.6,1.35))*Si.smoothstep(mt-He,1.8,3.25);zt.visible=Ee>0;for(let In of Ie)In.opacity=Ee;Gt.material.alphaTest=.43*Ee,Gt.material.color.setRGB(1,.97,.91),ue.material.opacity=(L.flare*.48+.1*tt)*Ee}Ut.visible=ft[0].group.visible,Ut.material.opacity=L.flare,R.material.emissive.setRGB(.49,.42,.32).multiplyScalar(L.centered?.78:.58+.15*Math.sin(B*2.6));for(let zt of Vt)zt.warmth.intensity=.22+tt*2.87,zt.halo.material.opacity=.07+tt*.44;pe.forEach(({x:zt,z:Gt},ue)=>{let Ie=(B*.113+ue*.37)%1;Kt.position.set(zt-Ie+.28*Math.sin(ue+B*2),3.92*(1-Ie),Gt+.3*Math.sin(ue+B*1.1)),Kt.rotation.set(B*2+ue,ue+B*1.6,B*2),Kt.updateMatrix(),Ft.setMatrixAt(ue,Kt.matrix)}),Ft.instanceMatrix.needsUpdate=!0,De.forEach((zt,Gt)=>{zt.material.opacity=tt*Math.max(0,Math.sin(B*1.5+Gt*33))*.77}),L.stroke=Math.round(1+Math.sin(B*7.2)),ge(ve,L,0,L.yaw,L.pet),ge(un,L,0,un.rotation.y,L.pet),W.position.set(L.x,.03,L.z),Xt.rotation.y=L.yaw,Xt.scale.x=(L.x-Fn.x)*Math.cos(L.yaw)-(L.z-Fn.z)*Math.sin(L.yaw)>0?-.448:.448,Jt.visible=L.won&&!L.found,dt.position.set(Fn.x-.135,.101+.031*Math.sin(2.2*B),Fn.z+.092),dt.material.opacity=L.won&&!L.found?tt*(.7+.25*Math.sin(4*B)):0,i.render(s,r)}function pt(){for(let L of h)L.dispose();o.dispose(),i.dispose(),i.forceContextLoss()}return{pick:qc,project:I,draw:$,dispose:pt}}var Cy=["arrowleft","arrowright","arrowup","arrowdown","w","a","s","d","q","e"],f1=matchMedia("(prefers-reduced-motion: reduce)").matches,gd;function u1({image:n,picture:t,sound:e,panel:i,button:s,exit:r,keys:o,story:a=!1,foundCard:c,resume:h,save:u}){let f,d,l,p,S,m,x,_=!1,y=!1,v=!1,w=ot=>document.getElementById(ot);function M(){f={...qp(),time:0,distance:0,walking:!1,centered:!1,pet:!1,dusk:0,flare:0,sky:0,won:!1,found:!1,read:!1},l=p=m=null,x="",S=0,v=!1,o.clear()}if(M(),h){let{x:ot,z:St,heading:qt,yaw:H,won:Yt,found:Vt}=h;Object.assign(f,nf(ot,St),{yaw:ln(H),heading:ln(qt),won:Yt,found:Vt,sky:+Yt,dusk:+Yt}),f.centered=bc(f)}function b(){let{x:ot,z:St,yaw:qt,heading:H,won:Yt,found:Vt}=f;return{x:ot,z:St,yaw:qt,heading:H,won:Yt,found:Vt,inside:!y}}function g(){_||(_=!0,e.start(!1),e.coast(.9),e.water(0),e.song(f.sky?"nocturne":"terrace",.63,.25))}function T(ot,St=4){x=ot,S=f.time+St}function A(ot,St){f.pet=!1,l=ot,m=St,o.clear()}function C(){if(g(),f.centered){q();return}A(mn,"tile")}function R(){g(),A(pd(f.yaw),"cat")}function D(){g(),A(hd,"door")}function F(){f.heading=-Math.PI/2;for(let ot=0;ot<3;ot++)e.note(0,ot*.24,.42);for(let ot=0;ot<3;ot++)e.note(3,1.42+ot*.24,.24);T("Three little knocks. Three more from inside.",3.8)}function U(ot){f.pet=!0,f.petSide=ot,f.heading=ro(f,Fn),f.petUntil=f.time+1.7,e.purr(),f.won&&!f.found?(f.found=!0,u?.(),S=0,e.note(4,.5,.41),e.note(2,.91,.38)):T(f.won?"She purrs in time with the waves.":"She\u2019s watching those two pieces of brass.",3.2)}function k(){f.won=!0,f.sky=1,f.flare=1,u?.(),o.clear(),p=null,e.fade(.55),[0,1,2].forEach((ot,St)=>e.note(ot,St*.34,.6)),e.song("nocturne",.69,1.43),T("The lighthouse is lit. Something glitters by the cat\u2019s paw.",5)}function O(ot){if(!ot)return;m==="cat"&&(l=pd(ln(f.yaw+ot))),f.pet=!1;let St=Qp(f,ot,f.won);f.yaw=St.yaw,St.rang?k():f.centered&&!f.won&&(S=0)}function q(){if(g(),f.found){ut();return}if(f.won){R();return}if(!f.centered&&w("onLemon").hidden){C();return}if(!f.centered){T("Look for the yellow lemon on a blue tile. Click it to walk there.",6);return}T("Stay on the tile. Turn "+(ln(sr-f.yaw)>0?"left":"right")+" until the two halves touch.",6)}function at(){if(f.won&&!f.found){R();return}if(f.found){f.sky=1-f.sky,e.note(f.sky?2:0,0,.65),e.song(f.sky?"nocturne":"terrace",.62,.8),S=0;return}if(!f.centered){T("Two halves of a sun. The lemon tile marks the spot to stand.",5);return}q()}function ut(){f.read||c?.(),v=!0,f.read=!0,p=null,e.page(),o.clear(),w("arcadePage").hidden=!1,w("arcadeView").inert=!0,w("foldCard").focus({preventScroll:!0})}function nt(){if(v=!1,S=0,a){Dt();return}w("arcadePage").hidden=!0,w("arcadeView").inert=!1,Pt.focus({preventScroll:!0})}function bt(){if(v){nt();return}g(),te[dd(f)]()}function Dt(){if(v){nt();return}y=!0,u?.(),d?.dispose(),o.clear(),_&&e.fade(.66),r()}function ne(ot){return ot==="escape"?(Dt(),!0):!d&&!v?!0:ot==="f"||ot===" "||ot==="enter"?(bt(),!0):v?!0:Cy.includes(ot)?(g(),document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),o.add(ot),ot==="q"||ot==="e"?O((ot==="q"?1:-1)*.07):(l=m=null,f.pet=!1,S=0),!0):!1}function gt(ot){let St=Pt.getBoundingClientRect();return d.pick((ot.clientX-St.left)/St.width*2-1,1-(ot.clientY-St.top)/St.height*2)}function K(ot){ot==="tile"?C():ot==="cat"?R():ot==="sun"?at():ot==="door"?D():ot?A(nf(ot.x,ot.z)):q()}function Ct(ot){let St=(P,E)=>+o.has(P)-o.has(E),qt=St("d","a")+St("arrowright","arrowleft"),H=St("w","s")+St("arrowup","arrowdown"),Yt=ot*2.57,Vt;if(qt||H){f.heading=Math.atan2(qt,H)-f.yaw;let P=Kp(f,qt,H,Yt);!f.won&&!f.centered&&Fs(mn,P)<.205&&Fs(mn,P)<Fs(mn,f)?(o.clear(),l=mn):Vt=P}if(l&&(Vt=t1(f,l,Yt)),f.walking=Vt&&Fs(f,Vt)>1e-5,f.walking){let P=Math.floor(f.distance/.476);f.distance+=Fs(f,Vt),Math.floor(f.distance/.476)!==P&&e.step(!1),f.heading=ro(f,Vt),f.x=Vt.x,f.z=Vt.z}Vt?.arrived&&(l=null,f.walking=!1,m==="cat"&&U(Vt.side),m==="door"&&F(),m=null),!f.walking&&!f.centered&&bc(f)&&!f.won&&(f.x=mn.x,f.z=mn.z,e.note(0,0,.47),S=0,f.heading=ro(f,us),Math.abs(ln(f.yaw-sr))<.046&&(f.yaw=sr,k())),f.centered=!f.walking&&bc(f),O(ot*St("q","e")*1.68),f.pet&&f.time>=f.petUntil&&(f.pet=!1)}function z(ot,St){let qt=w(ot);qt.style.left=St.x+"%",qt.style.top=St.y+"%",qt.hidden=!St.visible||St.x<3||St.x>97||St.y<7||St.y>92}function j(ot,St){w(ot).textContent!==St&&(w(ot).textContent=St)}function yt(){d.draw(f);let ot=f.won&&!f.found;w("onKitten").setAttribute("aria-label",ot?"Check her paw":"Pet the cat");let St=f.found?"The cat\u2019s postcard":ot?"Look under the cat\u2019s paw":f.centered?"Make the sun whole":"Stand on the lemon tile";j("arcadeGoal",St);let qt=dd(f),H={print:"Read the postcard",sun:f.found?f.sky?"Bring back daylight":"Bring back moonlight":"Study the sun",kitty:ot?"Check her paw":"Pet the cat",tile:"Walk to the tile",door:"Knock on the door"},Yt="WASD or arrows to walk  \xB7  Q/E or drag to turn";f.found&&!f.read?Yt="A postcard under her paw!":f.centered&&!f.won&&(Yt=Math.abs(ln(sr-f.yaw))>1.35?"Turn back toward Mirella Bay":"Turn until the halves meet"),j("arcadeHint",f.time<S?x:Yt),j("arcadeVerb",H[qt]),w("tinyPrint").hidden=qt!=="print",w("arcadeUse").classList.toggle("discovery",f.found&&!f.read);let Vt=d.project(mn.x,.11,mn.z);!f.centered&&!f.won?z("onLemon",Vt):w("onLemon").hidden=!0;let P=d.project(Fn.x,.69,Fn.z),E=d.project(f.x,1.51,f.z),J=Math.abs(P.x-E.x)<4.4&&P.y>=E.y,et=!w("onLemon").hidden&&Math.hypot(P.x-Vt.x,P.y-Vt.y)<4.2;!f.pet&&!f.found&&!et&&!J?z("onKitten",P):w("onKitten").hidden=!0,w("onKitten").classList.toggle("beckon",ot),w("swapSky").hidden=!f.found,j("swapSky",f.sky?"Daylight":"Moonlight")}function kt(ot){!d||v||(f.time+=ot,Ct(ot),f.dusk+=Math.sign(f.sky-f.dusk)*Math.min(Math.abs(f.sky-f.dusk),ot*(f1?3:.54)),f.flare=Math.max(0,f.flare-ot*.86),yt())}let te={tick:kt,key:ne,checkpoint:a?b:null,close:Dt,help:q,use:bt,sun:at,door:D,tile:C,kitty:R,print:ut,fold:nt,sky:at,left:()=>{g(),O(.196)},right:()=>{g(),O(-.196)},reset:()=>{g(),M(),u?.(),w("arcade").focus({preventScroll:!0}),e.song("terrace",.63),yt()}},Wt=w("turnL").querySelector("svg").outerHTML,ht=s("reset","\u21BB","round",'aria-label="Reset scene" title="Reset scene"')+s("close","\xD7","round",'aria-label="Leave the loggia" title="Leave the loggia"'),Y=s("help",w("journal").querySelector("svg").outerHTML+'<span id="arcadeGoal">The Lemon Loggia</span>',"arcadeRibbon",'title="A clue"'),Z=s("use",'<img id="tinyPrint" src="'+n("vespers")+'" alt="" hidden><kbd>F</kbd><span id="arcadeVerb"></span>',"arcadeUse",'id="arcadeUse"'),wt=s("left",Wt+"<b>Q</b>","arcadeTurn",'id="lookLeft" aria-label="Turn left"')+'<span role="status" id="arcadeHint"></span>'+Z+s("right","<b>E</b>"+Wt,"arcadeTurn",'id="lookRight" aria-label="Turn right"'),vt='<div id="arcadePage" class="veil" hidden><article class="paper postcard"><img alt="A black cat beneath the golden sun" src="'+n("vespers")+'"><div><div class="tag">The Lemon Loggia</div><h2>Wish you were here</h2><p>On the back, in Lina\u2019s handwriting</p><p><i>\u201CRosa! I left a parcel on the blue awning in the piazza. Ride the red car\u2019s shadow to the lemon tile. Hold our ticket to the sun. I\u2019ll lend you my moon.\u201D</i></p><div class="actions">'+s("fold",a?"Take it back to the terrace":"Put away","pill",'id="foldCard"')+"</div></div></article></div>";i("loggia",'<div id="arcadeView"><canvas id="arcade" tabindex="-1" aria-label="The Lemon Loggia overlooking Mirella Bay"></canvas><div id="arcadeLoad">Opening the shutters\u2026</div><div id="arcadeUI" hidden>'+Y+'<div class="arcadeTools">'+s("sky","Daylight","sunTime",'id="swapSky" hidden')+ht+"</div>"+s("tile","","arcadePoint beckon",'id="onLemon" aria-label="Walk to the lemon tile"')+s("kitty","","arcadePoint",'id="onKitten" aria-label="Pet the cat"')+'<div class="arcadeControls">'+wt+"</div></div></div>"+vt,te);let Pt=w("arcade");u?.(),h&&g(),gd||(gd=l1(t)),gd.then(ot=>{y||(d=h1(Pt,ot,f1),w("arcadeLoad").hidden=!0,w("arcadeUI").hidden=!1,Pt.onpointerdown=St=>{St.isPrimary&&(g(),Pt.setPointerCapture(St.pointerId),p={x:St.clientX,y:St.clientY,moved:!1})},Pt.onpointermove=St=>{if(!p){let H=gt(St);Pt.style.cursor=typeof H=="string"?"pointer":"grab";return}if(!St.isPrimary||!p.moved&&Math.hypot(St.clientX-p.x,St.clientY-p.y)<5)return;p.moved=!0;let qt=St.clientX-p.x;p.x=St.clientX,O(qt*3.85/Pt.clientWidth)},Pt.onpointerup=St=>{p&&!p.moved&&K(gt(St)),p=null},Pt.onlostpointercapture=()=>{p=null},yt())}).catch(ot=>{if(!y){if(console.error(ot),a){ut();return}w("arcadeLoad").innerHTML='<article class="paper">This view needs WebGL 2 and the village paintings. Try opening the full game in another browser.<div class="actions">'+s("close","Go back")+"</div></article>"}})}var Td={};qd(Td,{altitude:()=>zr,area:()=>aa,awningOffset:()=>uf,awnings:()=>rr,bounds:()=>p1,boxX:()=>or,bridge:()=>ze,bridged:()=>qi,canvasDepth:()=>Sc,carriage:()=>Cc,clamp:()=>be,climbAt:()=>li,connected:()=>Ry,edge:()=>df,floor:()=>ca,followCamera:()=>Ac,gap:()=>ao,height:()=>ci,hemLength:()=>hf,ledge:()=>la,limits:()=>vd,moonlight:()=>ar,moveCar:()=>Rc,onShadow:()=>wc,orbit:()=>Tc,overGap:()=>ms,position:()=>bd,project:()=>ff,rail:()=>$t,rampX:()=>Br,rise:()=>Bi,roof:()=>Sn,rooms:()=>g1,safe:()=>Pc,seam:()=>Rn,shadeStart:()=>Ec,shadeY:()=>d1,slope:()=>lf,span:()=>ha,spawn:()=>Ic,stepOff:()=>wd,stepOn:()=>Sd,streetZ:()=>m1,sun:()=>bn,switchLight:()=>_d,tileX:()=>ps,tip:()=>ui,upperShade:()=>Or,walk:()=>co,walkInput:()=>Md});var be=(n,t,e)=>Math.max(t,Math.min(e,n)),Ry=n=>["home","wall","piazza","band","garden","shop","station","night"].includes(n),qi=n=>n.concert||n.trio&&n.levels.every(t=>t===0),aa=n=>n.room||(n.x<8?"home":n.x<22?"wall":n.x<44?"piazza":"band"),ms=n=>!n.room&&n.x>ze[0]&&n.x<ze[1],wc=n=>!!n.path||ms(n);function Tc(n,t){let e=n.path==="car"?.54:.99;return wc(n)?be(t,-e,e):ln(t)}function Ac(n,t,e,i,s,r,o,a,c=""){let h=Math.sin(i),u=Math.cos(i),f=a?h*Math.max(0,r*be(.36-.65*u,0,.69)-e):0;if(a&&h<-.4){let y=n+r*h,v=be(Math.min(49-n,n-40,46-y)/2.8,0,1),w=be((2.78-e-r*u-f*h)/-h,0,1.55);f-=v*w*be((-h-.4)*3,0,1)}let d=r*h-f*u,l=r*u+f*h,p=1;function S(y,v){v>y&&(p=Math.min(p,Math.max(0,y/v)))}if(a){S(e-.2,-l),S(n+4.9,-d);let y=Math.hypot(d,l);if(n+y>32&&n-y<45&&Math.min(e,e+l)<3.6){let v=Math.ceil(y/.075);for(let w=0;w<v&&w/v<p;w++){let M=w/v,b=n+M*d,g=Math.max(33.46-b,b-43.29,e+M*l-1.99);p=Math.min(p,M+Math.max(0,g)/(.34+1.24*M))}}}else(c==="shop"||c==="station"||c==="night")&&(S(e-.2,-l),c==="shop"&&(S(n-.2,-d),S(13.8-n,d),S(6.8-e,l)));let m=n+d*p,x=e+l*p,_=r*p;if(p<1&&(o=1.29+(o-1.29)*p+.39*be((2.55-_)/1.25,0,1)*be((_-.38)/.94,0,1),s+=Math.min(.191,.278*(1-p))),a){let v=be(Math.min(m-13,20-m,4-x,x+2)/1.5,0,1)*Math.max(0,t+o-2.48);o-=v,s-=Math.atan2(v,_)}return{x:m,y:t+o,z:x,yaw:i,pitch:s}}var ca=n=>be((n-10)*.4,-1.6,0)+be((n-42)*.4,0,1.6),ze=[49,56.2],Sn=5.31,bn={x:2.5,y:1.6,z:1},$t={foot:30,length:3.6,rise:.32,travel:5,depth:1.65},la=$t.foot+$t.travel+$t.length,ci=n=>(n-$t.foot)*$t.rise,ps=la-$t.length/2,or=32.9,Br=18.1,ui=Br-7.5,lf=(bn.y+.17)/bn.x,Bi=n=>(n-ui)*lf,Rn=15.83,hf=.28,Sc=n=>(Rn-ui)/bn.x-(8-n)*.15-Math.min(1,8-n)*.18,ff=(n,t,e,i=!1)=>({x:n+(i?1:-1)*e*bn.x,y:t-e*bn.y}),Ec=n=>ff(Rn,Bi(Rn)-Sc(n)*.17,Sc(n));function Or([n,t]){let e=Br+n*.55,i=(Br-Rn)/bn.x+t*.182,s=ff(e,Sn-i*.17,i);return{x:e,depth:i,end:s,joined:Math.hypot(s.x-Rn,s.y-Bi(Rn))<.01}}var xd=[ps,ps-2.24,ps,or],rr=["silk","gold","moon"].map((n,t)=>{let e=xd[t+1],i=xd[t],s=t!==1,r=Math.abs(e-i)/bn.x,o=ci(ps)+t*(ps-xd[1])*lf;return{path:n,from:i,x:e,night:s,depth:r,bottom:o,y:o+r*(bn.y+.17)}}),li=n=>rr.find(t=>t.path===n.path),ar=n=>!!n.preview||!!li(n)?.night,uf=n=>n*.96,df=(n,t,e=0)=>ff(n.x+e,n.y+e*$t.rise-n.depth*.17,n.depth,t);function ao(n){let t=rr.at(-1),e=df(t,!0,uf(n.runner??0));return Math.hypot(e.x-t.from,e.y-t.bottom)<.01?0:e.x-t.from}var d1=(n,t)=>n.bottom+Math.abs(t-n.from)*lf;function Cc(n){let t=$t.foot+$t.travel*n;return{x:t+bn.x*$t.depth,y:ci(t)+bn.y*$t.depth,z:$t.depth}}function ha(n){if(n.path==="linen")return[ui,n.joined?Br:Rn];let t=li(n);if(t)return[Math.min(t.x,t.from),Math.max(t.x,t.from)];if(n.path==="car"){let e=$t.foot+$t.travel*n.lift;return[e,e+$t.length]}}var zr=n=>n.room==="garden"?Sn:n.room?0:n.path==="linen"?Bi(n.x):n.path==="car"?ci(n.x):n.path?d1(li(n),n.x):ca(n.x);function _d(n,t){if(!t.loggia||n.lift!==1)return!1;let e=li(n);if(!e&&n.path!=="car")return!1;let i=e?rr.indexOf(e):-1,s=!e||Math.abs(n.x-e.x)<.27;if(s&&e?.path==="gold"&&ao(t))return!1;let r=s?e?.x??ps:e.from;return Math.abs(n.x-r)>=.27||s&&i===rr.length-1?!1:(n.path=rr[i+(s?1:-1)]?.path??"car",n.x=r,!0)}function Rc(n,t){let e=be(n.lift+t,0,1);n.path==="car"&&(n.x+=$t.travel*(e-n.lift)),n.lift=e}var yd={street:[[-4.25,-3.84,null,5.94],[-3.1,.59,null,4.94],[3.02,3.89,1.69,null],[3.17,4.62,null,6.18],[10.31,11.95,null,6.07],[20.1,21.83,1.32,null],[22.04,25.28,null,5.01],[23.56,25.49,1.12,null],[28.29,29.02,1.02,null],[29.54,30.39,null,6.05],[33.44,43.31,2.63,null],[35.21,36.45,null,6.01],[41.32,42.07,null,6.06],[45.42,46.21,null,6.09],[47.99,48.82,null,6.09],[56.2,57,null,6.09],[61.14,62.23,null,6.09],[57.93,60.69,2.49,null]],shop:[[3.15,4.46,1.29,null],[5.54,8.45,1.86,null],[9.36,12.79,1.72,null]],garden:[[10.65,11.84,-3.95,null],[12.5,14.3,-4.21,null],[17.69,18.93,-4.6,null],[19.19,21.45,-4.86,null]],station:[[5.91,8.09,1.6,null]]};yd.night=[...yd.station,[10.29,11.09,2.78,null]];function p1(n,t){if(!t&&n>6&&n<10)return[1.4,6.65];let[,,e,i]=vd({room:t}),s=!t&&n<6?1:e,r=!t&&n<6?6.75:i;for(let[o,a,c,h]of yd[t||"street"]){let u=Math.max(0,o-n,n-a);c!==null&&(s=Math.max(s,c-u)),h!==null&&(r=Math.min(r,h+u))}return[s,r]}var m1=3.92,g1=["shop","station","night","garden"];function vd(n,t){return n.room==="garden"?[10.65,21.45,-6.14,-.92]:n.room?[.7,13.3,.91,6.25]:[-4.25,t?61.3:ze[0]-.23,.82,7.1]}function Pc(n,t,e,i){let[s,r]=vd(n,i);if(t=be(t,s,r),!n.room&&t>ze[0]&&t<ze[1])e=.33;else{if(!n.room&&e>3.68){let o=be(e-3.68,0,.59);t<=ze[0]&&(t=Math.min(t,ze[0]-o)),t>=ze[1]&&(t=Math.max(t,ze[1]+o))}e=be(e,...p1(t,n.room))}return{x:t,z:e}}function co(n,t,e,i){if(n.path){let[s,r]=ha(n);n.x=be(t,s,r),n.z=.28;return}!n.room&&i&&n.z>1.02&&(n.x<=ze[0]&&t>ze[0]&&(t=ze[0]),n.x>=ze[1]&&t<ze[1]&&(t=ze[1])),Object.assign(n,Pc(n,t,e,i))}function Md(n,t,e,i,s){let r=ms(n);if(r&&n.crossing&&n.crossing.dx===-t&&n.crossing.df===-e&&(n.crossing={dx:t,df:e,dir:-n.crossing.dir}),n.crossing&&(n.crossing.dx!==t||n.crossing.df!==e)&&(n.crossing=null),!t&&!e)return;let o=Math.cos(n.yaw),a=Math.sin(n.yaw),c=t*o-e*a,h=-e*o-t*a;if(n.crossing)c=n.crossing.dir,h=0;else if(n.path||r){if(e&&!t){let d=li(n);c=e*(d?Math.sign(d.x-d.from):r&&a>.4?-1:1)}h=0}let u=Math.hypot(c,h);if(!u)return;let f=n.x;co(n,f+c*i/u,n.z+h*i/u,s),(r||ms(n))&&!n.crossing&&n.x!==f&&(n.crossing={dx:t,df:e,dir:Math.sign(n.x-f)})}function Ic(n){let t=g1.includes(n.area)?n.area:"",e={shop:2,station:n.x>1200?11.61:3.8,night:2.33,garden:n.x>1400?20:n.x<200?17.9:14,band:n.concert?59.36:46.7}[n.area]??(n.area==="home"?.7:n.area==="wall"?n.high?n.cloth?17.37:Rn:n.x>1300?21:11.2:n.x<350?23.2:n.x>1400?42:n.x>=1e3?n.x===1078?27.45:31.3:25.2),i={room:t,x:e,joined:n.cloth||Or(n.line||[2,-2]).joined,z:t==="garden"?-2.21:n.high?.28:m1,yaw:n.area==="home"?Math.PI:0,heading:n.area==="home"?-Math.PI/2:0,lift:1,path:n.high?"linen":"",distance:0,walking:!1},s=n.position;if(!s||![s.x,s.z,s.yaw,s.heading].every(Number.isFinite)||aa(s)!==n.area||s.room!==t)return i;let r=s.path,o=s.lift===0?0:1;if(!(r==="linen"?n.high&&n.crank===8:r==="car"?n.area==="piazza"&&n.mirrors===4:li(s)?n.area==="piazza"&&n.loggia&&o===1:r===""&&!n.high)||r==="moon"&&ao(n))return i;let c={...i,lift:o,path:r,yaw:ln(s.yaw),heading:ln(s.heading)};return r?co(c,s.x,s.z,qi(n)):Object.assign(c,Pc(c,s.x,s.z,qi(n))),c.yaw=Tc(c,c.yaw),c}function bd(n,t){let e={room:n.room,x:n.x,z:n.z,yaw:n.yaw,heading:n.heading,path:n.path,lift:n.lift};return t!=null&&Rc(e,t-n.lift),e}function Sd(n,t,e){if(n.path)return!1;let i=e==="linen",s=i?ui:$t.foot;return Math.hypot(n.x-s,n.z-.82)>.4||(i?t.crank!==8:t.mirrors!==4||n.lift!==0)?!1:(n.path=e,n.x=s,n.z=.28,!0)}function wd(n){return!n.path||li(n)||n.path==="car"&&n.lift!==0||n.x>ha(n)[0]+.16?!1:(n.path="",n.z=.88,!0)}function x1(n,t,e,i,s){let r=Ic({area:"station",x:400});Object.assign(r,{x:5.72,z:4.45,yaw:.284,dusk:0});let o={...s,supper:!1,area:"station"},a=document.getElementById("lookHint"),c=a.textContent,h,u,f=!1,d=0;return t.onpointerdown=l=>{t.setPointerCapture(l.pointerId),u=l.clientX},t.onlostpointercapture=()=>{u=null},t.onpointermove=l=>{u!=null&&(r.yaw=ln(r.yaw+(l.clientX-u)*4.22/t.clientWidth),u=l.clientX)},{key:l=>["q","e","w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(l),get riding(){return!!h},ride(){h=n.ride(t,!0,e),h.ride()},update(l,p){if(h)return h.update(l,p);d+=l;let S=(T,A)=>Number(p.has(T))-Number(p.has(A));r.yaw=ln(r.yaw+l*1.85*S("q","e"));let m=S("d","a")+S("arrowright","arrowleft"),x=S("w","s")+S("arrowup","arrowdown"),{x:_,z:y}=r,v=Math.sin(r.yaw),w=Math.cos(r.yaw),M=l*3.65/Math.max(1,Math.hypot(m,x));co(r,_+M*(w*m-v*x),y-M*(v*m+w*x));let b=Math.hypot(r.x-_,r.z-y);r.walking=b>1e-4,r.walking&&(r.heading=Math.atan2(m,x)-r.yaw,Math.floor((r.distance+b)/.476)!==Math.floor(r.distance/.476)&&i.step(!1),r.distance+=b);let g=Math.hypot(r.x-4.54,r.z-.171)<1.6;f!==g&&(f=g,f&&i.note(4,0,.44),a.textContent=f?"The bell carries all the way across Mirella Bay.":c),r.camera=Ac(r.x,0,r.z,r.yaw,.218,5.72,2.87,!1,r.room),n.draw(r,o,{},d,"platform")},stop(){h?.stop()}}}function y1(n,t,e,i,s){let r=new sn,o=new V,a=new Set,c=[],h=new Set(i);n.traverse(p=>{p.userData.solid&&h.add(p)});function u(p){p.uniforms.focusWindow={value:r},p.fragmentShader=`uniform vec4 focusWindow;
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
        #endif`)}n.traverse(p=>{if(p.userData.whole){c.push(p.userData.whole);return}let S=p.material;!p.isMesh||p.userData.figure||h.has(p)||!S.colorWrite||a.has(S)||S.isShaderMaterial&&!S.fragmentShader.includes("#include <clipping_planes_fragment>")||(a.add(S),S.onBeforeCompile=u)});let f=new Map;for(let p of h){let S=p.material;a.has(S)&&(f.has(S)||f.set(S,s(S.clone())),p.material=f.get(S))}function d(p,S,m,x){for(let{parts:y,cx:v,cy:w,cz:M,radius:b,shade:g}of c){if(!y[0].parent.visible)continue;let T=e.position.x-p,A=e.position.z-m,C=((v-p)*T+(M-m)*A)/Math.max(.01,T*T+A*A),R=Math.hypot(v-p-C*T,M-m-C*A)-b,D=S+.75+(e.position.y-S-.75)*C-w,F=Math.max(R,D-.46,.48-C*Math.hypot(T,A)),U=x&&C<1.2?Si.smoothstep(F,-.15,.33):1;for(let k of y)k.visible=U>.028,k.material.opacity=U,k.material.alphaTest=U*k.userData.cut,k.material.transparent=U<1;g&&(g.material.opacity=.48*U)}if(!x){r.w=0;return}o.set(p,S+.759,m).applyMatrix4(e.matrixWorldInverse);let _=-o.z;o.applyMatrix4(e.projectionMatrix),r.set((1+o.x)*t.width/2,(1+o.y)*t.height/2,t.height*e.projectionMatrix.elements[5]/(2*Math.max(.1,_)),_-.115)}function l(p,S,m){if(!r.w||(o.copy(p.point).applyMatrix4(e.matrixWorldInverse),-o.z>=r.w))return!1;let x=((S+1)*t.width/2-r.x)*1.29,_=((m+1)*t.height/2-r.y)*.79;return-o.z<1.05||Math.hypot(x,_)<r.z*(1+2.9*(1+o.z/r.w)**2)}return{frame:d,cleared:l}}var _1=10556434,v1=15158564,kr=16769959,Zi=13928239,mf=7615259,lo=1517619,ho=16765543,pf=16774341,Py=4333859,Lc=Math.PI,cr=Math.atan($t.rise),Ad=Math.hypot(1,$t.rise),Ed=new WeakMap;function di(n){if(Ed.has(n))return Ed.get(n);let{own:t,map:e}=n;function i(a,c,h){let u=document.createElement("canvas");u.width=a,u.height=c,h(u.getContext("2d"),a,c);let f=t(new Dn(u));return f.colorSpace=en,f.anisotropy=4,f}let s={};for(let[a,c]of Object.entries({lacquer:["#6d0e13","#dd321a","#b51413","#a60f12","#841117","#7b0d12"],chestnut:["#6d321a","#d88438","#954617","#853414","#b15b1e","#5e2616"],mahogany:["#39151a","#934421","#662118","#823722","#531c16","#301620"],bronze:["#815020","#ffdb76","#fff4c3","#e1922d","#9e5224","#edb646"],steel:["#171a27","#688187","#313d48","#18232e","#263441","#151924"]})){let h=a==="chestnut"||a==="mahogany",u=i(512,192,(f,d,l)=>{let p=f.createLinearGradient(0,0,0,l);c.forEach((x,_)=>p.addColorStop(_/(c.length-1),x)),f.fillStyle=p,f.fillRect(0,0,d,l);let S=837,m=()=>(S=S*16807%2147483647)/2147483647;for(let x=0;x<(h?1060:3500);x++){let _=m()*d,y=m()*l;f.strokeStyle=m()>.48?"#ffe0a8":"#321214",f.globalAlpha=(.032+m()*.112)*(h?1:.68),f.lineWidth=m()*2+.38;let v=h?m()*254:m()*20;f.beginPath(),f.moveTo(_-v,y),f.bezierCurveTo(_-v*.32,y+Math.sin(y*.19+_*.008)*8,_,y+1,_+v,y+m()*3),f.stroke()}f.globalAlpha=1});s[a]=t(new Zn({map:u,specular:h?3216904:6108448,shininess:h?28:62}))}let r=i(192,192,a=>{let c=a.createRadialGradient(96,96,0,96,96,96);for(let[h,u]of[[0,"#fffac9"],[.086,"#ffcf7bc0"],[.28,"#ff983942"],[.62,"#ff812014"],[1,"#ff6d0000"]])c.addColorStop(h,u);a.fillStyle=c,a.fillRect(0,0,192,192)});s.halo=t(new Ue({map:r,transparent:!0,depthWrite:!1,blending:Wi,side:we})),s.bulb=t(new Ue({color:16773033}));let o=new Map;return s.glass=(a=!1,c=!1)=>{let h=a?"night":c?"inside":"outside";if(o.has(h))return o.get(h);let u=t(new Mn({side:we,transparent:!0,depthWrite:!1,forceSinglePass:!0,uniforms:{water:{value:e(a?"indigo":"marina")},inside:{value:+c},dusk:{value:+a}},vertexShader:`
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
        }`}));return o.set(h,u),u},Ed.set(n,s),s}function Oi(n){return(t,e,i,s,r,o=r,a=r)=>{let c=Math.max(r,o,a)<.075;n(t,new Ve(1,c?6:12,c?4:8).scale(r,o,a),e,i,s)}}function M1(n){let t=Cc(0),{chestnut:e,mahogany:i,steel:s,bronze:r}=di(n);n.model(t.x,t.y,$t.depth-.65,"",({box:o,add:a})=>{let c=Oi(a);for(let h of[-.45,.45])for(let[u,f,d,l]of[[-2.32,s,.16,.105],[-2.38,lo,.038,.192],[-2.215,r,.055,.17],[-2.188,16768912,.01,.161]])o(f,4.3,u+4.3*$t.rise,h,9.16*Ad,d,l,cr);o(i,4.3,4.3*$t.rise-2.505,.513,9.126*Ad,.173,.127,cr),o(lo,4.3,4.3*$t.rise-2.255,0,9.05*Ad,.038,.034,cr);for(let h=0;h<13;h++){let u=.1+.7*h,f=u*$t.rise-2.46;o(e,u,f,-.04,.147,.14,1.4,cr),o(r,u,f,.677,.157,.145,.041,cr),a(lo,new jt(.034,.034,.028,6).rotateX(Lc/2),u,f,.708),o(ho,u,f+.047,.705,.044,.011,.019,cr);for(let d of[-.45,.45])o(lo,u,f+.088,d,.178,.04,.245,cr);if(!(h%2)){o(s,u,f-.13,-.18,.125,.13,1.61,cr),o(s,u,f-.49,-.23,.095,.1,1.56,0,-.47),o(i,u,f-.43,-.93,.22,1.12,.14);for(let d of[.02,-.85]){o(r,u,f+d,-.834,.199,.161,.044);for(let l of[-.063,.063])c(ho,u+l,f+d,-.806,.024)}}}},!1)}function Iy(n,t,e,i,s){let r=new pn;r.moveTo(-.322,-.52),r.bezierCurveTo(-.319,-.193,.319,-.193,.322,-.52),r.lineTo(.322,-.185),r.lineTo(-.322,-.185),r.closePath();let o=new Nn(r,{depth:.048,bevelEnabled:!1,curveSegments:11});o.applyMatrix4(new Ce().makeShear($t.rise,0,0,0,0,0)),n.add(kr,o,t,e,i-.024);let a=[[-.318,-.527],[-.277,-.396],[-.163,-.319],[0,-.29],[.163,-.319],[.277,-.396],[.318,-.527]];for(let[c,h,u]of[[mf,.025,0],[ho,.01,.014]])n.curve(c,h,a.map(([f,d])=>[t+f,e+d+f*$t.rise+u,i+s*(u?.053:.032)]),14)}function gf(n,t,e,i,s,r=1){let{steel:o,bronze:a,lacquer:c,chestnut:h,mahogany:u,glass:f,bulb:d,halo:l}=di(n),p=f(t==="nightcar"),S=n.model(e,i,s,t,m=>{let{add:x,box:_,curve:y,panel:v}=m,w=Oi(x);function M(b,g,T,A,C,R,D){let F=new Re(C,R,D);return F.applyMatrix4(new Ce().makeShear($t.rise,0,0,0,0,0)),x(b,F,g,T+g*$t.rise,A)}M(o,0,-2.01,0,3.55,.135,1.28),M(u,0,-1.91,0,3.55,.105,1.28);for(let b of[-1,1]){let g=b*.626;M(c,0,-1.541,g,3.57,.69,.062),M(mf,0,-1.218,g,3.61,.045,.085),M(kr,0,-1.164,g,3.6,.089,.092),M(ho,0,-1.112,g,3.6,.015,.101),M(Py,0,-1.875,g,3.62,.079,.081),M(v1,0,-1.887,g,3.62,.043,.09),M(kr,0,-.18,g,3.54,.143,.083),M(a,0,-.574,g,3.54,.034,.052),M(u,0,-.605,g,3.54,.031,.051);for(let C=-2;C<=2;C++){let R=C*.7,D=R*$t.rise;Iy(m,R,D,g,b);let F=new ae(.645,.873);F.applyMatrix4(new Ce().makeShear($t.rise,0,0,0,0,0)),x(p,F,R,D-.687,g);for(let U of[-1,1]){_(Zi,R+U*.28,D-1.534+U*.28*$t.rise,g*1.062,.013,.483,.019),M(Zi,R,-1.534+U*.241,g*1.062,.567,.015,.016),_(mf,R+U*.306,D-.823+U*.306*$t.rise,g,.021,.583,.049);for(let k of[-1,1]){let O=R+U*.276;x(ho,new jt(.023,.023,.021,8).rotateX(Lc/2),O,O*$t.rise-1.534+k*.232,g*1.079)}}C!==0&&(w(Zi,R,D-1.54,b*.673,.054,.055,.029),w(pf,R-.011,D-1.519,b*.699,.019,.015,.009)),_(lo,R,D-2.036,b*.601,.155,.213,.075,cr),w(Zi,R,D-2.095,b*.641,.022),b===1&&C%2===0&&(_(Zi,R,D-.377,0,.016,.562,.016),x(a,new si(.102,.088,12),R,D-.628,0),w(d,R,D-.684,0,.069,.054,.069),v(l,R,D-.68,.008,.59,.59))}for(let C=0;C<=5;C++){let R=-1.75+C*.7,D=R*$t.rise;_(kr,R,D-1.02,g,.076,1.8,.1),_(Zi,R,D-1.534,g*1.078,.019,.634,.017),_(pf,R-.013,D-.641,g*1.082,.015,.907,.012);for(let F of[-1.87,-1.169,-.561,-.189])_(kr,R,D+F,g,.092,.041,.112),w(Zi,R,D+F,b*.686,.014)}w(15435792,0,-1.56,b*.678,.113,.152,.041),w(16759305,-.012,-1.541,b*.704,.094,.126,.038),w(pf,-.043,-1.487,b*.739,.017,.033,.008);for(let C of[-1,1])w(3893546,C*.093,-1.384,b*.68,.078,.041,.023),y(10598465,.007,[[0,-1.424,b*.704],[C*.089,-1.38,b*.704],[C*.152,-1.398,b*.7]],5);for(let C of[-1.14,1.14]){let R=C*$t.rise-2.047;x(lo,new jt(.142,.142,.118,24).rotateX(Lc/2),C,R,b*.45),x(ho,new oe(.126,.015,5,20),C,R,b*.514);for(let D=0;D<4;D++)_(8672820,C,R,b*.518,.231,.021,.016,D*Lc/4);w(Zi,C,R,b*.527,.06,.06,.025),w(ho,C,R,b*.55,.027,.027,.025)}let T=b*1.76,A=T*$t.rise;_(c,T,A-1.53,0,.067,.72,1.23),v(p,T,A-.67,0,1.18,.89,b*Lc/2);for(let C of[-.205,.205])_(kr,T,A-.65,C,.076,1.05,.048);for(let C of[-1.87,-1.16,-.22])_(kr,T,A+C,0,.079,.084,1.31);_(a,T+b*.035,A-.794,0,.045,.047,1.27);for(let C of[-.43,.43])w(Zi,T+b*.044,A-1.51,C,.055,.092,.092),w(pf,T+b*.089,A-1.473,C-.019,.014,.033,.032);w(lo,b*1.85,A-1.976,0,.1,.097,.196),M(kr,0,-.093,b*.64,3.72,.133,.125),M(a,0,-.049,b*.698,3.709,.025,.032)}for(let b=0;b<5;b++){let g=(b-2)*.68,T=g*$t.rise;_(u,g,T-1.82,0,.68,.24,1.16),_(h,g,T-1.51,0,.35,.105,1.09);for(let A=0;A<5;A++)_(A%2?u:h,g+.184+A*.009,T-1.43+A*.117,0,.064,.109,1.08,-.07);_(a,g+.227,T-.895,0,.076,.036,1.11);for(let A of[-.51,.51])y(Zi,.016,[[g-.144,T-1.5,A],[g-.113,T-1.3,A],[g+.19,T-1.29,A]],6)}M(c,0,-.027,0,3.74,.089,1.367),M(_1,0,.026,0,3.49,.058,1.056),M(v1,0,.053,0,3.23,.052,.92);for(let b of[-.36,-.18,0,.18,.36])M(_1,0,.089,b,3.08,.038,.042);_(mf,0,.115,0,.29,.078,.26),_(d,0,.251,0,.172,.223,.172);for(let b of[-.087,.087])for(let g of[-.087,.087])_(Zi,b,.258,g,.015,.231,.015);x(a,new si(.176,.13,8),0,.411,0),w(Zi,0,.48,0,.041),v(l,0,.253,.099,.54,.54)},!1);for(let m of S)m.scale.x=r;return(m,x)=>{for(let _ of S)_.position.x=m,_.position.y=x}}var Uc=Math.PI*2;function gs(n,t,e,i,s){n.beginPath(),n.arc(t,e,i,0,Uc),n.fillStyle=s,n.fill()}function Dc(n,t,e,i,s,r,o,a){n.beginPath(),n.arc(t,e,i,s,r),n.lineWidth=a,n.strokeStyle=o,n.stroke()}function Nc(n,t,e){n.save();for(let i=0;i<t;i++)e(i),n.rotate(Uc/t);n.restore()}function b1(n,t){n.translate(256,256);let e=n.createLinearGradient(-175,-215,185,205);for(let[o,a]of[[0,"#9c4719"],[.13,"#ffd464"],[.23,"#fff8c4"],[.39,"#cf7619"],[.6,"#ffe99b"],[.81,"#bb5c1e"],[1,"#ffe591"]])e.addColorStop(o,a);let i=n.createRadialGradient(-20,80,50,0,0,210);i.addColorStop(0,"#fff9da"),i.addColorStop(.77,"#ffedbb"),i.addColorStop(1,"#c48236");let s=n.createRadialGradient(0,66,0,0,0,212);s.addColorStop(0,"#216387"),s.addColorStop(1,"#0a2145");let r=t==="clock";if(gs(n,0,0,256,"#673016"),gs(n,0,0,250,e),gs(n,0,0,233,"#773714"),gs(n,0,0,225,e),gs(n,0,0,211,r?i:s),Nc(n,48,()=>gs(n,0,-241,3.6,"#fff1bb")),Dc(n,0,0,206,0,Uc,"#773714",5),r){let o="#1f3842";n.textAlign="center",n.textBaseline="middle",n.font="bold 43px Georgia,serif",Dc(n,0,0,117,0,Uc,"#bf752b",2),Dc(n,0,0,109,0,Uc,"#dcaa5b",3),Nc(n,60,a=>{n.fillStyle=o,a%5===0?n.fillRect(-4,-198,8,19):n.fillRect(-1.8,-197,3.6,10)}),Nc(n,12,a=>{n.fillStyle=o,n.fillText(["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"][a],0,-148),n.beginPath(),n.moveTo(0,-95),n.lineTo(14,-18),n.lineTo(-14,-18),n.fillStyle="#e6b968",n.fill()}),gs(n,0,0,32,e)}else if(t==="sun")Nc(n,16,o=>{n.beginPath(),n.moveTo(-24,-77),n.quadraticCurveTo(17,-122,0,o%2?-154:-188),n.quadraticCurveTo(21,-137,21,-78),n.fillStyle=e,n.fill()}),gs(n,0,0,96,"#97431d"),gs(n,0,0,88,e),gs(n,0,0,66,"#ffbb31"),gs(n,0,0,55,i);else{n.beginPath(),n.moveTo(-4,-162),n.bezierCurveTo(-226,-126,-171,195,37,155),n.quadraticCurveTo(118,142,153,68),n.bezierCurveTo(42,140,-95,-38,-4,-162),n.fillStyle=e,n.fill();for(let[o,a,c]of[[79,-60,58],[133,18,20],[11,3,16],[0,-95,13]])n.save(),n.translate(o,a),Nc(n,4,()=>{n.beginPath(),n.moveTo(-c*.21,0),n.lineTo(0,c),n.lineTo(c*.21,0),n.fillStyle="#ffedac",n.fill()}),n.restore()}Dc(n,0,0,245,3.7,5.2,"#fff7ca",3),Dc(n,0,0,235,.4,1.8,"#9b4913",4)}var Fe=Math.PI,ke=15048764,Pn=16766836,rn=1788234,xs=7551263,Os=16769699;function Cd(n,t,e,i,s,r=""){let{model:o}=n,{bronze:a}=di(n);o(t,e,i,r,({box:c,bead:h,curve:u,turn:f,add:d})=>{let l=-s*.455;c(rn,l,.172,0,.07,.58,.137),c(ke,l/2,.413,0,.587,.057,.088),u(ke,.03,[[l,-.034,0],[l*.77,.167,0],[0,.401,0],[0,.26,0]]),d(ke,new oe(.112,.018,6,24),l*.671,.275,0),h(Pn,0,.252,0,.062);for(let p of[-.049,.389])c(a,l,p,0,.109,.078,.141),h(Pn,l,p,.072,.021);for(let p of[-1,1])u(ke,.013,[[l,.188,p*.035],[l*.85,.212,p*.035],[l*.85,.281,p*.035],[l,.316,p*.035]]),u(16772249,.007,[[.062*p,.175,.062*p],[.073*p,.061,.108*p],[.098*p,-.072,.13*p]],7);f(a,[[.199,-.169],[.218,-.18],[.221,-.14],[.177,-.1],[.13,.096],[.111,.163],[.047,.213],[0,.222]],0,0,0);for(let[p,S]of[[.207,-.133],[.147,.049],[.126,.137]])d(Pn,new oe(p,.012,6,24).rotateX(Fe/2),0,S,0);h(xs,0,-.142,0,.198,.029,.198),h(ke,0,-.19,0,.058),c(Os,0,-.383,0,.024,.36,.024),h(ke,0,-.555,0,.043),f(Pn,[[0,-.718],[.059,-.716],[.031,-.602],[0,-.57]],0,0,0)})}function Ly(n){let{model:t,map:e,paint:i,contact:s}=n,{mahogany:r,bronze:o,steel:a}=di(n);s(7,.71,2.9,1.56,0),t(7,0,.71,"chart",({add:c,box:h,panel:u,turn:f,curve:d})=>{let l=Oi(c);for(let _ of[-.91,.91])for(let y of[-.383,.383]){f(o,[[.108,0],[.108,.053],[.069,.084],[.077,.128],[.054,.165],[.081,.212],[.05,.266],[.06,.506],[.091,.54],[.091,.607]],_,0,y);for(let v of[.042,.213,.552])l(Pn,_,v,y,.101,.022,.101)}h(r,0,.429,0,1.991,.306,.746),h(ke,0,.294,0,1.998,.021,.756),h(r,0,.438,.407,1.442,.284,.087),u(i(e("porters",[195,818,383,82])),0,.438,.452,1.427,.271);for(let _ of[-.46,.46])l(Pn,_,.44,.466,.043);c(ke,new oe(.116,.015,6,32),0,.43,.476),h(r,0,.608,0,2.21,.095,1.082),h(o,0,.653,0,2.244,.052,1.115);let p=new ae(2.16,1.04),S=p.attributes.uv;for(let _=0;_<S.count;_++){let y=S.getY(_)*.099;S.setX(_,y+S.getX(_)*(1-2*y))}c(i(e("porters",[115,704,548,88])),p.rotateX(-Fe/2),0,.681,0);for(let _ of[-.822,.822])f(ke,[[.112,.678],[.112,.717],[.067,.734],[.033,.81],[.043,.892],[.02,.935],[0,.94]],_,0,-.27);for(let _ of[-1,1]){for(let y of[-.461,.461])c(o,new jt(.089,.096,.058,8),_,.697,y),l(Pn,_,.732,y,.042,.023,.042);for(let y of[-1,1])d(ke,.018,[[_*.755,.599,y*.382],[_*.751,.397,y*.382],[_*.656,.329,y*.382],[_*.568,.389,y*.382]]);for(let y=0;y<5;y++)l(ke,_*(.225+y*.09),.592,.447,.014)}for(let _ of[-.51,.51])h(ke,0,.687,_,2.114,.022,.023);for(let _ of[-1.057,1.057])h(ke,_,.687,0,.023,.022,1.036);c(o,new oe(.132,.012,5,24),0,.434,.473);for(let _=0;_<8;_++){let y=_*Fe/4;h(Pn,.091*Math.sin(y),.434+.091*Math.cos(y),.483,.021,.081,.024,-y)}let m=-.822,x=Fe/2-.31;c(ke,new jt(.062,.031,.44,16).rotateZ(x),m,.95,-.27);for(let _ of[-.217,-.11,.139,.213]){let y=_>0?.074:.048;c(Pn,new jt(y,y,.023,16).rotateZ(x),m-_*Math.sin(x),.95+_*Math.cos(x),-.27)}l(rn,-1.033,1.017,-.27,.029,.056,.056);for(let[_,y]of[[0,0],[0,Fe/2],[Fe/2,.34],[-.417,.825]])c(ke,new oe(.164,.014,6,26).rotateY(y).rotateX(_),.822,1.067,-.27);l(a,.822,1.067,-.27,.103),c(Pn,new oe(.104,.01,5,26).rotateX(Fe/2-.264),.822,1.067,-.27),l(Pn,.822,1.24,-.27,.027),h(ke,0,.71,-.146,.426,.058,.19),h(xs,0,.785,-.146,.158,.119,.098);for(let[_,y,v,w]of[[12397850,.867,.307,.096],[Os,.901,.334,.062],[rn,.939,.351,.031]])l(_,0,y,-.146,v,w,.114);h(xs,.026,1.227,-.146,.021,.594,.021),l(ke,.026,1.53,-.146,.021),h(13775900,.097,1.486,-.146,.135,.062,.008);for(let _ of[-1,1]){let y=_*.32;d(xs,.006,[[y,.945,-.146],[y*.55,1.19,-.146],[.026,1.484,-.146]]);let v=new pn;v.moveTo(.026+_*.019,.979),v.quadraticCurveTo(y*.63,.944,y*.862,.986),v.quadraticCurveTo(y*.37,1.188,.026+_*.019,1.406),v.closePath(),c(Os,new Nn(v,{depth:.013,bevelEnabled:!1}),0,0,-.151)}})}function Dy(n,t){let{model:e}=n,{bronze:i}=di(n),s=e(7,.009,3.619,"",({box:r,add:o})=>{for(let[h,u,f]of[[1.535,3691608,.028],[1.482,11358515,.067],[1.419,i,.024],[.966,11358515,.016],[.294,i,.042]])o(u,new ls(h,h+f,80).rotateX(-Fe/2));for(let h=0;h<16;h++){let u=h*Fe/8,f=h%2?.968:1.364;for(let l of[-1,1]){let p=new pn;p.moveTo(0,.336),p.lineTo(.121*l,.536),p.lineTo(0,f),p.closePath(),o(l>0?Os:3691608,new $o(p).rotateX(-Fe/2).rotateY(u),0,.001,0)}let d=h*Fe/8+Fe/16;r(11358515,1.319*Math.sin(d),.001,1.319*Math.cos(d),.066,.006,.066)}o(n.paint(n.map("stone",[629,629,623,623])),new Cn(.294,48).rotateX(-Fe/2));for(let h of[-1,1])for(let[u,f,d]of[[0,11358515,.104],[.112,3691608,.037]])r(f,0,0,h*2.911-.1+h*u,12.614,.009,d),r(f,h*(6.26+u),0,-.1,d,.009,5.936)},!1);for(let r of s)r.material=n.own(r.material.clone()),r.userData.figure=!0;e(7,0,3.5,"",({box:r,add:o})=>{r(t,0,-.235,0,14.27,.46,7.34),r(11952963,0,-.485,0,14.18,.082,7.28),r(t,0,-.55,0,14.13,.101,7.24),r(13600344,0,-6.57,0,13.92,12,6.98);for(let c of[-6.78,-3.4,0,3.4,6.78])r(t,c,-6.57,0,.326,12,7.184);function a(c,h,u,f,d=!1){let l=(p,S,m,x,_)=>r(t,c+(d?0:p),S,h+(d?p:0),d?_:m,x,d?m:_);l(0,.115,u,.23,.31),l(0,.81,u,.135,.344),l(0,.755,u,.037,.368),l(0,.901,u,.042,.377);for(let p of[-u/2,0,u/2])l(p,.463,.375,.924,.375),l(p,.922,.451,.094,.451),l(p,.991,.383,.067,.383);for(let p=1;p<f;p++){if(p===f/2)continue;let S=u*(p/f-.5),m=[[.095,.221],[.093,.281],[.055,.332],[.095,.458],[.08,.521],[.039,.61],[.04,.682],[.07,.712],[.07,.75]];o(t,new Un(m.map(([x,_])=>new Et(x,_)),10),c+(d?0:S),0,h+(d?S:0))}}a(0,3.482,13.91,36),a(0,-3.418,5.832,16);for(let c of[-6.953,6.953])a(c,-.146,6.89,18,!0)})}function Ny(n,t,e,i){let{model:s}=n,{bronze:r,chestnut:o,steel:a}=di(n),c=Math.atan($t.rise)*e,h=Math.hypot(1,$t.rise);s(t,0,-.98,"",({box:u,add:f})=>{let d=Oi(f),l=2.351,p=-16.5,S=(p+l)/2,m=(l-p)*h,x=2.765-2.188,_=x+S*$t.rise,y=$t.rise*e;u(11364672,e*(l-1.98)/2,-4.609,0,l+1.98,8.86,1.98).applyMatrix4(new Ce().makeShear(y,0,0,0,0,0)).translate(0,x,0);for(let g=0;g<4;g++){let T=e*(-3.711-g*3.5),A=x+T*y,C=new pn;C.moveTo(-1.766,-.272-1.766*y),C.lineTo(1.766,-.272+1.766*y),C.lineTo(1.766,-2.417),C.lineTo(1.486,-2.417),C.absarc(0,-2.417,1.486,0,Fe),C.lineTo(-1.766,-2.417),C.closePath(),f(13994580,new Nn(C,{depth:1.862,bevelEnabled:!1}),T,A,-.931);for(let F of[-1,1])f(Os,new ls(1.455,1.642,32,1,0,Fe).rotateY(F>0?0:Fe),T,A-2.417,F*.937);let R=T-e*1.747,D=x+R*y;u(13005900,R,D-6.569,0,.637,12.47,1.875),u(i,R,D-2.417,0,.786,.21,2.007)}let w=e*(p+1.651),M=x+w*y;u(13068613,w,M-6.688,0,5.64,12.126,3.99),u(i,w,M-.608,0,5.827,.248,4.12);for(let g of[-2.178,2.178]){for(let T of[-1.551,1.551])u(i,w+g,M+1.176,T,.342,3.491,.331),u(Os,w+g,M+2.653,T,.511,.196,.521);u(rn,w+g,M+2.807,0,.288,.197,4.034)}u(xs,w,M+2.922,0,5.513,.148,4.24);for(let g of[-1,1]){u(14047794,w,M+3.184,g*1.075,5.711,.166,2.238,0,g*.209);for(let T of[-2.521,-.879,.879,2.521])u(i,w+T,M-6.657,g*1.958,.343,12,.282);u(rn,w,M+.333,g*1.901,5.604,.034,.064);for(let T=-8;T<=8;T++)u(rn,w+T*.335,M-.075,g*1.901,.037,.837,.037)}u(i,e*S,_-.3,0,m,.173,1.977,c);for(let g=-16.25;g<l;g+=.48)u(xs,g*e,x+g*$t.rise-.193,0,.124,.124,1.619,c);for(let g of[-.45,.45])u(a,e*S,_-.085,g,m,.114,.134,c),u(r,e*S,_-.024,g,m,.044,.162,c),u(rn,e*2.117,x+.874,g,.16,.52,.14),u(xs,e*2.036,x+1.115,g,.166,.203,.39),d(ke,e*2.119,x+1.237,g,.075);u(rn,e*2.093,x+1.115,0,.11,.17,1.434);let b=e*(l+.026);u(i,b,.882,0,.134,.196,2.093);for(let g of[-.821,.821])u(i,b,-3.461,g,.167,8.676,.206);for(let g of[-1.238,1.238]){for(let A of[-1,1]){let C=g+A*1.265*.5;u(rn,C,.477,1.224,.075,.954,.075),d(ke,C,.976,1.224,.057)}for(let A of[.16,.837])u(rn,g,A,1.224,1.265,.048,.052);for(let A=-2;A<=2;A++){let C=g+A*.211;u(rn,C,.477,1.224,.027,.69,.031),d(ke,C,.731,1.224,.041,.057,.041),A<2&&f(rn,new oe(.097,.012,5,13),C+.106,.301,1.224)}u(Pn,g,.872,1.224,1.265,.022,.046),u(ke,g,.114,1.224,1.265,.021,.047)}for(let g=0;g<4;g++){let T=(g+1)*.213,A=1.333-g*.156;u(o,0,T/2,A,1.086,T,.168),u(a,0,T-.055,A+.083,1.113,.036,.019);for(let C of[-.456,.456])d(Pn,C,T-.055,A+.099,.013);u(ke,0,T,A+.065,1.113,.024,.055)}})}function Uy(n,t,e,i,s,r){let{model:o,map:a,paint:c}=n,{bronze:h,steel:u,mahogany:f,halo:d}=di(n);n.contact(t,.236,4.41,1.21,0),Ny(n,t,e,i),gf(n,e<0?"nightcar":"car",t,2.765,-.98,e),o(t,0,-.88,"",({box:l,curve:p,add:S,panel:m})=>{let x=Oi(S);for(let _ of[-2.04,2.04]){for(let y of[-1.023,.973]){let v=y>0?0:-.093+_*e*$t.rise;l(i,_,(3.36+v)/2,y,.278,3.36-v,.278);for(let[b,g,T]of[[v+.116,.378,.239],[2.976,.376,.106],[3.068,.453,.111]])l(i,_,b,y,g,T,g);l(u,_,3.357,y,.198,.555,.201);for(let b of[v+.269,2.889,3.117])l(h,_,b,y,.326,.031,.327);for(let b of[-.101,.101])l(Os,_+b,(2.54+v)/2,y,.026,2.026-v,.306);let w=-Math.sign(_);p(rn,.044,[[_,3.041,y],[_+w*.19,3.394,y],[_+w*.861,3.614,y]]),S(ke,new oe(.098,.023,6,20),_+w*.169,3.488,y),x(ke,_,3.078,y,.075),p(rn,.026,[[_,2.891,y],[_+w*.081,3.109,y],[_+w*.306,3.292,y],[_+w*.888,3.586,y]]);let M=y+Math.sign(y)*.084;for(let b=0;b<6;b++){let g=b*Fe/3,T=_+w*.169+.064*Math.cos(g),A=3.488+.064*Math.sin(g);l(Pn,T,A,M,.082,.015,.025,g)}x(Pn,_+w*.169,3.488,M,.034),l(rn,_,2.744,y+Math.sign(y)*.129,.266,.266,.019),m(c(a("stone",[629,629,623,623])),_,2.74,y+Math.sign(y)*.141,.229,.229,y>0?0:Fe)}l(rn,_,3.64,0,.201,.162,2.457)}for(let _ of[-1.031,.989]){l(u,0,3.661,_,4.667,.176,.186);let y=Math.sign(_);for(let v=-8;v<=8;v++){let w=.242*v,M=_+y*.106;l(ke,w,3.672,M,.056,.056,.013,Fe/4),x(Os,w,3.672,M+y*.01,.013)}l(ke,0,3.744,_,4.695,.024,.204),l(ke,0,3.592,_,4.683,.038,.199);for(let v of[-1.29,1.29]){l(rn,v,3.47,_,.032,.295,.033),S(s,new jt(.116,.076,.244,8),v,3.285,_),S(h,new si(.152,.087,8),v,3.435,_);for(let w of[-1,1])l(rn,v+w*.079,3.286,_+y*.049,.016,.253,.017,-w*.118);e<0&&m(d,v,3.279,_+y*.115,.978,.978),x(Pn,v,3.123,_,.044),x(ke,v,3.423,_,.121,.041,.121),x(ke,v,3.152,_,.069,.026,.069)}}l(f,0,3.83,.018,4.819,.221,2.55);for(let _=-8;_<=8;_++)l(xs,_*.265,3.719,.018,.091,.131,2.763);for(let _ of[-1,1]){l(11681832,0,4.036,.018+_*.678,4.96,.129,1.442,0,.216*_);for(let y=-11;y<=11;y++){let v=new jt(.112,.112,1.477,10).rotateX(Fe/2+_*.216);S([13193519,14576951,12140834,15367236,13325616][(y+11)%5],v,y*.215,4.1,.018+_*.685);let w=new Cn(.079,10,0,Fe).rotateY(_>0?0:Fe).rotateX(_*.216);S(7746081,w,y*.215,3.941,.018+_*1.409);let M=new ls(.08,.104,10,1,0,Fe).rotateY(_>0?0:Fe).rotateX(_*.216);S(14778952,M,y*.215,3.941,.018+_*1.412)}for(let y of[-1,1]){let v=y===-e,w=v?1.764:1.283,M=new ae(w,w*.844,10,4),{position:b}=M.attributes;for(let g=0;g<b.count;g++){let T=b.getX(g),A=b.getY(g),C=Math.max(0,y*T-.193);b.setXYZ(g,T-y*C*.57,A,_*(.077*Math.cos(T*5)+.041*Math.sin(A*6)-C*.967))}M.computeVertexNormals(),S(c(r[v?4:3],16777215,!0),M,2.03*y,4.117-w*.422,1.421*_)}}S(13984817,new jt(.136,.136,5.037,12).rotateZ(Fe/2),0,4.239,0);for(let _ of[-1,1]){x(15104057,_*2.51,4.239,0,.051,.125,.125),p(6443306,.031,[[_*2.07,.306,1.092],[_*2.158,1.943,1.103],[_*2.041,3.378,1.127],[_*1.781,3.924,1.312],[_*1.588,4.023,1.021]]);for(let y=0;y<4;y++){let v=2.49+y*.382,w=_*(2.116+.088*Math.cos(y*4)),M=new ae(.664,.87).rotateY(_*(y%2?.569:-.284)).rotateZ(.094*y);S(c(r[_===e?3:4],16777215,!0),M,w,v,1.219)}}})}function Fy({kit:n,plaster:t,bushes:e,block:i},s,r,o,a){let{model:c,map:h,paint:u}=n,f=u(h("stone",[4,632,618,618]),16776690),{bronze:d,mahogany:l,halo:p}=di(n);n.contact(s,.093,3.914,1.607,0);let S=u(h("bottega",[645,209,378,726])),m=u(h("shutters",[140,358,259,432])),x=3.814;c(s,0,-.947,"",({box:y,add:v,panel:w})=>{y(13467731,0,-4.091,0,3.97,8.18,1.931),y(f,0,2.486,0,3.97,4.972,1.931);for(let M of[-1.931,1.931]){y(t,M,2.434,0,.169,4.875,2.019);for(let g of[-.761,.761])y(t,M,-4.88,g,.169,9.761,.36);let b=Math.sign(M);w(u(h("stone",[629,629,623,623])),M*1.045,3.721,0,.677,.677,b*Fe/2),y(xs,b*2.024,1.995,0,.115,1.527,.887),w(m,b*2.085,1.995,0,.824,1.409,b*Fe/2);for(let g of[1.211,2.779])y(t,b*2.045,g,0,.264,.126,1.12)}for(let[M,b,g]of[[4.738,4.074,2.13],[4.844,4.213,2.24],[4.943,4.356,2.362]])y(t,0,M,0,b,.128,g);for(let M of[-1,1]){y(xs,M*1.071,5.235,0,2.332,.194,2.449,-M*.265);for(let b=-5;b<=5;b++){let g=new jt(.122,.122,2.342,12).rotateZ(Fe/2-M*.265);v([14310192,13517862,15170618][(b+5)%3],g,M*1.083,5.349,b*.223)}}v(11549734,new jt(.144,.144,2.543,14).rotateX(Fe/2),0,5.662,0)});let _=[];for(let y of[-1,1]){let M=function(g,T){return new jt(g,g,T,48).rotateX(Fe/2)},b=function({add:g},T,A,C){g(xs,M(C,.179),0,A,.074*y),g(ke,M(C*.993,.066),0,A,.163*y),g(T,new Cn(C*.979,64).rotateY(w),0,A,.199*y),g(Pn,new oe(C*.966,C*.029,7,54),0,A,.193*y)},v=-.947+y*.974,w=y>0?0:Fe;c(s,0,v,"passage",g=>{let{box:T,curve:A,add:C,panel:R}=g,D=Oi(C),F=new pn;F.moveTo(-.949,0),F.lineTo(.949,0),F.lineTo(.949,1.977),F.absellipse(0,1.977,.949,.748,0,Fe),F.closePath();let U=new $o(F,24),{position:k,uv:O}=U.attributes;for(let q=0;q<O.count;q++)O.setXY(q,k.getX(q)/1.898+.5,k.getY(q)/2.725);C(S,U.rotateY(w)),T(rn,0,1.357,y*.018,.027,2.71,.037),T(6570785,0,1.897,y*.019,1.849,.06,.04),T(d,0,1.922,y*.052,1.849,.016,.024);for(let q=1;q<10;q++){let at=q*Fe/10,ut=.888*Math.cos(at),nt=.719*Math.sin(at),bt=Math.hypot(ut,nt);T(ke,ut/2,1.95+nt/2,y*.035,bt,.018,.028,Math.atan2(nt,ut))}for(let q of[-1,1]){let at=1.077*q;T(t,at,.992,y*.055,.316,1.989,.206),T(t,at,1.995,y*.069,.415,.106,.255);for(let Dt of[.047,.482,.972,1.453,1.937])T(Os,at,Dt,y*.063,.325,.026,.227);let ut=q*.093,nt=2446154;for(let Dt of[.043,.818])T(nt,Dt*q,.936,y*.036,.059,1.826,.058);for(let Dt of[.139,.767,1.777])T(nt,q*.439,Dt,y*.035,.773,.058,.058);for(let Dt of[.172,.724])for(let[ne,gt]of[[.454,.482],[1.295,.804]])T(nt,q*Dt,ne,y*.022,.043,gt,.036),T(7636566,q*Dt,ne,y*.046,.011,gt,.011);T(l,ut,1.09,y*.052,.099,.438,.031);for(let Dt of[.304,1.541])T(rn,q*.764,Dt,y*.062,.204,.044,.031),D(Pn,q*.718,Dt,y*.079,.019);A(ke,.023,[[ut,.932,0],[ut,.975,y*.101],[ut,1.2,y*.101],[ut,1.237,0]]);for(let Dt of[.926,1.247])D(Pn,ut,Dt,.035*y,.043);let bt=1.509*q;A(rn,.024,[[bt,2.382,0],[bt,2.637,.15*y],[bt,2.603,.302*y],[bt,2.497,.303*y]]),C(rn,new si(.158,.143,6),bt,2.436,.303*y),C(o,new jt(.112,.072,.216,6),bt,2.263,.303*y),D(ke,bt,2.149,.303*y,.091,.055,.091),D(rn,bt,2.084,.303*y,.036);for(let Dt of[-.078,.078])T(rn,bt+Dt,2.275,y*.345,.019,.251,.019);r&&(R(p,bt,2.263,y*.426,1.411,1.411,w),R(p,bt,2.259,y*.029,2.789,3.88,w))}for(let q=0;q<13;q++){let at=new pn,ut=q*Fe/13,nt=(q+1)*Fe/13;at.absellipse(0,1.977,1.243,1.02,ut,nt),at.absellipse(0,1.977,.915,.716,nt,ut,!0),at.closePath();let bt=q===6?.242:.186,Dt=new Nn(at,{depth:bt,bevelThickness:.006,bevelSize:.007,bevelSegments:1,curveSegments:24}),{position:ne,uv:gt}=Dt.attributes;for(let K=0;K<gt.count;K++){let Ct=(ne.getX(K)+1.32)/2.661,z=(ne.getY(K)-1.88)/1.206;gt.setXY(K,Ct,z)}C(q===6?Os:t,Dt.rotateY(w),0,0,-y*.018)}b(g,a[r?"sun":"moon"],2.134,.361)}),c(s,x,v,"stationClock",g=>{let{add:T,box:A}=g,C=Oi(T);b(g,a.clock,0,.758),T(d,new oe(.764,.036,6,54),0,0,y*.125);for(let R=0;R<2;R++){let D=R*Fe+.613;T(16774853,new oe(.713,.008,4,16,.615).rotateZ(D),0,0,y*.234)}for(let R of[-.532,.532]){T(rn,M(.101,.088),R,-.792,.064*y),A(ke,R,-.792,.178*y,.047,.05,.23);for(let D of[-.062,.062])T(Pn,new oe(.058,.023,7,18),R+D,-.792,.302*y)}for(let R=0;R<12;R++){let D=R*Fe/6;C(ke,.76*Math.sin(D),.76*Math.cos(D),y*.08,.057)}C(ke,0,0,.259*y,.059),C(Pn,0,0,.307*y,.025)});for(let[g,T]of[.323,.515].entries()){let A=i(rn,s,x,v+(.226+g*.021)*y,.053-g*.018,T,.014,!1);_.push({hand:A,s:y,i:g,len:T})}c(s,0,v,"",({panel:g,curve:T,add:A})=>{for(let C of[-1,1]){let R=u(e[C>0?3:5],16777215,!0),D=new ae(1.46,1.934,10,5),F=D.attributes.position;for(let U=0;U<F.count;U++){let k=F.getX(U),O=F.getY(U);F.setZ(U,y*(.061*Math.sin(11*k+O)-Math.max(0,C*k-.433)*.627))}D.computeVertexNormals(),A(R,D,1.453*C,3.977,y*.223),T(6373922,.023,[[C*1.817,.4,y*.173],[C*1.815,2.459,y*.159],[C*1.234,3.156,y*.26],[C*.992,4.607,y*.126]]);for(let U=0;U<3;U++){let k=C*(1.825-.188*U),O=2.934+U*.205;A(R,new ae(.722,.942).rotateY(C*.41).rotateZ(C*.35),k,O,y*.302)}g(u(h("stone",[629,629,623,623])),1.077*C,1.712,y*.173,.219,.219,w)}})}return y=>{let v=240+y.clocks[r?1:0]*5;for(let{hand:w,s:M,i:b,len:g}of _){let T=v*Fe/(b?30:360)*M;w.position.x=s+Math.sin(T)*g/2,w.position.y=x+Math.cos(T)*g/2,w.rotation.z=-T}}}function S1(n){let{kit:t,zone:e,ground:i,pietra:s,plaster:r,flat:o,silhouette:a,sprite:c,girl:h,bushes:u,pot:f}=n;e("station"),i(-.135,14.135,-.17,7.17,0,s),Dy(t,r),Ly(t);for(let p of[.047,13.953])f(p,6.982,.969,0,.891);f(4.946,.359,0,2,.783),f(8.862,.377,0,0,.845);let d={};for(let p of["clock","sun","moon"]){let S=a(512,512,m=>b1(m,p));S.colorSpace=en,d[p]=o(S)}let l=[];for(let p of[!0,!1]){e(p?"night":"day");let S=p?2:12,m=14-S,x=p?-1:1,_=o(null,{color:p?16772767:16769698});if(p){let y=t.own(di(t).halo.clone());y.opacity=.23,t.model(0,0,0,"",({add:v})=>{for(let[w,M,b,g]of[[S,1.388,6.612,4.895],[m,1.39,6.322,4.887],[7,.734,4.936,3.87]])v(y,new ae(b,g).rotateX(-Fe/2),w,.013,M)},!1)}l.push(Fy(n,S,p,_,d)),Uy(t,m,x,r,_,u),Cd(t,m+x*2.54,1.907,.171,x,"bell");for(let y of[-1,1])f(S+y*1.588,.413,0,1,1.264);p&&c(h,10.67,0,2.11,1.48,"lina")}return l}var Xe=Math.PI,Qn=13074734,pi=16763491,Ji=1591363,Gr=2651498,By=8865315;function w1({kit:n,ground:t,plaster:e,mural:i,tile:s,roof:r}){let{map:o,model:a,paint:c,contact:h}=n,u=o("corte");for(let[m,x,_]of[[10,19.45,-7],[19.45,21.65,-5.4],[21.65,22,-7]]){let y=t(m,x,_,0,r,u);y.material.map.offset.x=(m-10)/3}let f=i(s,18,r+.019,-.46,.81,.81);f.rotation.x=-Xe/2,f.position.y=r+.019,Oy(n,r),zy(n,e,r),Wy(n,r),h(13.3,-4.91,2.55,1.05,r);for(let m of[12.51,14.14])for(let x of[-4.64,-5.16])h(m,x,.342,.226,r);let d=c(o("orchard",[1030,311,268,11]));for(let m of a(13.3,r,-4.91,"bench",x=>Gy(x,d)))m.rotation.y=.114;h(18.34,-5.28,1.64,1.57,r);for(let[m,x]of[[18.46,-4.74],[18.75,-5.65],[17.81,-5.44]])h(m,x,.344,.222,r);let l=c(o("orchard",[1206,539,7,38]));a(18.34,r,-5.28,"lens",m=>Vy(m,l)),h(11.15,-4.99,2.61,2.03,r),a(11.15,r,-4.99,"rooflight",m=>Hy(m,c(o("orchard",[170,640,550,240])),d));let p=c(o("lemon",[701,367,133,117])),S=c(o("lemon",[1191,308,185,150]));for(let[m,x,_,y,v,w]of[[10,-.12,.98,.94,p,2],[22,-.12,.98,.94,p,2],[16.71,-6.18,0,1.36,S,3],[17.22,-6.02,0,.76,p,2],[10.53,-6.35,0,1.13,S,2],[21.44,-1.05,0,1.04,S,3]]){h(m,x,_?.48:1.34,_?.48:1.21,r+_);let M=c(n.sprigs[w],16777215,!0);for(let b of a(m,r+_,x,"",g=>ky(g,v,M)))b.scale.setScalar(y)}}function Oy({own:n,part:t,model:e},i){let s=document.createElement("canvas");s.width=1024,s.height=768;let r=s.getContext("2d"),o=421,a=()=>(o=o*16807%2147483647)/2147483647;function c(f,d,l,p,S,m){r.globalAlpha=m,r.beginPath(),r.ellipse(f,d,l,p,S,0,2*Xe),r.fill()}r.fillStyle="white";for(let[f,d,l,p]of[[130,240,195,230],[283,334,216,183],[422,264,226,166],[616,207,135,174],[641,392,127,131],[354,572,128,95],[126,492,115,101]])for(let S=0;S<47;S++){let m=a()*2*Xe,x=Math.sqrt(a()),_=f+l*x*Math.cos(m),y=d+p*x*Math.sin(m);for(let v=0;v<28;v++){let w=a()*2*Xe,M=a()*75;c(_+M*Math.cos(w),y+M*Math.sin(w),7+a()*13,3+a()*6,w,.25+a()*.64)}}r.globalCompositeOperation="destination-out";for(let f=0;f<224;f++){let d=a()*750,l=a()*670;for(let p=0;p<7;p++)c(d+a()*44,l+a()*36,8+a()*12,4+a()*8,a()*Xe,.66)}r.globalCompositeOperation="destination-in",r.globalAlpha=1;for(let[f,d]of[[1024,0],[0,768]]){let l=r.createLinearGradient(0,0,f,d);for(let[p,S]of[[0,0],[.055,1],[.845,1],[1,0]])l.addColorStop(p,"rgba(255,255,255,"+S+")");r.fillStyle=l,r.fillRect(0,0,1024,768)}let h=n(new Ue({map:n(new Dn(s)),color:2563134,transparent:!0,opacity:.492,depthWrite:!1})),u=t(new ae(8.93,6.7).rotateX(-Xe/2),h,14.55,i+.012,-3.5,1,1);u.userData.figure=!0,e(0,i+.018,0,"",({add:f})=>{for(let[d,l,p]of[[11.88,-4.186,7],[14.112,-3.419,6],[15.213,-5.18,9],[16.536,-5.62,6],[12.39,-1.217,4],[18.974,-4.81,12],[21.681,-3.46,7],[10.764,-1.792,7]])for(let S=0;S<p*3;S++){let m=a()*2*Xe,x=.14+a()*1.12,_=d+Math.cos(m)*x,y=l+Math.sin(m)*x;if(_<10.36||_>21.64||y>-.38)continue;let v=new Ve(1,5,3).scale(.033,.009,.057).rotateX(.131).rotateY(m);f(d>18||a()<.46?14420568:a()>.39?15181593:9605924,v,_,.002*a(),y)}},!1)}function zy({model:n,map:t,paint:e,sprigs:i},s,r){let o=e(i[1],16777215,!0),a=e(t("stone",[650,52,581,124]));n(0,r,0,"",({add:c,box:h,bead:u})=>{let f=[[.082,0],[.08,.05],[.05,.09],[.1,.21],[.1,.27],[.05,.34],[.034,.44],[.065,.47],[.065,.5]],d=new Un(f.map(p=>new Et(...p)),8);function l(p,S,m,x){let _=m-p,y=x-S,v=Math.abs(_||y),w=Math.floor(v/.38),M=Math.ceil(v/1.4);for(let b=0;b<M;b++){let g=(b+.5)/M;for(let[T,A,C]of[[.12,.24,.31],[.81,.14,.36]])c(a,new Re(v/M,A,C).rotateY(_?0:Xe/2),p+g*_,T,S+g*y)}for(let b=1;b<w;b++)c(s,d.clone(),p+_*b/w,.24,S+y*b/w)}for(let[p,S]of[[10,17],[19,22]])l(p,-.12,S,-.12);l(10,-6.95,19.45,-6.95);for(let p of[10,22])l(p,-6.95,p,-.12);for(let[p,S]of[[10,-.12],[13.52,-.12],[17,-.12],[19,-.12],[22,-.12],[10,-6.95],[16.61,-6.95],[19.45,-6.95],[22,-6.95]])h(s,p,.45,S,.38,.9,.38),h(s,p,.92,S,.47,.12,.47);for(let p of[10,13.52,17,19,22])c(o,Vr(1.04,.99,0,.16),p,.54,.114),c(o,Vr(.86,.74,Xe,.18),p,.62,-.34);for(let p of[-1,1]){let S=20.55+p*1.156,m=20.55+p*.89;h(s,S,-.845,-6.21,.242,2,1.62),h(s,S,-1.364,-7.866,.242,1.054,1.793),h(s,S,-.476,-7.866,.242,.951,2.192,0,-Math.atan(.5)),h(Ji,m,-.197,-7.636,.073,.071,2.69,0,-Math.atan(.5));for(let x=0;x<=4;x++){let _=.391-.291*x,y=-6.46-.582*x;h(Ji,m,_-.427,y,.045,.871,.045),u(Qn,m,_,y,.057)}}h(s,20.55,-1.74,-9.41,2.47,.41,1.34),h(s,19.394,-1.36,-9.41,.242,1.16,1.34),h(s,20.55,-1.604,-10.08,2.47,.661,.25),h(Qn,20.55,-.655,-10.08,2.47,.073,.093);for(let p=-5;p<=5;p++)h(Ji,20.55+p*.23,-.967,-10.08,.041,.662,.041);for(let p=0;p<10;p++){let S=-.17*p,m=-5.57-.34*p;h(12413511,20.55,S-.21,m,2.11,.42,.34),h(a,20.55,S-.025,m,2.11,.058,.337),h(16569496,20.55,S-.022,m-.155,2.01,.047,.048)}})}function Vr(n,t,e,i,s=0){let r=new ae(n,t,6,4),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a)*2/n,h=o.getY(a)*2/t;o.setZ(a,i*(1-c*c-h*h*.64))}return r.computeVertexNormals(),r.rotateX(s).rotateY(e)}function ky({turn:n,add:t},e,i){for(let[a,c]of[[.046,.187],[.356,.276],[.461,.22]])t(Qn,new oe(c,.012,6,24).rotateX(Xe/2),0,a,0);let s=n(e,[[.155,0],[.19,.025],[.19,.067],[.273,.18],[.292,.29],[.268,.385],[.214,.43],[.216,.49],[.186,.49],[.181,.43],[0,.43]],0,0,0),{position:r,uv:o}=s.attributes;for(let a=0;a<o.count;a++)o.setXY(a,.5+.473*r.getX(a)/.292,r.getY(a)/.49);for(let a=0;a<4;a++){let c=Xe*a/2+.21;t(i,Vr(.87,.668,c,.174,-.26),.146*Math.sin(c),.683+.056*(a%2),.146*Math.cos(c))}t(i,Vr(.81,.65,.24,.12).rotateX(-1.28),0,.819,0)}function Gy({box:n,curve:t,bead:e,turn:i},s){for(let r of[-1,1]){let o=.82*r;for(let a of[-.24,.24])i(Ji,[[.068,0],[.064,.044],[.04,.07],[.028,.29],[.051,.4],[.045,.48]],o,0,a),i(Qn,[[.066,.027],[.066,.055],[.046,.075]],o,0,a),e(pi,o,.468,1.29*a,.027);n(Ji,o,.45,0,.103,.1,.61),t(Gr,.033,[[o,.48,.239],[o,.72,.218],[o,.732,-.14],[o,.92,-.26],[o,.77,-.27],[o,.48,-.25]]),t(Ji,.033,[[o,.49,-.25],[o,.959,-.27],[o*.67,1.056,-.27],[o*.31,1.226,-.27],[0,1.29,-.27]]);for(let[a,c]of[[0,1],[1,.76],[2,.57]]){let h=r*(.234+a*.235),u=.919-.053*a;t(Gr,.022,Array.from({length:24},(f,d)=>{let l=.276*(1-d/30)*c,p=d*.32-Xe/2;return[h+Math.cos(p)*l*r,u+Math.sin(p)*l,-.27]}),24),e(Qn,h,u,-.27,.035)}e(pi,o,.731,.213,.044),t(Gr,.017,[[o,.413,-.174],[o,.217,.032],[o,.293,.143],[o,.407,.078]]),t(Gr,.014,[[0,.861,-.27],[r*.074,.943,-.27],[r*.071,.885,-.27]]);for(let a of[-.243,.243])i(Gr,[[.03,.136],[.052,.162],[.045,.185],[.03,.204]],o,0,a),i(pi,[[.052,.16],[.052,.174]],o,0,a);t(Ji,.017,[[o,.492,.021],[o,.644,.086],[o,.69,.178],[o,.633,.198],[o,.628,.17]]),t(Gr,.021,[[o,.112,.239],[o*.871,.271,.239],[o*.67,.394,.239],[o*.618,.311,.239],[o*.722,.301,.239]]),t(Gr,.019,[[0,.741,-.27],[r*.13,.952,-.27],[r*.104,1.115,-.27],[0,1.172,-.27]]),t(Qn,.012,[[o,.961,-.269],[o*.654,1.08,-.269],[o*.3,1.249,-.269],[0,1.312,-.269]])}n(s,0,.423,0,1.78,.074,.55);for(let r=-2;r<=2;r++)n(s,0,.497,.115*r,1.78,.07,.098);n(Qn,0,.493,.282,1.78,.023,.016),n(Ji,0,.666,-.26,1.69,.052,.052),n(Ji,0,.94,-.27,.035,.66,.04),e(pi,0,1.287,-.27,.044),e(Qn,0,1.131,-.267,.041,.075,.051),n(14987628,.27,.632,.018,.43,.252,.031,0,-.786),n(16774356,.27,.643,.029,.43,.252,.022,0,-.786);for(let r of[-1,1])t(10966555,.007,[[.27+.21*r,.739,-.049],[.27,.632,.057]],2),t(13866590,.004,[[.27+.21*r,.565,.127],[.27+.074*r,.665,.023]],2);e(11215120,.27,.633,.062,.037,.032,.028),e(15697197,.27,.649,.082,.015,.012,.01)}function Vy({add:n,turn:t,curve:e,bead:i},s){let r=[];for(let a=0;a<3;a++){let c=2*Xe*a/3+.22,h=.553*Math.sin(c),u=.553*Math.cos(c),f=p=>new V(h*(1-.86*p),.016+1.252*p,u*(1-.86*p)),d=f(1).sub(f(0)),l=new Hi().setFromUnitVectors(new V(0,1,0),d.clone().normalize());for(let[p,S,m,x]of[[By,0,1,.037],[Qn,0,.071,.044],[pi,.32,.386,.052],[Qn,.9,1,.049]])n(p,new jt(x,x*.91,(m-S)*d.length(),10).applyQuaternion(l),...f((S+m)*.5));i(Qn,h,.025,u,.06,.025,.06);for(let[p,S,m]of[[.092,.04,.019],[.338,.055,.013],[.87,.046,.039],[.94,.054,.019]])n(p<.14?pi:9194005,new jt(S,S,m,12).applyQuaternion(l),...f(p));r.push([...f(.35)])}for(let a=0;a<3;a++)e(Qn,.015,[r[a],r[(a+1)%3]],2),e(Qn,.012,[r[a],[0,.482,0]],2);t(Ji,[[.041,.407],[.056,.445],[.056,.48],[.026,.5],[.025,1.237]],0,0,0);for(let a of[-1,1])e(Qn,.022,[[0,1.274,0],[0,1.345,a*.147],[0,1.556,a*.145]]),i(pi,0,1.553,a*.151,.045);t(Qn,[[.124,1.209],[.124,1.287],[.074,1.308],[.074,1.44],[.107,1.45],[.107,1.49]],0,0,0);for(let a of[-.092,.092])i(pi,0,1.375,a,.058);function o(a,c,h,u){let f=new jt(u,u,h-c,28),d=f.attributes.uv;if(a===s)for(let l=0;l<d.count;l++){let p=.49-.43*Math.sin(d.getX(l)*2*Xe);d.setXY(l,d.getY(l),p)}n(a,f.translate(0,(c+h)/2,0).rotateZ(-1.27).rotateY(-.61),0,1.565,0)}o(s,-.68,.66,.091),o(s,-.32,.649,.122),o(pi,-.603,-.59,.101),o(pi,.56,.576,.132),o(Ji,-.759,-.64,.063);for(let[a,c]of[[-.676,.105],[-.338,.137],[-.119,.139],[.217,.138],[.624,.156]])o(8208660,a-.026,a+.027,c),o(pi,a-.018,a+.013,c+.009);o(Qn,.65,.713,.157),o(1256770,.712,.717,.132),o(3700370,.718,.722,.104),i(16772557,.541,1.823,.411,.021),o(pi,-.784,-.746,.078),o(1126728,-.789,-.781,.059)}function Hy({add:n,box:t,bead:e},i,s){let r=Math.atan2(.56,.64),o=Math.hypot(.56,.64);t(10306598,0,.111,0,1.665,.222,1.472);for(let a of[-1,1])for(let c=-3;c<=3;c++)t(c%2?10505264:12804153,c*.238,.118,a*.74,.234,.208,.032);for(let a=-5;a<=5;a++){let c=a*.151;n(14574373,new jt(.075,.075,1.49,9,1,!0,Xe/2,Xe).rotateX(Xe/2),c,.221,0);for(let h of[-1,1]){let u=new ls(.056,.075,9,1,0,Xe);n(16750929,u.rotateY(h<0?Xe:0),c,.221,.747*h),n(6563608,new Cn(.056,9,0,Xe).rotateY(h<0?Xe:0),c,.221,.748*h)}}t(s,0,.308,0,1.55,.072,1.28),t(s,0,.865,0,1.6,.08,.096);for(let a of[-1,1]){for(let u=0;u<4;u++){let f=new ae(.366,o),d=f.attributes.uv;for(let l=0;l<4;l++){let p=(u+.085+.83*d.getX(l))/4,S=d.getY(l);d.setXY(l,S?.052+.588*p:.387+.545*p,S?.819+.115*p:.049+.19*p)}n(i,f.rotateX(r-Xe/2).rotateY(a<0?Xe:0),a*(u-1.5)*.374,.594,.32*a)}for(let u=-2;u<=2;u++){let f=u*.374;t(Ji,f,.596,.32*a,.053,.09,o+.04,0,r*a),t(pi,f,.632,.354*a,.017,.027,o+.01,0,r*a)}t(Gr,0,.613,.342*a,1.543,.041,.047,0,r*a),t(pi,0,.338,.641*a,1.536,.017,.012);for(let u of[-.64,0,.64]){let f=u?.394:.971;t(Qn,a*.751,f-.07,u,.086,.113,.086),e(pi,a*.751,f,u,.063)}let c=new Cn(1,3,Xe/2).scale(.74,.373,1),h=c.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,.435+.085*h.getX(u),.273+.25*h.getY(u));n(i,c.rotateY(a*Xe/2),a*.74,.494,0)}}function Wy({model:n,contact:t,map:e,paint:i,intact:s,sprigs:r,own:o},a){let c=e("orchard",[297,348,61,93]);c.wrapS=c.wrapT=Yn;let h=i(c),u=i(r[0],16777215,!0),f=i(r[0],10204316,!0),d=i(r[3],16777215,!0),l=i(e("bloom",[435,345,77,88])),p=i(e("bloom",[74,260,53,67]));t(13.36,-5.96,2.82,1.84,a),t(15.02,-5.69,1.16,.54,a);let S=n(13.36,a,-5.97,"swing",({add:_,curve:y,turn:v})=>{v(12015928,[[.75,0],[.78,.113],[.8,.123],[.8,.17],[.695,.17],[.69,.1]],-.227,0,0),v(6633766,[[.699,.099],[0,.099]],-.227,0,0);function w(M,b,g){let T=new ri(g.map(k=>new V(...k))),A=g.length*3,C=10,R=new oi(T,A,1,C),D=R.attributes.position,F=new V,U=T.getLength();for(let k=0;k<=A;k++){let O=k/A,q=T.getPointAt(O);for(let at=0;at<=C;at++){let ut=k*(C+1)+at,nt=(M+(b-M)*O)*(1+.11*Math.sin(at*Xe*.8+5*O));R.attributes.uv.setXY(ut,Math.ceil(M*9)*at/C,O*U),F.fromBufferAttribute(D,ut).sub(q).multiplyScalar(nt).add(q),D.setXYZ(ut,F.x,F.y,F.z)}}R.computeVertexNormals(),_(h,R)}for(let M=0;M<8;M++){let b=Math.cos(M*.785),g=Math.sin(M*.785)*.72;w(.166,.022,[[b*.25-.176,.68,g*.25],[b*.373-.259,.217,g*.38],[b*.73-.227,-.023,g*.8]])}w(.443,.119,[[-.302,0,0],[-.192,.741,.004],[.33,1.602,.054],[.865,2.294,.121],[1.317,3.594,.196]]),w(.118,.031,[[-.417,.217,.231],[-.442,.613,.161],[-.174,1.14,.199],[.017,1.45,.173]]),w(.118,.051,[[-.081,.261,.373],[.038,.621,.211],[.105,.939,.194],[.371,1.381,.108]]),w(.106,.017,[[.813,2.18,.347],[1.114,2.259,.347],[1.348,2.21,.328]]),w(.236,.049,[[.19,1.56,0],[-.293,2.177,.025],[-1.45,2.596,.11],[-2.104,2.83,.095]]),w(.17,.06,[[-.27,2.187,.02],[-.66,2.747,.51],[-.633,3.14,.89]]),w(.21,.047,[[.52,1.872,.13],[1.24,2.164,.26],[1.77,2.202,.28],[2.58,2.623,.346],[2.855,3.339,.41]]),w(.119,.042,[[1.937,2.288,.28],[2.01,2.82,-.46],[2.38,3.097,-.67]]),w(.164,.044,[[.72,2.142,.12],[.45,2.816,-.62],[.183,3.316,-1.01]]),w(.103,.021,[[2.55,2.631,.342],[3.12,2.814,.146],[3.614,3.221,.133]]),w(.114,.027,[[.954,2.724,.131],[1.593,3.031,.287],[2.137,3.606,.519]]),w(.118,.023,[[-.91,2.417,.097],[-1.14,2.984,-.26],[-1.779,3.273,-.61]]),w(.097,.021,[[-1.439,2.595,.11],[-1.672,2.481,.461],[-2.159,2.566,.936]]),w(.096,.035,[[-.788,2.394,.013],[-.562,2.958,-.368],[-.724,3.511,-.388]]);for(let M of[[[.06,1.391,.328],[.095,1.489,.305],[.135,1.561,.295],[.2,1.561,.33],[.217,1.521,.357],[.167,1.485,.345],[.101,1.485,.309]],[[.136,1.485,.329],[.166,1.391,.386]],[[.239,1.476,.388],[.274,1.476,.382],[.309,1.476,.365]],[[.292,1.515,.384],[.258,1.438,.376]],[[.482,1.561,.31],[.448,1.464,.291],[.407,1.391,.278],[.32,1.391,.328]]])y(6434839,.019,M,M.length*2),y(16765065,.013,M.map(([b,g,T])=>[b,g,T+.012]),M.length*2)}),m=n(13.36,a,-5.97,"swing",Xy);s(m,15.02,a+2.21,-5.69,1.13);for(let _ of m)_.renderOrder=3;let x=n(13.36,a,-5.97,"",({add:_})=>{for(let y=0;y<8;y++){let v=y*Xe/4;_(d,Vr(.684,.461,v,.12,-.294),-.227+.608*Math.sin(v),.243,.615*Math.cos(v))}for(let[y,v,w,M,b,g]of[[-2.114,2.673,.53,.781,.649,.795],[-1.856,3.016,-.368,.992,.684,.781],[-1.119,3.28,-.617,.987,.733,.92],[-.687,3.165,.769,.87,.719,.78],[-.209,3.583,-.326,1.226,.827,1.116],[.472,3.247,-1.03,1.077,.641,.966],[.751,3.663,.731,1.078,.795,1.021],[1.525,3.781,-.347,.994,.934,.938],[2.078,3.259,-.95,.864,.788,.927],[2.413,3.996,.517,.947,.858,.956],[3.087,3.763,-.26,1.06,.889,1.04],[3.558,3.031,.407,.841,.649,.864]]){let T=Math.atan2(y-.47,w*2);for(let A=0;A<5;A++){let C=T+A*2*Xe/5,R=.153*Math.sin(6*y+4*A);_(A===3?f:u,Vr(1.469*M,1.886*b,C,.288,-.248+R),y+.46*M*Math.sin(C),v+R,w+.464*g*Math.cos(C))}_(f,Vr(1.627*M,1.492*g,T,.26,.859),y,v-.346*b,w),_(u,Vr(1.626*M,1.477*g,T,.33,-1.139),y,v+.422*b,w)}for(let[y,v,w,M]of[[-2.567,2.382,.861,.103],[-2.143,2.571,1.135,.138],[-1.59,2.422,.688,.12],[-1.452,3.181,.517,.114],[-1.014,2.782,1.174,.129],[-.737,2.969,1.363,.111],[-.352,2.683,1.131,.119],[-.217,3.537,.744,.135],[.419,3.199,1.303,.129],[.752,3.272,1.592,.097],[1.092,3.393,1.528,.124],[1.621,3.154,.947,.118],[2.166,3.485,1.069,.124],[2.399,3.624,1.186,.106],[2.978,2.991,.763,.117],[3.276,2.786,.943,.128],[3.51,2.723,1.076,.111],[3.92,2.836,.813,.119],[-1.61,2.641,-.933,.132],[-.736,2.91,-1.351,.111],[.648,2.834,-1.702,.128],[1.609,2.945,-1.357,.117],[2.47,2.863,-1.476,.11],[3.245,2.881,-.903,.137]]){let b=.48*Math.sin(29*y),g=new Ve(1,10,8),T=g.attributes.position;for(let A=0;A<T.count;A++){let C=T.getY(A);g.attributes.uv.setXY(A,.502+.438*T.getX(A),.536+.444*C),T.setY(A,1.234*C+.191*C**11)}g.computeVertexNormals(),_(l,g.scale(.93*M,.93*M,.93*M).rotateZ(b),y,v,w);for(let A of[-1,1]){let C=new Ve(1,6,4).scale(1.17*M,.462*M,.169*M).rotateZ(A*.36).rotateX(.533*A);_(p,C,y+M*(A-Math.sin(b)),v+M*1.619,w)}}});for(let _ of[...S,...x]){let y=_.material=o(_.material.clone());y.transparent=!0,y.forceSinglePass=!0,y.defines={...y.defines,CANOPY:1},_.renderOrder=2}}function Xy({add:n,curve:t}){t(13142599,.028,[[1.66,2.16,.28],[1.66,1.081,.28]]),t(16762467,.012,Array.from({length:61},(r,o)=>[1.66+.025*Math.cos(o),1.242+o*.013,.28+.025*Math.sin(o)]),60);for(let r=-1;r<=1;r++)n(r?13142599:16762467,new oe(.152,.027,6,16).rotateY(Xe/2),1.66+r*.054,2.201,.28),n(13142599,new oe(.046,.016,6,12).rotateX(Xe/2),1.66,1.2+r*.041,.28);n(2564135,new oe(.356,.108,10,32).rotateY(.43),1.66,.667,.28);for(let r of[-1,1])n(5128513,new oe(.327,.009,6,30).translate(0,0,.105*r).rotateY(.43),1.66,.667,.28);for(let r=0;r<34;r++){let o=r*Xe/17;for(let a of[-1,1])n(4470581,new Re(.06,.024,.069).rotateY(a*.233).translate(0,.456,a*.034).rotateZ(o).rotateY(.43),1.66,.667,.28)}n(13142599,new oe(.128,.031,6,20).rotateY(Xe/2+.43),1.66,1.025,.28)}var wn=Math.PI,ua=25,vn=1522492,zi=13667121,lr=16763497,fa=7812639,fo=16769703;function Yy(n){let{model:t}=n,{mahogany:e,chestnut:i,bronze:s,steel:r,glass:o,halo:a,bulb:c}=di(n),h=o(!1,!0),u=new $e,f=t(0,0,0,"",({box:d,add:l,panel:p,curve:S,turn:m})=>{let x=Oi(l);d(fa,0,-.08,0,4.65,.14,2.54),d(fa,0,2.47,0,4.65,.14,2.54);for(let _=-6;_<=6;_++)d(_%2?i:e,0,-.009,_*.187,4.61,.028,.179),d(i,0,2.405,_*.187,4.61,.042,.185);for(let _ of[-1,1]){let y=_*1.21;for(let[M,b,g]of[[.724,.018,1.327],[.79,.031,1.367],[.857,.013,1.402],[2.092,.014,1.316]])d(s,0,M,y,4.61,b,2*(g-1.21));d(i,0,.423,y,4.61,.853,.12),d(e,0,.82,y,4.61,.065,.317),d(fa,0,.766,y,4.61,.041,.163),d(i,0,2.31,y,4.61,.26,.17),d(s,0,2.17,y,4.61,.044,.188),d(e,0,2.087,y,4.61,.133,.152);for(let M of[-2.21,-.866,.866,2.21]){d(e,M,1.531,y,.116,1.43,.14),d(i,M,1.53,y,.083,1.34,.16);for(let b of[-1,1])d(s,M+b*.033,1.526,y,.012,1.35,.171),d(fa,M+b*.063,1.54,y,.015,1.297,.125);for(let b of[.908,2.035]){d(s,M,b,y,.154,.063,.184),d(e,M,b+.044,y,.139,.028,.176);for(let g of[-1,1])x(lr,M+g*.047,b,_*1.112,.011),x(fo,M+g*.044,b+.004,_*1.102,.004)}d(e,M,.882,y,.142,.046,.235),d(s,M,.879,y,.162,.019,.245),d(vn,M,1.197,_*1.122,.052,.192,.018);for(let b of[1.128,1.269])x(zi,M,b,_*1.108,.011);S(s,.01,[[M,1.137,_*1.11],[M,1.157,_*1.057],[M,1.227,_*1.057],[M,1.26,_*1.11]],10)}for(let M=-2;M<=2;M++){let b=M*.856;d(e,b,.391,_*1.146,.786,.539,.033),d(i,b,.391,_*1.119,.739,.49,.021);for(let g of[-1,1]){d(zi,b+g*.365,.392,_*1.104,.012,.496,.016),d(s,b,.392+g*.243,_*1.104,.729,.012,.017);for(let T of[-1,1])S(zi,.008,[[.181,.239],[.236,.201],[.242,.145],[.294,.157],[.362,.114]].map(([C,R])=>[b+g*C,.391+T*R,_*1.096]),6)}l(s,new oe(.097,.009,5,18),b,.391,_*1.092);for(let g=0;g<8;g++){let T=g*wn/4;d(lr,b+.051*Math.cos(T),.391+.051*Math.sin(T),_*1.09,.074,.011,.014,T)}}for(let M of[-1.534,0,1.534]){let b=M===0?.853:.651;p(h,M,1.447,y,2*b,1.183,_===1?wn:0);let g=new pn;g.moveTo(-b,1.712),g.bezierCurveTo(-.946*b,2.094,.946*b,2.094,b,1.712),g.lineTo(b,2.106),g.lineTo(-b,2.106),g.closePath(),l(e,new Nn(g,{depth:.091,bevelEnabled:!1,curveSegments:18}),M,0,y-.046);for(let[T,A,C]of[[i,.041,0],[s,.011,-.028],[lr,.005,-.017]])S(T,A,[[-1,1.701],[-.966,1.78],[-.788,1.89],[-.475,1.956],[0,1.981],[.475,1.956],[.788,1.89],[.966,1.78],[1,1.701]].map(([D,F])=>[M+D*b,F+C,y-_*(.041-C)]),28);for(let T of[-1,1]){let A=M+T*(b-.094);l(s,new oe(.046,.007,5,18),A,1.953,_*1.148),x(lr,A,1.953,_*1.144,.027,.027,.016)}}let v=_*2.23;d(i,v,.42,0,.13,.84,2.42),d(e,v,2.31,0,.14,.28,2.44);for(let M of[-.896,0,.896])p(h,v,1.53,M,M===0?1.199:.55,1.285,wn/2);for(let M of[-.61,.61]){d(e,v,1.53,M,.13,1.41,.113),d(s,v,1.53,M,.15,1.43,.019);for(let b of[.941,2.099])d(s,v,b,M,.158,.062,.156),x(lr,v-_*.083,b,M,.014);for(let b of[-1,1])S(s,.016,[[v,1.944,M],[v,2.061,M+.048*b],[v,2.139,M+.206*b]])}d(e,v,.863,0,.229,.098,2.38),d(s,v,.912,0,.239,.019,2.391),d(s,v-_*.367,.387,0,.571,.022,2.24),d(zi,v,2.17,0,.18,.052,2.43);for(let M=0;M<5;M++){let b=M%2?i:e,g=v-_*(.181-M*.01);l(b,new Re(2.228,.072,.084).rotateY(wn/2),g,.517+M*.08,0),l(i,new Re(2.221,.05,.1).rotateY(wn/2),v-_*(.172+M*.106),.451,0);for(let T of[-.936,.936])x(zi,g-_*.045,.517+M*.08,T,.009,.017,.017),x(lr,v-_*(.172+M*.106),.478,T,.013,.004,.013)}d(e,v-_*.367,.398,0,.566,.068,2.23);for(let M of[-.963,.963])d(r,v-_*.31,.194,M,.15,.39,.15),d(vn,v-_*.118,.642,M,.056,.368,.105),S(s,.024,[[v-_*.167,.731,M],[v-_*.522,.724,M],[v-_*.571,.655,M],[v-_*.563,.461,M]],12),d(i,v-_*.344,.745,M,.377,.044,.077);d(e,_*1.348,2.325,0,.111,.14,2.361);for(let M of[-.84,.84]){for(let b of[2.081,2.266])d(s,_*1.348,b,M,.072,.03,.064);d(fa,_*1.348,2.183,M,.047,.231,.045),l(s,new oe(.079,.014,7,24),_*1.348,2.001,M),l(lr,new oe(.078,.005,6,24),_*1.348,2.001,M-Math.sign(M)*.013)}let w=_*1.543;m(s,[[0,2.398],[.131,2.366],[.118,2.31],[.044,2.287],[.032,2.172],[.126,2.134],[.142,2.079],[0,2.079]],w,0,0),x(c,w,2.035,0,.099,.103,.099),p(a,w-_*.11,2.054,0,.761,.761,_*wn/2)}},!1);for(let d of f)d.castShadow=d.material===e||d.material===i;return u.add(...f),u}function qy({kit:n,plaster:t}){let{steel:e,bronze:i,mahogany:s}=di(n),r=Math.atan($t.rise),o=Math.hypot(1,$t.rise),a=ua+9.61,c=ua/2,h=c*$t.rise;n.model(c,h,0,"",({box:u,add:f})=>{let d=Oi(f);function l(p,S,m,x,_){u(p,0,S,m,a*o,x,_,r)}u(10706758,0,-8.13,0,a,12.98,3.13).applyMatrix4(new Ce().makeShear($t.rise,0,0,0,0,0)),l(t,-1.676,0,.244,3.262),l(s,-1.452,0,.206,3.11);for(let p of[-1,1])l(e,-1.244,p*.132,.066,.068),l(zi,-1.2,p*.132,.024,.051);l(vn,-1.17,0,.049,.055);for(let p of[-1,1]){l(e,-1.187,p*.87,.33,.21),l(i,-1.007,p*.87,.073,.25),l(16769960,-.965,p*.921,.011,.112),l(t,-1.432,p*1.541,.246,.187);for(let S of[-14,-10,-6,-2,2,6,10,14])u(t,S,S*$t.rise-8.125,p*1.494,.373,12.979,.173)}for(let p=-24;p<=24;p++){let S=p*.699,m=S*$t.rise;u(s,S,m-1.309,0,.215,.165,2.816,r);for(let x of[-1.078,1.078])u(vn,S,m-1.227,x,.105,.055,.117,r);p%4===0&&f(vn,new jt(.087,.087,.145,12).rotateX(wn/2),S,m-1.259,0)}for(let p of[-1,1]){let S=(a/2-.739)*p,m=S*$t.rise-.999;for(let x of[-.87,.87])u(vn,S,m+.451,x,.16,.9,.208),u(vn,S+p*.285,m+.356,x,.139,.906,.142,p*.669),f(zi,new jt(.163,.163,.174,14).rotateZ(wn/2),S-.17*p,m+.824,x);u(fa,S,m+.819,0,.209,.312,2.413);for(let x of[-1.101,-.691,.691,1.101])d(lr,S-p*.112,m+.819,x,.048);for(let x of[-.29,0,.29])u(fo,S-p*.111,m+.819,x,.016,.322,.104,0,.408)}},!1)}function T1({kit:n,plaster:t,pot:e,bushes:i},s){let r=s*$t.rise,o=s===0?-1:1,a=n.paint(n.map("stone",[629,629,623,623])),c=n.paint(n.map("stone",[4,632,618,618])),{mahogany:h,bronze:u,steel:f,bulb:d,halo:l}=di(n),p=new Ce().makeShear($t.rise,0,0,0,0,0),S=n.model(s,r,0,"",({box:m,curve:x,panel:_,add:y})=>{let v=Oi(y);m(c,0,-6.186,4.48,7.44,12,6.002),m(t,0,-.169,4.48,7.467,.216,6.019),m(12016953,0,-.309,4.48,7.541,.082,6.083);for(let b of[-1,1]){for(let g of[1.611,3.486,5.361,7.246])m(t,b*3.721,-6.182,g,.387,12,.284);m(vn,b*3.863,-.389,4.474,.132,.099,6.052);for(let g=0;g<5;g++)_(a,b*3.741,-1.24,2.56+g*.961,.667,.667,b*wn/2);m(3101015,0,-.057,4.411+2.218*b,6.674,.011,.038),m(11490612,0,-.057,4.411+2.312*b,6.861,.011,.104)}m(t,0,.057,7.309,7.46,.236,.294),m(t,0,.864,7.309,7.46,.131,.308);for(let b=-9;b<=9;b++){let g=b*.389;b%3===0?(m(t,g,.454,7.309,.186,.923,.198),m(fo,g,.956,7.309,.244,.057,.27),v(zi,g,.989,7.309,.064)):(m(vn,g,.489,7.309,.043,.717,.043),v(zi,g,.673,7.309,.066,.116,.066)),b!==9&&y(vn,new oe(.149,.021,6,14),g+.194,.437,7.309)}for(let b of[-1,1]){let g=b*2.928,T=g*$t.rise;for(let A of[-1.724,2.943]){let C=A>0?-.086:T-2.152,R=3.497+T;m(t,g,(R+C)/2,A,.391,R-C,.39),m(t,g,R-.344,A,.531,.253,.49),m(f,g,R-.237,A,.57,.131,.495),m(u,g,R-.445,A,.553,.062,.481),x(vn,.051,[[g,R-.528,A],[g-b*.238,R-.16,A],[g-b*.87,R+.011-b*.87*$t.rise,A]]),v(zi,g,R-.615,A,.241,.062,.223),_(a,g,1.407,A-Math.sign(A)*.202,.331,.331,A>0?wn:0),_(n.paint(i[b>0?3:4],16777215,!0),g,R-.192,A-Math.sign(A)*.28,2.179,1.619,A>0?wn:0)}m(f,g,3.535+T,.57,.272,.199,5.762),m(vn,b*3.616,.841,4.521,.054,.046,5.883);for(let A=0;A<=13;A++)m(vn,b*3.616,.404,1.628+A*.446,.042,.926,.036)}m(h,0,3.757,.622,7.467,.29,5.924).applyMatrix4(p),m(12142632,0,3.947,.622,7.638,.104,6.14).applyMatrix4(p);for(let b=-15;b<=15;b++){let g=new jt(.105,.105,7.633,8).rotateZ(wn/2).applyMatrix4(p);y([14972727,12535844,15099185,13522473][(b+15)%4],g,0,4.012,.618+b*.2)}for(let b of[-1.724,2.943])m(vn,0,3.548,b,7.209,.231,.166).applyMatrix4(p),m(zi,0,3.427,b,7.24,.061,.187).applyMatrix4(p);for(let b of[-1.531,1.531]){let g=3.461+b*$t.rise;m(vn,b,g-.149,-1.724,.052,.361,.044),y(u,new si(.179,.136,8),b,g-.344,-1.724),v(d,b,g-.481,-1.724,.123,.131,.123),_(l,b,g-.481,-1.601,.57,.57)}let w=o*1.866,M=3.56+w*$t.rise;if(m(f,w,(M+2.23)/2,2.905,.102,M-2.23,.11),m(u,w,2.24,2.905,.172,.106,.15),s===0){for(let b=-5;b<=5;b++){let g=b*.639,T=2.473+.019*b*b;m(vn,g,T,4.111,.655,.024,.021,b*.059);let A=new si(.271,.418,3).rotateZ(wn).scale(1,1,.132);y([12073513,16692017,2533018][(b+5)%3],A,g,T-.201,4.111)}for(let b of[-3.481,3.481]){let g=3.731+$t.rise*b,T=2.973;m(vn,b,(g+T)/2,4.111,.044,Math.abs(g-T)+.073,.043),m(vn,b,g,3.802,.061,.097,.774),v(lr,b,T,4.111,.072)}}},!1);for(let m of S)m.castShadow=m.material===h||m.material===t;Cd(n,s+1.411*o,r+2.28,2.905,-o);for(let m of[-1,1])e(s+m*1.917,4.398,r-.061,m*o>0?2:s===0?1:0,s===0?1.727:1.493)}function Zy({kit:n,pot:t,bushes:e,plaster:i}){let{map:s,paint:r,model:o}=n,a=r(s("shutters")),{mahogany:c,bronze:h}=di(n),u=[12469799,14645051,14114091,11352872,15365434],f=r(s("stone",[4,632,618,618])),d=[a,r(s("bottega")),r(s("doorway"))];for(let l=0;l<5;l++){let p=.83+l*5.81,S=-5.328+l%2*.779,m=p*$t.rise-1.711;o(p,m,S,"",({box:x,panel:_,add:y})=>{let v=Oi(y);x(f,0,-1.266,-1.913,5.791,12.314,3.826),_(d[l%3],0,2.422,.014,5.775,4.873),x(i,0,-.097,.373,5.788,.183,1.252),x(i,0,4.81,-1.739,5.859,.202,4.239),x(12932401,0,4.981,-1.81,5.979,.187,4.416);for(let w=-13;w<=13;w++)y(u[(w+13)%5],new jt(.117,.117,4.538,8).rotateX(wn/2),w*.217,5.068,-1.778),y(7418651,new Cn(.081,8,0,wn),w*.217,5.068,.497);if(x(c,0,4.656,.311,5.892,.113,.133),x(vn,0,.747,.836,5.759,.067,.086),x(12684099,0,.796,.836,5.733,.036,.088),l===1||l===4){x(5322275,0,1.614,.045,.045,2.771,.076);for(let w of[-1,1])x(9913906,w*.862,1.387,.081,.088,2.838,.152),v(zi,w*.112,1.577,.118,.053);y(fo,new oe(.866,.063,5,32,wn),0,2.633,.091)}for(let w of[-1,1])x(i,w*2.31,.013,.592,.212,.246,.552),x(vn,w*2.31,.438,.836,.084,.927,.092),v(zi,w*2.31,.959,.836,.066);for(let w=-7;w<=7;w++)x(vn,w*.391,.369,.836,.043,.746,.043);for(let w of[-1,1])x(i,2.798*w,2.414,.018,.241,4.88,.257),x(vn,2.846*w,.747,.42,.055,.052,.899),x(13142105,2.89*w,2.434,-1.876,.071,4.844,3.713);if(l===0||l===3)for(let w of[-1.867,0,1.867]){if(x(i,w,1.141,.111,1.082,.117,.219),w===0){let M=l===0?11871520:1532252;for(let b=-3;b<=3;b++){let g=b%2?M:fo;x(g,b*.287,3.341,.482,.288,.05,1.081,0,.187),x(g,b*.287,3.179,1.011,.288,.189,.051),y(g,new jt(.142,.142,.054,14).rotateX(wn/2),b*.287,3.103,1.011)}for(let b of[-1,1])x(vn,b*.894,2.978,.536,.049,.05,1.168,0,-.46)}for(let M of[-.394,.394])x(i,w+M,.977,.091,.112,.271,.143)}for(let w of[-2.693,-1.188,1.188,2.693])x(i,w,-.507,.469,.136,1.104,.213,0,.72);_(r(e[4],16777215,!0),1.68,4.171,.39,2.287,1.91)},!1);for(let x of[-1,1])t(p+x*1.648,S+.457,m,l%3,1.127)}for(let[l,p,S]of[[5.63,6.3,2.27],[9.841,7.24,2.56],[14.366,5.25,2.27],[19.219,6.01,2.61]]){let m=l*$t.rise-S;o(l,m,p,"",({box:x,add:_})=>{x(f,0,-5.526,0,4.839,10.86,3.583),x(i,0,-.082,0,4.977,.169,3.751);for(let y of[-1,1])x(13720626,0,.254,y*.986,5.081,.16,2.061,0,y*.24);_(14843979,new jt(.123,.123,5.204,12).rotateZ(wn/2),0,.511,0);for(let y of[-1,1])for(let v=-11;v<=11;v++){let w=new jt(.113,.113,2.109,8).rotateX(wn/2+.24*y);_(u[(v+11)%5],w,v*.217,.325,y*.986)}x(i,.97,.444,.783,.513,1.412,.423),x(11419685,.97,1.168,.783,.663,.139,.554)},!1)}o(ua+5.618,ua*$t.rise,0,"",({box:l,panel:p,add:S})=>{l(f,1.948,-2.889,0,3.898,13.844,7.74),l(i,1.813,3.972,0,4.641,.215,8.012),l(12145714,1.931,4.122,0,4.994,.157,8.247),p(a,-.01,2.058,0,7.651,3.869,-wn/2);for(let m=-16;m<=16;m++){let x=new jt(.133,.133,4.956,9).rotateZ(wn/2);S(u[(m+16)%5],x,1.913,4.206,m*.247)}l(c,-.386,3.767,0,.337,.177,8.038),l(h,-.556,3.714,0,.024,.036,8.086);for(let m of[-2.437,0,2.437]){l(i,-.134,1.011,m,.302,.113,1.458);for(let x of[-1,1])l(fo,-.049,1.988,m+x*.734,.11,1.919,.126),l(12486729,-.115,1.998,m+x*.665,.041,1.914,.022);l(fo,-.067,2.941,m,.181,.146,1.748),l(12148025,-.112,3.047,m,.17,.065,1.659);for(let x of[-.458,.458])l(i,-.112,.857,m+x,.181,.207,.162)}for(let m of[-1,1])l(i,-.143,1.992,m*3.681,.337,4.13,.357),p(n.paint(e[m>0?5:4],16777215,!0),-.452,3.157,m*2.716,2.628,1.964,-wn/2),l(i,-.296,.266,m*2.191,.811,.216,1.762)},!1)}function A1(n){let{renderer:t,bay:e,line:i,kit:s}=n,r=new Ii,o=new an(55,1672/941,.045,140),a=e.clone(),c=new Mi(16772820,2.42);c.castShadow=!0,s.own(c.shadow),c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-4.8,right:4.8,top:4,bottom:-4,near:.7,far:29}),c.shadow.bias=-41e-5,c.shadow.normalBias=.009;let h=Yy(s);return r.add(a,c,c.target,new Ui(16775934,16764053,1.69),i,h),qy(n),T1(n,0),T1(n,ua),Zy(n),(u,f,d)=>{let l=Math.PI,p=.095,S=null,m=0,x=!1,_=0,y=w=>["q","e","a","d","arrowleft","arrowright","arrowup","arrowdown","w","s"].includes(w);u.onpointerdown=w=>{u.setPointerCapture(w.pointerId),S=[w.clientX,w.clientY]},u.onlostpointercapture=()=>{S=null},u.onpointermove=w=>{S&&(l+=(w.clientX-S[0])*4.22/u.clientWidth,p=be(p+(w.clientY-S[1])*1.42/u.clientHeight,-.38,.39),S=[w.clientX,w.clientY])};function v(w,M){let b=(R,D)=>Number(M.has(R))-Number(M.has(D));l+=w*1.62*(b("q","e")+b("a","d")+b("arrowleft","arrowright")),p=be(p+w*.61*(b("s","w")+b("arrowdown","arrowup")),-.38,.39),_+=w,x&&(m+=w);let g=be(m/8,0,1);if(g===1){d();return}let T=g*g*(3-2*g),A=ua*(f?1-T:T),C=A*$t.rise;h.position.set(A,C,0),c.position.set(A+6.38,C+6.04,8.54),c.target.position.set(A,C,0),o.position.set(A,C+1.39,0),o.rotation.set(-p,l,0,"YXZ"),a.material.uniforms.dusk.value=0,a.material.uniforms.time.value=_,t.render(r,o)}return v(0,new Set),{key:y,get riding(){return x},ride(){x=!0},update:v,stop(){S=null}}}}var Fc=new V;function $i(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Fc.copy(t),Fc[i]=0,Fc.normalize();let h=.5*o/(o+a),u=1-Fc.angleTo(n)/c;return Math.sign(Fc[e])===1?u*h:a/(o+a)+h+h*(1-u)}var uo=class n extends Re{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new V,h=new V,u=new V(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,l=this.attributes.uv.array,p=f.length/6,S=new V,m=.5/o;for(let x=0,_=0;x<f.length;x+=3,_+=2)switch(c.fromArray(f,x),h.copy(c),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),f[x+0]=u.x*Math.sign(c.x)+h.x*r,f[x+1]=u.y*Math.sign(c.y)+h.y*r,f[x+2]=u.z*Math.sign(c.z)+h.z*r,d[x+0]=h.x,d[x+1]=h.y,d[x+2]=h.z,Math.floor(x/p)){case 0:S.set(1,0,0),l[_+0]=$i(S,h,"z","y",r,i),l[_+1]=1-$i(S,h,"y","z",r,e);break;case 1:S.set(-1,0,0),l[_+0]=1-$i(S,h,"z","y",r,i),l[_+1]=1-$i(S,h,"y","z",r,e);break;case 2:S.set(0,1,0),l[_+0]=1-$i(S,h,"x","z",r,t),l[_+1]=$i(S,h,"z","x",r,i);break;case 3:S.set(0,-1,0),l[_+0]=1-$i(S,h,"x","z",r,t),l[_+1]=1-$i(S,h,"z","x",r,i);break;case 4:S.set(0,0,1),l[_+0]=1-$i(S,h,"x","y",r,t),l[_+1]=1-$i(S,h,"y","x",r,e);break;case 5:S.set(0,0,-1),l[_+0]=$i(S,h,"x","y",r,t),l[_+1]=1-$i(S,h,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Rd=[["card","letter",0,2.04,"The last summer"],["concert","print",0,5.05,"Three Taps"],["proof","proof",14,2.04,"The two ports"],["stamp","fountain",14,5.05,"The singing lion"]],Jy=["return","rosa","home","report","mirror","glass","message","supper","loggia"];function $y(n,t,e){let i=["chart","door","clocks","friend"].includes(t),s=Jy.includes(t),r=["signal","roof"].includes(t);switch(n.area){case"home":return t==="loggia"?"cooking":s?["glass","mirror","supper"].includes(t)?"table":"rosa":"lane";case"wall":return e.path?r?"garden":n.cloth?"down":"linen":s?"terrace":r||t==="cloth"?n.crank===8?"slope":n.peek?"handle":"linen":"square";case"piazza":return li(e)?n.spoon?"back":e.path==="moon"?"parcel":"up":e.path==="car"?t==="shade"||t==="ride"||i?e.lift?t==="shade"?"switch":"board":"ring":e.lift?"ring":"off":r&&n.gate?"gate":t==="secret"?"water":t==="proof"?"prints":t==="music"?"stairs":t==="shade"||t==="ride"?e.lift?"call":"climb":i?"train":"lane";case"band":return!n.concert&&qi(n)?"lead":t==="music"?n.trio?"rig":"trio":"square";case"garden":return t==="signal"?"lens":t==="roof"?"bench":!s&&t!=="cloth"?"gate":"lane";case"shop":return t==="proof"?"press":"shopdoor";case"station":return t==="chart"?"chart":t==="clocks"?"stationClock":i?"passage":"car";case"night":return t==="clocks"?"stationClock":t==="friend"?"lina":"passage"}}function Pd(n,t){return t.id==="lead"?Math.hypot(Math.max(0,ze[0]-n.x,n.x-ze[1]),n.z-.33):t.road||t.id==="cat"?Math.hypot(t.x-n.x,t.z-n.z):Math.hypot(t.stand-n.x,t.near-n.z)}var Id=.86;function E1(n,t,e=!1,i=null){let s=null,r=1/0,o=t.find(a=>a.primary);if(o&&(li(n)||o.id==="off"))return o;for(let a of t){let c=Pd(n,a);if(!a.primary&&(i===a.id||e&&o))continue;let h=n.path?Id:a.road?1.65:a.primary?1.86:1.23,u=c-(a.primary?.49:0);u<r&&c<=h&&(a.visible||c<.73||a.primary)&&(s=a,r=u)}return s}function C1(n,t,e,i){let s=[];function r(c,h,u,f,d=h,l=f+1.05,p="",S=0){let m=i.find(_=>_.id===c),x=!n.room&&["lane","square","terrace","stairs"].includes(c);s.push({id:c,x:h,y:u,z:f,stand:d,near:l,view:S,road:x,label:p||m?.label||c,go:m?.go})}let o=n.path;if(o==="car"){let c=$t.foot+$t.travel*n.lift;r("ring",c+2.14,ci(c+2.14)+1.61,.28,c+1.8,.28,n.lift?"Ride the shadow down":"Ring the hanging bell"),n.lift?(r("board",la+1.45,ci(la)+1.1,.28,la,.28,"Board the funicular"),t.loggia&&!t.spoon&&r("switch",ps,ci(ps)+.12,.17,ps,.28,"Hold up the ticket")):r("off",c,ci(c)+.12,.28,c,.28,"Step off")}else if(li(n)){let c=li(n),h=c.night?"Bring back the sun":"Borrow the moon";r("back",c.from,c.bottom+.12,.18,c.from,.28,h),o!=="moon"?r("up",c.x,c.y+.12,.18,c.x,.28,o==="gold"&&ao(t)?"Move the blue awning":h):t.spoon||r("parcel",or-.69,c.y+.68,.62,or,.28,"Open the parcel")}else if(o==="linen"){if(r("down",ui,.23,.24,ui,.28,"Climb down"),r("cat",15.23,Bi(15.23)+.64,.28,15.68,.28),!t.cloth)if(n.joined)r("linen",18.33,4.72,.35,17.77,.28,"Take the tablecloth");else{let{x:c,depth:h}=Or(t.line);r("linen",c+1.03,Sn-.17*h-.08,h,Rn-.79,.28,"Move the green awning")}t.trail&&r("garden",17.99,Sn+.36,.25,18.1,.28,"Step into the roof garden"),r("window",11.76,3.37,.12,13.1,.28)}else if(t.area==="home")r("lane",5.98,-.04,5.61,11.46,3.8,"Laundry Lane",0),t.supper&&r("echo",-1.8,.58,.07,-.81,1.42,"Play with Lina\u2019s shadow"),r("rosa",-2.49,.48,5.51,-1.94,4.24,"Talk to Rosa",Math.PI),r("table",-.55,-.47,5.81,.24,4.65,"",Math.PI),e==="signal"&&r("sea",2.38,-.02,7.92,2.41,6.48,"Look for the flashes",Math.PI),r("cooking",-5.07,-.18,4,-3.79,3.54,e==="loggia"?"Enter the Lemon Loggia":"The kitchen",Math.PI/2);else if(t.area==="wall"){r("terrace",7.26,.27,4,2.33,3.91,"Rosa\u2019s terrace",Math.PI),r("square",22.26,1.28,4,25.05,3.45,"The piazza"),t.cloth||(t.crank!==8&&r("handle",16.71,.99,.32,16.2,1.43),r("linen",18.33,4.64,.38,15.24,3.35,"The good tablecloth"));let c=Ec(t.crank);r("slope",c.x,c.y+.24,.21,ui,.87,t.crank===8?t.walkedShadow?"Climb the shadow":"Try one foot":"The edge of the shade"),t.trail&&r("garden",17.95,5.28,.24,ui,.87,"The roof garden"),r("market",21,1.06,.66,20.46,1.88)}else if(t.area==="piazza")r("lane",21.66,1.27,4,19.45,3.86,"Laundry Lane"),r("stairs",43.32,1.59,4,46.93,3.65,t.concert?"The bandstand":"The footbridge"),r("gate",22.48,1.56,.24,22.48,1.54),r("water",24.26,1.56,.42,24.09,1.89),r("cafe",23.73,1.81,6.11,24.55,4.52,"The caf\xE9",Math.PI),r("prints",26.57,1.42,.2,26.58,1.16),r("poster",27.92,1.31,.29,27.85,1.19),t.mirrors===4&&(r("call",29.48,1.76,.37,29.42,1.33,n.lift?"Call the carriage":"Send the carriage up"),n.lift||r("climb",$t.foot+.19,.18,.23,$t.foot,.85,"Step onto the shadow")),r("train",35.93+5*n.lift,3.55+1.6*n.lift,1.65,32.39,3.61,t.visits.includes("station")?"Board the funicular":"The funicular");else if(t.area==="band")r("square",43.06,1.58,4,39.92,3.95,"The piazza"),!t.concert&&qi(t)?r("lead",50.35,1.76,.22,57.32,1.04,"Lead the band across"):t.concert?i.some(c=>c.id==="encore")&&r("encore",59.53,3.63,1.53,57.94,3.46):(r("trio",47.21,3.48,.52,46.71,1.7),r("rig",48.61,2.34,.81,48.46,1.35),r("gap",51.99,1.11,.1,48.66,1.25));else if(t.area==="garden")r("lane",18,Sn+.16,-.52,18,-1.09,"Climb down to the line",Math.PI),r("rooflight",11.19,Sn+.91,-4.63,11.46,-3.27,"Look through the skylight"),r("bench",13.51,Sn+.5,-4.81,13.39,-3.48),r("swing",14.96,Sn+1.37,-5.75,15.27,-4.05),r("lens",18.33,Sn+1.56,-5.11,17.89,-3.91),r("gate",20.55,Sn+1.67,-5.35,20.55,-3.74);else if(t.area==="shop"){r("shopdoor",1.03,1.68,.21,1.39,1.36),r("rack",3.76,1.52,.89,3.94,2.15),r("press",7,1.49,1.29,6.59,2.59),r("ink",10.15,1.52,1.02,9.82,2.23),r("radio",11.63,1.57,1.04,11.49,2.25);for(let[c,h,u,f,d]of Rd)t[h]&&r("gallery-"+c,u?13.915:.085,2.34,f,u?12.12:1.88,f,d,u?-Math.PI/2:Math.PI/2)}else{let c=t.area==="night",h=c?2:12;r("passage",h,1.4,.12,h,1.26),r("stationClock",h+(c?.72:-.72),3.24,.35,h,2.36),r("chart",7,1.02,.97,6.76,2.44),r("bell",c?9.65:4.32,1.9,.59,c?9.26:4.43,c?1.87:1.51),c?(r("lina",10.72,1.67,2.16,9.92,2.97,t.met?"Talk to Lina":"The girl in the straw hat"),r("nightcar",12.49,1.56,.27,12.41,1.6)):r("car",2.11,1.66,.29,2.06,1.51)}let a=$y(t,e,n);for(let c of s)c.primary=c.id===a&&(e!=="free"||!!n.path);return s}var Qe=Math.PI,po=7748126,hn=3746855,fn=13073955,Ki=16761692,ji=16772553;function P1({kit:n,ground:t,wall:e,repeat:i,mural:s,flat:r}){let{model:o,map:a,paint:c,contact:h}=n,u=c(a("workshop",[298,323,365,18])),f=c(a("workshop",[996,37,222,17])),d=[[1007,72,89,137],[1124,74,83,133],[1236,75,73,131]].map(k=>c(a("workshop",k))),l=[[353138,[1056,833,105,116]],[12590096,[1198,842,109,109]],[15833107,[1349,839,92,112]],[ji,[880,807,123,144]]].map(([k,O])=>[k,c(a("workshop",O))]),p=c(a("atelier",[1545,608,166,24])),S=c(a("atelier",[518,536,304,183])),m=c(a("workshop",[377,311,192,30])),x=c(a("workshop",[249,354,146,39])),_=c(a("workshop",[235,46,211,137])),y=c(i(a("workshop",[446,454,66,31]),3,1.48)),v=c(i(a("workshop",[566,462,70,33]),2,1)),w=c(a("workshop",[151,323,44,100])),M=c(a("workshop",[591,257,161,39])),b={timber:u,walnut:f,prints:d,pots:l,paper:p,drawer:S,table:m,panel:x,screen:_,wicker:y,tin:v,towel:w,mark:M};t(-7,21,-7,14,0);let g=a("shop",[492,96,48,69]),T=e(-7,21,0,5.58,0,g).material.map;T.wrapS=T.wrapT=Yn,T.repeat.set(15,3.4);let A=i(g,11,3);A.wrapS=A.wrapT=Yn;for(let k of[0,14])s(A,k,0,3.5,21,5.58,k?-Qe/2:Qe/2);s(a("atelier"),7,0,7,14,5.58,Qe);let C=i(a("atelier",[0,0,418,793]),2.38,1);C.wrapS=Yn;for(let k of[-3.5,17.5])s(C,k,0,7,7,5.58,Qe);s(a("shop",[1292,0,380,389]),12.15,1.712,.019,3.72,3.868),R1(n,!0),R1(n,!1);let R=c(a("shop",[145,330,48,114]));o(1.2,0,.11,"shopdoor",({add:k,box:O,bead:q,panel:at})=>{at(r(a("shop",[0,0,267,753])),-.015,2.135,-.091,2.37,4.27),O(po,0,.05,.055,2.3,.1,.32),O(u,0,.107,.064,2.33,.048,.35),O(R,.399,1.437,-.028,.723,2.68,.121),O(f,.79,1.601,.044,.063,3.098,.158),O(f,.043,1.426,.061,.041,2.708,.067),k(fn,new oe(.119,.029,8,24),.49,1.389,.189),q(Ki,.49,1.509,.122,.064,.078,.11);for(let ut of[.56,2.317]){O(hn,.4,ut,.055,.72,.079,.048);for(let nt of[.109,.337,.64])q(fn,nt,ut,.084,.019)}},!1),Ky(n,b,r(null,{color:16770987}));let D=Rd.map(([k,O,q,at])=>{let ut=a(k),nt=ut.image.width/ut.image.height,bt=Math.min(2.43,2.14*nt),Dt=bt/nt,ne=o(q,2.34,at,"gallery-"+k,({box:gt,panel:K})=>{gt(f,.053,0,0,.105,Dt+.34,bt+.34),gt(fn,.097,0,0,.035,Dt+.273,bt+.273),gt(ji,.11,0,0,.027,Dt+.24,bt+.24),K(r(ut),.129,0,0,bt,Dt,Qe/2)},!1);if(q)for(let gt of ne)gt.rotation.y=Qe;return{frame:ne,found:O}});for(let k of[2.516,13.153])h(k,.528,1.15,.762,0);for(let k of[3.106,4.494,5.699,8.301])h(k,k<5?1.016:1.382,.413,.26,0);h(3.8,.68,2.4,1.43,0),o(3.8,0,.62,"rack",k=>t_(k,b)),h(7,.997,3.83,1.852,0),o(7,0,.931,"press",k=>e_(k,b)),h(11.09,.71,4.15,2.13,0),o(11.09,0,.62,"",k=>jy(k,b)),h(10.14,.718,1.68,.69,1.12),o(10.14,1.12,.718,"ink",k=>{for(let O=0;O<3;O++)xf(k,l[O],(O-1)*.285+.153,0,.089,1);Ld(k,l[3],-.461,0,-.041,1.04)});let F=c(a("workshop",[309,627,192,43])),U=c(a("workshop",[153,684,419,227]));return h(11.69,.738,1.76,.772,1.12),o(11.69,1.12,.738,"radio",k=>Qy(k,F,U)),k=>{for(let{frame:O,found:q}of D)for(let at of O)at.visible=!!k[q]}}function R1({part:n,own:t},e){let i=document.createElement("canvas"),s=e?7:5.58;i.width=1120,i.height=Math.round(s*80);let r=i.getContext("2d");r.scale(80,80);let o=r.createLinearGradient(0,0,0,s);o.addColorStop(0,e?"#1e1234a2":"#1e162599"),o.addColorStop(.387,e?"#281e394b":"#21182e12"),o.addColorStop(.723,"#2a1c320a"),o.addColorStop(1,e?"#1e123481":"#22132998"),r.fillStyle=o,r.fillRect(0,0,14,s);function a(d,l,p,S,m,x,_,y){r.save(),r.filter="blur(2px)",r.transform(1,S,p,1,d,l);let v=r.createLinearGradient(0,0,m*_,0);v.addColorStop(0,"#ffc35b09"),v.addColorStop(.28,"#ffbb3964"),v.addColorStop(1,"#ffca659f"),r.fillStyle=v;for(let w=0;w<_;w++)for(let M=0;M<y;M++)r.fillRect(w*m,M*x,m-.069,x-.078);r.restore()}if(e)a(8.636,1.496,-1.147,-.084,.736,.39,5,4),a(.288,.213,1.037,-.077,.914,.644,1,3);else{a(7.747,3.95,.012,-.876,.683,.447,4,3);let d=r.createRadialGradient(2.683,2.383,.06,2.683,2.383,1.484);d.addColorStop(0,"#ffc848b5"),d.addColorStop(1,"#f3a03f00"),r.fillStyle=d,r.fillRect(1.219,.895,2.968,2.968)}let c=t(new Dn(i));c.colorSpace=en;let h=t(new Ue({map:c,transparent:!0,depthWrite:!1})),u=new ae(14,s);e&&u.rotateX(-Qe/2);let f=n(u,h,7,e?.009:s/2,e?3.5:.007,1,1);f.userData.figure=e}function Ky({model:n,map:t,paint:e,sprigs:i},{walnut:s,drawer:r,pots:o},a){let c=[[952,274,91,105],[1054,257,82,105],[1145,291,60,80]].map(m=>e(t("shop",m))),h=e(t("lemon",[1190,306,191,154])),u=e(i[2],16777215,!0),f=e(i[1],16777215,!0),d=e(i[3],16777215,!0),l=e(t("lemon",[699,367,133,117])),p=e(t("shop",[689,279,51,51])),S=e(t("stone",[778,98,382,462]));n(0,0,0,"",({box:m,add:x,panel:_,turn:y,bead:v,curve:w})=>{for(let M of[2.423,13.19]){let b=M>5?1:-1;Bc(y,l,[[.172,0],[.197,.046],[.299,.368],[.281,.519],[.133,.621],[.152,.697],[.097,.697],[.08,.633]],M,0,.528);for(let g of[-1,1])x(fn,new oe(.084,.014,6,14),M+g*.226,.569,.532);for(let g of[-.84,.184,1.426])_(b>0?u:d,M+Math.sin(g)*.064,.939,.569,.877,.862,g)}for(let M=0;M<10;M++)m(S,2.314,.154+M*.311,.072,.248,.305,.146);for(let[M,b,g]of[[.087,.172,.125],[.206,.063,.141],[4.426,.118,.188]])for(let T=0;T<7;T++)m(s,3.257+1.652*T,M,.038,1.652,b,g);m(fn,5.736,2.694,.055,.648,.656,.11),m(ji,5.736,2.694,.109,.583,.598,.033),_(p,5.736,2.694,.13,.526,.526),m(hn,2.709,3.331,.063,.104,.629,.124),w(hn,.027,[[2.709,3.321,.103],[2.709,3.639,.399],[2.709,3.675,.561],[2.709,3.559,.583]]),x(fn,new oe(.06,.013,6,12),2.709,3.518,.582),y(hn,[[.016,0],[.083,.1],[.137,.114],[.124,.147]],2.709,2.808,.582),y(a,[[.102,.138],[.147,.459],[.094,.476]],2.709,2.808,.582),y(hn,[[.194,.445],[.201,.486],[.079,.56],[.026,.651]],2.709,2.808,.582);for(let M=0;M<5;M++){let b=M*2*Qe/5,g=Math.sin(b),T=Math.cos(b);w(hn,.016,[[2.709+.107*g,2.938,.582+.107*T],[2.709+.154*g,3.263,.582+.154*T]],2)}for(let M of[1,4,7,10,13])m(s,M,4.842,3.5,.224,.314,7);for(let[M,b]of c.entries()){let g=7.36+M*1.02;m(s,g,2.47,.051,.91,.826,.099),m(ji,g,2.47,.097,.811,.74,.038),_(b,g,2.47,.12,.722,.66);for(let T of[-.36,.36])v(Ki,g+T,2.817,.127,.026)}for(let[M,b,g]of[[5.447,3.545,3.95],[8.942,3.212,2.54]]){m(s,M,b,.225,g,.102,.449);for(let T of[-1,1]){let A=M+T*(g/2-.243);m(hn,A,b-.2,.055,.058,.41,.087),m(hn,A,b-.205,.206,.041,.489,.046,0,.81)}}for(let[M,b,g,T]of[[4.052,.689,.223,12077346],[5.141,.708,.284,h],[5.901,.486,.293,h],[6.671,.895,.3,15700759]])if(y(T,[[.63,0],[1,.371],[.92,.702],[.48,.857],[.522,.927],[.66,.987],[.48,1],[.41,.917]].map(([A,C])=>[g*A,b*C]),M,3.596,.255),M===4.052){for(let A of[-.77,.17,1.1])_(u,M,4.439,.255,.98,.471,A);_(f,M+.04,3.74,.517,1.121,1.045,.07)}else for(let A of[-1,1])x(fn,new oe(.097,.016,6,16),M+A*g*.91,3.59+.723*b,.231);for(let M=0;M<3;M++)xf({add:x,turn:y},o[M],8.212+M*.429,3.263,.221,1.26);Ld({add:x,turn:y},o[3],9.611,3.263,.23,1.088);for(let M of[10.361,11.487,13.24,13.944])m(s,M,3.61,.104,.097,3.832,.141);m(s,12.114,1.705,.155,3.72,.133,.313);for(let M of[2.427,3.489,4.551])for(let[b,g]of[[10.935,1.157],[13.592,.713]])m(fn,b,M,.089,g,.051,.075);Bc(y,l,[[.128,0],[.169,.024],[.214,.284],[.228,.31],[.227,.348],[.158,.348],[.142,.308]],10.792,1.771,.214);for(let M of[-.926,.018,1.186])_(u,10.781,2.349,.211,.778,.722,M);_(f,13.639,4.653,.214,1.237,1.403,.115),_(f,13.944,4.173,.536,.927,.892,-1.331),y(fn,[[.21,0],[.21,.043],[.136,.061],[.042,.115],[.027,.142]],12.445,1.117,.503),w(fn,.023,[[12.445,1.251,.503],[12.498,1.925,.421],[12.354,2.218,.514],[12.064,2.178,.679]]),y(fn,[[.228,0],[.228,.037],[.164,.151],[.069,.229],[.044,.254],[0,.254]],12.064,1.947,.679),v(a,12.064,1.949,.679,.167,.061,.167);for(let[M,b]of[[.229,1.964],[.069,2.181],[.137,1.182]])x(Ki,new oe(M,.01,5,24).rotateX(Qe/2),b<1.5?12.445:12.064,b,b<1.5?.503:.679);w(hn,.009,[[12.445,1.13,.503],[12.639,1.135,.286],[12.714,1.099,.147],[12.754,.953,.139],[12.798,.607,.324],[12.736,.357,.103],[12.736,.324,.032]]);for(let M of[0,14]){let b=M?-1:1;m(po,M+b*.115,.518,3.5,.208,1.03,7),m(s,M+b*.176,1.035,3.5,.36,.094,7);for(let g=0;g<5;g++)_(r,M+b*.224,.521,.7+g*1.4,1.364,.911,b*Qe/2);for(let g of[.39,3.53,6.625])m(s,M+b*.068,2.933,g,.134,3.755,.123);m(s,M+b*.079,3.819,3.511,.152,.082,6.246)}for(let M of[.33,3.325,10.675,13.661])m(s,M,2.454,6.917,.099,3.99,.145);for(let M of[1.824,12.176])for(let b of[.538,1.612,2.289,3.559,4.361])m(s,M,b,6.915,2.989,.082,.158);m(po,7,.967,6.943,6.943,1.912,.112),m(s,7,1.927,6.915,7.112,.123,.17);for(let M of[4.722,7,9.278]){_(r,M,1.011,6.88,2.224,1.658,Qe);for(let b=0;b<5;b++)v(fn,M,.359+.328*b,6.869,.138,.052,.046)}m(fn,7,5.19,6.827,7.176,.055,.068);for(let M of[3.381,10.619])v(Ki,M,5.19,6.827,.094)},!1)}function Bc(n,t,e,i,s,r){let o=n(t,e,i,s,r),a=Math.max(...e.map(([,f])=>f)),c=e[0][1],{position:h,uv:u}=o.attributes;for(let f=0;f<u.count;f++)u.setY(f,(h.getY(f)-s-c)/(a-c))}function xf({turn:n,add:t},[e,i],s,r,o,a){Bc(n,i,[[.099,0],[.129,.019],[.132,.287],[.088,.322],[.091,.397],[.114,.413],[.109,.425],[.089,.419],[.083,.373]].map(([c,h])=>[c*a,h*a]),s,r,o);for(let c of[.046,.362,.391])t(e,new oe((c<.1?.128:.105)*a,.012*a,6,18).rotateX(Qe/2),s,r+c*a,o);if(t(e,new jt(.089*a,.085*a,.016,18),s,r+.375*a,o),e!==ji){for(let c of[-.053,.079])t(16768921,new jt(.003,.008,.109*a,5),s+c*a,r+.167*a,o+Math.sqrt(.133**2-c**2)*a);t(Ki,new oe(.098*a,.006*a,6,16).rotateX(Qe/2),s,r+.373*a,o),t(16772521,new Ve(.017*a,6,4),s+.064*a,r+.303*a,o+.103*a),t(16768652,new oe(.101*a,.004*a,5,18).rotateX(Qe/2),s,r+.412*a,o)}}function Ld(n,t,e,i,s,r){xf(n,t,e,i,s,r);for(let o=-2;o<=2;o++){let c=function(h,u,f,d,l){n.add(h,new jt(f*r,d*r,l*r,8).translate(0,u*r,0).rotateZ(a),e,i+.324*r,s+o*.02)},a=o*.193;c(o%2?po:hn,.181,.017,.012,.356),c(fn,.36,.022,.017,.081),c(o%2?7681562:3351335,.458,o%2?.034:.004,.022,.121)}}function jy({box:n,panel:t,bead:e},{table:i,drawer:s}){n(po,0,.536,0,3.18,1.06,1.24),n(i,0,1.061,0,3.29,.118,1.29);for(let r=0;r<3;r++){let o=(r-1)*1.054;t(s,o,.539,.627,1.027,.952);for(let a=0;a<5;a++)e(fn,o,.16+.191*a,.64,.072,.029,.032)}for(let r of[-1,1])t(s,1.597*r,.54,0,1.167,.943,r*Qe/2)}function Qy({box:n,add:t,panel:e,bead:i},s,r){for(let o of[-.425,.425]){for(let a of[-.157,.157])n(hn,o,.057,a,.153,.114,.094);t(fn,new jt(.079,.083,.052,18).rotateX(Qe/2),o*.813,.211,.261),i(Ki,o*.813,.211,.291,.061,.061,.023)}t(s,new uo(1.16,.698,.49,3,.107),0,.417,0),t(5450009,new uo(1.035,.575,.065,2,.041),0,.421,.219),e(r,0,.421,.254,.983,.539);for(let o=0;o<4;o++)n(fn,0,.14+.04*o,.269,.397,.017,.017);for(let o=0;o<5;o++)n(hn,0,.324+.054*o,-.243,.67,.024,.019)}function t_({box:n,panel:t,add:e,bead:i},{timber:s,walnut:r,prints:o}){for(let a of[-.694,.694]){for(let c of[-.395,.395]){let h=c<0?2.529:1.461;n(r,a,(h+.132)/2,c,.072,h-.132,.073),n(fn,a,.196,c,.094,.111,.105),e(hn,new jt(.081,.081,.069,14).rotateX(Qe/2),a,.083,c),i(fn,a,.084,c+.037,.042,.042,.017)}n(r,a,.27,0,.072,.07,.85)}n(r,0,2.45,-.396,1.451,.083,.084),n(s,0,.156,0,1.382,.054,.781);for(let a of[-.443,0,.443]){let c=a<0?28276:a?15047972:11803669;e(8680043,new jt(.161,.135,.241,16),a,.302,.09),e(c,new jt(.164,.155,.045,16),a,.389,.09),e(c,new jt(.139,.139,.009,16),a,.425,.09),e(hn,new oe(.156,.01,5,16).rotateX(Qe/2),a,.422,.09);for(let h of[-1,1])i(c,a+.046*h,.342,.235,.021,.061,.009)}for(let a=0;a<3;a++){let c=(a-1)*.448;n(ji,c,1.964,-.327,.412,.833,.019),t(o[a],c,1.968,-.314,.361,.735),n(fn,c,2.397,-.293,.055,.178,.044),i(hn,c,2.428,-.267,.013)}for(let a=0;a<4;a++){let c=.467+a*.268;for(let h of[-.658,.658])n(r,h,c,0,.073,.059,.802);for(let h of[-.387,.387])n(s,0,c,h,1.326,.072,.083);for(let h=-2;h<=2;h++)n(r,.252*h,c,0,.078,.043,.724);for(let h of[-.689,.689])i(Ki,h,c,.435,.021);n(ji,0,c+.046,0,1.189,.018,.722),e(o[(a+2)%3],new ae(.613,1.101).rotateZ(Qe/2).rotateX(-Qe/2),0,c+.058,0)}}function e_(n,{timber:t,walnut:e,screen:i,pots:s,paper:r,table:o,panel:a,wicker:c,tin:h,towel:u,mark:f}){let{box:d,add:l,bead:p,turn:S}=n;for(let M of[-1.301,1.301]){for(let b of[-.449,.449])d(e,M,.476,b,.127,.953,.146);d(e,M,.184,0,.102,.106,.957)}d(e,0,.179,0,2.591,.081,.941),d(o,0,.987,0,2.807,.108,1.113),d(po,0,.834,0,2.496,.206,.931);for(let M of[-.613,.613])d(a,M,.838,.458,1.187,.18,.057),p(fn,M,.829,.51,.085,.042,.039);for(let[M,b,g]of[[-.776,.219,7],[.975,1.041,3]]){for(let T=0;T<g;T++)l(r,new Re(.551,.054,.466).rotateY(Math.sin(T*7.91)*.042),M,b+.028+T*.054,.142);d(ji,M,b+.054*g,.142,.553,.012,.462)}d(t,-.776,.281,.392,.624,.127,.058),d(hn,-.776,.286,.422,.166,.038,.014);let m=new ae(.53,.432);for(let[M,[b,g]]of[[12,12],[100,8],[46,29],[139,24]].entries())m.attributes.uv.setXY(M,b/161,1-g/39);l(f,m.rotateX(-Qe/2),.975,1.216,.142),Bc(S,c,[[.216,.22],[.264,.568],[.265,.613],[.222,.598],[.183,.301],[0,.301]],0,0,.107);for(let[M,b]of[[.22,.237],[.258,.546],[.268,.589]])l(12350249,new oe(M,.013,6,24).rotateX(Qe/2),0,b,.107);for(let M of[-1,1])l(11760429,new oe(.077,.018,6,16).rotateY(Qe/2),M*.246,.613,.107);Bc(S,h,[[.168,.217],[.205,.436],[.216,.458],[.202,.476],[.19,.45]],.782,0,.115);for(let[M,b]of[[.181,.239],[.213,.455]])l(hn,new oe(M,.01,6,24).rotateX(Qe/2),.782,b,.115);for(let M=-1;M<=1;M++){let b=.788+.119*M;l(ji,new jt(.054,.054,.43,12).rotateZ(-.198*M),b,.471,.128),l(po,new jt(.039,.039,.013,12).rotateZ(-.198*M),b+.042*M,.686,.128)}Ld(n,s[3],-1.126,1.041,-.229,.795);for(let M=0;M<3;M++)xf(n,s[M],.762+M*.212,1.041,-.232,.736);let x=-.288;d(hn,-.197,1.094,.021,1.386,.109,.823),d(t,-.197,1.183,.04,1.271,.093,.812),d(ji,-.197,1.237,.04,1.175,.015,.697);for(let M of[-1,1]){let b=-.197+M*.596;d(fn,b,1.185,.417,.073,.129,.079),p(hn,b,1.19,.459,.016);for(let g=0;g<3;g++)p(Ki,b-M*(.073+.146*g),1.172,.45,.014)}for(let M of[-.891,.496])d(hn,M,1.177,x,.108,.275,.293),l(fn,new jt(.087,.087,.171,16).rotateZ(Qe/2),M,1.33,x),p(Ki,M,1.33,x+.076,.039);l(hn,new jt(.056,.056,1.421,14).rotateZ(Qe/2),-.197,1.328,x);let _=.54;function y(M,b,g,T,A,C,R){l(M,new Re(A,C,R).translate(b,g,T).rotateX(_),-.197,1.328,x)}for(let M of[-.593,.593])y(t,M,.539,0,.089,1.056,.109);for(let M of[.062,1.037])y(t,0,M,0,1.209,.089,.109);y(hn,0,.546,0,1.133,.924,.036);for(let M of[-1,1]){let b=new ae(1.109,.886),g=b.attributes.uv;for(let T=0;T<g.count;T++){let A=g.getY(T);g.setXY(T,.444-.372*A+.503*g.getX(T),.093+.813*A)}l(i,b.rotateY(M<0?Qe:0).translate(0,.546,.022*M).rotateX(_),-.197,1.328,x)}for(let M of[-.569,.569]){for(let b of[.066,1.034])y(fn,M,b,.061,.116,.108,.023),y(hn,M,b,.075,.027,.027,.014);for(let b of[.233,.468,.702,.864])y(Ki,M+.029*Math.sign(M),b,.057,.018,.018,.011)}l(hn,new jt(.026,.037,.695,12).rotateZ(-.61),.724,1.589,x);for(let[M,b,g]of[[.541,1.324,.082],[.72,1.591,.046]])l(fn,new jt(g,g,.116,16).rotateX(Qe/2),M,b,x),p(hn,M,b,x+.056,g*.653,g*.653,.033),p(Ki,M,b,x+.084,g*.313,g*.313,.016);p(9185303,.921,1.874,x,.074),d(Ki,-.54,1.093,.5,.489,.128,.086,0,-.46),d(12857112,-.54,1.026,.547,.494,.048,.052),d(ji,-1.101,1.05,.283,.298,.023,.566);let v=new ae(.328,.514,12,8),w=v.attributes.position;for(let M=0;M<w.count;M++){let b=w.getX(M),g=w.getY(M);w.setZ(M,.041*Math.sin(42*b+g*2)),w.setY(M,g+(.257-g)*b*.437)}v.computeVertexNormals(),l(u,v,-1.101,.801,.592);for(let M=-5;M<=5;M++){let b=.028*M;n.curve(ji,.004,[[-1.101+b,.56+.216*b,.592+.041*Math.sin(42*b-.509)],[-1.106+b,.504+.216*b,.605+.044*Math.sin(42*b-.583)]],2)}}var Oc=1460036,I1=2519397,Qi=14060332,L1=16765810,D1=16768410,Dd=Math.PI;function N1({model:n,map:t,paint:e,sprigs:i},s,r,o,a,c,h=!1){let u=c/2,f=e(t("stone",[675,27,355,526])),d=e(i[1],16777215,!0),l=e(t("stone",[632,632,620,620])),p=u+.147;n(s,r,o,a,({box:y,turn:v,bead:w,add:M,panel:b,curve:g})=>{if(!h){y(3222578,0,1.29,-.192,c+.17,2.58,.07);for(let T=0;T<6;T++)y(8873290,0,T*.13+.056,-.04-T*.018,c,.12,.124);for(let T=0;T<=12;T++)y(13800787,0,2.57+T*.011,-.073,c+.73-T*.048,.016,.47-T*.009)}for(let T of[-1,1]){let A=T*p;for(let C=0;C<7;C++)y(f,A,.15+C*.3,0,.29,.299,.31);for(let[C,R,D]of[[.09,.375,.18],[.21,.345,.053],[2.04,.331,.058],[2.102,.39,.08],[2.18,.438,.077],[2.25,.33,.072]])y(f,A,C,0,R,D,R),y(D1,A,C+D*.45,0,R+.009,.014,R+.009);h||y(f,A,2.42,0,.324,.296,.35),h&&(v(Qi,[[.106,0],[.109,.031],[.072,.05],[.049,.107]],A,2.281,0),w(Qi,A,2.45,0,.097)),y(D1,A,1.31,.152,.239,.239,.033),b(l,A,1.31,.17,.216,.216);for(let C of[.4,1.6])y(Oc,A-T*.095,C,.038,.162,.091,.113),w(Qi,T*u,C,.018,.052,.083,.052);g(6370840,.022,[[A+T*.09,.093,.125],[A+T*.19,.94,.184],[A+T*.211,1.46,.146],[A,1.986,.206],[A-T*.376,2.195,.178]]),g(7438381,.012,[[A+T*.101,.482,.177],[A+T*.232,.917,.124],[A+T*.146,1.491,-.196],[A+T*.147,2.194,-.224]]);for(let[C,R,D,F,U,k]of[[.154,.659,.207,.473,.37,-.62],[.178,.967,.184,.552,-.12,.696],[.174,1.318,.036,.624,1.475,-.3],[.185,1.536,.199,.678,.368,-.39],[.181,1.883,.073,.846,1.372,.44],[-.074,1.971,.227,.874,-.216,-.335],[-.297,2.146,.086,.727,-.997,-.46],[.133,1.975,-.166,.946,2.887,-.142],[.118,1.317,-.164,.704,Dd,.58]]){let O=new ae(F,F,8,6),q=O.attributes.position;for(let at=0;at<q.count;at++){let ut=q.getX(at)/F,nt=q.getY(at)/F;q.setZ(at,F*(.139-.512*ut*ut-.38*nt*nt+.053*Math.sin(nt*9+ut*6)))}O.computeVertexNormals(),M(d,O.rotateZ(T*k).rotateY(T*U),A+T*C,R,D)}}});let S=[-1,1].map(y=>n(s+y*u,r,o,a,({box:v,curve:w,bead:M})=>{let b=T=>-y*u*T,g=T=>1.67+.465*(1-Math.cos(T*Dd))/2;for(let T of[0,.961]){let A=g(T);v(Oc,b(T),A/2+.03,0,.052,A-.036,.073),v(Qi,b(T),A/2+.022,.038,.009,A-.04,.012),T&&M(Qi,b(T),A+.07,0,.036,.096,.036)}for(let T of[.123,.51])v(Oc,b(.5),T,0,u,.049,.07);for(let T of[0,.155])w(I1,.026,Array.from({length:11},(A,C)=>[b(C/10),g(C/10)-T,0]));for(let T of[.24,.48,.72]){let A=g(T)-.15;v(Oc,b(T),(.52+A)/2,0,.026,A-.52,.034);for(let C of[.55,.88+T*.13,A-.043])M(Qi,b(T),C,0,.034,.054,.037),M(L1,b(T),C+.053,0,.023)}for(let[T,A,C]of[[.01,.31,1],[.946,.31,-1],[.446,1.33,-1],[.5,1.41,1],[.952,2.32,-1]]){let R=[];for(let D=0;D<24;D++){let F=D*.33,U=.204-.0076*D;R.push([b(T+C*(.226-U*1.1*Math.cos(F))),A+U*Math.sin(F),.003])}w(Oc,.017,R,23),M(Qi,...R.at(-1),.029)}for(let T of[.18,.4,.62,.816]){let A=g(T)-.076;M(Qi,b(T),A,0,.037,.069,.035)}for(let T of[.238,.719]){let A=T<.4?1:-1;w(I1,.014,[[b(T),.76,.007],[b(T+A*.124),.612,.007],[b(T+A*.235),.812,.007],[b(T+A*.106),.979,.007],[b(T),.951,.007]]),M(Qi,b(T+A*.104),.617,.019,.027)}M(Qi,b(.89),1.172,.071,.048),v(Qi,b(.89),1.172,.03,.078,.177,.044)})),m=n(s,r+1.27,o+.068,a,({box:y,bead:v})=>{y(Qi,0,0,0,.297,.032,.029),v(L1,-.101,.028,.022,.024,.043,.026)}),x,_;return(y,v)=>{_!==y&&(x=_===void 0||!v?v-1:v,_=y);let w=y?Math.min(1,Math.max(0,(v-x)*1.44)):0,M=(1-Math.cos(Dd*Math.max(0,(w-.25)/.75)))*.773,b=h?M:-M;for(let[g,T]of S.entries())for(let A of T)A.rotation.y=g?-b:b;for(let g of m)g.position.x=s-u+(u-.19*Math.min(1,w*4))*Math.cos(b)+.068*Math.sin(b),g.position.z=o+.068*Math.cos(b)-(u-.19*Math.min(1,w*4))*Math.sin(b),g.rotation.y=b}}var{PI:Jn,sin:ys,cos:zs}=Math,yf=24.28,U1=26.55,hr=16037183,_f=2373177,Nd=2382676,zc=12615750,F1=16768921;function vf(n,t,e,i,s){let r=new pn;r.absarc(0,0,t,e,i,!1),n?r.absarc(0,0,n,i,e,!0):r.lineTo(0,0),r.closePath();let o=new Nn(r,{depth:s,curveSegments:i-e<1?3:24,bevelThickness:.006,bevelSize:.006,bevelSegments:1}),{position:a,uv:c}=o.attributes;for(let h=0;h<a.count;h++)c.setXY(h,.5+.32*a.getX(h)+.56*a.getZ(h),.09+.64*a.getY(h)+.16*a.getZ(h));return o}function bf({add:n,box:t,curve:e},i,s,r,o){let c=s+.111,h=s+.222;for(let u of[-1,1]){let f=c*u,d=(r-.37)/5;t(zc,f,r/2,o/2-.102,.222-.012,r,o-.009);for(let l=0;l<5;l++)t(i,f,.28+d*(.5+l),o/2-.1,.222,d-.006,o);for(let[l,p,S,m]of[[.135,.295,.27,.054],[.282,.28,.037,.02],[r-.091,.266,.053,.024],[r-.045,.304,.06,.065],[r,.319,.034,.08]])t(i,f,l,(o+m)/2-.1,p,S,o+m)}n(zc,vf(s+.011,h-.011,0,Jn,o-.016),0,r,-.1);for(let u=0;u<13;u++){let f=u===6;n(i,vf(s-(f?.03:0),h+(f?.068:0),(u+.047)*Jn/13,(u+.953)*Jn/13,o+(f?.052:0)),0,r,-.1)}for(let u of[s+.024,h-.028]){let f=[];for(let d=0;d<=20;d++)f.push([zs(d*Jn/20)*u,r+ys(d*Jn/20)*u,o-.09]);e(F1,.016,f,40)}}function Mf({add:n,curve:t},e,i,s,r,o,a,c){let h=new ae(o,a,12,10),u=h.attributes.position;for(let d=0;d<u.count;d++)u.setZ(d,.14-.49*(u.getX(d)/o)**2-.18*(u.getY(d)/a)**2);h.computeVertexNormals();let f=(d,l,p)=>[i+d*zs(c)-l*ys(c),s+d*ys(c)+l*zs(c),r+p];t(6702116,.025,[f(0,.1*a,-r-.08),f(-.08,.143*a,.061),f(0,.114*a,.098),f(0,-.24*a,.067)]);for(let d of[-1,1]){let l=new ae(o*.64,a*.66);n(e,l.rotateY(d*1.16).rotateZ(c),...f(d*.121,a*.121,-.048))}n(e,h.rotateZ(c),i,s,r)}function n_({add:n,bead:t},e){let i=new ls(0,1,84,26),{position:s}=i.attributes;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=Math.hypot(o,a),h=Math.atan2(a,o),u=(S,m,x,_)=>Math.exp(-(((Math.abs(o)-S)/x)**2+((a-m)/_)**2)),f=.135+.032*zs(21*h+ys(c*8))*Math.max(0,c*2.3-1.08),d=.224*u(0,.093,.644,.814)-.043*u(.291,.22,.133,.128),l=.096*u(0,-.04,.115,.291),p=.13*u(.174,-.279,.23,.216)+.058*u(0,-.43,.23,.146);s.setXYZ(r,.406*o,1.647+.446*a,Math.min(1,(1-c)*9)*(f+d+l+p))}i.computeVertexNormals(),n(e,i),t(9196584,.021,1.364,.231,.093,.132,.106),t(13208123,.021,1.426,.36,.092,.084,.067),t(3091244,.021,1.44,.436,.071,.068,.035),n(hr,new oe(.065,.012,7,20),.021,1.44,.455)}function i_({model:n,map:t,paint:e,contact:i,own:s},r,o){i(yf,.35,2.2,1.76,0),n(yf,0,.1,"water",f=>{let{turn:d,add:l,box:p,panel:S}=f;bf(f,r,.54,1.76,.292),p(r,0,.88,-.047,1.16,1.76,.106),l(r,vf(0,.553,0,Jn,.101),0,1.76,-.1),n_(f,e(t("fiera",[1106,167,87,97]))),Mf(f,o,-.391,2.239,.163,.701,1.138,.238),Mf(f,o,.475,2.238,.158,.59,.853,-.23),d(r,[[.868,0],[.868,.084],[.81,.122],[.774,.134],[.774,.48],[.797,.501],[.806,.537],[.846,.558],[.856,.64],[.831,.67],[.734,.67],[.709,.646],[.688,.414],[0,.414]],0,0,0,Jn);for(let[x,_,y]of[[.774,.254,.508],[.853,.603,.127],[.867,.046,.092]])p(r,0,_,-.05,x*2,y,.1);for(let x=-4;x<4;x++){let _=(x+.5)*Jn/9;l(zc,new Re(.009,.352,.014).rotateY(_),.774*ys(_),.307,.774*zs(_))}for(let[x,_]of[394,542,693].entries()){let y=(x-1)*Jn/9;l(F1,new Re(.265,.265,.03).rotateY(y),.771*ys(y),.31,.771*zs(y)),S(e(t("stamp",[_,679,135,137])),.787*ys(y),.31,.787*zs(y),.26,.26,y)}});let a=s(new Zn({map:t("fiera",[1043,339,212,17]),color:6274773,emissive:472135,specular:16449535,shininess:24})),c=e(t("fiera",[1145,246,13,89]),7327742),h=s(new Ue({color:14876671}));n(yf,0,.1,"water",({add:f,curve:d,bead:l})=>{let p=new Cn(.71,48,Jn,Jn),S=p.attributes.uv;for(let m=0;m<S.count;m++)S.setY(m,S.getY(m)*1.75);f(a,p.rotateX(-Jn/2),0,.608,0),d(c,.043,[[.021,1.44,.446],[.021,1.4,.488],[.021,1.235,.511],[.021,.954,.552],[.021,.607,.581]]),d(h,.008,[[.037,1.424,.486],[.034,1.406,.523],[.036,1.234,.547],[.024,.954,.589],[.03,.607,.617]]);for(let m=0;m<11;m++){let x=m*2*Jn/11;l(h,.021+ys(x)*.052,.611,zs(x)*.048+.581,.025,.023+m%4*.009,.027)}},!1);let u=[0,1].map(()=>n(yf+.021,.615,.681,"",({add:f})=>{f(h,new oe(1,.041,5,40).rotateX(-Jn/2))},!1)[0]);return f=>{u.forEach((d,l)=>{let p=(f*1.23+.5*l)%1;d.scale.set(.048+p*.248,.09,.038+p*.064),d.position.y=.602+.017*ys(p*Jn)})}}function s_({model:n,map:t,paint:e,contact:i},s,r){i(U1,.225,2.6,.97,0),n(U1,0,.1,"prints",o=>{let{add:a,bead:c,box:h,curve:u,panel:f}=o;bf(o,s,.815,2.264,.26),h(s,0,.045,.139,1.779,.09,.449),h(_f,0,1.156,-.044,1.644,2.224,.117),a(1455933,vf(0,.831,0,Jn,.114),0,2.264,-.1);for(let d of[-1,1]){let l=.396*d,p=.077*d;f(e(t("bottega",[d>0?839:652,398,180,532])),l,1.16,.019,.785,2.15);for(let S of[-.33,.33])h(Nd,l+S,1.155,.047,.093,2.15,.055);for(let S of[.148,.811,2.176]){h(Nd,l,S,.048,.604,.108,.063);for(let m of[-.33,.33])c(hr,l+m,S,.077,.021)}for(let[S,m]of[[.483,.511],[1.499,1.225]])for(let x of[-1,1])h(zc,l+x*.27,S,.033,.014,m,.018),h(zc,l,S+x*m*.5,.033,.548,.014,.018);for(let S of[.37,1.947]){h(_f,d*.668,S,.088,.252,.04,.024);for(let m of[.55,.693,.765])c(hr,d*m,S,.104,.015)}h(9523491,p,1.274,.092,.066,.382,.066);for(let S of[1.137,1.411])c(hr,p,S,.128,.048);u(hr,.024,[[p,1.148,.123],[p,1.164,.198],[p,1.383,.198],[p,1.402,.123]])}h(Nd,0,2.243,.033,1.615,.061,.092);for(let d=1;d<12;d++){let l=d*Jn/12;h(d%2?_f:hr,.438*zs(l),2.264+.438*ys(l),.054,.751,.022,.047,l),c(hr,.601*zs(l),2.264+.601*ys(l),.067,.021)}for(let d of[.186,.585,.766])a(d===.186?hr:_f,new oe(d,.024,6,32,Jn),0,2.264,.071);c(hr,0,2.28,.063,.109,.11,.055),Mf(o,r,.637,3.05,.171,.675,1.024,-.252),Mf(o,r,.445,3.239,.158,.638,.572,-.48)})}function B1(n){let t=n.paint(n.map("stone",[631,4,619,618])),e=n.paint(n.sprigs[1],16777215,!0);return s_(n,t,e),i_(n,t,e)}var ks=1590849,r_=2188892,mo=12416553,Sf=16760136,wf=16769964,go=Math.PI;function O1({model:n,paint:t,map:e,sprigs:i},s){let r=t(i[0],16777215,!0),o=t(i[2],16777215,!0),a=t(i[1],16777215,!0),c=t(e("supper",[693,450,58,30])),h=n(-5.162,-1.6,4,"",f=>{let{curve:d,box:l,bead:p,add:S,turn:m}=f;bf(f,s,1.249,3.24,.254),l(s,0,.035,.14,2.63,.073,.39);for(let x of[-1,1]){let _=x*.574;S(mo,new oe(.153,.026,8,28),_,1.95,.121),p(Sf,_,2.1,.097,.071,.067,.067);let y=x*2.16;l(ks,y,3.43,.061,.144,.77,.094),d(ks,.032,[[y,3.74,.08],[y,3.96,.24],[y,3.911,.51],[y,3.79,.51]]),m(2635312,[[.026,0],[.05,.099],[.211,.262],[.217,.314],[.158,.347]],y,2.742,.502),m(16764276,[[.151,0],[.205,.471],[0,.471]],y,3.056,.502),m(2699832,[[.223,0],[.229,.06],[.157,.099],[.126,.166],[.055,.193],[.045,.237]],y,3.522,.502);for(let v=0;v<6;v++){let w=v*go/3;d(ks,.018,[[y+.149*Math.cos(w),3.045,.502+.149*Math.sin(w)],[y+.201*Math.cos(w),3.543,.502+.201*Math.sin(w)]],2)}for(let v of[3.048,3.535,3.63])p(mo,y,v,.502,v===3.63?.154:.207,.021,v===3.63?.154:.207);l(s,x*3.23,2.302,.104,1.107,.092,.284),S(r,new ae(1.46,1.21).rotateY(-x*.43),x*2.98,4.62,.191)}p(Sf,0,4.477,.288,.114,.17,.112),p(6652973,.085,4.632,.286,.121,.047,.057)});for(let f of h)f.rotation.y=go/2;let u=t(e("shutters",[151,408,91,337]));n(0,0,0,"",({add:f,box:d,panel:l,curve:p,bead:S})=>{function m(x,_,y,v,w){d(s,x,_-.046,.12,y+.21,.132,.414),d(wf,x,_+.017,.136,y+.24,.032,.437);for(let b of[-1,1]){let g=x+y*b*.34;d(s,g,_-.219,.079,.166,.223,.207),d(wf,g,_-.147,.123,.221,.064,.266);let T=y*(w?.189:.474),A=x+b*(y-T)*.5,C=w?-.32*b:0,R=_+v*.5,D=w?.113:.07;f(r_,new Re(T,v,.062).rotateY(C),A,R,D),l(u,A,R,D+.033,T-.06,v-.06,C);for(let F of[-1,1])d(ks,A+F*(T*.5-.017),R,D+.04+F*Math.sin(-C)*T*.49,.038,v,.044),f(ks,new Re(T,.046,.042).rotateY(C),A,R+F*v*.378,D+.052),S(mo,A+b*T*.358,R+F*v*.378,D+.087+Math.abs(Math.sin(C))*T*.358,.031)}if(!w)return;let M=y*.521;d(c,x,_+.158,.273,M,.223,.271);for(let b of[.058,.248])d(mo,x,_+b,.278,M+.039,.031,.31);for(let b of[-1,0,1])f(o,new ae(.591,.55).rotateY(b*.48).rotateX(-.36),x+b*M*.355,_+.36,.39);for(let b of[-1,1])p(ks,.027,[[x+b*M*.435,_+.49,.053],[x+b*M*.435,_+.033,.47],[x+b*M*.435,_-.16,.054]])}m(-3.269,.013,1.73,2.526,!1),m(3.831,.013,2.225,2.443,!0);for(let[x,_,y]of[[-4.42,4.253,1.74],[3.38,4.18,2.46],[5.13,3.421,1.4],[10.79,4.72,1.34],[12.72,4.56,.93],[24.6,5.36,2.067],[28.51,6.66,2.531],[43.92,5.78,2.62],[47.06,5.356,1.675]])f(a,new ae(y,y*.86).rotateY(.164).rotateZ(.11*Math.sin(x)),x,_,.28),f(r,new ae(y*.71,y*.52).rotateY(-.43),x+y*.37,_+.179,.314);for(let[x,_,y]of[[.3,11,-1.6],[15.99,12,0],[32,20,0],[47.5,3,1.6],[59.6,6.7,1.6]])for(let v=0;v<_;v++){let w=Math.min(1,_-v);d(s,x-_*.5+v+w*.5,y+.061,.024,w-.007,.122,.073)}})}function z1({model:n,paint:t,map:e,sprigs:i}){let s=t(e("pavers"),15383216),r=t(i[1],16777215,!0);n(0,0,0,"",({add:o,box:a,bead:c})=>{for(let[h,u,f]of[[.3,4.96,10.9],[7.863,5.49,4.15],[23.711,5.646,3.438],[26.857,7.166,2.774],[35.085,10.65,13.64],[52.44,6.33,20.84]]){let d=Math.ceil(f/3.25),l=f/d;for(let S=0;S<d;S++){let m=h-f*.5+l*(S+.5);for(let x of[-1,1]){a(s,m,u+.325,-2.37+x*1.21,l+.004,.117,2.562,0,x*.259);for(let _=0;_<10;_++){let y=new jt(.05,.071,2.53,8).rotateX(go/2+x*.259);o([12011552,14247224,12078121,14579008][(S+_)%4],y,m-l*.5+_*l*.1,u+.395,-2.37+x*1.212)}}o(12605228,new jt(.148,.148,l+.004,10).rotateZ(go/2),m,u+.711,-2.37)}let p=h-.162*f;a(15116397,p,u+.647,-1.94,.562,1.464,.5),a(wf,p,u+1.299,-1.94,.662,.11,.61);for(let S of[-1,1])a(11361073,p+S*.22,u+1.458,-1.94,.091,.322,.419);a(12475183,p,u+1.66,-1.94,.711,.171,.591),c(13792066,p,u+1.719,-1.94,.304,.095,.217),o(r,new ae(2.54,1.75).rotateY(.21),h+f*.38,u-.403,.364)}},!1)}function k1({model:n,paint:t,sprigs:e}){let i=t(e[1],16777215,!0),s=t(e[3],16777215,!0);n(59.455,1.66,2.78,"",({add:r,box:o,bead:a,curve:c,turn:h})=>{for(let u of[-1,1]){let f=2.785*u;h(ks,[[.156,0],[.164,.105],[.126,.149],[.112,.467],[.134,.52],[.071,.617],[.053,4.054],[.082,4.181],[.16,4.242],[.17,4.334],[.108,4.42]],f,0,0);for(let[d,l]of[[.11,.159],[.482,.124],[.55,.119],[4.161,.107],[4.273,.171]])r(Sf,new oe(l,.021,7,20).rotateX(go/2),f,d,0);for(let d of[0,-2.43])c(ks,.047,[[f,3.322,d],[f-.106*u,3.801,d],[f-.576*u,4.407,d],[f-1.159*u,4.7,d]]),c(mo,.026,[[f,4.19,d],[f-.271*u,4.524,d],[f-.398*u,4.355,d],[f-.217*u,4.24,d],[f-.157*u,4.353,d]]);r(i,new ae(1.84,2.35).rotateY(-u*.513),f,4.113,.172),r(s,new ae(1.14,1.224).rotateY(-u*.211),f-.668*u,4.525,.32);for(let d=0;d<5;d++)a(mo,f,1.058+.587*d,0,.075,.114,.075)}o(ks,0,4.52,0,5.48,.042,.065);for(let u=0;u<11;u++){let f=(u-5)*.497,d=new oe(.197,.018,6,18,go).rotateZ(go);r(ks,d,f,4.516,.01),a(Sf,f,4.31,.018,.031)}for(let u=-6;u<=6;u++){let f=u*.409;o(mo,f,.023,.021,.395,.044,.056),a(wf,f,.017,.051,.026,.024,.016)}})}var Ti=Math.PI,wi=1593667,pa=15181901,Tf=13533491,Gs=16774359,kc=6960672,da=5604139,Gc=16763926,mi=16028247;function o_({map:n,paint:t,model:e,own:i,contact:s}){let r=t(n("fiera",[1110,922,196,31])),o=t(n("fiera",[947,727,94,18])),a=i(new Zn({color:16764740,transparent:!0,opacity:.36,shininess:71,depthWrite:!1})),c=t(n("fiera",[1335,674,45,39])),h=t(n("fiera",[936,825,59,49])),u=t(n("fiera",[1215,834,16,18])),f=t(n("fiera",[1008,664,16,18])),d=20.946,l=.568;s(d,l,2.631,1.438,0),e(d,0,l,"market",({add:p,box:S,turn:m,curve:x,bead:_})=>{let y=new Ve(1,10,7);function v(M,b,g,T,A=.067){p(da,new Ve(1,7,4).scale(A,A*.376,A*.133).rotateZ(T).rotateX(-.686),M,b,g)}function w(M,b,g,T,A,C){S(kc,M,b+.051,g,T-.026,.077,C);for(let R of[-1,1]){for(let D of[-1,1])S(r,M+R*(T/2-.05),b+A/2,g+D*(C/2-.049),.067,A,.065);for(let D=0;D<2;D++){let F=b+A*(.241+D*.483);S(r,M,F,g+R*(C/2-.019),T,A*.431,.041),p(r,new Re(C-.08,A*.43,.042).rotateY(Ti/2),M+R*(T/2-.021),F,g);for(let U of[T/2-.058,.058-T/2])_(kc,M+U,F,g+R*C*.5,.013,.013,.008)}}}for(let M of[-1,1]){w(M*.446,0,-.213,.882,.356,.388),w(M*.446,.353,-.213,.882,.356,.388);let b=M>0?.426:.387;w(M*.438,0,.229,.866,b,.446),S(kc,M*.438,b-.052,.232,.787,.04,.373);for(let g=0;g<3;g++){let T=g===2?3:4;for(let A=0;A<T;A++){let C=M*.438+.187*(A-(T-1)/2)+(g===1?.009:0),R=b+.019+(g===2?.135:g*.014)+Math.sin(4*A+g)*.011,D=[.338,.153,.254][g],F=(M<0?[16089870,16228885,16745753]:[u,15938833,12853005])[(A+g)%3];p(F,y.clone().scale(.097,M>0?.083:.097,.092),C,R,D);for(let U of[-1,1])v(C+U*.029,R+.087,D,.32*U,.041)}}}p(Gs,new jt(.106,.106,.057,20).rotateX(Ti/2),-.551,.454,.423),p(h,new Cn(.096,22),-.551,.454,.454);for(let M of[-1,1]){let b=M*.526;m(o,[[.179,0],[.218,.025],[.259,.152],[.295,.176],[.26,.184],[.236,.161],[.177,.019],[0,.019]],b,.706,-.202);for(let[g,T]of[[.736,.221],[.792,.237],[.871,.282]])p(Tf,new oe(T,.014,5,24).rotateX(Ti/2),b,g,-.202);for(let g=0;g<12;g++){let T=2*Ti*g/12;x(10245406,.008,[[.217,.724],[.24,.811],[.279,.871]].map(([A,C])=>[b+A*Math.sin(T),C,-.202+A*Math.cos(T)]),4)}for(let g=0;g<8;g++){let T=g*Ti/3,A=b+.172*Math.sin(T)*(g<6?1:.424),C=-.202+.172*Math.cos(T)*(g<6?1:.424),R=g<6?.905:1.018;if(M<0)p(g%2?f:Gc,y.clone().scale(.101,.089,.083).rotateZ(.53*g),A,R,C),v(A-.051,R+.096,C,g*.566);else{let D=y.clone(),F=D.attributes.position;for(let U=0;U<F.count;U++){let k=F.getY(U),O=.083*(1-.341*k);F.setXYZ(U,F.getX(U)*O,.091*k+.04*Math.max(0,k)**4,F.getZ(U)*O)}D.computeVertexNormals(),p(g%2?6499168:4596290,D,A,R,C),_(da,A,R+.123,C,.016,.024,.017)}}for(let g=0;g<6;g++)v(M*(.305+.096*g),1.086+.082*Math.sin(g),-.39,.81*g,.14)}p(c,new Cn(.069,18),.52,.946,.068),m(14787348,[[0,.713],[.114,.713],[.134,.751],[.138,.946],[.121,1.041],[.047,1.107],[0,1.11]],0,0,-.154),m(a,[[0,.71],[.121,.71],[.146,.738],[.15,.956],[.14,1.043],[.054,1.127],[.054,1.273],[.072,1.275],[.072,1.304],[0,1.304]],0,0,-.154);for(let[M,b]of[[.733,.131],[1.302,.069]])p(16769418,new oe(b,.008,5,21).rotateX(Ti/2),0,M,-.154);x(Gs,.006,[[-.076,.757,-.032],[-.086,.984,-.046],[-.054,1.091,-.081]]),x(pa,.017,[[.044,1.213,-.154],[.154,1.195,-.154],[.162,1.096,-.154],[.122,1.04,-.154]]),S(da,0,.893,-.013,.014,.133,.012,.251);for(let M of[-1,1])v(.041*M,.929-.021*M,-.005,M*.65,.049);p(r,new jt(.058,.041,.083,11),0,1.318,-.154);for(let M of[-1,1]){x(da,.012,[[M*.719,.727,-.213],[M*.916,.692,.137],[M*.966,.44,.229]]);for(let b=0;b<5;b++)v(M*(.902+.066*Math.sin(2*b)),.696-b*.061,.07+b*.044,M*(b+1)*.793,.103);_(Gc,M*.94,.367,.267,.077,.114,.077);for(let b=0;b<5;b++){let g=b*2*Ti/5;p(Gs,y.clone().scale(.038,.017,.016).rotateZ(g),M*.93+.035*Math.cos(g),.619+.035*Math.sin(g),.23)}_(Tf,M*.93,.619,.238,.025)}S(r,.747,.987,-.132,.033,.421,.023,-.161),S(kc,.777,1.178,-.113,.288,.176,.034,-.047),S(wi,.777,1.178,-.091,.261,.143,.011,-.047),_(pa,.789,1.18,-.072,.054,.053,.012),S(Gs,.789,1.181,-.055,.012,.071,.009)})}function a_({turn:n,curve:t,bead:e,add:i},s){for(let[c,h]of[[.818,0],[-.818,0],[.081,.809]]){let l=function(p,S,m){return[c+p*f-m*d,S,h+p*d+m*f]},u=Math.atan2(h,c),f=Math.cos(u),d=Math.sin(u);n(wi,[[0,.409],[.275,.409],[.278,.449],[0,.449]],c,0,h),n(Tf,[[.253,.449],[.253,.468],[0,.468]],c,0,h);for(let p of[-1,1]){for(let S of[-1,1])t(wi,.017,[l(.202*p,.019,.209*S),l(.154*p,.329,.154*S),l(.137*p,.441,.133*S)]),e(pa,...l(.202*p,.019,.209*S),.027);t(wi,.011,[l(.171*p,.182,.18),l(.171*p,.173,-.18)]),t(wi,.013,[l(.171,.182,.18*p),l(-.171,.182,.18*p)]),t(wi,.021,[l(.146,.414,.157*p),l(.212,.541,.22*p),l(.258,.912,.229*p),l(.277,1.023,.127*p),l(.291,1.054,0)]),t(wi,.013,[l(.241,.458,.11*p),l(.259,.713,.14*p),l(.257,.904,.121*p),l(.262,.889,.045*p),l(.262,.843,.072*p)])}t(wi,.015,[l(.251,.447,0),l(.282,1.039,0)]),e(pa,...l(.29,1.054,0),.018)}n(wi,[[0,.309],[.071,.309],[.071,.364],[.039,.377],[.039,.669],[.141,.72],[0,.72]],0,0,0);for(let c=0;c<4;c++){let h=c*Ti/2+.49;t(wi,.023,[[.316,.042],[.248,.03],[.06,.315],[.102,.569],[.294,.719]].map(([u,f])=>[u*Math.cos(h),f,u*Math.sin(h)])),e(wi,.316*Math.cos(h),.041,.316*Math.sin(h),.041)}n(wi,[[0,.714],[.47,.714],[.474,.739],[0,.739]],0,0,0),n(s,[[0,.739],[.472,.74],[.472,.78],[.462,.792],[0,.792]],0,0,0),i(pa,new oe(.46,.008,5,48).rotateX(Ti/2),0,.79,0);for(let[c,h]of[[-.294,-.096],[.279,.079]])n(Gs,[[0,.793],[.091,.798],[.11,.81],[.095,.817],[0,.802]],c,0,h),n(Gs,[[0,.808],[.044,.808],[.061,.89],[.051,.891],[.04,.823],[0,.823]],c,0,h),e(4201490,c,.881,h,.055,.008,.055),t(Gs,.009,[[c+.048,.86,h],[c+.084,.868,h],[c+.087,.838,h],[c+.054,.827,h]],7);let r=2507896,o=-.091,a=-.056;n(Gs,[[0,.793],[.086,.794],[.098,.831],[.114,.909],[.092,.967],[.082,.999],[.096,1.03],[0,1.03]],o,0,a),t(r,.014,[[o+.084,1.01,a],[o+.14,1.017,a],[o+.154,.96,a],[o+.101,.903,a]]);for(let c of[.826,1.021])i(r,new oe(.093,.009,5,18).rotateX(Ti/2),o,c,a);for(let c=0;c<8;c++){let h=c*Ti/4,u=Math.cos(h),f=Math.sin(h);e(Gc,o+u*.104,.91,a+f*.104,.031,.044,.031);let d=o+.122*u,l=a+.113*f,p=1.105+.022*Math.cos(3*h);t(da,.006,[[o,1.028,a],[o+.061*u,1.084,a+f*.061],[d,p,l]],5);for(let S=0;S<5;S++){let m=S*Ti*2/5;e(Gc,d+.029*Math.sin(m),p+.024*Math.cos(m),l,.021,.02,.013)}e(Tf,d,p,l,.019)}e(da,o,1.082,a,.098,.056,.093);for(let c of[-1,1])e(Gc,o+c*.035,1.141,a,.035,.036,.036)}function c_({add:n,curve:t,bead:e,turn:i},s){let r=s([50,22,697,483]),o=s([608,204,19,23]),a=s([153,210,43,26]),c=s([263,357,38,30]),h=s([332,355,21,28]),u=s([279,472,29,7]),f=s([384,164,18,31]),d=s([319,51,35,12]),l=s([628,94,17,16]),p=s([156,127,27,26]);function S(v,w,M,b,g=r){for(let A of[1,-1]){let C=new ae(1,1,14,b.length-1),{position:R,uv:D}=C.attributes;for(let F=0;F<b.length;F++){let[U,k,O,q]=b[F];for(let at=0;at<=14;at++){let ut=F*15+at,nt=Ti*(at/14-.5),bt=(k+O)/2+A*(O-k)*.5*Math.sin(nt);R.setXYZ(ut,v+(M-bt)*.00308,(461-U)*.00308,w-A*q*.00308*Math.cos(nt));let Dt=(k+O)/2+A*(O-k)*.5*(.14*Math.sin(nt)+.86*nt*2/Ti);D.setXY(ut,Dt/697,1-U/483)}}C.computeVertexNormals(),n(A===1?r:g,C)}}let m=.818,x=-.818;S(m,0,115,[[124,119,121,1],[139,86,154,31],[172,80,166,43],[218,75,194,68],[273,82,194,72],[301,89,173,61],[311,110,164,38]]),S(m,-.023,115,[[76,135,145,6],[82,113,154,27],[96,92,174,42],[116,83,178,45],[123,83,189,45],[131,82,177,43],[144,83,182,41],[162,99,178,33],[176,128,164,21],[187,145,146,1]]),e(p,m+.088,1.015,-.012,.068,.081,.083);for(let v of[-1,1])t(16377284,.009,[[m+.131,.981,v*.05],[m+.159,1.039,v*.023],[m+.124,1.079,v*.042]]);e(16772025,m-.045,.974,-.152,.015),t(a,.073,[[m,.831,-.088],[m-.035,.688,-.177],[m-.185,.589,-.142]]),t(o,.047,[[m-.172,.59,-.149],[m-.247,.559,-.137]]),e(mi,m-.287,.541,-.126,.068,.039,.039);for(let v=0;v<4;v++)e(mi,m-.322,.534-v*.011,-.106-v*.014,.044,.011,.011);e(c,m-.112,.507,0,.278,.116,.19),e(c,m-.276,.407,0,.156,.151,.181),i(c,[[.169,.187],[.177,.199],[.166,.311],[.155,.458],[.089,.494]],m-.271,0,0);for(let v of[-1,1]){e(a,m-.007,.71,v*.124,.111,.131,.048);for(let w=0;w<7;w++)e(12068891,m+.097-.039*w,.55+w*.011,v*.181,.012,.041,.011);t(mi,.051,[[m-.273,.342,.098*v],[m-.258,.137,v*.108],[m-.27,.071,v*.105]]),e(u,m-.318,.049,v*.114,.118,.047,.066),e(kc,m-.26,.024,v*.12,.046,.027,.056),e(pa,m-.37,.084,v*.114,.019,.013,.023)}S(x,0,559,[[123,542,578,22],[147,532,602,36],[165,523,615,57],[197,508,615,61],[234,489,597,71],[278,495,591,65],[308,510,599,54]]),S(x,.018,559,[[78,555,580,25],[91,537,593,36],[108,523,602,43],[116,511,603,42],[122,521,607,41],[136,516,601,39],[149,524,580,36],[159,531,563,29]]);for(let[v,w,M,b]of[[l,.199,.026,0],[wi,.142,.053,.039],[l,.137,.061,.091]])n(v,new jt(w,w,M,25).rotateZ(.422),x-.004-b*.41,1.126+b*.914,.014);e(o,x+.035,.812,-.111,.067,.088,.062),t(o,.066,[[x+.009,.868,-.109],[x+.095,.667,-.146],[x+.193,.694,-.108]]),t(mi,.047,[[x+.184,.699,-.111],[x+.15,.854,-.065],[x+.103,.943,-.04]]),e(o,x+.191,.694,-.109,.066),e(mi,x+.109,.952,-.054,.041,.063,.039);for(let v=0;v<3;v++)e(mi,x+.127-v*.014,.975-v*.011,-.079,.015,.037,.014);for(let v of[-1,1]){t(wi,.019,[[x-.127,.53,v*.091],[x-.159,.775,v*.081],[x-.117,.916,v*.078],[x-.042,.951,v*.081]]),t(h,.105,[[x,.498,v*.088],[x+.267,.487,v*.106],[x+.297,.36,v*.111],[x+.28,.114,v*.111]]),n(8999461,new jt(.111,.116,.039,14),x+.283,.138,v*.111),e(u,x+.335,.056,v*.111,.144,.059,.068),e(3481880,x+.335,.019,v*.111,.139,.017,.068);for(let w=0;w<3;w++)e(11826493,x+.384-w*.021,.108,v*.111,.005,.006,.032)}let _=.081,y=.809;S(_,y,305,[[95,298,311,7],[106,262,340,49],[125,235,360,63],[161,225,369,71],[175,229,367,63],[198,249,337,49]],f),e(f,_,.715,y,.204,.229,.149),t(4860702,.012,[[_+.174,.706,y+.087],[_,.68,y+.157],[_-.174,.706,y+.087]]);for(let v of[-.09,0,.09])e(9917743,_+v,.682,y+.151,.029,.017,.009);S(_,y-.047,305,[[30,296,308,9],[41,273,327,34],[59,256,333,41],[84,253,340,43],[102,267,340,41],[118,280,330,32],[136,292,317,19]],d),e(p,_+.014,1.152,y+.026,.128,.102,.093);for(let v of[-1,1])e(mi,_+.113*v,1.145,y-.014,.027,.044,.021),e(o,_+.162*v,.969,y-.011,.079,.084,.083),e(16309185,_+.126*v,1.181,y-.003,.024,.055,.037);e(d,_+.025,1.275,y-.044,.168,.079,.171),e(d,_+.002,1.259,y-.129,.158,.033,.132);for(let v of[-1,1])t(h,.099,[[_+.104*v,.496,y],[_+.135*v,.494,y-.223],[_+.13*v,.101,y-.311]]),n(8999461,new jt(.101,.104,.044,14),_+.131*v,.137,y-.304),e(u,_+.142*v,.056,y-.36,.071,.057,.132);t(o,.075,[[_+.163,1.019,y-.041],[_+.247,.807,y-.093],[_+.149,.821,y-.224]]),e(o,_+.15,.821,y-.224,.071),t(mi,.04,[[_+.147,.825,y-.219],[_+.061,.858,y-.291]]),e(mi,_+.057,.854,y-.303,.048,.053,.044);for(let v=0;v<4;v++)e(mi,_+.043,.879-.014*v,y-.349,.042,.012,.013);i(Gs,[[0,.817],[.048,.817],[.068,.903],[.057,.906],[.048,.829],[0,.828]],_-.017,0,y-.322),e(4201490,_-.017,.898,y-.322,.055,.008,.055),t(Gs,.009,[[_+.033,.884,y-.322],[_+.071,.895,y-.322],[_+.079,.849,y-.322],[_+.035,.838,y-.322]],7),t(o,.072,[[_-.149,1.013,y],[_-.226,.943,y-.011],[_-.318,.967,y-.057]]),e(o,_-.302,.966,y-.058,.071),t(mi,.047,[[_-.301,.957,y-.053],[_-.33,1.099,y-.08]]),e(mi,_-.336,1.113,y-.081,.055,.073,.033);for(let v=0;v<4;v++){let w=v*.02,M=[_-.319-w*1.37,1.237-.013*Math.abs(v-1),y-.076];t(mi,.012,[[_-.306-w,1.151,y-.081],M],3),e(mi,...M,.012)}t(mi,.016,[[_-.298,1.118,y-.087],[_-.272,1.188,y-.091]],4)}function G1(n){o_(n);let{paint:t,map:e,model:i,contact:s}=n,r=t(e("stone",[631,4,619,618]),16769212),o=23.813,a=6.361;s(o,a,3.123,2.179,0);let c=i(o,0,a,"cafe",h=>{a_(h,r),c_(h,u=>t(e("fiera",u)))});for(let h of c)h.userData.figure=!0,h.material.vertexColors&&(h.material=n.own(h.material.clone()))}var ti=Math.PI,fr=16768940,l_=15248485,xo=11487524,h_=14127139,f_=2311239;function ts(n,t,e,i,s){let r=new ae(n,t,6,5),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a)/n,h=o.getY(a)/t;o.setZ(a,e*(1-4*c*c-2*h*h))}return r.computeVertexNormals(),r.rotateX(s).rotateY(i)}function V1({model:n,paint:t,contact:e,map:i,part:s,intact:r,sprigs:o}){let a=[t(i("lemon",[701,367,133,117])),t(i("lemon",[1191,308,185,150]))],c=[2,0,3].map(l=>t(o[l],16777215,!0)),h=t(i("orchard",[297,348,61,93])),u=new Map;function f(l,p,S,m=1,x=1.86){let _=m===1,y=m===2,v=x/(_?2.08:.894),w=e(l,p,v*1.54,v*1.24,S),M,b=m;if(u.has(b)){M=[];for(let{geometry:g,material:T}of u.get(b)){let A=s(g,T,l,S,p,v,v,v);A.castShadow=A.receiveShadow=!0,A.rotation.y=l*2.276,M.push(A)}}else{M=n(l,S,p,"",({turn:g,curve:T,bead:A,add:C})=>{g(a[+y],[[.149,0],[.19,.02],[.19,.067],[.274,.18],[.292,.29],[.262,.385],[.214,.43],[.231,.47],[.233,.49],[.199,.49],[.19,.444]],0,0,0),g(y?2642834:xo,[[.232,.458],[.236,.478],[.233,.498],[.185,.498],[.184,.445]],0,0,0),g(5846305,[[.195,.448],[0,.448]],0,0,0),g(y?h_:15899221,[[.236,.479],[.236,.487]],0,0,0);for(let[R,D]of[[.193,.059],[.269,.381],[.218,.426]])C(y?1398147:12148528,new oe(R,.009,5,28).rotateX(ti/2),0,D,0);if(_){T(h,.052,[[0,.43,0],[.035,.76,.007],[-.015,.96,.02],[.072,1.37,.02]]);for(let R=0;R<5;R++){let D=2*ti*R/5,F=Math.sin(D),U=Math.cos(D);T(h,.027,[[0,.85+R*.043,.01],[F*.21,1.13,U*.21],[F*.44,1.46,U*.44]]),C(c[1],ts(1.15,.94,.215,D,-.14),F*.29,1.54+.047*Math.cos(R*3),U*.29);let k=F*.548,O=U*.548,q=1.377+.09*Math.sin(7*R);A(16163593,k,q,O,.078,.109,.078),A(16762904,k,q-.109,O,.018),C(c[1],ts(.38,.215,.075,D,-.43),F*.112,.51,U*.112)}C(c[1],ts(1.37,.98,.216,0,-1.24),0,1.823,0)}else{for(let R=0;R<4;R++){let D=ti*R/2+.317;C(c[m],ts(.86,.434,.167,D,-.17),.138*Math.sin(D),.612+.035*(R%2),.138*Math.cos(D))}C(c[m],ts(.74,.52,.15,.13,-1.19),0,.704,0)}}),u.set(b,M.map(g=>({geometry:g.geometry,material:g.material})));for(let g of M)g.scale.setScalar(v),g.rotation.y=l*2.276}r(M,l,S+x,p,v*(_?.79:.51),w)}function d(l,p,S,m,x=4){let _=t(x===3?o[3]:x===4?o[1]:bushes[x],16777215,!0),y=S<1;n(l,p,S,"",({add:v})=>{let w=y?.18:.081;v(_,ts(m,m,w,y?0:ti,.023),0,.5*m,0),v(_,ts(.67*m,.83*m,w*.614,y?.24:ti/2,-.083),.097*m,.553*m,y?.126:.036)})}return{pot:f,vine:d}}function H1({model:n,paint:t,map:e,sprigs:i},s){let r=t(e("stone",[4,632,618,618]),16112311),o=t(e("stone",[700,58,449,135])),a=t(e("stone",[0,0,626,626]),13934456),c=t(i[1],16777215,!0),h=e("cypress-near"),u=[16777215,14084568,12902111].map(l=>t(h,l,!0)),f=[[103,292,295,559],[545,212,429,630],[1060,323,377,528]].map(l=>t(e("shutters",l))),d=[16770442,16769228,16037270,16764558].map(l=>t(e("stone",[5,637,511,531]),l));n(0,0,0,"",({box:l,add:p,bead:S,panel:m,curve:x})=>{function _(y,v,w,M,b,g){let T=v-y,A=Math.ceil(T/3.8);for(let C=0;C<A;C++){let R=y+T*(C+.5)/A;l(r,R,(M+b)/2,w-g/2,T/A,M-b,g),l(o,R,M-.048,w-g/2,T/A,.104,g+.036)}}_(-5.22,5.81,-.052,4.86,-1.65,4.7),_(5.81,10,-.052,5.39,-1.65,4.7),_(10,19.45,-.052,s-.04,-.08,6.89),_(19.45,22,-.052,s-.04,-.08,5.31),_(22,25.46,-.054,5.55,-.06,4.73),_(25.46,28.28,-.054,7.07,-.06,5.34),_(28.28,42,-.054,10.53,-.06,5.36),_(42,63,-.055,6.21,-9.3,4.75);for(let[y,v,w]of[[-6,6,-1.6],[10,42,0],[46,48.98,1.6],[56.22,63,1.6]])_(y,v,7.99,w-.05,-11,8);for(let[y,v]of[[8,-1.61],[44,-.01]])l(r,y,v-5.5,3.9,4,11,8);l(r,-6.09,.8,3.97,1.85,5.14,8.12);for(let y of[-5.22,-6.65])l(fr,y,3.401,4.01,.342,.189,8.39),l(xo,y,3.509,4.01,.416,.105,8.45);for(let y=0;y<31;y++){let v=new jt(.153,.153,2.2,10,1,!0).rotateZ(ti/2);p([10894117,11947561,13722673][y%3],v,-6.04,3.58,-.064+.273*y)}for(let y of[.11,7.9]){for(let v=0;v<10;v++)l(o,-5.099,-1.368+.494*v,y,.22,.485,.303);l(fr,-5.045,3.19,y,.39,.22,.41),S(l_,-5.05,3.51,y,.177),p(c,ts(1.72,2.11,.29,ti/2,0),-4.876,2.52,y)}for(let y=0;y<7;y++)p(c,ts(1.67,1.194,.172,ti/2,.09),-4.993,3.206+.19*Math.cos(y),1+y);for(let[y,v,w]of[[-5.22,5.8,4.89],[5.8,10,5.43],[22,25.46,5.6],[25.46,28.28,7.1],[28.28,42,10.57],[42,63,6.25]]){l(fr,(y+v)/2,w,.041,v-y,.086,.357),l(xo,(y+v)/2,w+.077,.047,v-y,.065,.36);for(let M=y+.13;M<v;M+=.279)p([12077355,14054722,12145958][Math.floor(17*M+100)%3],new jt(.135,.139,.48,8).rotateX(ti/2),M,w+.131,.017)}for(let[y,v,w,M]of[[25.45,7.08,5.34,2],[28.27,10.54,5.36,3]]){l(o,y-.046,v-.124,-w/2,.224,.215,w+.19),l(xo,y-.1,v+.014,-w/2,.225,.087,w+.28);for(let b=0;b<M;b++){let g=-1.13-b*1.54,T=v-1.64;m(f[(b+M)%3],y-.069,T+.52,g,.8,1.14,-ti/2),l(fr,y-.118,T-.057,g,.266,.102,.932),l(f_,y-.171,T+.018,g,.208,.132,.757),p(c,ts(.912,.661,.059,-ti/2,-.057),y-.25,T-.059,g)}x(10575411,.036,[[y-.2,v,-.45],[y-.11,v-.36,-.45],[y-.11,4.9,-.45]]);for(let b=0;b<4;b++)p(c,ts(1.31,1.071,.108,-ti/2,.01),y-.18,v-.342+.15*Math.sin(b),-.375-1.08*b);l(o,y+.792,v+.242,-1.723,.48,.744,.418),l(xo,y+.792,v+.65,-1.723,.644,.115,.533)}for(let y=0;y<11;y++){let v=64-7.37*y,w=14.6+2.09*Math.sin(v),M=-4.91+1.26*Math.cos(2*v),b=1.91+.22*Math.sin(y),g=d[y%4],T=-8.39+.22*Math.sin(y);l(g,v,(M-.12+T)/2,w,b*2,M-.12-T,3.66),l(r,v+.7,T-.81,w,b*2+2.31,1.66,4.42),l(fr,v+.7,T-.02,w,b*2+2.46,.115,4.49);for(let A=0;A<14;A++){let C=2*ti*A/14,R=new ja(1);R.scale(.97,.45+.25*Math.sin(3.7*A),.821).rotateY(A+y),p([14588261,15844254,12222555,15183996][(y+A)%4],R,v+.73+3.11*Math.cos(C),-8.86+.122*Math.cos(A),w+2.25*Math.sin(C))}for(let A of[-1,1])l(a,v+A*b*.519,M+.077,w,b*1.11,.166,4,-A*.365),l(fr,v+A*b*.519,M-.035,w-1.979,b*1.11,.121,.142,-A*.365);l(xo,v,M+.504,w,.162,.129,4.07),l(fr,v,M-.283,w,b*2+.16,.145,3.8),l(g,v+.91,M+.521,w+.61,.488,1.29,.477),l(xo,v+.91,M+1.194,w+.61,.643,.133,.617);for(let A=0;A<3;A++){let C=M-1.337-A*2.055,R=y%2?3:2;if(C-.82<T)break;for(let D=0;D<R;D++){let F=v+(D-(R-1)/2)*(R===3?1.194:1.714);m(f[(D+y+A)%3],F,C,w-1.837,.944,1.434,ti),l(fr,F,C-.771,w-1.889,1.045,.115,.259),(D+y+A)%3===1&&p(c,ts(1.187,.738,.091,ti,0),F,C-.765,w-2.033)}for(let D of[-1,1])m(f[(y+A)%3],v+D*(b+.017),C,w,1.036,1.434,D*ti/2),l(fr,v+D*b,C-.768,w,.397,.134,1.126)}for(let A=0;A<3;A++){let C=v+b+.427*A+.49,R=M+1.53+.778*Math.sin(y+A*3),D=w-.96+.731*A,F=R-1.9-T;l(6507308,C,T+F/2,D,.132,F,.137);let U=Math.min(2.12,(R-T)*.47);for(let k of[0,ti/2]){let O=new ae(U,U*2).rotateY(k);p(u[(y+A)%u.length],O,C,R-U,D)}}}},!1)}var yo=2178112,Ud=7552810,ma=13333794,Vc=16764519,Hc=Math.PI;function Fd({model:n},t,e,i,s){n(t,e,0,s,({box:o,add:a,bead:c})=>{o(Ud,0,0,.066,.349,.467,.145),o(yo,0,0,.14,.284,.395,.047);for(let h of[-1,1])for(let u of[-1,1])c(Vc,.102*h,.158*u,.162,.019);a(ma,new jt(.111,.111,i-.107,24).rotateX(Hc/2),0,0,(i+.153)/2);for(let h=0;h<6;h++)a(10774325,new oe(.122,.021,6,18),0,0,.187+h*.038)});let r=n(t,e,i,s,({box:o,add:a,bead:c})=>{for(let[h,u]of[[.293,.039],[.224,.015]])a(ma,new oe(h,u,8,36));a(Vc,new oe(.298,.01,6,36),0,0,.035);for(let h=0;h<8;h++){let u=h*Hc/4,f=Math.cos(u),d=Math.sin(u);o(ma,f*.165,d*.165,0,.301,.037,.053,u),c(Vc,f*.292,d*.292,0,.041)}c(yo,0,0,0,.086),c(Vc,0,0,.068,.052),a(yo,new jt(.023,.023,.18,10).rotateX(Hc/2),.29,0,.103),a(Ud,new jt(.042,.039,.133,12).rotateX(Hc/2),.29,0,.161),c(ma,.29,0,.23,.043,.043,.02)});return o=>{for(let a of r)a.rotation.z=o}}function W1({model:n}){n(0,0,0,"",({curve:t,box:e,bead:i,add:s})=>{e(yo,54.743,6.079,1.92,12.592,.078,.094);for(let r of[48.6,53.8,56.2,58.6,61])e(yo,r,6.079,.957,.065,.086,1.929),s(ma,new oe(.085,.023,6,20),r,6.018,1.92),i(Vc,r,6.017,1.92,.031);t(Ud,.013,[[48.6,2.25,.318],[48.6,5.974,.319],[48.6,6.105,1.89],[53.8,6.086,1.929]]);for(let r of[42.67,51.98,62.118])e(yo,r,6.146,1.7,.066,.072,3.44),i(ma,r,6.158,3.43,.084);for(let[r,o]of[[42.67,51.98],[51.98,62.118]]){let a=c=>[r+c*(o-r),6.144-2.52*c*(1-c),3.43];t(yo,.017,[0,.25,.5,.75,1].map(a),24);for(let c=1;c<15;c++){let[h,u,f]=a(c/15);s([11217204,16757538,1811366][c%3],new si(.225,.449,3).rotateZ(Hc).scale(1,1,.147),h,u-.207,f)}}})}function X1({group:n,own:t,map:e,contact:i,touch:s},r,o,a){let c=new $e;c.position.set(r,o,a),n.add(c),i(r,a,2.06,1.46,o);let h=e("supper",[693,450,58,30]),u=e("supper",[506,498,111,23]),f=new Map;function d(gt,K=null){return f.has(gt)||f.set(gt,t(new Di({color:gt,map:K}))),f.get(gt)}let l=d(16764575,h),p=d(16772260,u),S=d(15244368),m=d(16775145),x=d(16771785),_=d(2840454),y=t(new Zn({color:13167615,transparent:!0,opacity:.49,depthWrite:!1,shininess:89,side:we})),v=t(new Ue({color:16775639}));function w(gt,K,Ct=0,z=0,j=0){let yt=new Ke(t(gt),K);return yt.position.set(Ct,z,j),yt.castShadow=K!==y&&K!==v,yt.receiveShadow=!0,yt.userData.id="table",s.push(yt),c.add(yt),yt}function M(gt,K,Ct=0,z=0,j=0){return w(new Un(K.map(([yt,kt])=>new Et(yt,kt)),32),gt,Ct,z,j)}function b(gt,K,Ct){let z=new ri(Ct.map(j=>new V(...j)));return w(new oi(z,10,K,7),gt)}function g(gt,K,Ct,z,j,yt){w(new oe(K,Ct,5,32),gt,z,j,yt).rotation.x=Math.PI/2}M(l,[[.09,.04],[.09,.16],[.07,.21],[.11,.32],[.06,.49],[.09,.55],[.07,.59],[.1,.62],[.08,.72],[.23,.77],[.595,.77],[.626,.79],[.626,.84],[.6,.855],[0,.855]]),g(S,.62,.009,0,.845,0);for(let gt=0;gt<4;gt++){let K=Math.PI*(.25+gt/2);b(l,.043,[[0,.16,0],[.18*Math.sin(K),.13,.18*Math.cos(K)],[.346*Math.sin(K),.04,.346*Math.cos(K)]])}let T=w(new jt(.635,.64,.018,80),x,0,.858,0),A=e("supper",[1335,427,145,125]);A.wrapS=vi;let C=t(new Di({map:A,side:we})),R=new ae(1,1,192,8),{position:D,uv:F}=R.attributes;for(let gt=0;gt<D.count;gt++){let K=F.getX(gt),Ct=1-F.getY(gt),z=K*Math.PI*2,j=Math.cos(z*8),yt=.632+Ct*(.092+.024*Math.cos(z*24)+.018*j);D.setXYZ(gt,yt*Math.sin(z),.866-Ct*(.346+.05*j),yt*Math.cos(z)),F.setXY(gt,K*8+.5,1-Ct*(.846+.112*j))}R.computeVertexNormals();let U=w(R,C),k=[];for(let gt of[-1,1]){let K=gt*.891;i(r+K,a,.92,.89,o);let Ct=w(new jt(.26,.249,.068,24),p,K,.47,0);Ct.scale.z=1.03,g(l,.25,.024,K,.429,0);for(let kt of[-1,1]){for(let te of[-1,1]){let Wt=K+te*gt*.165,ht=[[Wt+gt*te*.038,.014,.192*kt],[Wt,.29,.168*kt],[Wt,.478,.168*kt]];te===1&&ht.push([Wt+.047*gt,.89,.204*kt],[Wt+.09*gt,1.18,.22*kt]),b(l,.026,ht)}b(l,.015,[[K+gt*.164,.208,kt*.17],[K-gt*.164,.208,kt*.17]])}for(let kt of[.806,.94,1.109]){let te=K+gt*(.17+(kt-.45)*.119);b(l,kt>1?.049:.029,[[te,kt,-.2],[te+.025*gt,kt+.034,0],[te,kt,.2]])}let z=c.children.length;M(m,[[0,0],[.112,0],[.17,.029],[.165,.04],[.127,.022],[0,.022]],gt*.403,.869),g(S,.147,.005,gt*.403,.904,0);let j=gt*.255,yt=gt*.227;M(y,[[0,0],[.061,0],[.058,.011],[.011,.023],[.009,.112],[.057,.129],[.078,.192],[.067,.265]],j,.869,yt),g(v,.067,.005,j,1.134,yt),g(m,.055,.006,j,.877,yt),w(new jt(.006,.008,.106,7),v,j,.937,yt),k.push(...c.children.slice(z))}let O=M(m,[[0,0],[.112,0],[.17,.029],[.165,.04],[.127,.022],[0,.022]],0,.869,.407),q=w(new oe(.14,.006,5,32),_,0,.904,.407);q.rotation.x=Math.PI/2,M(x,[[.074,.869],[.106,.926],[.112,.981],[.065,1.058],[.084,1.107],[0,1.107]]);for(let gt of[.908,1.066,1.093])g(_,gt<1?.099:.076,.009,0,gt,0);b(S,.014,[[.078,1.06,0],[.16,1.068,0],[.162,.988,0],[.097,.947,0]]);let at=e("supper",[663,215,133,101]),ut=t(new Ue({map:at,alphaTest:.46,side:we}));for(let gt of[0,Math.PI/2]){let K=w(new ae(.415,.315),ut,0,1.233,0);K.rotation.y=gt}let nt=t(new Zn({color:8624550,shininess:70,specular:16777215})),bt=w(new Ve(1,20,10),nt,.35,.916,-.011);bt.scale.set(.055,.013,.036);let Dt=w(new oe(.04,.006,6,20),v,.35,.923,-.011);Dt.rotation.x=Math.PI/2,Dt.scale.x=1.31,Dt.scale.y=.86;let ne=b(nt,.011,[[.392,.912,-.011],[.463,.919,-.011],[.523,.923,-.011]]);return(gt,K,Ct)=>{for(let z of k)z.visible=Ct!==!1;O.visible=q.visible=!!Ct,T.visible=U.visible=gt,bt.visible=Dt.visible=ne.visible=K}}function Y1({part:n,own:t,map:e,contact:i,touch:s}){let r=t(new Zn({vertexColors:!0,specular:2628112,shininess:26})),o=new Map;function a(u,f=16777215,d=!1){let l=u.uuid+":"+f+":"+d;return o.has(l)||o.set(l,t(new Di({map:u,color:f,side:d?we:Ri,alphaTest:d?.46:0}))),o.get(l)}function c(u,f,d,l,p,S=!0){let m=new Map;function x(g,T,A=0,C=0,R=0){let D=T.index?T.toNonIndexed():T;if(D.translate(A,C,R),typeof g=="number"){let F=new re(g),U=D.attributes.position.count,k=new An(new Float32Array(U*3),3);for(let O=0;O<U;O++)k.setXYZ(O,F.r,F.g,F.b);D.setAttribute("color",k),g=r}return m.has(g)||m.set(g,[]),m.get(g).push(D),D}function _(g,T,A,C,R,D,F,U=0,k=0){return x(g,new Re(R,D,F).rotateZ(U).rotateX(k),T,A,C)}function y(g,T,A,C,R,D,F=0){return x(g,new ae(R,D).rotateY(F),T,A,C)}function v(g,T,A,C,R,D=R,F=R){return x(g,new Ve(1,12,8).scale(R,D,F),T,A,C)}function w(g,T,A,C=14){let R=new ri(A.map(D=>new V(...D)));return x(g,new oi(R,C,T,7))}function M(g,T,A,C,R,D=Math.PI*2){let F=T.map(([U,k])=>new Et(U,k));return x(g,new Un(F,32,-D/2,D),A,C,R)}p({add:x,box:_,panel:y,bead:v,curve:w,turn:M});let b=[];for(let[g,T]of m){let A=n(fi(T),g,u,f,d,1,1);A.castShadow=S&&!g.transparent,A.receiveShadow=!g.transparent,l&&(A.userData.id=l,s.push(A)),b.push(A)}return b}function h(u,f,d,l,p,S){for(let m of u)m.material=t(m.material.clone()),m.userData.cut=m.material.alphaTest,m.userData.figure=!0;u[0].userData.whole={parts:u,cx:f,cy:d,cz:l,radius:p,shade:S}}return{model:c,paint:a,map:e,contact:i,own:t,part:n,intact:h}}function q1(n,t){let e=new Set;n.traverse(({material:i})=>{if(!i||i.map||e.has(i)||!(i.isMeshLambertMaterial||i.isMeshPhongMaterial))return;e.add(i);let s=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+"-gouache",i.onBeforeCompile=function(o,a){s.call(this,o,a),o.uniforms.pigment={value:t},o.vertexShader=`varying vec2 strokeUV;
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
      `)}})}function Z1({own:n,part:t,model:e},i){let s=77;function r(){return(s=s*16807%2147483647)/2147483647}let o=document.createElement("canvas");o.width=o.height=768;let a=o.getContext("2d");a.fillStyle="#fff";for(let u=0;u<135;u++){let f=r()*6.28,d=Math.sqrt(r())*303,l=384+d*Math.cos(f),p=384+d*Math.sin(f);for(let S=0;S<36;S++){let m=r()*6.28,x=r()*75;a.globalAlpha=.36+.57*r(),a.beginPath(),a.ellipse(l+Math.cos(m)*x,p+Math.sin(m)*x,6+r()*16,3+r()*7,m,0,6.29),a.fill()}}let c=n(new Ue({map:n(new Dn(o)),transparent:!0,opacity:.43,color:2170189,depthWrite:!1})),h=n(new ae().rotateX(-Math.PI/2));for(let[u,f,d,l,p]of i){let S=t(h,c,u,f+.008,d,l,1,p);S.rotation.y=r()*.48-.24,S.userData.figure=!0}return e(0,0,0,"",({add:u})=>{for(let[f,d,l,p,S]of i){let m=f,x=l;for(let _=0;_<90;_++){_%6===0&&(m=f+p*(r()-.48),x=l+S*(r()-.5));let y=.12+.073*(_%6),v=m+y*(r()-.5)*2.5,w=x+y*(r()-.5)*1.4;if(w>7.67||w<.08||v<-5||v>62.73||v>5.94&&v<10.03||v>41.95&&v<46.09||v>48.96&&v<56.28)continue;let M=new Cn(1,7).rotateX(-Math.PI/2);M.attributes.position.setY(0,-.008),M.scale(.025+.022*r(),1,.033+.028*r()).rotateZ(.19*r()).rotateY(r()*6.28),u([16453493,14551617,16724358,16750530,13041757,16759589,16773075][Math.floor(r()*7)],M,v,d+.014,w)}}},!1),u=>{c.opacity=.44-.32*u}}var J1={rehearsal:{bars:[[.34,.6],[4.04,.6],[8.64,.57],[12.09,.57],[16.39,.63],[20.09,.63]],strums:[.34,1.258,2.14,3.034,4.04,4.958,5.84,6.734,8.64,9.512,10.35,11.199,12.09,12.962,13.8,14.649,20.09,21.054,21.98,22.919],clarinet:[[.34,.522,69],[.94,.522,67],[1.54,.522,70],[2.14,.912,65],[12.09,.248,67],[12.375,.496,70],[12.945,.496,67],[13.515,1.083,65],[16.39,.134,69],[16.544,.414,70],[17.02,.822,77],[17.965,.274,76],[18.28,.548,74],[18.91,.274,69],[19.225,.239,70]],keys:[[.94,.312,58],[1.54,.312,58],[2.74,.312,58],[4.04,.134,64],[4.194,.388,65],[4.64,.522,67],[5.24,.522,72],[5.84,.522,70],[6.44,.456,67],[12.66,.296,67],[13.23,.296,67],[14.37,.296,67],[20.09,.548,67],[20.72,.822,72],[21.665,.274,70],[21.98,.548,69],[22.61,.479,67]]},concert:{bars:[[.34,.524],[2.96,.5246],[5.583,.5228],[8.197,.5259],[10.826,.5215],[13.434,.5271],[16.069,.5203],[18.671,.5283],[21.312,.5191],[23.908,.5295],[26.555,.5179],[29.145,.5306],[32.658,.5168],[35.242,.5317],[37.901,.57],[40.751,.75]],strums:[.34,1.142,1.912,2.693,2.96,3.763,4.534,5.316,5.583,6.383,7.151,7.93,8.197,9.001,9.774,10.558,10.826,11.624,12.391,13.168,13.434,14.24,15.015,15.8,16.069,16.865,17.63,18.405,18.671,19.479,20.256,21.043,21.312,22.107,22.87,23.643,23.908,24.718,25.496,26.285,26.555,27.348,28.109,28.881,29.145,29.957,30.737,31.527,32.658,33.449,34.209,34.979,35.242,36.056,36.837,37.63,37.901,38.773,39.611,40.46,40.751],clarinet:[[.34,.134,64],[.494,.322,65],[.864,.684,72],[1.65,.228,70],[1.912,.456,69],[2.436,.398,65],[2.96,.685,67],[3.747,.228,68],[4.009,.456,72],[4.534,.797,65],[5.583,.134,64],[5.737,.321,65],[6.106,.455,72],[6.629,.455,71],[7.151,.455,69],[7.674,.227,64],[7.936,.199,65],[10.826,.134,69],[10.98,.32,70],[11.348,.681,77],[12.13,.227,76],[12.391,.454,74],[12.912,.227,69],[13.173,.198,70],[13.434,.459,67],[13.961,.688,72],[14.752,.229,70],[15.015,.459,69],[15.542,.401,67],[21.312,.903,69],[22.35,.452,67],[22.87,.789,64],[23.908,.134,72],[24.062,.327,71],[24.437,.691,64],[25.232,.23,62],[25.496,.461,63],[26.026,.402,67],[29.145,.134,64],[29.299,.328,65],[29.676,.462,67],[30.206,.462,72],[30.737,.462,70],[31.267,.403,67],[32.658,.134,64],[32.812,.316,65],[33.175,.674,72],[33.95,.674,69],[34.725,.393,65],[37.901,.134,64],[38.055,.362,65],[38.471,.744,72],[39.326,.248,70],[39.611,.248,69],[39.896,.65,67],[40.751,1.89,69]],keys:[[.864,.272,62],[1.388,.272,62],[2.436,.272,62],[3.485,.273,60],[4.009,.273,60],[5.058,.273,60],[6.106,.272,60],[6.629,.272,60],[7.674,.272,60],[8.197,.686,69],[8.986,.229,70],[9.249,.458,69],[9.774,.458,66],[10.3,.229,63],[10.563,.2,62],[11.348,.271,58],[11.869,.271,58],[12.912,.271,58],[13.961,.274,64],[14.488,.274,64],[15.542,.274,64],[16.069,.134,64],[16.223,.319,65],[16.59,.679,72],[17.37,.226,69],[17.63,.453,74],[18.15,.395,72],[18.671,.23,67],[18.935,.46,70],[19.463,.46,67],[19.992,1.004,65],[21.831,.27,60],[22.35,.27,60],[23.389,.27,60],[24.437,.275,60],[24.967,.275,60],[26.026,.275,60],[26.555,.451,69],[27.073,.451,67],[27.591,.451,70],[28.109,.787,65],[29.676,.276,61],[30.206,.276,61],[31.267,.276,61],[33.175,.269,62],[33.692,.269,62],[34.725,.269,62],[35.242,.463,74],[35.774,.463,71],[36.306,.463,72],[36.837,.463,67],[37.369,.404,65],[38.471,.296,62],[39.041,.296,62],[40.181,.296,62],[40.751,2.1,57]]}};var Af=2*Math.PI,Hr=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Ef=(n,t,e)=>Hr(1+n/t)*Hr(1-n/e);function d_(n,t,e){let i=J1[n?.name],s=n?.time,r=i?.bars.findLast(([u])=>s>=u-.15),o=r?(s-r[0])/r[1]:0,a=r?Hr(1+o*3)*Hr((5.25-o)*2):0,c=Math.sin(t*2.18+e*2.3)*.014+a*Math.sin(o*Af/5+e*.75)*.036,h=(1-Math.cos(o*Af-e*.47))*a;return{sway:c,nod:h,sec:s,track:i,beat:o,energy:a}}function p_(n){return(t,e,i,s,r,o)=>{let a=document.createElement("canvas");a.width=i,a.height=s;let c=a.getContext("2d");return c.translate(-t,-e),c.save(),r&&c.clip(new Path2D(r),"evenodd"),c.drawImage(n,t,e,i,s,t,e,i,s),c.restore(),o?.(c),h=>h.drawImage(a,t,e)}}function ur(n,t,e,i){n.translate(t,e),n.rotate(i),n.translate(-t,-e)}function Wc(n,t,e){n.fillStyle=e,n.fill(new Path2D(t))}function m_(n,t){let e=n(176,395,310,337,"M176 395H444L450 461H486V654L323 679L298 732H176Z"),i=n(314,642,161,90,"M321 662Q386 671 417 647H475V732H321Z"),s="M374 168L384 161L407 174L500 180L612 330V395H511L490 305Q480 341 451 329L444 320Q397 363 342 365L321 372Q307 328 346 291L371 297Q424 290 433 272L442 252L453 245Z",r=n(160,32,445,410,"M160 32H610V450H160Z"+s,a=>{a.clip(new Path2D(s)),a.drawImage(t,275,299,48,69,307,288,74,86),a.drawImage(t,382,250,31,43,367,280,72,74),a.drawImage(t,375,237,38,71,397,239,65,78),a.drawImage(t,453,286,24,30,449,248,39,83)}),o=n(315,150,290,248,s);return(a,c,{sway:h,nod:u,sec:f,track:d})=>{a.save(),ur(a,331,685,-.053*u),i(a),a.restore(),e(a),a.translate(0,2+u*3.3),ur(a,348,415,h+.008*u),r(a);let l=0,p=0;if(d)for(let[S,m,x]of d.clarinet){let _=f-S;_<-.25||_>m+.32||(l=Math.max(l,Hr(1+_/.21)*Hr(1+(m-_)/.28)*(.066+(x-64)*.004)),p+=Ef(_,.07,.16))}ur(a,380,168,.04-l-.026*Math.sin(c*2.61)-.026*p),o(a)}}function g_(n){let t=n(800,402,441,330,"M800 473L984 408L1149 402L1241 491V732H800Z"),e=n(825,4,280,210,"M825 4H1105V173L1039 181L998 179L971 192L926 200L921 181L825 163Z"),i="M916 294Q918 288 925 287L928 277Q937 278 941 266L956 263L964 258Q1021 281 1048 282Q1069 282 1080 288L1079 293Q1099 305 1085 316Q1086 323 1077 326L1071 331Q1065 340 1054 336L1025 315Q949 327 916 304Z",s=n(786,6,537,524,"M786 148L929 172L957 184L992 166L1020 153L1105 165L1140 95H1323V474L1151 419Q1085 459 1001 426L939 528L819 478H786Z"+i,o=>{o.clip(new Path2D("M915 295Q926 247 964 256Q1014 278 1044 279Q1065 279 1083 288Q1107 316 1060 343L1024 319Q933 335 915 302Z")),o.fillStyle="#b45d2b",o.fillRect(914,240,209,119);let a=o.createLinearGradient(955,255,947,293);a.addColorStop(0,"#9b411b"),a.addColorStop(1,"#ffc586"),o.fillStyle=a,o.fillRect(913,253,112,72),Wc(o,"M949 287L983 264L990 340L948 340Z","#6a3216");let c=o.createLinearGradient(986,264,1017,334);c.addColorStop(0,"#f4ae48"),c.addColorStop(.64,"#cd7622"),c.addColorStop(1,"#fda539"),o.fillStyle=c,o.fillRect(967,263,150,86);for(let[h,u]of[[30,"#914621"],[26,"#f4ae42"],[21,"#1b0b06"]])o.fillStyle=u,o.beginPath(),o.arc(1089,293,h,0,Af),o.fill();Wc(o,"M1007 305L1015 298L1058 351L1049 357Z","#592309"),o.lineWidth=1.45,o.strokeStyle="#ebc779";for(let h=0;h<5;h++)o.beginPath(),o.moveTo(1023+h*3.36,311+h*4.24),o.lineTo(1143+h*3.36,217+h*4.24),o.stroke()}),r=n(899,243,210,105,i);return(o,a,{sway:c,nod:h,sec:u,track:f})=>{t(o),o.translate(0,3+h*3),ur(o,1035,472,c-.007*h),s(o),o.save(),ur(o,1016,176,.038*Math.sin(2.85*a)+.029*h),e(o),o.restore();let d=.021*Math.sin(3.6*a);if(f)for(let l of f.strums){let p=u-l;p<-.22||p>.3||(d+=.205*Ef(p-.089,.124,.205)-.166*Ef(p+.063,.145,.116))}ur(o,940,290,d),o.shadowColor="#71220199",o.shadowBlur=8,o.shadowOffsetY=6,r(o)}}function x_(n,t){Wc(n,`M1808 367H${1902+t}L${1880+t} 408L${1847+t} 402L1810 387Z`,"#402312");for(let i=0;i<7;i++){let s=i/7,r=(i+1)/7,o=1840+(94+t)*s,a=1850+(42+t)*s,c=1840+(94+t)*r,h=1850+(42+t)*r,u=207+22*s*s,f=373+18*s,d=c-o,l=n.createLinearGradient(o,u,c,u-(a-o)*d/(f-u));l.addColorStop(0,"#481819"),l.addColorStop(.37,"#a04f24"),l.addColorStop(.48,"#ffe7a6"),l.addColorStop(.72,"#e3ae64"),l.addColorStop(1,"#722219"),Wc(n,`M${a-21} ${f+18}L${h-21} ${f+18}L${h+1} ${f}L${a-1} ${f-3}Z`,i%2?"#572813":"#733910"),Wc(n,`M${o-1} ${u}L${c+1} ${207+22*r*r}L${h+1} ${f+4}L${a-1} ${f}Z`,l),n.strokeStyle="#ffd494",n.lineWidth=2.2,n.beginPath(),n.moveTo(o,u),n.lineTo((o+c)/2,u+6),n.lineTo(c,207+22*r*r),n.moveTo((o+c)/2,u+6),n.lineTo((a+h)/2,f),n.stroke(),n.strokeStyle="#bb7935",n.beginPath(),n.moveTo((a+h)/2,f),n.lineTo((a+h)/2-20,f+13),n.stroke()}}function y_(n){let t=n(1580,360,343,372,"M1580 365H1817L1833 424H1923V732H1580Z"),e=n(1606,0,233,181,"M1606 0H1839V164L1761 174L1711 163H1606Z"),i="M1581 316Q1597 275 1617 286Q1654 305 1687 298L1729 273L1736 277L1734 284Q1757 288 1748 309L1740 329L1731 334L1688 328Q1594 347 1581 316Z",s=n(1568,0,308,403,"M1568 159L1718 154L1753 145L1839 168L1853 372L1814 391L1706 389L1680 365H1568Z"+i,a=>{a.clip(new Path2D("M1687 296L1728 270L1743 275L1757 291L1742 339L1687 331Z")),a.fillStyle="#26334c",a.fillRect(1687,275,53,60),a.fillStyle="#a53117",a.fillRect(1705,274,24,66),a.translate(1716,276),a.rotate(-.062);for(let c=0;c<5;c++)a.fillStyle="#ad6a2a",a.fillRect(-2,c*14-3,52,15),a.fillStyle="#ffe4b0",a.fillRect(-2,c*14-2,52,13),c!==2&&(a.fillStyle="#211411",a.fillRect(17,c*14+6,35,6))}),r=n(1570,250,209,111,i),o=n(1821,208,166,235,"M1931 222L1886 387L1835 397L1849 432H1985V213Z");return(a,c,{sway:h,nod:u,sec:f,track:d,beat:l,energy:p})=>{t(a),a.translate(0,11+u*2),ur(a,1750,383,h+.004*u);let S=0,m=0;if(d)for(let[_,y,v]of d.keys){let w=f-_;w<-.65||w>y+.82||(m=Math.max(m,Hr(1+w/.6)*Hr(1+(y-w)/.77)),S+=Ef(w,.136,.27)*(.07+(v-61)*.016))}let x=3+Math.sin(c*2.7)*6+m*(20-39*Math.cos(l*Af/2.5)*p);x_(a,x),a.save(),a.translate(x,0),o(a),a.restore(),s(a),a.save(),ur(a,1740,163,.044*Math.cos(2.09*c)+.042*u),e(a),a.restore(),ur(a,1606,310,.05*Math.sin(c*2.8)-S),r(a)}}function Cf(n,t){let e=[m_,g_,y_][t](p_(n),n),i=document.createElement("canvas");i.width=716,i.height=732;let s=i.getContext("2d"),r=-1;function o(a,c){let h=Math.floor((c?.time??a)*18);return h===r?!1:(r=h,s.clearRect(0,0,716,732),s.save(),s.translate(-t*716,0),e(s,a,d_(c,a,t)),s.restore(),!0)}return{frame:i,pose:o}}var ei=Math.PI,__="bloom corte pavers calce lemon stone peachsky afterglow walkcat props shutters doorway details supper fiera bottega orchard cypress-near workshop porters concert bandmates parade shop wave atelier proof stamp card";async function Bd(n){let t=__.split(" ").concat(rf,af);return Object.fromEntries(await Promise.all(t.map(async e=>[e,await n(e)])))}function Rf(n,t){let e=new Us({canvas:n,antialias:!0,alpha:!1});oo(e),e.shadowMap.enabled=!0,e.shadowMap.type=Fi;let i=new Ii,s=new an(45,1672/941,.08,140);i.background=new re(16764554),i.fog=new Ha(16768693,14,87);let r=new Mi(16772832,3.31);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-12,right:12,top:10,bottom:-10,far:80}),r.shadow.bias=-24e-5,r.shadow.normalBias=.012;let o=new Ui(12504063,16362897,1.56);i.add(r,o,r.target);let a=new Set,c=N=>(a.add(N),N);function h(N,ct){let st=t[N];if(ct){let[ie,se,ce,me]=ct,ee=document.createElement("canvas");ee.width=ce,ee.height=me,ee.getContext("2d").drawImage(st,ie,se,ce,me,0,0,ce,me),st=ee}let It=c(new Vn(st));return It.colorSpace=en,It.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),It.needsUpdate=!0,It}function u(N,ct,st,It,ie,se=i){let ce=new Ke(c(N),c(ct));return ce.position.set(st,It,ie),se.add(ce),ce}function f(N,ct={}){return c(new Ue({map:N,...ct}))}function d(N,ct=16777215){return c(new Di({map:N,color:ct}))}let l=new Map;function p(N){return l.has(N)||l.set(N,d(null,N)),l.get(N)}let S=of(u,h),m=S.material.uniforms.day.value,x=h("peachsky"),_=S.material.uniforms.port.value,y=h("afterglow"),v=c(new ae),w=c(new Re),M=[],b=[],g=[],T={},A=[],C=new Map,R=i;function D(N){R=new $e,i.add(R),T[N]=R}function F(N,ct,st,It,ie,se,ce,me=1){let ee=u(N,ct,st,It,ie,R);return ee.scale.set(se,ce,me),ee}let U=new Map;function k(N,ct,st){let It=[N,ct,st].join(":");if(!U.has(It)){let ie=w.clone(),{position:se,normal:ce,uv:me}=ie.attributes;for(let ee=0;ee<se.count;ee++){let de=ce.getX(ee)?se.getZ(ee)*st:se.getX(ee)*N,Be=ce.getY(ee)?se.getZ(ee)*st:se.getY(ee)*ct;me.setXY(ee,de/1.63+.5,Be/1.63+.5)}U.set(It,ie)}return U.get(It)}function O(N,ct,st,It,ie,se,ce,me=!0){let ee=N===nt?k(ie,se,ce):w,de=F(ee,typeof N=="number"?p(N):N,ct,st,It,ie,se,ce);return de.castShadow=me,de.receiveShadow=!0,de}function q(N,ct){let st=N+":"+ct;return C.has(st)||C.set(st,h(N,ct)),C.get(st)}let at=q("pavers"),ut=q("stone",[631,4,619,618]),nt=d(ne(ut,1,1));nt.color.setRGB(1.28,1.47,1.6);let bt=q("calce"),Dt=q("stone",[629,629,623,623]);function ne(N,ct,st){let It=c(N.clone());return It.wrapT=It.wrapS=N===at?vi:Yn,It.repeat.set(ct,st),It}function gt(N,ct,st,It,ie,se=at){let ce=se===at?4:3,me=F(v,d(ne(se,(ct-N)/ce,(It-st)/ce)),(N+ct)/2,ie,(st+It)/2,ct-N,It-st);return me.receiveShadow=!0,me.rotation.x=-ei/2,g.push(me),me}function K(N,ct,st,It,ie,se,ce=0){let me=F(v,f(N),ct,st+se/2,It,ie,se);return me.rotation.y=ce,M.push(me.material),me}function Ct(N,ct,st,It,ie,se){let ce=K(N,ct,st,It,ie,se);ce.material.transparent=!0,ce.material.alphaMap=ft(256,256,me=>{for(let ee of[!0,!1]){let de=me.createLinearGradient(0,0,ee?256:0,ee?0:256);de.addColorStop(0,"#000"),de.addColorStop(ee?.052:.095,"#fff"),(ee||st>0)&&(de.addColorStop(.94,"#fff"),de.addColorStop(1,"#000")),me.fillStyle=de,me.fillRect(0,0,256,256),me.globalCompositeOperation="multiply"}})}function z(N,ct,st,It,ie=0,se=bt){let ce=F(v,d(ne(se,(ct-N)/5,It/5)),(N+ct)/2,st+It/2,ie,ct-N,It);return ce.material.color.setRGB(1.24,1.02,1.12),ce.receiveShadow=!0,R===T.street&&(ce.userData.solid=!0),ce}function j(){let N=document.createElement("canvas");N.width=N.height=128;let ct=N.getContext("2d"),st=ct.createRadialGradient(64,64,0,64,64,64);return st.addColorStop(0,"#fff"),st.addColorStop(.36,"#ffffff99"),st.addColorStop(1,"#ffffff00"),ct.fillStyle=st,ct.fillRect(0,0,128,128),c(new Dn(N))}let yt=j();function kt(N,ct=R){let st=new Cr(c(new Qs({map:yt,color:16764527,transparent:!0,depthWrite:!1,opacity:0,blending:Wi})));return st.scale.set(N,N,1),ct.add(st),st}function te(N,ct,st,It,ie){let se=u(v,f(yt,{color:3676468,opacity:.48,transparent:!0,depthWrite:!1}),N,ie+.027,ct,R);return se.rotation.x=-ei/2,se.scale.set(st,It,1),se}function Wt(N,ct,st,It,ie,se="",ce=!0,me=0){let ee=me||ie*N.image.width/N.image.height,de=F(v,f(N,{alphaTest:.45,side:we}),ct,st+ie/2,It,ee,ie);if(ce||(de.material.side=Ri),M.push(de.material),se&&(de.userData.id=se,A.push(de)),ce){let Be=te(ct,It,ee*.93,ee*.38,st),Ge=F(v,f(N,{alphaTest:.45,side:we,colorWrite:!1,depthWrite:!1}),ct,st+ie/2,It,ee,ie);Ge.castShadow=!0,Ge.rotation.y=Math.atan2(bn.x,bn.z),de.userData.figure=!0,de.material.transparent=!0,b.push({m:de,base:Be,proxy:Ge,width:ee})}return de}let ht=[[0,33,510,465],[516,0,502,504],[1026,0,510,497],[0,522,512,420],[520,520,493,493],[1026,518,510,471]].map(N=>q("lemon",N)),Y=12615980,Z=2310215,wt=16768936,vt=c(new Un([[.085,0],[.08,.05],[.05,.09],[.06,.13],[.1,.21],[.1,.27],[.05,.34],[.034,.44],[.065,.47],[.065,.5]].map(([N,ct])=>new Et(N,ct)),10));function Pt(...N){let ct=O(...N);return ct.userData.solid=!0,ct}function ot(N,ct,st,It){let ie=ct-N,se=N+ie/2;Pt(nt,se,It+.12,st,ie,.24,.34,!1),Pt(nt,se,It+.81,st,ie,.14,.36);let ce=Math.floor(ie/.37),me=c(new Ps(vt,nt,ce));for(let ee=0;ee<ce;ee++)me.setMatrixAt(ee,new Ce().makeTranslation(N+(ee+.5)*ie/ce,It+.24,st));me.castShadow=me.receiveShadow=!0,me.userData.solid=!0,R.add(me);for(let ee=N;ee<ct;ee+=5.7)Pt(nt,ee,It+.46,st,.4,.92,.4),Pt(nt,ee,It+.92,st,.5,.12,.51),J(ee,It+.19,st-.15,1.08)}function St(N,ct,st,It){let ie=st-ct;Pt(nt,N,It+.11,(ct+st)/2,.24,.22,ie,!1),Pt(nt,N,It+.83,(ct+st)/2,.31,.133,ie);for(let se=ct;se<=st;se+=.44)F(vt,nt,N,It+.24,se,1,1,1).userData.solid=!0;for(let se of[ct,st])Pt(nt,N,It+.46,se,.34,.92,.34),Pt(nt,N,It+.91,se,.42,.13,.42)}function qt(N,ct){for(let st=0;st<12;st++){let It=ct+(st+1)*1.6/12,ie=O(nt,N+(st+.5)/3,It-.8,1,1/3,1.6,14,!1);g.push(ie),O(wt,N+st/3,It-.04,1,.047,.07,14,!1).userData.solid=!0}}let H=q("shutters"),Yt=q("doorway"),Vt=q("porters",[224,0,310,494]),P=Y1({part:F,own:c,map:q,contact:te,touch:A});P.sprigs=[[0,70,618,500],[625,0,629,617],[0,630,619,624],[625,628,629,626]].map(N=>q("bloom",N));let{pot:E,vine:J}=V1(P,ht);function et(N,ct,st,It,ie,se=!1){let ce=F(v,f(null,{colorWrite:!1,depthWrite:!1,side:we}),N,ct+1,st,ie,2);return ce.userData.id=It,A.push(ce),N1(P,N,ct,st,It,ie,se)}let rt=q("supper",[45,75,314,738]);function Nt(N,ct,st,It=.53){let ie=K(Dt,N,ct-It*.5,st,It,It);return ie.rotation.z=ei/4,ie}D("street"),H1(P,Sn),z1(P),O1(P,nt),F(new ae(ze[1]-ze[0],8).rotateX(-ei/2),new Mn({uniforms:S.material.uniforms,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 shore;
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
      }`}),(ze[0]+ze[1])/2,-9,4,1,1).renderOrder=-2,gt(-6,6,-6,8,-1.6),qt(6,-1.6),gt(10,42,-6,8,0),qt(42,0),gt(46,49,-6,8,1.6),gt(56.2,63,-6,8,1.6),ot(-6,6,7.91,-1.6),ot(10,42,7.91,0),ot(46,49,7.91,1.6),ot(56.2,63,7.91,1.6),St(62.84,.28,7.9,1.6);for(let N of[48.86,56.34])St(N,4.51,7.89,1.6);for(let N of[6,42]){let ct=ca(N);O(nt,N+2,ct+1.28,7.86,4.74,.19,.34,!1).rotation.z=Math.atan(.4);for(let st=0;st<=10;st++)O(Z,N+st*.4,ct+.16*st+.29,7.86,.042,.58,.042,!1)}K(Yt,-5.14,-1.6,4,8,5,ei/2).userData.solid=!0,K(H,.3,-1.6,0,11,6.49).userData.solid=!0;let Zt=q("porters",[1020,0,280,498]),_t=f(Zt,{color:1839666,transparent:!0,opacity:.63,depthWrite:!1}),xt=F(v,_t,-1.8,-.59,.015,-1.14,2.02);xt.userData.id="echo",A.push(xt);let Ot=pe(-1.49,-.08,.07),fe=Wt(rt,-2.49,-1.6,5.51,1.98,"rosa"),G=X1({group:R,own:c,map:q,contact:te,touch:A},-.55,-1.6,5.84);E(-4.42,6.77,-1.6,1,2.5),E(-4.3,6.1,-1.6,0,.94),E(3.45,1,-1.6,1,2.64),E(4.14,6.92,-1.6,0,1.06),E(3.36,7.09,-1.6,2,.87),z(5.8,10,-1.6,7),J(7.4,2.3,.21,2.8);for(let N of[6.5,7.5,8.5,9.5])Nt(N,ca(N)+1.27,.024,.37);z(10,22,0,Sn);for(let N of[13.84,16.18,20.63])Nt(N,1.18,.014,.35);Ct(q("bottega",[0,82,465,859]),11.74,2.72,.017,2.42,2.59),J(10.2,3.47,.214,2.03),J(14.34,4.1,.24,1.52,3),E(10.75,6.77,0,1,2.13),E(11.55,6.86,0,0,.83),G1(P);let Q=Fd(P,16.71,1.047,.398,"handle"),it=Wt(q("props",[42,17,742,455]),18.2,3.9,.26,1.26,"linen",!1);O(Z,19.15,Sn,.08,4.62,.06,.1,!1);for(let N of[16.91,21.39])O(Y,N,Sn,.08,.12,.13,.15,!1);let Tt=q("props",[1200,510,270,328]),Ht=Array.from({length:4},(N,ct)=>q("walkcat",[Math.floor(ct*443.5),444,443,443])),X=Wt(Tt,15.23,Bi(15.23),.22,.63,"cat",!1);X.material.side=we;function Rt(N,ct,st,It,ie){let se=[];for(let de=0;de<It;de++){let Be=N+st*(de+.5)/It,Ge=de%2?wt:ie,xn=O(Ge,Be,ct,0,st/It+.003,.036,1,!1);xn.rotation.x=Math.atan(.17);let We=O(Ge,Be,ct,0,st/It+.003,.18,.042,!1),zn=F(c(new jt(.5,.5,1,20)),p(Ge),Be,ct,0,st/It,.25,.037);zn.rotation.x=ei/2,zn.scale.set(st/It,.04,.239),se.push({top:xn,edge:We,hem:zn})}let ce=16298052,me=P.model(N,ct,0,"",({box:de,curve:Be,bead:Ge,add:xn})=>{for(let We of[.042,st-.042]){de(Z,We,-.233,.048,.062,.55,.07);let zn=new jt(.022,.022,1.014,8).rotateX(ei/2+Math.atan(.17));xn(Z,zn,We,-.119,.499),Be(Z,.021,[[We,-.475,.063],[We,-.439,.231],[We,-.231,.55],[We,-.195,.854],[We,-.194,.98]]),Be(Y,.015,[[We,-.371,.326],[We,-.185,.253],[We,-.182,.136],[We,-.282,.12],[We,-.269,.193]]),Ge(ce,We,-.453,.075,.043)}xn(Y,new jt(.052,.052,st+.139,12).rotateZ(ei/2),st/2,.018,.086)},!1),ee=P.model(N,ct,0,"",({add:de,bead:Be,curve:Ge})=>{de(Z,new jt(.032,.032,st+.089,14).rotateZ(ei/2),st/2,0,0);for(let xn of[-.065,st+.065])Be(ce,xn,0,0,.054,.052,.052);for(let xn=0;xn<It;xn++){let We=[];for(let zn=0;zn<10;zn++){let yi=zn*ei/9;We.push([(xn+.5-.5*Math.cos(yi))*st/It,-.16-.119*Math.sin(yi),.021])}Ge(16765317,.01,We,12)}},!1);return(de,Be=0,Ge=$t.rise)=>{let xn=ct+Be*Ge;for(let[We,{top:zn,edge:yi,hem:Ws}]of se.entries())zn.position.x=yi.position.x=Ws.position.x=N+st*(We+.5)/It+Be,zn.scale.z=de*Math.hypot(1,.17),zn.position.z=de/2,zn.position.y=xn-.085*de,yi.position.z=de,yi.position.y=xn-.17*de-.09,Ws.position.z=de,Ws.position.y=yi.position.y-.07;for(let We of me)We.position.set(N+Be,xn,0),We.scale.z=de;for(let We of ee)We.position.set(N+Be,xn-.17*de,de)}}function ft(N,ct,st){let It=document.createElement("canvas");It.width=N,It.height=ct;let ie=It.getContext("2d");return ie.fillStyle="#fff",st(ie),c(new Dn(It))}function Lt(N){return ft(60*N,60,ct=>{ct.fillRect(0,0,60*N,35);for(let st=0;st<N;st++)ct.beginPath(),ct.ellipse(60*st+30,34,30,26,0,0,ei),ct.fill()})}let Ut=ft(720,388,N=>{N.fillRect(0,0,720,388);for(let[ct,st]of[[14,54],[76,54],[148,121],[283,121],[418,121],[553,121],[688,23]])N.globalCompositeOperation="destination-out",N.beginPath(),N.roundRect(ct,44,st,172,[12,12,4,4]),N.fill(),N.globalCompositeOperation="source-over",N.fillRect(ct,94,st,7),st>100&&N.fillRect(ct+st/2-3,44,6,172)}),Mt=N=>f(N,{color:2693445,transparent:!0,opacity:.58,depthWrite:!1});function Xt(N,ct=null,st=0){let It=c(new ae),ie=F(It,Mt(ct),0,0,.04,1,1),se=st?F(v,Mt(Lt(st)),0,0,.04,1,hf):null;return ie.userData.solid=!0,se&&(se.userData.solid=!0),ie.frustumCulled=!1,ie.userData.id=N,A.push(ie),(ce,me,ee,de,Be,Ge,xn=!0)=>{if(ie.visible=xn,se){se.visible=xn;let zn=Be>0?ce:ee;se.position.set(zn+Be/2,Math.min(me,de)-hf/2,.04),se.scale.x=Math.abs(Be)}let We=It.attributes.position;We.setXYZ(0,ce,me,0),We.setXYZ(1,ee,de,0),We.setXYZ(2,ce+Be,me-Ge,0),We.setXYZ(3,ee+Be,de-Ge,0),We.needsUpdate=!0,It.computeBoundingSphere()}}let Jt=Rt(Rn,Bi(Rn),1.97,7,14628129),ge=Rt(Br,Sn,2.06,7,1144420),ve=Xt("slope",null,7),un=Xt("linen",null,7),W=pe(Rn,Bi(Rn),.1),dt=pe(0,0,.11),Ft=ft(128,128,N=>{let ct=N.createRadialGradient(64,64,5,64,64,64);ct.addColorStop(0,"#fff8ba"),ct.addColorStop(1,"#ffcf4900"),N.fillStyle=ct,N.fillRect(0,0,128,128),N.translate(64,64),N.rotate(ei/4),N.fillStyle="#8b400d",N.fillRect(-14,-14,28,28),N.fillStyle="#fffad5",N.fillRect(-10,-10,20,20)});for(let N of[W,dt])N.material.map=Ft,N.material.blending=js,N.material.depthTest=!1,N.renderOrder=10,N.material.color.set(16777215);let Kt=pe(0,0,0);function pe(N,ct,st){let It=new Cr(c(new Qs({map:yt,color:16770183,blending:Wi,transparent:!0,depthWrite:!1})));return R.add(It),It.position.set(N,ct,st),It.scale.setScalar(.65),It}let De=Xt("climb",Ut),xe=gf(P,"train",0,0,$t.depth-.65),tn=Math.atan($t.rise);M1(P);let Ye=[],$n=rr.map((N,ct)=>{let st=ct===2?1.82:1.46,It=N.x-(N.night?st:0),ie=Rt(It,N.y,st,6,[1476473,13582373,2185601][ct]),se;if(ct===2){let me=It+st/2;for(let ee of[0,.081])O(ee?Y:Z,me,N.y+.168+ee,.134,4.51*Math.hypot(1,$t.rise),ee?.036:.11,.092,!1).rotation.z=tn;for(let ee of[-2.27,2.27])O(Y,me+ee,N.y+.185+ee*$t.rise,.134,.16,.24,.18,!1);se=O(Y,me,N.y+.1,.19,.18,.37,.18,!1)}Nt(N.from,N.bottom,.062,.54),Ye.push(pe(N.from,N.bottom,.14));let ce=Xt("canvas"+ct,null,6);return(me,ee)=>{let de=ct===2?ee:0;ie(N.depth,de);let Be=df(N,me,de),Ge=N.y+de*$t.rise;se&&se.position.set(It+st/2+de,Ge+.1,.19),me?ce(It+de+st,Ge,It+st+Be.x-N.x,Be.y,-st,0):ce(It+Be.x-N.x,Be.y,It+de,Ge,st,0)}}),Kn=rr.at(-1).y,Bn=new $e;R.add(Bn);let Tn=p(12461090);function ki(N,ct,st,It,ie,se,ce,me){let ee=u(N,ct,st,It,ie,Bn);return ee.scale.set(se,ce,me),ee.userData.id="parcel",ee.receiveShadow=!0,A.push(ee),ee}ki(w,p(14656092),0,0,0,.87,.36,.52),ki(w,p(16767635),0,.14,0,.89,.098,.54),ki(w,Tn,0,0,0,.076,.39,.55),ki(w,Tn,0,.01,0,.9,.069,.56);let pr=c(new oe(.12,.024,7,24));for(let N of[1,-1])ki(pr,Tn,.125*N,.267,0,1.11,.55,1).rotation.z=N*.36,ki(w,Tn,.134*N,.21,N*.052,.28,.018,.068).rotation.y=-.42;ki(c(new Ve(.056,10,8)),Tn,0,.235,0,1,1,1),Bn.rotation.x=-Math.atan(.17);let Vs=pe(or-.69,Kn+.26,.64),Hs=Wt(Vt,29.55,.57,.31,1.19,"call",!1),Gi=Wt(Vt,0,0,.28,.79,"ring",!1);Gi.userData.solid=!0,Hs.userData.solid=!0,z(22,25.46,0,5.56),z(25.46,28.28,0,7.08),z(28.28,42,0,10.54);for(let[N,ct,st]of[[22,25.46,5.56],[25.46,28.28,7.08],[28.28,42,10.54]])O(nt,(N+ct)/2,st,.018,ct-N+.084,.12,.23,!1);J(25.65,5.51,.23,1.85,3),J(29.17,7.49,.24,1.94,4),J(37.83,7.07,.12,2.32,4),J(40.3,7.56,.29,1.92,3),z(42,63,0,6.22);let mr=B1(P),ga=et(22.48,0,.24,"gate",1.12);E(22.23,6.58,0,1,2.55),E(25.29,.64,0,2,.88),E(28.69,.47,0,0,.94),Wt(q("concert"),27.95,.74,.12,1.05,"poster",!1);for(let N of[23.4,27.2,30.02,35.85,41.73])N!==35.85&&J(N,N<29.5?4.21:5.07,.2,1.89,N===27.2?3:4),N>29.5&&E(N,6.8,0,1,N===35.85?2.47:1.63);for(let N of[30.55,41.16])Nt(N,4.02,.022,.38);et(40.05,ci(38.6),.23,"board",1.44),O(nt,40.27,ci(38.6)-.11,.42,3.46,.22,1,!1);let I=[8,738,1458].map(N=>q("details",[N,30,706,214])).map((N,ct)=>{let st=ze[0]+ct*2.4,It=1.92,ie=Wt(N,st+bn.x*It+1.2,3,It,.82,"rig",!1,2.48),se=ft(672,190,ee=>{ee.drawImage(N.image,28,18,644,193,0,0,672,190),ee.globalCompositeOperation="source-in",ee.fillRect(0,0,672,190),ee.globalCompositeOperation="source-over",ee.fillRect(0,0,672,22)}),ce=Xt("rig",se);ie.material.side=we;let me=[.019,2.381].map(ee=>O(Z,st+bn.x*It+ee,5,It,.019,3,.019,!1));return ee=>{let de=1.6-.218*ee;ie.position.y=de+bn.y*It-.34;for(let Be of me)Be.scale.y=6.03-(ie.position.y+.33),Be.position.y=6.03-Be.scale.y/2;ce(st,de,st+2.4,de,0,.72)}});z(49,56.2,-9,9);for(let[N,ct]of[[49,1],[56.2,-1]]){let st=F(v,d(ne(ut,2.1,3),15577992),N,-3.7,4,8,10.6);st.rotation.y=ct*ei/2,st.receiveShadow=!0;let It=F(v,nt,N+ct*.007,1.49,4,8,.22);It.rotation.y=ct*ei/2}let $=Fd(P,48.6,2.25,.475,"rig");W1(P);let pt=[0,1,2].map(N=>{let ct=q("bandmates",[N*716,0,716,732]),st=Wt(ct,46+N,1.6,.45,1.72,"trio"),It=[q("parade",[512*N,5,512,470]),q("parade",[512*N,523,512,489])],ie,se;function ce(me,ee){return ie||(ie=Cf(t.bandmates,N),se=c(new Dn(ie.frame)),se.colorSpace=en,se.generateMipmaps=!1,se.minFilter=Gn),ie.pose(me,ee)&&(se.needsUpdate=!0),se}return{m:st,idle:ct,strides:It,perform:ce}});for(let N of[45.78,48.41,56.6,61.74])J(N,4.4,.51,1.85),E(N,6.77,1.6,0,1.41);k1(P),K(H,59.6,1.6,.024,6.7,4.62),O(d(ne(ut,1.78,.86),15248242),59.45,1.625,1.42,5.98,.061,2.8,!1),O(Y,59.45,1.62,2.845,5.99,.064,.05,!1);for(let N of[56.67,62.24]){for(let ct of[.35,2.78]){O(Z,N,4.055,ct,.093,4.862,.093);for(let st of[1.82,2.05,5.911,6.343])O(Y,N,st,ct,.15,.098,.15,!1);for(let st of[-1,1])O(Z,N+.224*st,6.093,ct,.047,.686,.055,!1).rotation.z=st*.8}E(N,2.16,1.66,2,.89)}O(Z,59.45,6.41,1.58,6.33,.16,3.29,!1),O(Y,59.45,6.5,1.58,6.39,.066,3.32,!1);for(let[N,ct]of[[-1.56,1],[1.56,-1]])O(d(ne(at,1.88,1.4),15175783),59.45+N,6.9,1.57,3.35,.13,3.19,!1).rotation.z=.245*ct;for(let N=0;N<17;N++){let ct=56.46+.374*N,st=F(c(new Ve(.041,8,6)),f(null,{color:16774067}),ct,6.251-.177*Math.sin(ei*N/16),3.11,1,1);O(Z,ct,st.position.y,st.position.z-.055,.38,.013,.013,!1).rotation.z=-.093*Math.cos(ei*N/16)}let L=Z1(P,[[-3.14,-1.6,1.52,3.99,2.67],[-3,-1.6,6.52,3.55,2.3],[2.28,-1.6,6.53,5.2,2.65],[2.59,-1.6,1.25,3.77,2.12],[12.58,0,6.25,4.65,3.29],[16.51,0,6.62,4.13,2.44],[21.76,0,6.02,6.1,3.52],[22.52,0,1.03,5.22,1.85],[26.53,0,1.43,4.32,2.7],[29.21,0,6.17,5.74,2.85],[35.7,0,6.5,5.67,2.68],[40.05,0,6.53,3.76,2.52],[47.5,1.6,6.5,2.77,2.46],[59.45,1.6,6.37,6.23,2.88]]);D("roof"),w1({kit:P,ground:gt,plaster:nt,mural:K,tile:Dt,roof:Sn});let B=et(20.55,Sn,-5.4,"gate",1.87,!0);D("shop");let tt=P1({kit:P,ground:gt,wall:z,repeat:ne,mural:K,flat:f}),lt=S1({kit:P,zone:D,ground:gt,pietra:ut,plaster:nt,flat:f,block:O,silhouette:ft,sprite:Wt,girl:Zt,bushes:ht,pot:E});R=i;let mt=y1(i,n,s,g,c),Bt=cf(q),At=F(v,f(null,{alphaTest:.47,side:we}),0,0,0,1,1),Qt=F(v,f(null,{alphaTest:.47,side:we,colorWrite:!1,depthWrite:!1}),0,0,0,1,1);Qt.castShadow=!0,M.push(At.material);let zt=te(0,0,.66,.33,0),Gt=[-1,1].map(()=>te(0,0,.425,.231,0)),ue=kt(.21),Ie=Array.from({length:64},(N,ct)=>{let st=F(c(new Ve(1,6,4)),p([14683477,16728691,16761911,15732838][ct%4]),0,0,0,.027,.008,.039);return st.userData.phase=ct*.193%1,st});q1(i,ne(bt,1,1));let Pe=new nr,Te=new V;function He(N,ct,st,It){return It.startsWith("gallery-")&&(s.position.x-N)*Math.sign(7-N)<.25?{visible:!1}:(Te.set(N,ct,st).project(s),It!=="player"&&mt.cleared({point:new V(N,ct,st)},Te.x,Te.y)?{visible:!1}:{x:(Te.x+1)*50,y:(1-Te.y)*50,visible:Te.z>=-1&&Te.z<=1})}function le(N,ct){Pe.setFromCamera({x:N,y:ct},s);let st=Pe.intersectObjects([...A,...g],!1);for(let It of st){let ie=It.object;if(!(!ie.visible||!ie.parent.visible||ie.parent.parent?.visible===!1)&&!(ie.userData.id&&mt.cleared(It,N,ct)))return ie.userData.id||{x:It.point.x,z:It.point.z}}}let On=new re(9740250),Ee=new re(16777215),In=new re,xi=new re(16767412),_s=new re(2570089),gr=new re(12702207),Ze=new re(16772832),gn=new re(11585020),vs=new re(16758141),je=new re(15256063),Ms=new re(16767431);function xr(N,ct,st,It,ie){oo(e);let se=zr(N),ce=It,me=!N.room&&!N.path&&(N.x>6&&N.x<10||N.x>42&&N.x<46)?.127:0,ee=N.room==="night"?1:N.dusk,de=aa(N),Be=!N.room||N.room==="garden",Ge=N.camera;s.position.set(Ge.x,Ge.y,Ge.z),s.rotation.set(-Ge.pitch,Ge.yaw,0,"YXZ");let xn=(Ge.x-N.x)*Math.sin(Ge.yaw)+(Ge.z-N.z)*Math.cos(Ge.yaw),zn=1-.34*(st.embroidery?0:be((4-xn)/3,0,1));s.zoom!==zn&&(s.zoom=zn,s.updateProjectionMatrix()),s.updateMatrixWorld(),mt.frame(N.x,se,N.z,N.room!=="shop"&&!st.embroidery&&!["awning","rig","line","crank"].includes(ie)),S.material.uniforms.day.value=ct.supper?x:m,S.material.uniforms.port.value=ct.supper?y:_,S.material.uniforms.late.value=Number(ct.supper),S.material.uniforms.time.value=ce,S.material.uniforms.dusk.value=ee,r.target.position.set(N.x,se,N.z),r.position.set(N.x+bn.x*(ar(N)?-11:11),se+bn.y*11,N.z+bn.z*11),i.fog.color.lerpColors(xi,_s,ee),r.color.lerpColors(ct.supper?vs:Ze,gn,ee),o.color.lerpColors(ct.supper?je:gr,On,ee),o.intensity=1.56-.31*ee,r.intensity=3.31-2.15*ee,In.lerpColors(ct.supper?Ms:Ee,On,ee);for(let Me of M)Me.color.copy(In);T.street.visible=Be,T.roof.visible=Be,T.shop.visible=N.room==="shop",S.visible=!T.shop.visible,i.background.setHex(T.shop.visible?1453612:16764554),T.shop.visible&&tt(ct),T.night.visible=N.room==="night",T.day.visible=N.room==="station",T.station.visible=T.night.visible||T.day.visible;let yi=Math.sin(Ge.yaw),Ws=Math.cos(Ge.yaw);for(let Me of lt)Me(ct);if(Be){L(ee),B(ct.gate,ce),ga(ct.gate,ce),mr(ce),xt.visible=Ot.visible=ct.supper,Ot.material.opacity=(st.chime||0)*.96+.12+.1*Math.cos(3*ce),Ot.scale.setScalar(.53+(st.chime||0)*.56),G(ct.laid,ct.placed,ct.platesOut),fe.scale.x=Math.abs(fe.scale.x)*((N.x-fe.position.x)*Ws-(N.z-fe.position.z)*yi>0?-1:1);let Me=Sc(st.crank),dn=Ec(st.crank);Jt(Me);let nn=Or(st.line);if(ge(nn.depth,nn.x-Br,0),ar(N)?(ve(Rn+1.97,Bi(Rn),2*Rn-dn.x+1.97,dn.y,-1.97,0),un(nn.x+2.06,Sn,2*nn.x-nn.end.x+2.06,nn.end.y,-2.06,0)):(ve(dn.x,dn.y,Rn,Bi(Rn),1.97,0),un(nn.end.x,nn.end.y,nn.x,Sn,2.06,0)),W.visible=ie==="line",dt.visible=W.visible&&!nn.joined,W.material.opacity=dt.material.opacity=.86+.14*Math.sin(5*ce),W.scale.setScalar(nn.joined?.85:.62),dt.scale.setScalar(.62),dt.position.set(nn.end.x,nn.end.y,.14),Q(-st.crank*1.52),$(st.levels[0]*.61-st.levels[1]*.34+st.levels[2]*.26),it.visible=!ct.cloth||st.flight<1,it.visible){let kn=ct.cloth?st.flight:0;it.position.set(18.33+(N.x-18.33)*kn,4.58+(se-4.44)*kn+Math.sin(kn*ei)*.49,.32),it.scale.setScalar(1),it.scale.x=2.06*(1-kn*.94),it.scale.y=1.26*(1-kn*.94),it.rotation.z=.034*Math.sin(ce*1.6)+kn}let yr=ie==="pet";N.stroke=1;let bs=st.cat<1&&ce>0,_r=bs?15.23-(15.23-dn.x-.14)*(1-st.cat):15.23;X.material.map=bs?Ht[Math.floor(st.cat*12)%4]:Tt,X.position.set(_r,Bi(_r)+(bs?.19:.274),.22),X.rotation.y=Ge.yaw;let Nf=N.path==="linen"&&N.x>_r+.12,xa=yr?.071+.013*Math.sin(ce*7.2):0;X.rotation.z=yr?.221+.032*Math.sin(ce*7.2):0,X.position.x-=xa*.84,X.position.y+=xa*.46,X.scale.set((bs?.86:Nf?-.519:.519)*Math.sign(Ws||1),bs?.86:.63+xa,1);let{x:Uf,y:Hd}=Cc(N.lift);xe(Uf+$t.length/2,Hd+$t.length/2*$t.rise);let Ai=$t.foot+$t.travel*N.lift,ya=ar(N),_a=ya?Ai+2*$t.depth*bn.x:Ai;De(_a,ci(Ai),_a+$t.length,ci(Ai+$t.length),0,1.94),Hs.visible=ct.mirrors===4,Gi.visible=N.path==="car",Gi.position.set(Ai+2.1,ci(Ai+2.1)+1.01,.4);let va=uf(N.runner);for(let kn of $n)kn(ya,va);Vs.position.x=or-.69+va,Vs.position.y=Kn+.39+va*$t.rise,Bn.position.set(or-.69+va,Kn+.11+va*$t.rise,.6),Bn.visible=Vs.visible=ct.loggia&&!ct.spoon,Vs.material.opacity=.54+.43*Math.sin(ce*3),Ye.forEach((kn,Ma)=>{kn.visible=ct.loggia&&(!ct.spoon||!!N.path),kn.material.opacity=.39+.24*Math.sin(ce*2.1-Ma)});let Wd=de==="wall"?dn:{x:Ai,y:ci(Ai)};Kt.visible=de==="wall"&&!ct.cloth&&!N.path||de==="piazza"&&ct.mirrors===4&&!N.path,Kt.position.set(Wd.x,Wd.y+.1,.14),Kt.material.opacity=.61+.35*Math.sin(ce*3),I.forEach((kn,Ma)=>kn(st.levels[Ma])),pt.forEach(({m:kn,idle:Ma,strides:im,perform:sm},Ff)=>{let $c=be((st.band-(2-Ff)*.13)/.74,0,1),Bf=be(($c-.86)/.14,0,1),Xd=$c*11.55+Bf*(.76+.21*Ff),Yd=Math.floor(Xd/.438)%4,Of=$c>0&&$c<1,Kc=Of&&Yd%2===0,jc=46.23+.78*Ff+Xd,rm=Of&&!Kc?.049:0,om=ce&&!Of&&Math.abs(N.x-jc)<14;kn.material.map=om?sm(ce,st.score):Kc?im[Yd/2]:Ma,kn.scale.set(Kc?1.68:1.72*716/732,Kc?1.61:1.72,1);let am=.45+Bf*1.08,cm=be(Math.min(jc-ze[0]+.75,ze[1]+.75-jc)/.75,0,1);kn.position.set(jc,1.6+kn.scale.y/2+Bf*.056+rm*.45,am-cm*.315),kn.userData.id=ct.concert?"encore":"trio"})}for(let{m:Me,base:dn,proxy:nn,width:yr}of b){if(!Me.parent.visible||Me===fe&&(nn.visible=dn.visible=Me.visible=!ct.indoors,ct.indoors))continue;Me.rotation.y=Ge.yaw,nn.rotation.y=Math.atan2(r.position.x-N.x,bn.z*11),nn.material.map=Me.material.map,nn.position.copy(Me.position),nn.scale.copy(Me.scale),dn.position.set(Me.position.x,Me.position.y-Me.scale.y/2+.027,Me.position.z);let bs=Me.position.x-N.x,_r=Me.position.z-N.z,Nf=bs*yi+_r*Ws,xa=Math.abs(bs*Ws-_r*yi),Uf=be((xa-Math.abs(yr)*.27-.08)/.35,0,1),Ai=1-be((Nf-.12)*3,0,1)*(1-Uf);if(Me.material.opacity=Ai,Me.material.alphaTest=.45*Ai,Me.visible=Ai>.03,dn.material.opacity=.48*Ai,Me.userData.id==="trio"||Me.userData.id==="encore"){let ya=.5*Me.scale.x*Math.abs(yi)+.064-Me.position.z;if(ya>0&&s.position.z>Me.position.z){let _a=be(ya/(s.position.z-Me.position.z),0,.88);Me.position.lerp(s.position,_a),Me.scale.multiplyScalar(1-_a)}}}let Jc=de==="band"&&N.x>ze[0]&&N.x<ze[1],Df=ie==="pet";N.tentative=ie==="balance"&&st.wonder,N.lookingUp=st.wonder&&!N.walking;let Vd=Bt(At,N,se+me,Ge.yaw,Df),nm=Math.atan2(r.position.x-N.x,r.position.z-N.z);if(Bt(Qt,N,se+me,nm,Df),N.path||Jc){Df&&(At.position.x+=.059),N.path&&N.path!=="moon"&&(At.position.z-=.192);let Me=Jc?1:N.path==="linen"?be(1-Math.abs(N.x-X.position.x),0,1):0,dn=be((.77*Math.abs(yi)-N.z+.294+Me*.58)/(s.position.z-N.z),0,.26);At.position.lerp(s.position,dn),At.scale.multiplyScalar(1-dn)}zt.position.set(N.x,se+me+.024,N.z),Qt.visible=!st.embroidery,At.visible=!st.embroidery&&xn>.31,At.material.opacity=be((xn-.31)/.23,0,1),At.material.transparent=At.material.opacity<1,At.material.alphaTest=.47*At.material.opacity,zt.visible=!N.path&&!Jc&&!st.embroidery,zt.material.opacity=Vd?.09:.48,Gt.forEach((Me,dn)=>{if(Me.visible=zt.visible&&Vd,!Me.visible)return;let nn=(dn?1:-1)*.407;Me.material.opacity=.67,Me.position.set(N.x+nn*Ws,se+me+.026,N.z-nn*yi)}),ue.visible=!!N.path||Jc,ue.position.set(N.x,se+.023,.102),ue.material.opacity=st.wonder?.91:.46+.31*Math.sin(ce*4),ue.scale.setScalar(st.wonder?.71+.1*Math.sin(ce*5):.38),Ie.forEach((Me,dn)=>{let nn=(ce*.097+Me.userData.phase)%1,yr=N.room?(N.room==="garden"?11:1)+10*(dn*.573%1):-4+66*(dn*.613%1),bs=(N.room==="garden"?-6.8:.3)+6.5*Math.abs(Math.sin(dn*23));if(Me.visible=N.room!=="shop"&&(!N.room||dn<13)&&Math.abs(yr-N.x)<14,!Me.visible)return;let _r=N.room?se:ca(yr);Me.position.set(yr+Math.sin(ce+dn)*.36,_r+.021+(1-nn)*4.46,bs+.26*Math.cos(ce+dn)),Me.rotation.set(ce*1.24,dn+ce*.81,dn),Me.scale.setScalar(.034*Math.min(1,(1-nn)*9,nn*9)),Me.scale.y*=.22,Me.scale.z*=.72}),e.render(i,s)}function Zc(){for(let N of a)N.dispose();r.dispose(),e.dispose(),e.forceContextLoss()}let Lf;function em(...N){return Lf||(R=new $e,Lf=A1({renderer:e,bay:S,line:R,kit:P,pot:E,plaster:nt,bushes:ht}),R=i),mt.frame(0,0,0,!1),oo(e),Lf(...N)}return{pick:le,project:He,draw:xr,dispose:Zc,ride:em}}var v_=["w","a","s","d","arrowup","arrowleft","arrowdown","arrowright","q","e"],M_={up:"Climb the shadow",back:"Walk down the shadow",board:"Walk to the gate",switch:"Walk to the lemon tile",ring:"Walk to the bell",linen:"Cross the shadows",garden:"Walk up to the garden",parcel:"Climb to the parcel",off:"Walk to the paving"},Wr=matchMedia("(prefers-reduced-motion: reduce)").matches,dr=n=>document.getElementById(n),Od=(n,t)=>{n.textContent!==t&&(n.textContent=t)};function $1({canvas:n,art:t,keys:e,sound:i,save:s,refresh:r,arrive:o,mode:a,ping:c,talk:h,story:u,names:f}){let d=Rf(n,t),l,p,S,m,x,_,y,v=null,w=null,M=0,b=[],g,T=0,A=!1,C=dr("hotspots"),R=dr("walkControls"),D=dr("walkVerb"),F=dr("district");function U(Y,Z){p=Y,S=Z,l=Ic(p),l.dusk=ar(l)?1:0,l.runner=p.runner,l.camera=null,x=m=w=v=_=null,A=!1,y=!0,O(),n.hidden=!1,document.getElementById("game").classList.add("roaming")}function k(){x=m=l.crossing=null,A=!1,l.walking=!1,v!==null&&(Rc(l,v-l.lift),v=null),O()}function O(){p.high=l.path==="linen",p.position=bd(l,v),p.x=p.high?Math.round(218+(l.x-ui)*97):Math.round(be({home:(l.x+4)*143,wall:(l.x-8)*117,piazza:(l.x-22)*75,band:(l.x-44)*88}[p.area]||l.x*115,65,1590))}function q(Y,Z){l.joined=Or(p.line).joined||p.cloth,b=C1(l,p,Z,Y),g=null,R.hidden=!1,C.replaceChildren();for(let wt of b){let vt=document.createElement("button");vt.type="button",vt.className="pointTown"+(wt.primary?" urge":""),vt.setAttribute("aria-label",wt.label);let Pt=document.createElement("span");Pt.textContent=wt.label,vt.append(Pt),vt.onclick=()=>Ct(wt.action||wt),vt.hidden=!0,C.append(vt),wt.button=vt}n.setAttribute("aria-label",f[p.area]),l.camera&&te()}function at(){O(),r(),s()}function ut(Y){w=Y}function nt(Y){_==="encore"&&(_=null),ms(l)||(l.crossing=null),w=null,y=!1,l.yaw=Tc(l,l.yaw+Y)}function bt(Y,Z,wt){l.crossing=null;let vt=Pc(l,Y,Z,qi(p));l.path&&(vt.x=be(Y,...ha(l)),vt.z=.28),x={...vt,then:wt},e.clear()}function Dt(Y){let Z=b.find(wt=>wt.id===Y);Z&&Ct(Z)}function ne(){v=l.lift?0:1,i.note(2,0,.5),i.spot(12.8,.56,.43),O(),s()}function gt(Y,Z){Sd(l,p,Y)&&(i.step(!0),at(),Z?Z():bt(l.x+(Y==="car"?1.48:1.16),.28))}function K(Y){let{id:Z}=Y;if(_=Z,y=Y.road,!Y.road){if(ut(Y.view),l.path==="car"||li(l)){if(["switch","back","up"].includes(Z)){if(Z==="up"&&l.path==="gold"&&ao(p)){l.heading=-Math.PI/2,u("awning",wt=>{l.preview=wt},()=>K(Y));return}_d(l,p)&&(i.note({silk:0,gold:1,moon:2,car:4}[l.path],0,.61),Z==="switch"&&i.song("nocturne",.65),l.path==="car"&&i.song("echo",.65),at(),Z==="switch"&&u("borrow"),l.path==="car"&&p.spoon&&c("There\u2019s the bell. One ride down, then home.",3.3));return}if(Z==="ring"){ne();return}if(Z==="board"||Z==="parcel"){u(Z);return}}if(Z==="down"||Z==="off"){wd(l)&&(i.step(!1),at(),bt(l.x,2.17));return}if(Z==="call"){ne();return}if(Z==="climb"){gt("car");return}if(Z==="train"){if(!p.visits.includes("station")&&p.mirrors===4){h([l.lift?"The bell by the print shop calls the car down.":"Look! The car\u2019s shadow comes right down to the paving."]);return}u(Z);return}if(p.area==="wall"){if(!l.path&&["linen","slope","garden"].includes(Z)){if(p.crank!==8){u("lookUp");return}gt("linen",Z==="slope"?null:()=>Dt(Z));return}if(l.path&&Z==="linen"){l.joined?u("takeCloth"):u("line",()=>Dt("linen"));return}if(Z==="cat"&&(l.petSide=-1),l.path&&Z==="garden"){u(Z);return}}if(Z==="table"&&p.spoon){u("supper");return}if(Z==="echo"){u(Z);return}if(Z.startsWith("gallery-")){u("gallery",Z.slice(8));return}Y.go&&Y.go()}}function Ct(Y){if(!Y||a()!=="world"||v!==null)return;if(Y.approach){ut(Y.view),bt(Y.stand,Y.near);return}let{id:Z}=Y;p.area==="wall"&&!l.path&&p.crank===8&&["garden","linen"].includes(Z)&&(Y={...Y,stand:ui,near:.87}),Y.road?ut(-Math.sign(Y.stand-l.x)*Math.PI/2):(l.path||Z==="lead"||Z==="echo"||Z==="climb"||["slope","linen","handle","table","rosa","encore"].includes(Z))&&ut(Y.view),bt(Y.stand,Y.near,()=>{!Y.road&&Math.hypot(l.x-Y.x,l.z-Y.z)>.1&&(l.heading=ro(l,Y)),K(Y)}),Y.road&&(x.arrivalView=Y.view)}function z(){x||v!==null||(g?Ct(g):l.walking||c("Walk closer or click a marker.",2.1,!0))}function j(Y,Z){return Y==="shift"?(A=!0,!0):Z?(z(),!0):v_.includes(Y)?(document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),Y==="q"||Y==="e"?nt(Y==="q"?.07:-.07):(ms(l)||(l.crossing=null),x=w=_=null,y=!1),e.add(Y),!0):!1}function yt(Y){let Z=(Yt,Vt)=>Number(e.has(Yt))-Number(e.has(Vt)),wt=Z("q","e");if(wt&&nt(Y*wt*1.62),w!=null){let Yt=x?.arrivalView,Vt=Yt==null?0:be(1-Math.abs(x.x-l.x)/4.6,0,1),P=Vt?w+ln(Yt-w)*Vt:w,E=ln(P-l.yaw);l.yaw=ln(l.yaw+be(E,-Y*4.2,Y*4.2)),(Math.abs(E)<.031||Wr)&&(l.yaw=P,Yt==null&&(w=null))}if(v!==null){Rc(l,be(v-l.lift,-Y*.48,Y*.48)),v===l.lift&&(v=null,i.note(4,0,.4),at(),!l.lift&&!l.path&&c("The shadow touches the paving.",3));return}let vt=Z("d","a")+Z("arrowright","arrowleft"),Pt=Z("w","s")+Z("arrowup","arrowdown"),ot={x:l.x,z:l.z},St=ms(l);if(x){let Yt=x.x-l.x,Vt=x.z-l.z;if(!l.room&&qi(p)){let[J,et]=ze,rt=l.x<=J&&x.x>J?J:l.x>=et&&x.x<et?et:null;rt!==null&&l.z>1.02?(Yt=rt-l.x,Vt=.82-l.z):St&&(Vt=0)}let P=Math.hypot(Yt,Vt),E=Y*(l.path?2.34:P>4.3?4.72:3.37);if(P>0){let J=Math.min(E,P)/P;co(l,l.x+Yt*J,l.z+Vt*J,qi(p))}}else Md(l,vt,Pt,Y*(l.path?2.34:3.37),qi(p));let qt=Math.hypot(l.x-ot.x,l.z-ot.z);if(l.walking=qt>1e-4,l.walking){let Yt=!l.path&&!l.room?.47:0,Vt=l.x+(l.x>ot.x?Yt:0),P=ot.x+(l.x<ot.x?Yt:0);l.slope=Math.sign(zr({...l,x:Vt})-zr({...l,x:P})),l.heading=St||ms(l)?Math.sign(l.x-ot.x)*Math.PI/2:ro(ot,l);let E=Math.floor(l.distance/.471);l.distance+=qt,Math.floor(l.distance/.471)!==E&&i.step(!!l.path||St)}else(vt||Pt)&&(l.heading=Math.atan2(vt,Pt)-l.yaw);if(!l.room&&!p.concert&&qi(p)&&(S.band=be((l.x-ze[0])*.74/11.55,0,.46),l.x>=ze[1])){x=null,l.walking=!1,ut(-.38),O(),u("cross");return}let H=aa(l);if(H!==p.area&&(p.area=H,O(),o(H),r()),a()==="world"&&!p.walkedShadow&&(l.path==="linen"&&l.x>=ui+.94||ms(l)&&l.x>ze[0]+.98)){l.heading=Math.PI/2,l.yaw=0,w=null,O();let Yt=l.path==="linen";u("balance",Vt=>bt((Yt?ui:ze[0])+2.75,Yt?.28:.33,()=>{y=!0,Vt()}));return}if(x&&(Math.hypot(x.x-l.x,x.z-l.z)<.014||qt<1e-6&&Y>0)){x.arrivalView!=null&&w!=null&&ut(x.arrivalView);let Yt=x.then;x=null,l.walking=!1,O(),s(),Yt?.()}(l.walking||wt)&&T-M>.77&&(O(),s(),M=T)}function kt(Y){l.yaw=Tc(l,l.yaw);let Z=a()==="talk"&&p.area==="band"&&!p.concert&&!S.wonder,wt=a()==="rig"||Z,vt=a()==="crank",Pt=wt||vt,ot=l.room?0:be(Math.min(l.x-8,44-l.x)/2,0,1),St=l.path?7.62:5.54+.57*ot,qt=l.x,H=zr(l),Yt=l.z,Vt=l.yaw,P=.243-.021*ot;if(!l.room&&!l.path){let rt=be(Math.min(l.x-9,23-l.x)/2,0,1)*be(Math.cos(Vt)*1.6,0,1);St+=(8.45-St)*rt,P+=(.21-P)*rt}if(l.path&&(P=.233),(li(l)||l.path==="car"&&p.loggia&&l.lift===1)&&(St=10.32,P=.215,Math.abs(Math.sin(Vt))<.34&&(qt+=(35.23-l.x)*.62*(1-Math.abs(Math.sin(Vt))/.34))),S.wonder&&(St=4.98,P=.197,l.path==="linen"&&(Vt=1.32,qt-=.46,Yt+=1.36)),wt&&(qt=53.58,Yt=.18,St=12.15,H=1.55,P=.136,Vt=0),ms(l)&&!S.wonder&&(St=8.34,P=.257),!l.room&&p.mirrors===4&&!l.path){let rt=be(Math.min(qt-27.5,43-qt)/2,0,1);St+=(7.36-St)*rt,P+=(.181-P)*rt}if(a()==="line"&&(qt=17.17,Yt=.2,St=7.56,H=2.08,P=.203,Vt=0),a()==="awning"&&(qt=32.35,Yt=.28,St=10.88,P=.252,Vt=0),vt&&(qt=16.07,Yt=.18,St=10.66,H=.93,P=.064,Vt=0),!l.room&&p.concert&&!Wr){let rt=be(1-Math.abs(l.x-ze[1])*.46,0,1)*be((3.65-l.z)*.65,0,1)*be(1.95-Math.abs(Vt+.38)*3,0,1);qt+=rt*1.36}let E=_==="encore"&&!x&&!Wr;E&&(qt=59.23,St=3.33,P=.203),a()==="echo"&&(qt=-1.33,Yt=0,St=5.42,H=-1.6,P=.255,Vt=0);let J=S.wonder&&l.path==="linen"?2.16:a()==="echo"?2.34:Pt?2.11:St*.336+1.14,et=Ac(qt,H,Yt,Vt,P,St,J,!l.room&&!wc(l)&&!Pt&&a()!=="echo",l.room);if(S.embroidery){l.camera={x:-.55,y:-.77,z:3.63,pitch:.18,yaw:Math.PI};return}if(!l.camera||Wr||wc(l)&&(l.camera.z<.2||Math.abs(ln(Vt-l.camera.yaw))>.53))l.camera=et;else{let rt=1-Math.exp(-Y*(E?4.8:10));for(let Nt of["x","y","z","pitch"])l.camera[Nt]+=(et[Nt]-l.camera[Nt])*rt;l.camera.yaw=ln(l.camera.yaw+ln(Vt-l.camera.yaw)*rt)}}function te(){let Y=d.project(l.x,zr(l)+1.09,l.z,"player");for(let vt of b){let Pt=d.project(vt.x,vt.y,vt.z,vt.id),ot=vt.button,St=Pt.visible&&Pt.x>2.4&&Pt.x<97.6&&Pt.y>11.7&&Pt.y<87&&v===null;if(vt.visible=St,ot.hidden=!St,St){let Yt=Math.abs(Y.x-Pt.x)<2.45&&Math.abs(Y.y-Pt.y)<6;ot.style.left=Pt.x+"%",ot.style.top=(Yt?Y.y-9:Pt.y)+"%",ot.classList.toggle("east",Pt.x>82),ot.classList.toggle("west",Pt.x<18)}let qt=!!l.path&&!(vt.id==="linen"&&!l.joined)&&Pd(l,vt)>Id&&M_[vt.id],H=qt||vt.label;(vt.action||vt).label!==H&&(vt.action=qt?{...vt,label:H,approach:!0}:null,Od(ot.firstChild,H),ot.setAttribute("aria-label",H))}let Z=E1(l,b,y,_);g=Z?.action||Z,C.classList.toggle("inspect",A);let wt=x?"Walking\u2026":v!==null?"Carriage in motion":g?.label;Od(F,ar(l)?"The moonlit piazza":f[p.area]),dr("walkUse").hidden=!wt,Od(D,wt||""),dr("walkUse").disabled=!!x||v!==null;for(let vt of b)vt.button.classList.toggle("closeTo",vt===Z&&!x&&!l.walking)}function Wt(Y,Z){T=Z,(a()==="world"||a()==="stride")&&yt(Y),p.area==="piazza"&&i.water(.045+.58*Math.exp(-((l.x-24.3)**2+(l.z-.42)**2)/18)),!(a()==="platform"||a()==="loggia")&&(l.dusk+=(Number(ar(l))-l.dusk)*Math.min(1,Y*(Wr?30:4)),l.runner+=be(p.runner-l.runner,-Y*6,Y*6),(Wr||l.path==="moon"||l.preview)&&(l.runner=p.runner),p.area==="wall"&&(l.x>10.45||p.peek)&&(S.cat=Wr?1:Math.min(1,S.cat+Y*.74)),kt(Y),d.draw(l,p,S,Wr?0:Z,a()),a()==="world"&&te())}function ht(Y){let Z=n.getBoundingClientRect();return d.pick((Y.clientX-Z.left)*2/Z.width-1,1-(Y.clientY-Z.top)*2/Z.height)}return n.onpointerdown=Y=>{!Y.isPrimary||a()!=="world"||(n.setPointerCapture(Y.pointerId),m={x:Y.clientX,y:Y.clientY,moved:!1})},n.onpointermove=Y=>{!m||!Y.isPrimary||!m.moved&&Math.hypot(Y.clientX-m.x,Y.clientY-m.y)<5||(m.moved=!0,nt((Y.clientX-m.x)*4.22/n.clientWidth),m.x=Y.clientX)},n.onpointerup=Y=>{if(!m||m.moved||a()!=="world"||v!==null)return;let Z=ht(Y);if(p.area==="wall"&&!l.path&&Z==="cat")Dt(p.crank===8?"slope":"linen");else if(typeof Z=="string"&&b.some(wt=>wt.id===Z))Dt(Z);else if(Z&&typeof Z!="string"&&!l.path)_=null,y=!1,bt(Z.x,Z.z);else if(l.path){let wt=n.getBoundingClientRect(),[vt,Pt]=ha(l);bt(Y.clientX<wt.left+wt.width*.5==Math.cos(l.yaw)>0?vt:Pt,.28)}m=null},n.onlostpointercapture=()=>{m=null},n.onclick=()=>{["talk","balance","release","pet"].includes(a())&&u("advance")},dr("walkUse").onclick=z,dr("turnL").onclick=()=>nt(.32),dr("turnR").onclick=()=>nt(-.32),{enter:U,pause:k,sync:O,update:q,key:j,tick:Wt,highlight:Dt,guide:()=>Dt(b.find(Y=>Y.primary)?.id),ride:d.ride,lookout:(Y,Z)=>x1(d,Y,Z,i,p),release:()=>{A=!1}}}var gi=Math.PI,Xr=gi/2,K1=n=>Math.min(1,Math.max(0,n)),b_=(n,t,e)=>n+(t-n)*e;function j1(n){let{root:t,box:e,ball:i,cyl:s,plane:r,tex:o,mat:a,contact:c,mark:h,group:u,round:f,surface:d}=n,l=a(16768680,o("calce")),p=a(16772557,o("calce",65,127,727,822)),S=a(16767916,o("booth",388,615,719,160)),m=a(16768940,o("booth",224,506,695,67)),x=a(11396316,o("booth",434,27,706,404)),_=a(16640464,o("atelier",528,727,921,22)),y=a(16777215,o("atelier",241,319,78,76)),v=a(16777215,o("atelier",1649,313,85,81)),w=a(15246137,null,{roughness:.32,metalness:.28}),M=d(384,64,W=>{let dt=W.createLinearGradient(0,0,384,0);for(let[Ft,Kt]of[[0,"#9c4927"],[.1,"#f3af5c"],[.2,"#d45319"],[.32,"#90341f"],[.44,"#f3821d"],[.47,"#ffdd86"],[.51,"#f78223"],[.66,"#a5381d"],[.78,"#cf6334"],[.93,"#ffbd6e"],[1,"#9c4927"]])dt.addColorStop(Ft,Kt);W.fillStyle=dt,W.fillRect(0,0,384,64);for(let Ft=0;Ft<47;Ft++)W.fillStyle=Ft%2?"#86200619":"#ffb96427",W.fillRect(Ft*41%384,Ft*23%64,94,1)}),b=a(16772307,M,{roughness:.38,metalness:.24}),g=a(16773078,null,{roughness:.36}),T=2184315,A=1532262,C=14915393,R=3484722,D=12132646,F=16768672,U=16762985,k=6433565,O=16774363,q=(W,...dt)=>new Ue({map:o(W,...dt),alphaTest:.4,side:we}),at=W=>new Ue({color:W,side:we});function ut(W,dt,Ft=0,Kt=0,pe=0,De=t){return n.mesh(W,Ft,Kt,pe,dt,De)}function nt(W,dt,Ft,Kt,pe,De){return ut(new Un(Kt.map(([xe,tn])=>new Et(xe,tn)),28),pe,W,dt,Ft,De)}function bt(W,dt,Ft,Kt,pe,De,xe){return ut(new oe(Kt,pe,6,28),De,W,dt,Ft,xe)}function Dt(W,dt,Ft,Kt){let pe=new ri(W.map(De=>new V(...De)));return ut(new oi(pe,Math.max(5,W.length*3),dt,7),Ft,0,0,0,Kt)}function ne(W,dt,Ft,Kt,pe,De,xe){let tn=new pn(W.map(([Ye,$n])=>new Et(Ye,$n)));return ut(new Nn(tn,{depth:dt,bevelEnabled:!1}),Ft,Kt,pe,De,xe)}function gt(W,dt,Ft=0,Kt=850){e((W+dt)/2,(Ft+Kt)/2,-26,dt-W,Kt-Ft,52,p),Ft||(e((W+dt)/2,14,5,dt-W,28,10,A),e((W+dt)/2,30,8,dt-W,5,16,_))}function K(W,dt,Ft){let pe=Ft<100?22:29,De=[[Ft,Ft],[-Ft,Ft],[-Ft,0]];for(let xe=1;xe<=15;xe++)De.push([-Ft*Math.cos(xe*gi/15),Ft*Math.sin(xe*gi/15)]);ne(De,51,14850913,W,dt,-52);for(let xe=0;xe<15;xe++){let tn=xe*gi/15,Ye=tn+gi/15-.01,$n=Ft+pe+(xe===7?9:0),Kn=[[Ft,tn],[$n,tn],[$n,Ye],[Ft,Ye]].map(([Bn,Tn])=>[Bn*Math.cos(Tn),Bn*Math.sin(Tn)]);ne(Kn,22,[15973509,16238993,15378549,16767650][xe%4],W,dt,-4)}for(let xe of[-1,1]){let tn=W+xe*(Ft+pe*.5);e(tn,dt/2,3,pe,dt,19,15973765),e(tn,dt/2,14,pe*.7,dt,8,16768677);for(let Ye of[0,dt-31])e(tn,Ye+15,11,pe+9,29,29,14322010),e(tn,Ye+31,12,pe+15,9,39,F)}}gt(-55,24),gt(24,194,439),gt(194,562),gt(562,1116,0,221),gt(562,1116,564),gt(1116,1340),gt(1340,1632,507),gt(1632,1727),K(109,354,85),K(1486,361,146);for(let W of[625,762])e(836,W,26,1672,42,71,S),e(836,W-21,41,1672,8,51,m);for(let W of[66,335,655,981,1306,1601])e(W,663,208,39,50,483,S),e(W,603,30,43,31,73,m),e(W,620,87,34,27,112,S).rotation.x=-.53;let Ct=new Ue({colorWrite:!1,depthWrite:!1,side:we});function z(W,dt,Ft,Kt,pe,De){let xe=r(dt,Ft,Kt,pe,De,Ct,W);xe.castShadow=xe.receiveShadow=!1}let j=u(0,0,0);z(j,109,184,3,162,368),e(37,-18,-310,406,36,626,S,j),e(-97,363,-336,48,741,673,l,j),e(28,372,-607,377,765,49,l,j),e(208,370,-316,42,750,549,S,j);for(let W=0;W<13;W++){let dt=(W+1)*32,Ft=39-47*W;if(e(66,dt/2,Ft,255,dt,48,S,j),e(66,dt,Ft+1,258,9,55,m,j),e(66,dt-4,Ft+26,255,4,5,C,j),W%2===0){let Kt=nt(153,dt,Ft,[[8,0],[8,8],[5,14],[9,46],[4,65],[4,89],[8,94],[7,108]],S,j);Kt.rotation.y=W}}Dt([[153,137,50],[153,532,-525]],9,m,j),i(153,143,50,13,13,13,w,j),h(109,j,110,142,37),c(97,.5,54,154,64);let yt=u(243,497,38);Dt([[0,39,-39],[0,61,1],[0,68,47],[0,28,47]],4,R,yt),s(0,34,47,8,33,27,R,yt),s(0,-4,47,26,18,48,at(16768140),yt);for(let W of[-1,1])e(20*W,-3,58,4,49,5,R,yt).rotation.z=-W*.14;s(0,-28,47,26,13,9,R,yt),i(0,-39,47,8,9,8,w,yt);let kt=d(128,128,W=>{let dt=W.createRadialGradient(64,64,8,64,64,64);dt.addColorStop(0,"#ffeda3b5"),dt.addColorStop(.38,"#ffb94069"),dt.addColorStop(1,"#ff982300"),W.fillStyle=dt,W.fillRect(0,0,128,128)}),te=new Ue({map:kt,transparent:!0,depthWrite:!1,blending:Wi});r(0,-2,84,196,196,te,yt);let Wt=u(284,0,4);e(0,193,3,118,386,10,S,Wt),e(0,186,11,101,365,7,R,Wt),e(0,389,15,137,15,39,m,Wt);let ht=u(-51,0,20,Wt);ht.rotation.y=-.99,e(51,183,0,102,365,15,x,ht);for(let W of[91,264])e(51,W,8,81,153,6,_,ht),e(51,W,12,65,138,10,A,ht);i(90,170,18,8,8,9,w,ht);let Y=u(20,241,39,Wt);Y.rotation.z=-.11,Dt([[-20,50,0],[-15,71,0],[14,71,0],[22,52,0]],4,k,Y),e(0,74,-7,10,11,31,w,Y),e(0,0,0,58,111,33,D,Y);for(let W of[-1,1])e(0,W*37,0,60,10,36,8790308,Y),e(0,W*37,19,16,12,4,w,Y);e(0,4,19,38,24,3,F,Y),Dt([[23,49,16],[39,27,16],[36,-21,15]],2.5,D,Y),bt(36,-27,15,6,2,w,Y),e(36,-41,15,4,19,4,w,Y),e(33,-47,15,10,5,5,w,Y);for(let W of[0,1,2])e(-27+W*6,223,27,5,141,9,U,Wt).rotation.z=.1;c(307,1,77,64,62),h(286,Wt,301,242,79);let Z=r(737,337,-742,2840,1362,q("marina"));Z.castShadow=Z.receiveShadow=!1;let wt=u(1486,0,-6);e(0,-12,-245,781,24,500,14058849,wt);for(let W=-7;W<=7;W++){let dt=W*54;nt(dt,0,-340,[[12,0],[12,9],[7,17],[8,25],[16,43],[14,65],[6,86],[6,102],[13,108],[13,116]],F,wt)}e(0,118,-340,822,18,41,16768420,wt),e(0,131,-340,822,12,53,O,wt),e(0,5,-22,292,11,55,F,wt);for(let W of[-1,1]){let dt=u(142*W,0,1,wt);dt.rotation.y=-W*1.38,e(-W*68,178,0,136,355,15,A,dt);for(let Ft of[10,122])e(-W*Ft,178,10,18,350,8,_,dt);for(let Ft of[71,245]){e(-W*66,Ft,7,99,131,10,x,dt);for(let Kt=0;Kt<8;Kt++)e(-W*66,Ft+14*Kt-49,13,95,12,5,_,dt).rotation.x=.36}i(-W*119,148,20,8,8,8,w,dt)}z(wt,0,187,6,284,374),h(1485,wt,1486,167,8);let vt=u(1325,242,44);e(-14,0,-11,56,18,14,S,vt),e(1,0,3,64,7,8,w,vt),i(27,9,3,6,14,6,w,vt),Dt([[-47,215,2],[-54,44,3],[-44,-22,5],[19,1,8]],2.5,k,vt),Dt([[10,-2,5],[31,19,4],[43,7,6],[40,-11,7],[12,0,5]],4,D,vt);let Pt=u(839,220,5);for(let W of[-1,1]){e(270*W,172,-6,19,340,41,S,Pt);let dt=u(259*W,0,-2,Pt);dt.rotation.y=-W*1.94;for(let Ft of[0,104])e(-W*Ft,171,0,9,333,16,m,dt);for(let Ft of[8,120,230,333])e(-W*52,Ft,0,107,9,14,m,dt)}e(0,343,0,591,25,56,S,Pt),e(0,-2,21,609,19,120,m,Pt),e(0,-14,59,620,9,55,F,Pt),e(0,371,42,634,8,9,w,Pt);for(let W of[-1,1])i(319*W,371,42,11,11,11,w,Pt);function ot(W){let dt=new ae(1,1,32,22),{position:Ft,uv:Kt}=dt.attributes;for(let xe=0;xe<Ft.count;xe++){let tn=Kt.getX(xe),Ye=1-Kt.getY(xe),$n=Math.cos(tn*9*gi+.6*Ye),Kn=272+11*Ye-31*Math.cos(Ye*gi*1.5)+(tn-.5)*(103-57*Math.sin(Ye*gi));Ft.setXYZ(xe,Kn*W,362-337*Ye-32*tn*Ye,47+12*$n+23*Ye),Kt.setXY(xe,tn,Ye)}W>0&&dt.index.array.reverse(),dt.computeVertexNormals();let pe=a(16773076,o("atelier",520,74,39,170),{side:we});ut(dt,pe,0,0,0,Pt);for(let xe=-2;xe<=2;xe++)bt(W*(244+xe*18),365,42,10,2.2,w,Pt).rotation.y=Xr;let De=u(W*291,157,74,Pt);De.rotation.z=-W*.24,e(0,0,0,58,7,6,C,De),e(0,6,0,57,4,5,F,De),s(W*20,-21,0,3,9,33,C,De)}ot(1),ot(-1);let St=u(852,489,-65),qt=[],H=[];for(let W of[-1,1]){let dt=u(0,0,0,St);dt.rotation.y=-.18*W,e(W*101,9,0,207,8,8,m,dt),Dt([[193*W,9,0],[213*W,19,-4],[219*W,70,0]],3,w,dt),e(W*219,70,0,23,8,21,S,dt);for(let Ft=0;Ft<3;Ft++){let Kt=u((39+65*Ft)*W,0,6,dt);H.push(Kt);let pe=3940401;i(0,-10,0,10,10,3,pe,Kt),i(-8,-11,0,6,6,3,pe,Kt),ne([[-6,-18],[-19,-46],[19,-46],[6,-18]],3,pe,0,0,0,Kt),Dt([[-25,-27,2],[0,-20,2],[25,-27,2]],3,pe,Kt),Dt([[6,-44,1],[9,-64,1],[14,-64,1]],3.5,pe,Kt);let De=u(-7,-44,1,Kt);e(-1,-9,0,6,21,3,pe,De);let xe=e(-5,-19,1,12,6,3,pe,De);qt.push({leg:De,shoe:xe}),ne([[-9,-12],[10,-18],[-6,-23],[-25,-16],[-21,-11]],2,D,0,0,4,Kt),e(0,4,4,4,14,5,U,Kt).rotation.z=.08*W}}let Yt=u(1050,275,-77);e(-28,-29,0,156,9,18,S,Yt);for(let W of[-74,38])e(W,-36,24,13,14,63,w,Yt),e(W,-50,8,9,31,10,w,Yt);r(0,30,23,111,111,te,Yt),s(0,0,0,18,22,36,w,Yt),s(0,32,0,17,15,33,at(16771217),Yt),s(0,59,0,7,25,20,w,Yt),i(0,71,0,8,7,8,w,Yt);for(let W of[-1,1])e(W*15,34,2,4,42,4,R,Yt);let Vt=a(16639686,o("atelier",520,539,297,34)),P=a(9426136,o("atelier",540,543,109,24)),E=u(827,0,235);e(0,78,-1,599,148,157,x,E),e(0,14,1,609,14,160,_,E);for(let W of[-221,-74,74,221]){e(W,72,80,143,80,13,_,E),e(W,70,88,120,58,6,A,E),e(W,70,91,105,45,5,P,E);for(let dt of[-1,1])i(W+56*dt,71,92,3,3,2,w,E);e(W,131,80,144,30,15,Vt,E),i(W,130,90,9,4,5,w,E)}for(let W of[-290,-147,0,147,290])e(W,82,84,9,121,12,_,E),e(W,32,85,15,14,16,m,E);e(0,149,0,606,10,169,S,E),f(0,161,0,618,18,185,5,m,E),e(0,158,94,611,4,3,U,E),c(819,0,253,418,170);let J=a(16773076,o("workshop",151,327,43,105));e(-140,153,94,67,16,13,m,E);let et=new ae(1,1,22,15);for(let W=0;W<et.attributes.position.count;W++){let dt=et.attributes.uv.getX(W),Ft=et.attributes.uv.getY(W),Kt=Math.sin(dt*gi*7+Ft*.7);et.attributes.position.setXYZ(W,dt*85+Ft*11,(1-Ft)*9*Math.cos(dt*4)+103*Ft,Kt*5+Math.sin(Ft*gi)*7)}et.computeVertexNormals(),ut(et,J,-193,53,106,E);let rt=u(443,0,182);e(0,85,0,156,162,271,14258783,rt);for(let W of[-1,1])e(W*72,76,142,15,140,20,F,rt);f(0,78,137,126,112,14,6,R,rt),f(0,73,146,98,73,11,5,2499377,rt),e(0,69,153,82,55,6,4859422,rt),e(0,117,156,85,6,12,w,rt);for(let W=0;W<4;W++)i(-42+W*27,77,155,6,4,3,R,rt);f(0,156,2,180,17,285,4,R,rt);for(let W=-1;W<=1;W++)bt(0,167,W*86,32,3,2434092,rt).rotation.x=Xr;c(423,0,245,152,150);let Nt=u(437,170,251);nt(0,0,0,[[0,0],[40,0],[47,6],[50,54],[51,57],[0,57]],b,Nt);for(let W of[6,51,57])bt(0,W,0,W<10?47:50,1.9,w,Nt).rotation.x=Xr;for(let W of[-1,1])Dt([[W*46,43,14],[W*65,46,16],[W*68,47,-12],[W*46,42,-15]],3,w,Nt);nt(0,56,0,[[51,0],[52,3],[33,10],[12,14],[0,14]],w,Nt),i(0,74,0,9,7,9,R,Nt),h(437,Nt,437,232,290);let Zt=d(64,128,W=>{let dt=W.createRadialGradient(32,64,0,32,64,42);dt.addColorStop(0,"#fffedc9c"),dt.addColorStop(1,"#fff3e400"),W.fillStyle=dt,W.fillRect(0,0,64,128)}),_t=Array.from({length:6},()=>r(0,0,0,44,88,new Ue({map:Zt,transparent:!0,depthWrite:!1}),Nt)),xt=u(446,0,4);for(let W=0;W<5;W++)for(let dt=0;dt<3;dt++)e(-83+42*W,224+dt*42,0,41,41,12,(W+dt)%2?y:v,xt);e(0,347,19,203,6,23,w,xt);for(let[W,dt]of[[-55,34],[5,22],[58,28]]){let Ft=u(W,277+dt*.26,39,xt);Ft.rotation.z=W*.003,e(0,41,0,8,57,6,S,Ft),bt(0,64,0,7,2,w,Ft),s(0,0,0,dt,dt*.84,15,b,Ft).rotation.x=Xr,bt(0,0,9,dt,2,w,Ft),bt(0,0,8,dt*.74,1,15108678,Ft)}e(0,392,83,207,37,175,m,xt),e(0,374,85,219,11,191,S,xt),e(0,409,76,219,11,182,F,xt),ne([[-96,0],[96,0],[44,139],[44,209],[-44,209],[-44,139]],142,16768689,0,414,0,xt),e(0,550,70,101,13,156,S,xt),e(0,466,146,59,59,9,v,xt);for(let W of[-1,1])e(W*71,479,144,7,132,8,F,xt).rotation.z=W*.365;let Ot=u(593,268,115);Ot.rotation.y=-.06,f(0,0,-3,131,86,47,12,S,Ot),f(0,0,19,124,81,9,8,w,Ot),e(0,0,24,119,75,3,a(16777215,o("workshop",146,678,433,244)),Ot);for(let W of[-1,1])i(W*41,-23,30,7,7,5,w,Ot);let fe=i(29,10,27,16,16,2,new Ue({color:16768900,transparent:!0,opacity:.6}),Ot);h(585,Ot,589,278,146);let G=u(759,0,134);r(0,186,0,173,386,q("supper",50,76,326,740),G).castShadow=!0,h(761,G,791,282,148);let Q=u(724,173,276);i(0,10,0,42,15,27,13463075,Q),i(0,15,0,40,14,24,15639368,Q);for(let W of[-17,0,17])i(W,25,0,4,3,15,16768931,Q).rotation.y=-.53;h(725,Q,725,188,306),c(837,170,260,137,63),f(828,175,246,144,9,107,4,m);let it=Array.from({length:3},(W,dt)=>{let Ft=u(785+dt*33,180,226+dt%2*25);return nt(0,0,0,[[0,0],[9,0],[16,7],[17,16],[13,24],[4,28],[2,34],[0,34]],dt===1?14918237:15842676,Ft),i(-7,19,13,3,6,2,16768410,Ft),s(0,33,0,1,3,7,k,Ft),Ft}),Tt=u(833,183,284);e(-26,0,0,43,4,9,S,Tt),ne([[-5,-6],[66,4],[36,12],[-5,12]],2,12701395,0,0,0,Tt).rotation.x=Xr,Tt.rotation.y=.04;let Ht=u(1011,170,216);h(1008,Ht),f(0,3,0,177,9,102,4,g,Ht),f(0,8,0,148,5,82,2,6786448,Ht),Dt([[4,0,-47],[4,68,-47],[4,76,-10],[4,57,3]],5,w,Ht);for(let W of[-1,1])s(W*24,13,-44,7,9,21,w,Ht),e(W*24,25,-44,26,5,5,g,Ht);let X=i(4,50,3,2,4,2,13232889,Ht),Rt=u(1e3,181,279);for(let W=-1;W<2;W++){let dt=u(W*64,20,0,Rt);dt.rotation.x=.41,s(0,0,0,30,26,6,g,dt).rotation.x=Xr,bt(0,0,3,26,2,A,dt),W===1&&(ne([[-15,-6],[15,-6],[10,-12],[-11,-12]],1,A,0,0,4,dt),ne([[-3,13],[-3,-4],[-14,-4]],1,A,0,0,4,dt),ne([[3,10],[3,-4],[12,-4]],1,A,0,0,4,dt),e(0,4,5,1.3,24,1,A,dt));for(let Ft of[-1,1])e(Ft*12,-16,8,4,16,5,m,dt)}h(1008,Rt,1008,205,288);let ft=u(1209,0,213);f(0,61,0,135,118,147,7,g,ft);for(let W of[13,107])e(0,W,0,139,8,151,A,ft);f(0,127,0,151,21,157,5,m,ft);let Lt=d(256,128,W=>{W.fillStyle="#205461",W.textAlign="center",W.textBaseline="middle",W.font="italic bold 64px Georgia",W.fillText("Farina",128,66),W.strokeStyle="#976532",W.lineWidth=3,W.beginPath(),W.ellipse(128,64,121,49,0,0,gi*2),W.stroke()});r(0,62,75,118,61,new Ue({map:Lt,transparent:!0,depthWrite:!1}),ft),c(1211,.4,229,128,136),h(1200,ft,1200,104,286);let Ut=u(1219,0,51);for(let W of[265,403,522]){e(0,W,0,169,14,99,m,Ut),e(0,W-7,47,175,9,14,S,Ut);for(let dt of[-1,1])e(dt*61,W-30,-17,14,12,63,S,Ut).rotation.x=-.73}let Mt=o("workshop",884,826,128,111);Mt.wrapS=Yn,Mt.repeat.x=3;let Xt=a(16773072,Mt);for(let[W,dt,Ft,Kt]of[[-25,410,0,1.05],[31,410,16,.6],[22,529,0,.94]]){let pe=u(W,dt,Ft,Ut);pe.scale.setScalar(Kt),nt(0,0,0,[[0,0],[24,0],[23,5],[29,29],[24,50],[15,62],[16,69],[20,73],[18,77],[14,77],[11,62],[0,54]],Xt,pe);for(let[De,xe]of[[21,6],[17,71]])bt(0,xe,0,De,2,T,pe).rotation.x=Xr;Dt([[18,58,0],[37,61,0],[37,45,0],[24,31,0]],3,g,pe)}let Jt=u(-39,529,4,Ut);s(0,13,0,25,20,26,b,Jt),s(0,27,0,28,28,7,b,Jt);for(let W=0;W<13;W++){let dt=i(18*Math.cos(W*2.4),32+W%3*6,14*Math.sin(W*2.4),13,19,8,W%2?3371082:8492342,Jt);dt.rotation.z=1.6*Math.cos(W*2.4)}for(let W=0;W<7;W++)i(-14-W*5,31-W*W*2,13+W*7,10,13,8,6323764,Jt).rotation.z=-.62;let ge=u(4,272,8,Ut);nt(0,0,0,[[0,0],[19,0],[20,5],[42,17],[46,28],[39,26],[33,20],[0,12]],A,ge),bt(0,28,0,45,2,g,ge).rotation.x=Xr;for(let W=0;W<6;W++){let dt=2*gi*W/5,Ft=W===5?0:25*Math.cos(dt),Kt=W===5?0:23*Math.sin(dt),pe=W===5?49:31;i(Ft,pe,Kt,15,12,13,16760084,ge).rotation.z=W*.6,i(Ft+7,pe+9,Kt,11,4,6,5603645,ge).rotation.z=.51}let ve=q("supper",667,204,125,118);for(let W of[1266,1582]){let dt=u(W,0,-129);nt(0,0,0,[[0,0],[24,0],[29,9],[39,56],[45,60],[45,69],[34,69],[0,35]],b,dt);for(let Ft of[-.65,.44])r(1,108,5,132,112,ve,dt).rotation.y=Ft}for(let[W,dt]of[[667,133],[966,120]]){e(W,204,-76,dt,51,43,b);for(let Ft=0;Ft<3;Ft++){let Kt=r(W+(Ft-1)*38,247+Ft%2*9,-68+Ft*4,75,61,ve);Kt.rotation.z=Ft*.32-.24}}let un=3367473;Dt([[1312,357,27],[1353,483,29],[1468,528,30],[1577,523,38],[1645,438,31]],3.5,un);for(let W=0;W<35;W++){let dt=gi*(W+.1)/35,Ft=1486+173*Math.cos(dt),Kt=355+183*Math.sin(dt),pe=i(Ft,Kt,31,23,11,9,W%2===0?un:6390577);pe.rotation.z=dt+(W%2?1:-1),W%5===1&&(r(Ft,Kt,43,60,53,ve).rotation.z=dt-.7)}return(W,dt,Ft,Kt,pe=-99)=>{let{p:De,s:xe}=W;Y.visible=!xe.cloth;let tn=!xe.broadcastDone;fe.visible=tn;let Ye=De.x-759-(Kt.position.x-759)*(400+(De.y-682)*5-134)/(Kt.position.z-134);G.scale.x=Ye>0?-1:1,G.visible=!xe.cloth,G.rotation.y=Math.atan2(Kt.position.x-759,Kt.position.z-134),G.position.y=Math.sin(dt*2),Rt.visible=!xe.plates&&!xe.set&&!!De.hello,Q.position.x=De.crust?744:De.hello?b_(718,981,xe.reduced?0:K1(1-(W.t-Ft)*1.8)):981,Q.scale.x=De.crust?.73:1,St.visible=!!De.hello;let $n=xe.reduced?0:Math.sin(gi*K1((W.t-pe)*1.4));qt.forEach(({leg:Kn,shoe:Bn},Tn)=>{Kn.rotation.z=$n*1.1,Bn.visible=xe.shoe||Tn!==0,H[Tn].rotation.z=-.03+$n*.09}),it[0].position.x=785+(tn?Math.sin(dt*1.6)*4:0),X.position.y=50-40*(dt*1.2%1)**3,X.visible=!xe.reduced&&dt*1.2%1>.5,_t.forEach((Kn,Bn)=>{let Tn=(dt*.44+Bn/6)%1;Kn.position.set(Math.sin(dt+Bn)*12+(Bn%2?15:-15),72+Tn*89,8),Kn.material.opacity=.44*Math.sin(gi*Tn)})}}var{PI:Pf}=Math;function Q1(n){let{root:t,box:e,ball:i,cyl:s,plane:r,tex:o,mat:a,group:c,round:h,mark:u,contact:f,surface:d}=n,l=a(16760404,null,{metalness:.18,roughness:.36}),p=d(512,512,z=>{z.fillStyle="#b45c31",z.fillRect(0,0,512,512);for(let j=0;j<600;j++){let yt=j*7.831%513;z.beginPath(),z.moveTo(0,yt),z.bezierCurveTo(85,yt+Math.cos(j/40)*7,320,yt-13*Math.sin(j/60),512,yt+Math.cos(j/21)*5),z.strokeStyle=["#ffe2a14f","#4e182d3a","#64222346"][j%3],z.lineWidth=1+j%4,z.stroke()}}),S=a(15125692,p),m=a(16775922,p),x=a(3234658),_=14584139,y=a(16041390,o("calce")),v=(...z)=>a(16777215,o(...z)),w=(...z)=>a(16777215,o(...z),{alphaTest:.4,side:we});function M(z,j,yt,kt,te){s(z,j+kt/2,yt,10,7,kt,S,te);for(let Wt of[.09,.83])i(z,j+kt*Wt,yt,12,11,12,_,te)}e(253,550,-18,506,1100,36,y),e(1124,550,-18,456,1100,36,y),e(701,106,-18,390,212,36,y),e(701,879,-18,390,442,36,y),e(1516,865,-18,328,470,36,y),e(1656,315,-18,32,630,36,y);for(let z of[697,1001])e(836,z,10,1672,27,45,m);e(667,24,14,1334,48,28,S);let b=c(701,212,0);u(740,b,717,430,44),r(703,415,-522,2140,952,new Ue({map:o("marina")}));let g=[];for(let z of[-1,1]){e(z*202,223,-20,26,451,116,m,b),e(z*207,223,42,40,467,18,x,b),e(z*215,223,52,7,469,4,_,b);let j=c(z*187,0,4,b);g.push(j),e(-z*93,217,-7,186,434,17,x,j),r(-z*93,217,2,186,432,v("shutters",z<0?151:270,387,114,370),j);for(let ht=43;ht<402;ht+=26)e(-z*93,ht,4,139,5,9,2775388,j).rotation.x=-.33;for(let ht of[68,361])e(-z*20,ht,9,57,10,11,4729114,j);i(-z*171,211,14,6,6,8,l,j);let yt=20,kt=new ae(92,443,yt,12),te=kt.attributes.position;for(let ht=0;ht<te.count;ht++){let Y=te.getX(ht),Z=te.getY(ht);te.setXYZ(ht,Y*(.78+.26*Math.sin(Z/72))+z*19*Math.cos(Z/73),Z+5*Math.sin(Y/6),11*Math.sin(Y/4+Z/120))}kt.computeVertexNormals();let Wt=new Ke(kt,a(16771798,o("atelier",z<0?494:1412,73,73,415),{side:we}));Wt.position.set(z*201,235,76),Wt.castShadow=!0,b.add(Wt)}e(0,452,38,464,23,79,m,b),e(0,0,14,468,27,144,m,b),e(0,-112,51,419,204,122,x,b),r(0,-106,113,413,181,v("atelier",531,527,913,195),b);for(let z=0;z<4;z++)for(let j=-1;j<=1;j++)i(j*136,-50-40*z,116,7,5,7,l,b);e(0,-13,65,447,18,149,m,b),f(695,0,119,355,94);let T=new er(16768917,0,1060,1.5);T.position.set(666,413,148),t.add(T);let A=c(225,0,0),C=[0,137,242,414,529,669],R=[739,580,484,303,177,30];e(0,334,12,389,668,24,x,A);for(let z of[-1,1])e(z*196,334,63,18,668,126,m,A);for(let z=0;z<C.length;z++){let j=C[z];if(e(0,j+6,71,410,12,142,m,A),z===0)continue;let yt=j-C[z-1];r(0,j-yt/2,35,378,yt,v("atelier",77,R[z],390,R[z-1]-R[z]),A)}for(let z=0;z<12;z++){let j=59+z*21%34;e(-170+16*z,149+j/2,86,15,j,72,[11626295,15119228,2446423,10959398][z%4],A),e(-170+16*z,156+j/2,123,14,4,2,l,A)}for(let z=0;z<4;z++){let j=-100+59*z,yt=[3237907,11217434,16751887,81e3][z];s(j,462,95,20,23,66,yt,A),s(j,498,95,14,21,10,yt,A),s(j,508,95,15,16,11,_,A)}let D=c(426,367,149);s(0,0,0,25,20,62,6369062,D),s(0,0,0,26,21,48,new Ue({color:16762218}),D),s(0,45,0,8,32,26,l,D);for(let z of[-1,1])s(z*18,0,16,2,2,58,S,D);let F=new er(16755526,4700,366,1.43);F.position.set(0,0,48),D.add(F);let U=c(403,503,195);u(470,U,477,460,199),e(0,0,0,440,2,2,15849131,U);for(let z=0;z<6;z++){let j=c(-173+z*67,-17,0,U),yt=2693165;i(0,0,0,11,11,3,yt,j),i(-10,-1,0,6,5,2,yt,j),s(0,-22,0,6,17,27,yt,j).scale.z=.21;for(let kt of[-1,1])e(kt*15,-19,0,19,6,3,yt,j).rotation.z=-kt*.28,e(kt*7,-44,0,6,20,3,yt,j),e(kt*9,-54,0,11,6,3,yt,j);e(0,-10,4,23,6,3,14759958,j),e(-18,-7,4,21,6,3,14759958,j).rotation.z=-.28}let k=c(207,0,262);f(0,0,14,355,211,k);for(let z of[-185,185])for(let j of[-99,99]){let yt=z<0?318:192;M(z,0,j,yt,k),i(z,yt,j,16,21,16,l,k),s(z,yt-22,j,14,14,9,_,k)}e(-187,184,0,19,211,184,m,k);for(let z of[-82,82])e(-187,182,z,27,180,7,l,k);e(0,71,0,371,43,211,m,k),h(0,114,0,369,60,210,22,16770233,k),h(-128,164,0,101,53,191,25,16772296,k).rotation.z=-.29;let O=r(-81,193,26,145,107,w("nina",185,503,240,161),k);O.rotation.z=1.21;let q=c(57,0,0,k),at=a(16026196,o("calce"));h(0,151,0,247,79,228,30,at,q),h(0,105,103,241,125,22,10,11938086,q),r(0,91,116,242,78,w("details",0,14,713,230),q),h(-104,170,0,39,53,220,13,16769446,q);for(let z=0;z<8;z++)h(-66+23*z,190,0,4,3,180,1,16763765,q);for(let z of[-103,103])h(4,52,z,388,13,9,3,_,k);let ut=c(316,248,157);u(270,ut,316,266,174),ut.rotation.y=.14,ut.rotation.x=-.13,e(0,0,0,128,99,13,S,ut),e(0,0,7,118,89,4,l,ut),r(0,0,10,109,78,v("ferry"),ut),e(316,193,108,129,13,135,m);for(let z of[269,363])M(z,0,158,189,t);let nt=c(972,0,189);u(1e3,nt,968,243,247),f(0,0,10,249,154,nt);for(let z of[-127,127])for(let j of[-72,72])M(z,0,j,159,nt);e(0,133,0,273,43,152,S,nt),r(0,133,77,264,40,v("workshop",263,350,281,51),nt),e(0,161,0,312,19,195,m,nt),r(0,171,0,178,129,v("rooftops"),nt).rotation.x=-Pf/2;let bt=r(9,250,7,128,158,w("props",1200,510,270,328),nt),Dt=e(89,175,26,74,5,5,16166695,nt);Dt.rotation.y=-1.35,s(118,198,-44,19,16,55,x,nt);for(let z=0;z<6;z++)s(119+(z-3)*4,245,-43,2,2,89,z%2?_:l,nt).rotation.z=(z-3)*.14;e(995,486,8,132,134,17,m),r(995,486,18,114,112,v("atelier",1652,302,91,87)),e(995,355,47,196,19,102,m);for(let z of[941,1002,1058]){let j=z===941?23:z===1002?31:17;i(z,365+j,48,22,j,21,16768963),s(z,372+j*2,48,15,10,18,x),s(z,381+j*2,48,16,16,3,l),s(z,368+j,48,22,22,7,1463158)}let ne=c(1221,0,100);u(1226,ne,1226,324,202),e(0,253,0,217,474,176,x,ne),r(0,253,89,211,464,v("doorway",540,360,446,657),ne);for(let z of[-100,100]){let j=c(Math.sign(z)*109,247,0,ne);j.rotation.y=Math.sign(z)*Pf/2,e(0,0,0,158,401,4,1591113,j);for(let yt of[-1,1])e(yt*71,0,4,6,380,4,11896135,j),e(0,yt*187,4,148,6,4,11896135,j),e(0,yt*93,3,122,163,7,3694686,j);e(z,249,94,12,448,18,m,ne);for(let yt of[-54,54])i(z,19,yt,16,21,16,S,ne)}for(let z of[37,472,494])e(0,z,1,242,16,205,m,ne);for(let z of[-11,11])i(z,228,105,8,8,11,l,ne);f(0,0,42,196,195,ne);let gt=c(1496,0,0);u(1486,gt,1496,249,13),e(0,325,-421,326,922,36,y,gt),e(0,147,-395,171,124,24,S,gt),r(0,147,-382,153,109,v("vespers"),gt);for(let z of[-1,1])e(154*z,254,-207,21,769,415,y,gt),e(145*z,317,22,24,634,78,m,gt),e(145*z,311,65,13,606,10,_,gt);e(0,625,14,339,47,102,m,gt),e(0,645,15,355,17,121,_,gt);for(let z=0;z<9;z++){let j=-23*z,yt=-20-z*42;e(0,j-14,yt,287,28,44,m,gt),s(113,j+63,yt,5,6,129,S,gt),i(113,j+127,yt,8,8,8,l,gt)}e(113,47,-164,14,14,399,_,gt).rotation.x=-.5,e(0,0,9,286,7,57,m,gt);let K=new er(16756051,6400,611,1.38);K.position.set(0,160,-220),gt.add(K);let Ct=d(720,432,z=>{z.fillStyle="#94301e",z.fillRect(0,0,720,432);for(let[j,yt,kt]of[[7,"#ffb854",3],[17,"#502134",10],[28,"#ffdc92",6],[58,"#ec8a42",3],[66,"#ffbe5b",5]])z.strokeStyle=yt,z.lineWidth=kt,z.strokeRect(j,j,720-j*2,432-j*2);for(let j=45;j<708;j+=30)for(let yt=45;yt<406;yt+=31){z.save(),z.translate(j,yt),z.rotate(Pf/4);let kt=j<70||j>650||yt<70||yt>362;z.fillStyle=kt?"#ffdd91":"#ae4928",z.fillRect(-7,-7,14,14),z.restore()}});return r(579,.35,605,651,389,a(16771794,Ct)).rotation.x=-Pf/2,(z,j,yt,kt,te,Wt)=>{g[0].rotation.y=te*1.97,g[1].rotation.y=-te*1.97,T.intensity=te*44e3,U.visible=!z.s.down,bt.visible=!z.p.pipGone,bt.rotation.y=Math.atan2(kt.position.x-981,kt.position.z-196),Dt.visible=!z.s.pencil,O.visible=Wt>=.58}}var{sin:S_,cos:w_,PI:Gd}=Math,{clamp:zd,lerp:_o}=Si,Xc=1672,Yc=941,T_=new Re,A_=new ae,E_=new Ve(1,20,12);function kd(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),i);let s=new Dn(i);return s.colorSpace=en,s.anisotropy=4,s}function C_(n){let t=new $e,e=new Map,i=new Map,s=new Map,r=[];function o(w,M,b,g,T){let A=[w,M,b,g,T].join("/");if(!s.has(A)){let R=function(){let D=n.art(w);if(!D)return!1;if(C.dispose(),g){let F=C.image;F.width=g,F.height=T,F.getContext("2d").drawImage(D,M,b,g,T,0,0,g,T)}else C.image=D;return C.needsUpdate=!0,!0},C=kd(1,1,()=>{});R()||r.push(R),s.set(A,C)}return s.get(A)}let a=(w=16777215,M=null,b={})=>new eo({color:w,map:M,roughness:.83,...b});function c(w,M,b,g,T){return M.position.set(b,g,T),(w||t).add(M),M}function h(w,M,b,g,T,A){typeof T=="number"&&(i.has(T)||i.set(T,a(T)),T=i.get(T));let C=c(A,new Ke(w,T),M,b,g);return C.castShadow=C.receiveShadow=!T.transparent&&!T.isMeshBasicMaterial,C}function u(w,M,b,g){return c(g,new $e,w,M,b)}function f(w,M,b,g,T,A,C,R,D){let F=h(w,M,b,g,R,D);return F.scale.set(T,A,C),F}let d=(w,M,b,g,T,A,C,R)=>f(T_,w,M,b,g,T,A,C,R),l=(w,M,b,g,T,A,C,R,D)=>h(new uo(g,T,A,3,C),w,M,b,R,D),p=(w,M,b,g,T,A,C,R)=>f(E_,w,M,b,g,T,A,C,R),S=(w,M,b,g,T,A,C)=>f(A_,w,M,b,g,T,1,A,C),m=(w,M,b,g,T,A,C,R)=>h(new jt(g,T,A,24),w,M,b,C,R),x=new Ue({map:kd(128,128,w=>{let M=w.createRadialGradient(64,64,2,64,64,64);M.addColorStop(0,"#230e22ac"),M.addColorStop(.55,"#2b102c81"),M.addColorStop(1,"#30092200"),w.fillStyle=M,w.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1});function _(w,M,b,g,T,A){let C=S(w,M+1,b,2*g,2*T,x,A);return C.rotation.x=-Gd/2,C}function y(w,M,b,g,T){return M.userData.spot=w,b!==void 0&&e.set(w,new V(b,g,T)),M}function v(){for(let w=r.length-1;w>=0;w--)r[w]()&&r.splice(w,1)}return{root:t,group:u,tex:o,mat:a,box:d,round:l,ball:p,cyl:m,plane:S,mesh:h,contact:_,mark:y,spots:e,load:v,surface:kd}}function R_(n,t){let e=C_(n),{root:i,group:s,tex:r,box:o,ball:a,plane:c,mat:h,contact:u,load:f,spots:d}=e,l=new Ii;l.background=new re(16301689),l.add(i);let p=new Mi(16769201,2.25);p.target.position.set(836,150,170),p.position.set(128,1110,885),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),Object.assign(p.shadow.camera,{left:-1160,right:1160,top:920,bottom:-920,near:10,far:3200}),p.shadow.bias=-28e-5,p.shadow.normalBias=.95,p.shadow.radius=3;let S=new Ui(16773613,16755604,1.83);l.add(p,p.target,S);let m=r("pavers");m.wrapS=m.wrapT=vi,m.repeat.set(2.1,3),o(836,-12,1250,1680,24,2500,h(15321515,m)).castShadow=!1;let x=h(t?14395299:16768442,r("calce"));for(let T of[-1,1]){let A=s(836+T*836,0,0);A.rotation.y=-T*Gd/2;let C=o(T*1260,550,-12,2520,1100,24,x,A);C.castShadow=!1,o(T*1260,27,7,2520,54,14,7747365,A),o(T*1260,53,9,2520,5,20,15577717,A);for(let[R,D,F,U,k]of[[490,419,340,226,T<0?t?"summer":"home":"marina"],[860,368,244,151,T<0?"vespers":"afterglow"]])o(T*R,D,11,F+28,U+28,22,5842459,A),o(T*R,D,22,F+15,U+15,9,15579242,A),c(T*R,D,27,F,U,h(16777215,r(k)),A)}let _=(t?Q1:j1)(e),y=s(0,0,0),v=u(0,0,0,115,55,y),w=[[0,0],[0,445],[444,445],[887,445],[1328,445]].map(([T,A])=>r("steps",T,A,441,440)),M=r("nina",91,0,329,498),b=c(0,126,0,282,282,new Ue({map:w[0],alphaTest:.36,side:we}),y);b.castShadow=!0;function g(T,A,C,R,D,F,U,k){f();let{p:O}=T,q=!t||!!O.awake;y.visible=q&&U<.58,y.position.set(O.x,0,400+(O.y-682)*5),y.rotation.y=Math.atan2(R.position.x-O.x,R.position.z-y.position.z);let at=!t&&!D&&!T.s.cloth&&(T.busy||Math.abs(O.x-761)<93),ut=t&&O.x>1381&&O.y<680||!t&&(O.x<186||O.x>1390)&&O.y<680,nt=O.x-759-(R.position.x-759)*(y.position.z-134)/(R.position.z-134),bt=at?nt>0?-1:1:O.dir;b.material.map=ut?M:w[D?1+Math.floor(T.t*9)%4:0],b.position.x=ut?0:-12*bt,b.scale.x=ut?178:282*bt,b.material.color.setHex(t&&!O.open?15058626:16774894),v.scale.x=D?213:170,p.intensity=t?1.18+F*1.25:2.15,S.intensity=t?1.46+F*.58:1.91,_(T,A,C,R,t?F:k,U)}return{scene:l,root:i,spots:d,pose:g}}function tm(){let n=document.createElement("canvas"),t=n.getContext("webgl2",{antialias:!0,alpha:!1});if(!t)return null;let e=new Us({canvas:n,context:t});e.setSize(Xc,Yc,!1),e.shadowMap.enabled=!0,e.shadowMap.type=Fi;let i=new an(33,Xc/Yc,5,5500),s=[],r=new nr,o=new _i(new V(0,1,0),0),a;function c(u,f,d){if(!a)return null;r.setFromCamera(new Et(u*2/Xc-1,1-f*2/Yc),i);for(let p of d){let S=a.spots.get(p[0])?.clone().project(i);if(S&&Math.hypot((S.x+1)*Xc/2-u,(1-S.y)*Yc/2-f)<26)return{item:p}}for(let p of r.intersectObject(a.root)){let S=p.object,m;for(;S&&S.visible;)m??=S.userData.spot,S=S.parent;if(S)continue;let x=d.find(([_])=>_===m);if(x)return{item:x}}let l=r.ray.intersectPlane(o,new V);return l?{x:zd(l.x,75,1580),y:zd(682+(l.z-400)/5,682,784)}:null}function h(u,f,d,l,p,S,m,x,_,y){if(t.isContextLost())return!1;a=s[+f]??=R_(u,f);let{p:v,c:w}=u,M=Math.max(0,v.y-682)*5,b=_o(836,v.x,.46),g=x*x*(3-2*x),T=1510+M*.41,A=zd(b+S_(p)*T,60,1612);if(i.position.set(_o(A,490,g),_o(509,384,g),_o(235+M*.76+w_(p)*T,893,g)),i.lookAt(_o(b,200,g),_o(242-M*.11,188,g),_o(249+M*.76,273,g)),i.updateMatrixWorld(),a.pose(u,d,_,i,S,m,x,y),e.render(a.scene,i),w.drawImage(n,0,0),!v.view&&!u.busy&&(!f||v.awake))for(let[C]of l){if(Math.abs(v.x-C)>=110&&!u.keys.has("shift"))continue;let R=a.spots.get(C)?.clone().project(i);if(!(!R||Math.abs(R.z)>1))for(let[D,F]of[[12,"#421c27"],[8,"#fff1c9"],[4,"#bd5817"]])w.fillStyle=F,w.beginPath(),w.arc((R.x+1)*Xc/2,(1-R.y)*Yc/2,D,0,2*Gd),w.fill()}return!0}return{pick:c,draw:h}}var es=Math.PI,P_=es*2,If=Si.clamp;function I_(n,t,e,i,s){let r=new Us({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),o=new Ii,a=new an(51,1672/941,.065,280);r.setSize(1536,864,!1),r.shadowMap.enabled=!0,r.shadowMap.type=Fi,o.fog=new Va(10403812,.0108),o.background=new re(5749503);let c=new Mi(16772557,2.45);c.position.set(25,24,10),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-24,right:24,top:24,bottom:-24,far:94}),c.shadow.mapSize.set(2048,2048),c.shadow.normalBias=.023,c.shadow.bias=-31e-5;let h=new Ui(16776191,16365210,1.68);o.add(c,h,c.target);let u=new $e;o.add(u);let f=new $e;o.add(f);let d=707,l=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296,p=G=>G[Math.floor(l()*G.length)],S={block:new Re,globe:new Ve(.5,14,10),tube:new jt(.5,.5,1,16),cone:new si(.5,1,16),leaf:new to(.5,1),ring:new oe(.45,.05,8,24)},m=new pn;m.moveTo(-.5,0),m.lineTo(0,1),m.lineTo(.5,0),m.closePath(),S.roof=new Nn(m,{depth:1,bevelEnabled:!1});let x=new Map,_=new Map,y=(G,Q=0,it=0,Tt=0)=>{let Ht=new $e;return G.add(Ht),Ht.position.set(Q,it,Tt),Ht},v=new En;function w(G,Q,it,Tt,Ht,X,Rt,ft,Lt,Ut=0,Mt=0,Xt=0){let Jt=Q===f;x.has(it)||x.set(it,new eo({color:it,roughness:.87}));let ge=Jt?v:new Ke(S[G],x.get(it));if(ge.position.set(Tt,Ht,X),ge.rotation.set(Ut,Mt,Xt),ge.scale.set(Rt,ft,Lt),Jt){let ve=G+it;_.has(ve)||_.set(ve,{type:G,color:it,items:[]}),ge.updateMatrix(),_.get(ve).items.push(ge.matrix.clone())}else Q.add(ge),ge.castShadow=ge.receiveShadow=!0;return ge}let M=(...G)=>w("block",...G),b=(...G)=>w("globe",...G),g=(...G)=>w("tube",...G),T=(...G)=>w("cone",...G),A=(...G)=>w("leaf",...G),C=(...G)=>w("ring",...G),R=16770734,D=1204069,F=12203300,U=7484958,k=14981678,O=2504251,q=16775128,at=new Ke(new Ve(184,64,32),new Mn({side:jn,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;
      float hash(vec2 x){return fract(sin(dot(x,vec2(42.13,133.3)))*43758.5);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      void main(){vec3 v=normalize(dir);float y=max(.0,v.y);
      vec3 col=mix(vec3(1.,.88,.77),vec3(.14,.58,.97),smoothstep(-.12,.24,y));
      vec2 p=v.xz/(y+.07)*1.6;
      float a=.6*noise(p)+.28*noise(2.4*p)+.12*noise(p*5.5);
      col=mix(col,vec3(1.,.975,.925),smoothstep(.53,.71,a)*smoothstep(.01,.15,y));
      gl_FragColor=vec4(col,1.);}`}));o.add(at);let ut=new Ke(new ae(350,350),new Mn({uniforms:{t:{value:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform float t;varying vec3 p;
    void main(){vec3 v=p-cameraPosition;float d=length(v);float q=sin(3.1*p.x+2.*sin(p.z*1.7)+t)*sin(14.*p.z+3.*sin(p.x*1.63)-t*1.7);
    float r=sin(p.z*4.+p.x*1.4+.48*t);
    vec3 blue=mix(vec3(.045,.72,.73),vec3(.045,.38,.74),smoothstep(7.,50.,d)+.12*r);
    blue+=.08*q+smoothstep(.83,1.,q)*vec3(1.,.91,.68);
    blue=mix(blue,vec3(.96,.87,.73),smoothstep(58.,183.,d)*.88);gl_FragColor=vec4(blue,1.);}`}));ut.rotation.x=-es/2,ut.position.y=-6.3,o.add(ut);function nt(G,Q,it,Tt){g(f,U,G,Q+Tt*.13,it,.16,Tt*.26,.16);for(let Ht=0;Ht<3;Ht++)A(f,[1790272,3170874,4748597][Ht],G+Ht*.07,Q+Tt*(.54+Ht*.08),it,Tt*(.18-Ht*.02),Tt*.8,Tt*.19)}function bt(G,Q,it,Tt=1){for(let Ht=0;Ht<21;Ht++){let X=l()*P_,Rt=Tt*l()*.45,ft=l()*.32*Tt+.1;A(f,p([2186034,6329394,4550958]),G+Math.sin(X)*Rt,Q+ft*.4,it+Math.cos(X)*Rt,.27*Tt,ft,.27*Tt),A(f,p([12982596,16728695,16760362,q]),G+Math.sin(X)*Rt,Q+ft,it+Math.cos(X)*Rt,.145*Tt,.145*Tt,.145*Tt)}}function Dt(G,Q,it,Tt,Ht,X,Rt=!1){let ft=p([16764035,16756836,16617565,16768920,16772542,15965556]);M(f,ft,G,Q+Ht/2,it,Tt,Ht,X),w("roof",f,ft,G-Tt/2,Q+Ht,it,X,X*.234,Tt,0,es/2);for(let Lt of[-1,1]){if(M(f,F,G,Q+Ht+.23*X/2,it+Lt*X*.25,Tt+.32,.22,X*.61,Lt*.44),Rt)for(let Ut=-Tt/2;Ut<Tt/2;Ut+=.21)g(f,13984054,G+Ut,Q+Ht+.23*X/2+.1,it+Lt*X*.25,.145,X*.61,.145,es/2+Lt*.44);for(let Ut=1;Ut<=Math.min(3,Math.floor(Ht/2.2));Ut++){let Mt=Q+Ht+1-Ut*2.25,Xt=G+Lt*Tt*.5;M(f,R,Xt,Mt,it,.15,1.38,.91),M(f,O,Xt+Lt*.08,Mt,it,.09,1.21,.72);for(let Jt of[-1,1])M(f,D,Xt+Lt*.09,Mt,it+Jt*.53,.07,1.19,.32)}for(let Ut=0;Ut<(Rt?3:2);Ut++){let Mt=G+Tt*(Ut/(Rt?3:2)-(Rt?.333:.25)),Xt=it+Lt*(X/2+.03);for(let Jt=1;Jt<=Math.min(3,Math.floor(Ht/2.2));Jt++){let ge=Q+Ht+1-Jt*2.25;M(f,R,Mt,ge,Xt,.91,1.38,.14),M(f,O,Mt,ge,Xt+Lt*.09,.72,1.21,.09);for(let ve of[-1,1])M(f,D,Mt+ve*.53,ge,Xt+Lt*.11,.32,1.19,.07);Rt&&(M(f,R,Mt,ge,Xt+Lt*.15,.04,1.16,.05),M(f,R,Mt,ge+.11,Xt+Lt*.15,.78,.04,.05),M(f,U,Mt,ge-.62,Xt+Lt*.26,.94,.22,.35),bt(Mt,ge-.55,Xt+Lt*.25,.84))}}}}for(let G=0;G<49;G++){let Q=G*2.4,it=76+25*l(),Tt=6+l()*18;A(f,4548249,Math.cos(Q)*it,-6,Math.sin(Q)*it,30+l()*27,Tt,25)}for(let G=0;G<20;G++){let Q=-27+l()*17,it=-27-l()*16;A(f,13273184,Q,-6,it,10,5+l()*5,10),Q<-16&&(Dt(Q,-4,it,3,4+l()*4,3),nt(Q+1.6,-3,it,6))}let ne=-9,gt=-36;g(f,R,ne,-3.2,gt,5,6,5);for(let G=0;G<5;G++)g(f,G%2?F:q,ne,.66+G*1.36,gt,2.55-G*.18,1.38,2.55-G*.18);g(f,U,ne,6.8,gt,2.74,.31,2.74),g(f,16768867,ne,7.46,gt,1.43,1.1,1.43);for(let G=0;G<8;G++)g(f,O,ne+.75*Math.sin(G*es/4),7.47,gt+.75*Math.cos(G*es/4),.07,1.2,.07);T(f,F,ne,8.49,gt,2.44,1.16,2.44),b(f,k,ne,9.12,gt,.3,.38,.3);for(let G=0;G<11;G++){let Q=-7+l()*51,it=-14-l()*45;b(f,U,Q,-6.22,it,3.6,.65,1.15),g(f,U,Q,-4.67,it,.055,3.45,.055),T(f,G%4===0?16225612:q,Q+.45,-4.75,it,1,2.6,.2,0,0,.28),T(f,R,Q-.46,-5.1,it,1.12,1.98,.18,0,0,-.42)}for(let G=0;G<4;G++)for(let Q=0;Q<9;Q++){let it=-36+Q*4.55,Tt=-13+G*6.05;it>-9||(Dt(it,-6.4,Tt,4.24,(G>0?4+1.95*G:2.8)+1.4*l(),4.32),nt(it-2,-5,Tt+.6,9))}for(let G=0;G<7;G++)Dt(-14+G*6,-1,9+l(),5.94,6+l()*4,5,!0);for(let G=0;G<8;G++)Dt(16+G*4,-6.4,-10-l()*7,4,4+G*.28+3*l(),4.5);for(let G=0;G<18;G++){let Q=9+3.55*G,it=-53+Math.sin(G*.48)*2.4,Tt=2.4+3*l();A(f,11827020,Q,-6,it,8,Tt,10),Dt(Q,-6+Tt*.37,it,3.37,3+l()*3,3.5),G%3===0&&nt(Q+1.55,-5,it+1.8,6.4),G>2&&G<14&&Dt(Q-2,-5,it-5,3.6,6+l()*4,3.8)}M(f,R,31.5,3,-57,2.3,13,2.3),M(f,q,31.5,9.5,-57,2.65,.35,2.65),M(f,O,31.5,8.2,-55.84,1.08,1.72,.085),T(f,F,31.5,11,-57,3.4,3,3.4),b(f,k,31.5,12.6,-57,.44,.55,.44);let K=Array.from({length:6},()=>{let G=y(u);return{gull:G,wings:[-1,1].map(Q=>{let it=y(G);return b(it,q,Q*.51,0,0,1.1,.074,.24),b(it,q,Q*1.2,-.06,0,.5,.055,.17,0,0,-Q*.27),it})}}),Ct=44.4,z=t?Ct:0,j=t?26*.305:0;function yt(G,Q){M(f,14459760,G-1,Q-5,0,14,9.91,10.5);for(let it=0;it<15;it++)for(let Tt=0;Tt<20;Tt++)M(f,p([14847073,15111266,15637349,15773308]),G-7.65+Tt*.7,Q-.048,-4.9+it*.7,.684,.095,.684);for(let it=0;it<15;it++){let Tt=G-8+it;g(f,R,Tt,Q+.5,-5,.22,1,.22),b(f,R,Tt,Q+.43,-5,.39,.51,.39),it%7===0&&(M(f,R,Tt,Q+.7,-5,.5,1.4,.55),b(f,R,Tt,Q+1.62,-5,.46,.46,.46))}M(f,R,G-1,Q+1.02,-5,14.2,.22,.46);for(let it of[-7,5])for(let Tt of[-4.35,4.28]){g(f,D,G+it,Q+2.1,Tt,.21,4.2,.21);for(let Ht of[.17,3.75,4.1])g(f,k,G+it,Q+Ht,Tt,.34,.16,.34);M(f,D,G+it,Q+4.23,0,.34,.29,9.15)}for(let it=0;it<10;it++)M(f,U,G-1,Q+4.38,it-4.5,12.6,.22,.18);for(let it=0;it<76;it++){let Tt=l()*12.5-7.25,Ht=-4.47+l()*.7,X=l()*.72;A(f,4682027,G+Tt,Q+3.97+X,Ht,1.1,.84,1.4),it%4===0&&b(f,16761113,G+Tt,Q+3.46+X,Ht,.28,.4,.28),it%3===0&&bt(G+Tt,Q+3.5+X,Ht+.45,1)}for(let it of[-6.35,4.35,2.95,-4.98]){let Tt=-4.25+l()*.5;g(f,12076838,G+it,Q+.38,Tt,.74,.8,.74),g(f,15961418,G+it,Q+.72,Tt,.88,.2,.88),bt(G+it,Q+.8,Tt,1.55)}for(let it of[-7.35,5.36])nt(G+it,Q,-2.96,5.3),nt(G+it,Q,3.62,4.9);M(f,D,G-5.8,Q+1.63,-2.1,.15,3.26,.15),M(f,D,G-5.5,Q+3.12,-2.1,.99,.15,.15),g(f,k,G-5.14,Q+2.74,-2.1,.15,.77,.15),T(f,k,G-5.14,Q+2.2,-2.1,.8,.88,.8),g(f,k,G-5.14,Q+1.83,-2.1,.9,.12,.9),b(f,U,G-5.14,Q+1.71,-2.1,.19,.2,.19)}yt(0,0),yt(Ct,26*.305);let kt=Math.atan(.305);for(let G of[-1.13,1.13])M(f,O,21,13*.305-.7,G,34,.2,.15,0,0,kt);for(let G=0;G<43;G++)M(f,U,5+G*.75,(G*.75-3)*.305-.87,0,.22,.23,3.1,0,0,kt);let te=y(u,t?34:8,j,0);M(te,U,0,-.14,0,4.8,.3,3.4),M(te,F,0,3.01,0,5.12,.31,3.75),M(te,R,0,2.77,0,4.84,.25,3.48),g(te,k,0,3.43,0,.53,.55,.53),b(te,R,0,3.8,0,.44,.58,.44);for(let G of[-1,1]){M(te,F,0,.52,G*1.6,4.8,1.04,.18);for(let Q=0;Q<=4;Q++)M(te,R,-2.34+Q*1.17,1.86,G*1.6,.13,1.69,.16);M(te,k,0,1.05,G*1.6,4.9,.1,.29);for(let Q of[-1,1])M(te,F,G*2.33,.53,Q*1.18,.15,1.03,.94),M(te,R,G*2.33,1.37,Q*.77,.17,2.71,.16),g(te,k,G*2.46,.51,Q*1.17,.4,.11,.4,0,0,es/2);M(te,U,0,.45,G*1.22,4.45,.12,.53)}for(let{type:G,color:Q,items:it}of _.values()){let Tt=new Ps(S[G],x.get(Q),it.length);it.forEach((Ht,X)=>Tt.setMatrixAt(X,Ht)),Tt.castShadow=Tt.receiveShadow=!0,f.add(Tt)}_.clear();let Wt=y(u,z,j+.011,1),ht=y(Wt),Y=y(ht,0,1.38,0),Z=new Ke(new Cn(1,32),new Ue({color:4397358,transparent:!0,opacity:.24,depthWrite:!1}));Z.rotation.x=-es/2,Z.scale.set(.32,.23,1),Z.position.set(0,-.006,.015),Wt.add(Z);let wt=16101252,vt=4596258,Pt=14101789,ot=[],St=[];b(ht,q,0,.92,0,.48,.56,.38),g(ht,D,0,.81,0,.5,.44,.4),T(ht,D,0,.846,0,.72,.64,.61),b(ht,D,0,.65,0,.622,.26,.51);for(let G of[-1,1]){let Q=y(ht,G*.139,.615,0);g(Q,wt,0,-.24,0,.133,.48,.133),g(Q,q,0,-.416,0,.15,.187,.15),b(Q,U,0,-.525,.042,.18,.18,.293),ot.push(Q);let it=y(ht,.25*G,1,0);b(it,q,0,-.084,0,.177,.224,.185),g(it,wt,0,-.26,0,.114,.27,.114),b(it,wt,0,-.394,0,.132,.154,.127),St.push(it),b(Y,wt,G*.345,-.02,0,.12,.165,.12),b(Y,O,G*.129,-.033,.307,.071,.106,.031),b(Y,q,G*.129+.012,-.006,.325,.026,.03,.012),b(Y,15958632,G*.2,-.105,.251,.117,.059,.03,0,G*.7)}b(Y,wt,0,0,0,.714,.668,.68),b(Y,wt,0,-.078,.338,.062,.058,.052);for(let G of[-1,1])b(Y,U,G*.023,-.144,.306,.058,.013,.013,0,0,G*.27);b(Y,vt,0,.11,-.072,.825,.704,.772),b(Y,5910056,-.154,.23,.208,.536,.218,.251,.26,-.1,.3);for(let G=0;G<13;G++){let Q=-2.2+G*4.4/12;b(Y,G%3===0?5711910:vt,Math.sin(Q)*.31,-.008,-.305*Math.cos(Q),.229,.64,.19,-.15,0,-.17*Math.sin(Q))}g(ht,Pt,0,1.125,0,.496,.121,.452);let qt=[0,1].map(G=>{let Q=y(ht,.1*G,1.11,-.19);return b(Q,Pt,0,-.02,-.34,.145,.069,.76),Q});M(ht,14516761,.221,.685,-.17,.322,.264,.174,0,.24,-.12),M(ht,U,.225,.735,-.173,.33,.018,.2,0,.24,-.12),M(ht,U,.04,.938,-.194,.045,.61,.031,0,0,.647),M(ht,k,.225,.714,-.28,.079,.086,.032),Wt.rotation.y=es;let H=t?.35:.04,Yt=.19,Vt=null,P=0,E=0,J=-1,et=!1,rt=!1,Nt=new Set(["arrowleft","arrowright","arrowup","arrowdown","a","d","w","s","q","e"]),Zt=new V,_t=document.getElementById("lookHint"),xt=matchMedia("(prefers-reduced-motion: reduce)").matches,Ot="WASD to walk \xB7 Q/E or drag to turn";n.onpointerdown=G=>{n.setPointerCapture(G.pointerId),Vt=[G.clientX,G.clientY]},n.onpointermove=G=>{Vt&&(H-=(G.clientX-Vt[0])*5/n.clientWidth,Yt=If(Yt+(G.clientY-Vt[1])*3/n.clientHeight,-.09,.76),Vt=[G.clientX,G.clientY])},n.onlostpointercapture=()=>{Vt=null};let fe={key:G=>Nt.has(G),get riding(){return J>=0},ride(){J=0,H=0,Yt=.19,Wt.visible=!1},update(G,Q){if(rt)return;P+=G,ut.material.uniforms.t.value=xt?0:P,K.forEach(({gull:Rt,wings:ft},Lt)=>{let Ut=Lt*.36+(xt?0:P*.103);Rt.position.set(14+29*Math.sin(Ut),4+Lt*.71+Math.sin(Ut*4),-32+7*Math.cos(Ut+Lt)),Rt.rotation.y=Math.atan2(7*Math.sin(Ut+Lt),29*Math.cos(Ut)),ft.forEach((Mt,Xt)=>Mt.rotation.z=(Xt?1:-1)*(.24+.25*Math.cos(Ut*38)))});let it=(Rt,ft)=>Number(Q.has(Rt))-Number(Q.has(ft));H+=it("q","e")*G*1.85;let Tt=Wt.position,Ht=Math.cos(H),X=Math.sin(H);if(J<0){let Rt=it("d","a")+it("arrowright","arrowleft"),ft=it("s","w")+it("arrowdown","arrowup"),Lt=Math.max(1,Math.hypot(Rt,ft)),Ut=(Ht*Rt+X*ft)/Lt,Mt=(Ht*ft-X*Rt)/Lt,Xt=If(Tt.x+G*Ut*3.65,z-6.96,z+4.8),Jt=If(Tt.z+G*Mt*3.65,-3.17,4.34),ge=Math.hypot(Xt-Tt.x,Jt-Tt.z);if(ge>1e-4){let Kt=Math.atan2(Ut,Mt)-Wt.rotation.y;Wt.rotation.y+=Math.atan2(Math.sin(Kt),Math.cos(Kt))*Math.min(1,G*15);let pe=Math.floor(E/es);E+=ge*4.16,Math.floor(E/es)!==pe&&i(),Tt.set(Xt,j+.011,Jt)}let ve=ge>1e-4?1:0;for(let Kt=0;Kt<2;Kt++)ot[Kt].rotation.x=ve*Math.sin(E+Kt*es)*.55,St[Kt].rotation.x=-ot[Kt].rotation.x*.77,qt[Kt].rotation.x=-.32+.14*Kt+.19*ve+(xt?0:.092*Math.sin(P*4+Kt)),qt[Kt].rotation.y=.43-.21*Kt+(xt?0:.13*Math.sin(P*3));ht.position.y=Math.abs(Math.sin(E))*.055*ve+(xt?0:.009*Math.sin(P*2.6));let un=Math.hypot(Xt-z+5.14,Jt+2.1)<1.35;un!==et&&(un&&s(),_t.textContent=un?"The bell carries all the way across Mirella Bay.":Ot,et=un);let W=Math.cos(Yt),dt=5.15;!t&&X>.01&&(dt=Math.min(dt,(z+5.25-Xt)/(W*X))),t&&X<-.01&&(dt=Math.min(dt,(z-7.74-Xt)/(W*X))),Yt>.1&&(dt=Math.min(dt,2.57/Math.sin(Yt))),Ht>.01&&(dt=Math.min(dt,(5.8-Jt)/(W*Ht))),dt=Math.max(dt,.39);let Ft=1.16+Math.max(0,2.2-dt)*.22;Zt.set(Xt,Tt.y+Ft,Jt),a.position.set(Xt+X*W*dt,Tt.y+Ft+Math.sin(Yt)*dt,Jt+Ht*W*dt),Wt.visible=dt>1.1}else{J+=G;let Rt=If(J/7,0,1),ft=Rt*Rt*(3-2*Rt),Lt=(t?1-ft:ft)*26;if(te.position.set(8+Lt,Lt*.305,0),a.position.set(te.position.x+.585,te.position.y+1.86,.02),Zt.set(a.position.x-X,a.position.y-Math.sin(Yt),a.position.z-Ht),Rt===1){e();return}}a.lookAt(Zt),at.position.copy(a.position),c.position.set(a.position.x+25,24+j,10),c.target.position.set(a.position.x,j,0),r.render(o,a)},stop(){rt=!0;for(let G of Object.values(S))G.dispose();for(let G of x.values())G.dispose();for(let G of[at,ut])G.geometry.dispose(),G.material.dispose();f.children.forEach(G=>G.dispose()),Z.geometry.dispose(),Z.material.dispose(),c.dispose(),r.dispose(),r.forceContextLoss()}};return fe.update(0,new Set),fe}return dm(L_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
