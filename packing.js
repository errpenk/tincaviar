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
THE SOFTWARE.

MIT License

Copyright (c) 2023 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE. */
(()=>{var jh=0,ec=1,Qh=2;var Pr=1,tu=2,Fs=3,Ni=0,un=1,Xe=2,ji=0,Os=1,nc=2,ic=3,sc=4,eu=5;var Qi=100,nu=101,iu=102,su=103,ru=104,ou=200,au=201,lu=202,cu=203,rc=204,oc=205,hu=206,uu=207,fu=208,du=209,pu=210,mu=211,gu=212,xu=213,vu=214,Ro=0,Po=1,Io=2,bs=3,Lo=4,Do=5,No=6,Uo=7,ac=0,yu=1,_u=2,jn=0,lc=1,cc=2,hc=3,uc=4,fc=5,dc=6,pc=7;var mc=300,gi=301,Ui=302,Ir=303,Lr=304,Fo=1e3,Wn=1001,Oo=1002,Ue=1003,ha=1004;var gc=1005;var $e=1006,Mu=1007;var xi=1008;var Sn=1009,xc=1010,vc=1011,Bs=1012,ua=1013,Fn=1014,dn=1015,On=1016,fa=1017,da=1018,ts=1020,yc=35902,_c=35899,Mc=1021,bc=1022,Bn=1023,qn=1026,Qn=1027,zs=1028,pa=1029,Fi=1030,ma=1031;var ga=1033,Dr=33776,Nr=33777,Ur=33778,Fr=33779,xa=35840,va=35841,ya=35842,_a=35843,Ma=36196,ba=37492,Sa=37496,wa=37488,Aa=37489,Or=37490,Ta=37491,Ea=37808,Ca=37809,Ra=37810,Pa=37811,Ia=37812,La=37813,Da=37814,Na=37815,Ua=37816,Fa=37817,Oa=37818,Ba=37819,za=37820,ka=37821,Ga=36492,Va=36494,Ha=36495,Wa=36283,Xa=36284,Br=36285,qa=36286;var or=2300,Bo=2301,To=2302,Wl=2303,Xl=2400,ql=2401,Yl=2402;var bu=3200;var Sc=0,Su=1,vi="",cn="srgb",ar="srgb-linear",lr="linear",Me="srgb";var Eo=7680;var wu=519,Au=512,Tu=513,Eu=514,wc=515,Cu=516,Ru=517,Ac=518,Tc=519,Pu=35044,es=35048;var Ec="300 es",An=2e3,cr=2001;function ld(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var cd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cd.Float16Array=Float16Array);function hd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){let i=Ss("canvas");return i.style.display="block",i}var xh={},ws=null;function Cc(...i){let t="THREE."+i.shift();ws?ws("log",t,...i):console.log(t,...i)}function Lu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Lu(i);let t="THREE."+i.shift();if(ws)ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Lu(i);let t="THREE."+i.shift();if(ws)ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xn(...i){let t=i.join(" ");t in xh||(xh[t]=!0,jt(...i))}function Du(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nu={[Ro]:Ro,[Io]:No,[Lo]:Lo,[bs]:Do,[Po]:Po,[No]:Io,[Uo]:Uo,[Do]:bs},Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vl=Math.PI/180,zo=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function ud(i,t){return(i%t+t)%t}function yl(i,t,e){return(1-e)*i+e*t}function Ya(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function dd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Uc=class Uc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uc.prototype.isVector2=!0;var _t=Uc,Zn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],x=r[o+2],y=r[o+3];if(u!==y||l!==f||c!==p||h!==x){let m=l*f+c*p+h*x+u*y;m<0&&(f=-f,p=-p,x=-x,y=-y,m=-m);let d=1-a;if(m<.9995){let v=Math.acos(m),A=Math.sin(v);d=Math.sin(d*v)/A,a=Math.sin(a*v)/A,l=l*d+f*a,c=c*d+p*a,h=h*d+x*a,u=u*d+y*a}else{l=l*d+f*a,c=c*d+p*a,h=h*d+x*a,u=u*d+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+h*u+l*p-c*f,t[e+1]=l*x+h*f+c*u-a*p,t[e+2]=c*x+h*p+a*f-l*u,t[e+3]=h*x-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"YZX":this._x=f*h*u+c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u-f*p*x;break;case"XZY":this._x=f*h*u-c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u+f*p*x;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fc=class Fc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _l.copy(this).projectOnVector(t),this.sub(_l)}reflect(t){return this.sub(_l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fc.prototype.isVector3=!0;var V=Fc,_l=new V,vh=new Zn,Oc=class Oc{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],x=n[8],y=s[0],m=s[3],d=s[6],v=s[1],A=s[4],M=s[7],S=s[2],_=s[5],g=s[8];return r[0]=o*y+a*v+l*S,r[3]=o*m+a*A+l*_,r[6]=o*d+a*M+l*g,r[1]=c*y+h*v+u*S,r[4]=c*m+h*A+u*_,r[7]=c*d+h*M+u*g,r[2]=f*y+p*v+x*S,r[5]=f*m+p*A+x*_,r[8]=f*d+p*M+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,x=e*u+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ml.makeScale(t,e)),this}rotate(t){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ml.makeRotation(-t)),this}translate(t,e){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Oc.prototype.isMatrix3=!0;var se=Oc,Ml=new se,yh=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){let i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ar]:{primaries:t,whitePoint:n,transfer:lr,toXYZ:yh,fromXYZ:_h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:yh,fromXYZ:_h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var fe=pd();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{os===void 0&&(os=Ss("canvas")),os.width=t.width,os.height=t.height;let s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ss("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},md=0,As=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bl(s[o].image)):r.push(bl(s[o]))}else r=bl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var gd=0,Sl=new V,nn=class i extends Yn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=$e,o=xi,a=Bn,l=Sn,c=i.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=ks(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fo:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fo:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=mc;nn.DEFAULT_ANISOTROPY=1;var Bc=class Bc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],x=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(p+1)/2,S=(d+1)/2,_=(h+f)/4,g=(u+y)/4,b=(x+m)/4;return A>M&&A>S?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=_/n,r=g/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=_/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=g/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-y)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bc.prototype.isVector4=!0;var Ee=Bc,Go=class extends Yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new As(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Go{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hr=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ca=class ca{constructor(t,e,n,s,r,o,a,l,c,h,u,f,p,x,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,p,x,y,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,p,x,y,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ca().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),o=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,x=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+x*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,x=c*h,y=c*u;e[0]=f+y*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-x,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,x=c*h,y=c*u;e[0]=f-y*a,e[4]=-o*u,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,x=a*h,y=a*u;e[0]=l*h,e[4]=x*c-p,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=p*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,x=a*l,y=a*c;e[0]=l*h,e[4]=y-f*u,e[8]=x*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+x,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*l,p=o*c,x=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,vd)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),bi.crossVectors(n,mn),bi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),bi.crossVectors(n,mn)),bi.normalize(),Kr.crossVectors(mn,bi),s[0]=bi.x,s[4]=Kr.x,s[8]=mn.x,s[1]=bi.y,s[5]=Kr.y,s[9]=mn.y,s[2]=bi.z,s[6]=Kr.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],x=n[2],y=n[6],m=n[10],d=n[14],v=n[3],A=n[7],M=n[11],S=n[15],_=s[0],g=s[4],b=s[8],L=s[12],w=s[1],C=s[5],R=s[9],P=s[13],D=s[2],F=s[6],U=s[10],N=s[14],k=s[3],B=s[7],z=s[11],X=s[15];return r[0]=o*_+a*w+l*D+c*k,r[4]=o*g+a*C+l*F+c*B,r[8]=o*b+a*R+l*U+c*z,r[12]=o*L+a*P+l*N+c*X,r[1]=h*_+u*w+f*D+p*k,r[5]=h*g+u*C+f*F+p*B,r[9]=h*b+u*R+f*U+p*z,r[13]=h*L+u*P+f*N+p*X,r[2]=x*_+y*w+m*D+d*k,r[6]=x*g+y*C+m*F+d*B,r[10]=x*b+y*R+m*U+d*z,r[14]=x*L+y*P+m*N+d*X,r[3]=v*_+A*w+M*D+S*k,r[7]=v*g+A*C+M*F+S*B,r[11]=v*b+A*R+M*U+S*z,r[15]=v*L+A*P+M*N+S*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],x=t[3],y=t[7],m=t[11],d=t[15],v=l*p-c*f,A=a*p-c*u,M=a*f-l*u,S=o*p-c*h,_=o*f-l*h,g=o*u-a*h;return e*(y*v-m*A+d*M)-n*(x*v-m*S+d*_)+s*(x*A-y*S+d*g)-r*(x*M-y*_+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],x=t[12],y=t[13],m=t[14],d=t[15],v=e*a-n*o,A=e*l-s*o,M=e*c-r*o,S=n*l-s*a,_=n*c-r*a,g=s*c-r*l,b=h*y-u*x,L=h*m-f*x,w=h*d-p*x,C=u*m-f*y,R=u*d-p*y,P=f*d-p*m,D=v*P-A*R+M*C+S*w-_*L+g*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return t[0]=(a*P-l*R+c*C)*F,t[1]=(s*R-n*P-r*C)*F,t[2]=(y*g-m*_+d*S)*F,t[3]=(f*_-u*g-p*S)*F,t[4]=(l*w-o*P-c*L)*F,t[5]=(e*P-s*w+r*L)*F,t[6]=(m*M-x*g-d*A)*F,t[7]=(h*g-f*M+p*A)*F,t[8]=(o*R-a*w+c*b)*F,t[9]=(n*w-e*R-r*b)*F,t[10]=(x*_-y*M+d*v)*F,t[11]=(u*M-h*_-p*v)*F,t[12]=(a*L-o*C-l*b)*F,t[13]=(e*C-n*L+s*b)*F,t[14]=(y*A-x*S-m*v)*F,t[15]=(h*S-u*A+f*v)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,x=r*u,y=o*h,m=o*u,d=a*u,v=l*c,A=l*h,M=l*u,S=n.x,_=n.y,g=n.z;return s[0]=(1-(y+d))*S,s[1]=(p+M)*S,s[2]=(x-A)*S,s[3]=0,s[4]=(p-M)*_,s[5]=(1-(f+d))*_,s[6]=(m+v)*_,s[7]=0,s[8]=(x+A)*g,s[9]=(m-v)*g,s[10]=(1-(f+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=as.set(s[0],s[1],s[2]).length(),a=as.set(s[4],s[5],s[6]).length(),l=as.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pn.copy(this);let c=1/o,h=1/a,u=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=An,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),x,y;if(l)x=r/(o-r),y=o*r/(o-r);else if(a===An)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===cr)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=An,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),x,y;if(l)x=1/(o-r),y=o/(o-r);else if(a===An)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===cr)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ca.prototype.isMatrix4=!0;var ue=ca,as=new V,Pn=new ue,xd=new V(0,0,0),vd=new V(1,1,1),bi=new V,Kr=new V,mn=new V,Mh=new ue,bh=new Zn,Ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bh.setFromEuler(this),this.setFromQuaternion(bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yd=0,Sh=new V,ls=new Zn,li=new ue,jr=new V,Ks=new V,_d=new V,Md=new Zn,wh=new V(1,0,0),Ah=new V(0,1,0),Th=new V(0,0,1),Eh={type:"added"},bd={type:"removed"},cs={type:"childadded",child:null},wl={type:"childremoved",child:null},Al=!0,Tl=!0,Jn=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Ti,n=new Zn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new se}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Al,this.matrixWorldAutoUpdate=Tl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(wh,t)}rotateY(t){return this.rotateOnAxis(Ah,t)}rotateZ(t){return this.rotateOnAxis(Th,t)}translateOnAxis(t,e){return Sh.copy(t).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wh,t)}translateY(t){return this.translateOnAxis(Ah,t)}translateZ(t){return this.translateOnAxis(Th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jr.copy(t):jr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Ks,jr,this.up):li.lookAt(jr,Ks,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(li),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eh),cs.child=t,this.dispatchEvent(cs),cs.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bd),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eh),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Al}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Al=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl=t}};Jn.DEFAULT_UP=new V(0,1,0);var di=class extends Jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sd={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function El(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ge=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=ud(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=El(o,r,t+1/3),this.g=El(o,r,t),this.b=El(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=Uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return fe.workingToColorSpace(en.copy(this),t),Math.round(he(en.r*255,0,255))*65536+Math.round(he(en.g*255,0,255))*256+Math.round(he(en.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=cn){fe.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(In),t.getHSL(Gi),In.s===0&&(In.h=Gi.h),Gi.s===0&&(Gi.h=In.h);let n=yl(In.h,Gi.h,e),s=yl(In.s,Gi.s,e),r=yl(In.l,Gi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new ge;ge.NAMES=Uu;var xn=class extends Jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new V,ci=new V,Cl=new V,hi=new V,hs=new V,us=new V,Ch=new V,Rl=new V,Pl=new V,Il=new V,Ll=new Ee,Dl=new Ee,Nl=new Ee,ur=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ci.subVectors(n,e),Cl.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(ci),l=Ln.dot(Cl),c=ci.dot(ci),h=ci.dot(Cl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ll.setScalar(0),Dl.setScalar(0),Nl.setScalar(0),Ll.fromBufferAttribute(t,e),Dl.fromBufferAttribute(t,n),Nl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ll,r.x),o.addScaledVector(Dl,r.y),o.addScaledVector(Nl,r.z),o}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ci.subVectors(t,e),Ln.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Ln.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;hs.subVectors(s,n),us.subVectors(r,n),Rl.subVectors(t,n);let l=hs.dot(Rl),c=us.dot(Rl);if(l<=0&&c<=0)return e.copy(n);Pl.subVectors(t,s);let h=hs.dot(Pl),u=us.dot(Pl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(hs,o);Il.subVectors(t,r);let p=hs.dot(Il),x=us.dot(Il);if(x>=0&&p<=x)return e.copy(r);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(us,a);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return Ch.subVectors(r,s),a=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(Ch,a);let d=1/(m+y+f);return o=y*d,a=f*d,e.copy(n).addScaledVector(hs,o).addScaledVector(us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$n=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(js),to.subVectors(this.max,js),fs.subVectors(t.a,js),ds.subVectors(t.b,js),ps.subVectors(t.c,js),!Ul(wd,fs,ds,ps,to)))return!1;Si.subVectors(ds,fs),wi.subVectors(ps,ds),Vi.subVectors(fs,ps);let e=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Vi.z,Vi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Vi.z,0,-Vi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Vi.y,Vi.x,0];return Ul(e,fs,ds,ps,to)?(eo.crossVectors(Si,wi),e=[eo.x,eo.y,eo.z],Ul(e,fs,ds,ps,to)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new V,new V,new V,new V,new V,new V,new V,new V],Dn=new V,Qr=new $n,fs=new V,ds=new V,ps=new V,Si=new V,wi=new V,Vi=new V,js=new V,to=new V,eo=new V,Hi=new V,wd=[1,0,0,0,1,0,0,0,1];function Ul(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hi.fromArray(i,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Be=new V,no=new _t,Ad=0,Ge=class extends Yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ad++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?Rc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):dd(t,this.array)}};var Cs=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rs=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Td=new $n,Qs=new V,Fl=new V,Ei=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Td.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(Fl)),this.expandByPoint(Qs.copy(t.center).sub(Fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ed=0,wn=new ue,Ol=new Jn,ms=new V,gn=new $n,tr=new $n,Vn=new V,io=new V,so=new V,we=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ld(t)?Rs:Cs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(io.addVectors(this.boundingBox.min,gn.min),so.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(io),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(io.addVectors(gn.min,tr.min),so.addVectors(gn.max,tr.max),gn.expandByPoint(io),gn.expandByPoint(so)):(gn.expandByPoint(tr.min),gn.expandByPoint(tr.max))}gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Vn.fromBufferAttribute(a,c),l&&(ms.fromBufferAttribute(t,c),Vn.add(ms)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new V,l[L]=new V;let h=new V,u=new V,f=new V,p=new _t,x=new _t,y=new _t,m=new V,d=new V;function v(L,w,C){c[L]=c[w]=c[C]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,C),p.fromBufferAttribute(r,L),x.fromBufferAttribute(r,w),y.fromBufferAttribute(r,C),u.sub(h),f.sub(h),x.sub(p),y.sub(p);let R=1/(x.x*y.y-y.x*x.y);isFinite(R)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-x.y).multiplyScalar(R),d.copy(f).multiplyScalar(x.x).addScaledVector(u,-y.x).multiplyScalar(R),a[L].add(m),a[w].add(m),a[C].add(m),l[L].add(d),l[w].add(d),l[C].add(d))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let L=0,w=A.length;L<w;++L){let C=A[L],R=C.start,P=C.count;for(let D=R,F=Math.min(t.count,R+P);D<F;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new V,S=new V,_=new V,g=new V;function b(L){_.fromBufferAttribute(s,L),g.copy(_);let w=a[L];M.copy(w),M.sub(_.multiplyScalar(_.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),S.crossVectors(g,w);let R=S.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,R)}for(let L=0,w=n.count;L<w;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let f=0,p=t.count;f<p;f+=3){let x=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vn.fromBufferAttribute(t,e),Vn.normalize(),t.setXYZ(e,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,x=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let d=0;d<h;d++)f[x++]=c[p++]}return new Ge(f,h,u)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bl=new V,Cd=new V,Rd=new se,Nn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bl.subVectors(n,e).cross(Cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Bl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rd.getNormalMatrix(t),s=this.coplanarPoint(Bl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pd=0,Yi=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Os,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=oc,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eo,this.stencilZFail=Eo,this.stencilZPass=Eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fi=new V,zl=new V,ro=new V,oo=new V,fr=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zl.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),oo.copy(this.origin).sub(zl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ro),a=oo.dot(this.direction),l=-oo.dot(ro),c=oo.lengthSq(),h=Math.abs(1-o*o),u,f,p,x;if(h>0)if(u=o*l-a,f=o*a-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let y=1/h;u*=y,f*=y,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zl).addScaledVector(ro,f),p}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,x=e.x-o.x,y=e.y-o.y,m=e.z-o.z,d=n.x-o.x,v=n.y-o.y,A=n.z-o.z,M=Math.abs(l),S=Math.abs(c),_=Math.abs(h),g,b,L,w,C,R,P,D,F,U,N,k;if(M>=S&&M>=_?(L=l,R=u,F=x,k=d,l>=0?(g=c,b=h,w=f,C=p,P=y,D=m,U=v,N=A):(g=h,b=c,w=p,C=f,P=m,D=y,U=A,N=v)):S>=_?(L=c,R=f,F=y,k=v,c>=0?(g=h,b=l,w=p,C=u,P=m,D=x,U=A,N=d):(g=l,b=h,w=u,C=p,P=x,D=m,U=d,N=A)):(L=h,R=p,F=m,k=A,h>=0?(g=l,b=c,w=u,C=f,P=x,D=y,U=d,N=v):(g=c,b=l,w=f,C=u,P=y,D=x,U=v,N=d)),L===0)return null;let B=g/L,z=b/L,X=1/L,Q=w-B*R,et=C-z*R,H=P-B*F,J=D-z*F,at=U-B*k,Z=N-z*k,j=at*J-Z*H,tt=Q*Z-et*at,Et=H*et-J*Q;if(s){if(j<0||tt<0||Et<0)return null}else if((j<0||tt<0||Et<0)&&(j>0||tt>0||Et>0))return null;let ut=j+tt+Et;if(ut===0)return null;let bt=X*(j*R+tt*F+Et*k);return(ut>0?bt<0:bt>0)?null:this.at(bt/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ci=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rh=new ue,Wi=new fr,ao=new Ei,Ph=new V,lo=new V,co=new V,ho=new V,Ih=new V,Lh=new V,Dh=new V,uo=new _t,fo=new _t,po=new _t,kl=new Ee,mo=new Ee,Nh=new V,go=new V,sn=class extends Jn{constructor(t=new we,e=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){mo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(kl.fromBufferAttribute(o[c],e),a?mo.addScaledVector(kl,u):mo.addScaledVector(kl.sub(n),u))}n.add(mo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(ao.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(ao,Ph)===null||Wi.origin.distanceToSquared(Ph)>(t.far-t.near)**2))&&(Rh.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(Rh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let m=f[x],d=o[m.materialIndex],v=Math.max(m.start,p.start),A=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,S=A;M<S;M+=3){let _=a.getX(M),g=a.getX(M+1),b=a.getX(M+2);s=xo(this,d,t,n,c,h,u,_,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=x,d=y;m<d;m+=3){let v=a.getX(m),A=a.getX(m+1),M=a.getX(m+2);s=xo(this,o,t,n,c,h,u,v,A,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let m=f[x],d=o[m.materialIndex],v=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,S=A;M<S;M+=3){let _=M,g=M+1,b=M+2;s=xo(this,d,t,n,c,h,u,_,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=x,d=y;m<d;m+=3){let v=m,A=m+1,M=m+2;s=xo(this,o,t,n,c,h,u,v,A,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Id(i,t,e,n,s,r,o,a){let l;if(t.side===un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;go.copy(a),go.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(go);return c<e.near||c>e.far?null:{distance:c,point:go.clone(),object:i}}function xo(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,lo),i.getVertexAttribute("position",l,co),i.getVertexAttribute("position",c,ho);let h=Id(i,t,e,n,lo,co,ho,Nh);if(h){let u=new V;ur.getBarycoord(Nh,lo,co,ho,u),s&&(i.getVertexAttribute("uv",a,uo),i.getVertexAttribute("uv",l,fo),i.getVertexAttribute("uv",c,po),h.uv=new _t().addScaledVector(uo,u.x).addScaledVector(fo,u.y).addScaledVector(po,u.z)),r&&(i.getVertexAttribute("uv1",a,uo),i.getVertexAttribute("uv1",l,fo),i.getVertexAttribute("uv1",c,po),h.uv1=new _t().addScaledVector(uo,u.x).addScaledVector(fo,u.y).addScaledVector(po,u.z)),o&&(i.getVertexAttribute("normal",a,Ih),i.getVertexAttribute("normal",l,Lh),i.getVertexAttribute("normal",c,Dh),h.normal=new V().addScaledVector(Ih,u.x).addScaledVector(Lh,u.y).addScaledVector(Dh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};ur.getNormal(lo,co,ho,f.normal),h.face=f,h.barycoord=u}return h}var Zi=class extends nn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ue,h=Ue,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ps=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new ue,Uh=new ue,vo=[],Fh=new $n,Ld=new ue,er=new sn,nr=new Ei,dr=class extends sn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ld)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Fh.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Fh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),nr.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),t.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gs),Uh.multiplyMatrices(n,gs),er.matrixWorld=Uh,er.raycast(t,vo);for(let o=0,a=vo.length;o<a;o++){let l=vo[o];l.instanceId=r,l.object=this,e.push(l)}vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zi(new Float32Array(s*this.count),s,this.count,zs,dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xi=new Ei,Dd=new _t(.5,.5),yo=new V,Ji=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],x=r[8],y=r[9],m=r[10],d=r[11],v=r[12],A=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,d-x,S-v).normalize(),s[1].setComponents(c+o,p+h,d+x,S+v).normalize(),s[2].setComponents(c+a,p+u,d+y,S+A).normalize(),s[3].setComponents(c-a,p-u,d-y,S-A).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,p-f,d-m,S-M).normalize();else if(s[4].setComponents(c-l,p-f,d-m,S-M).normalize(),e===An)s[5].setComponents(c+l,p+f,d+m,S+M).normalize();else if(e===cr)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){Xi.center.set(0,0,0);let e=Dd.distanceTo(t.center);return Xi.radius=.7071067811865476+e,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oh=new ue,Ho=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(Oh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var pr=class extends nn{constructor(t=[],e=gi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Un=class extends nn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vn=class extends nn{constructor(t,e,n=Fn,s,r,o,a=Ue,l=Ue,c,h=qn,u=1){if(h!==qn&&h!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new As(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mr=class extends vn{constructor(t,e=Fn,n=gi,s,r,o=Ue,a=Ue,l,c=qn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},gr=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ri=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function x(y,m,d,v,A,M,S,_,g,b,L){let w=M/g,C=S/b,R=M/2,P=S/2,D=_/2,F=g+1,U=b+1,N=0,k=0,B=new V;for(let z=0;z<U;z++){let X=z*C-P;for(let Q=0;Q<F;Q++){let et=Q*w-R;B[y]=et*v,B[m]=X*A,B[d]=D,c.push(B.x,B.y,B.z),B[y]=0,B[m]=0,B[d]=_>0?1:-1,h.push(B.x,B.y,B.z),u.push(Q/g),u.push(1-z/b),N+=1}}for(let z=0;z<b;z++)for(let X=0;X<g;X++){let Q=f+X+F*z,et=f+X+F*(z+1),H=f+(X+1)+F*(z+1),J=f+(X+1)+F*z;l.push(Q,et,J),l.push(et,H,J),k+=6}a.addGroup(p,k,L),p+=k,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $i=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],x=0,y=[],m=n/2,d=0;v(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(p,2));function v(){let M=new V,S=new V,_=0,g=(e-t)/n;for(let b=0;b<=r;b++){let L=[],w=b/r,C=w*(e-t)+t;for(let R=0;R<=s;R++){let P=R/s,D=P*l+a,F=Math.sin(D),U=Math.cos(D);S.x=C*F,S.y=-w*n+m,S.z=C*U,u.push(S.x,S.y,S.z),M.set(F,g,U).normalize(),f.push(M.x,M.y,M.z),p.push(P,1-w),L.push(x++)}y.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let w=y[L][b],C=y[L+1][b],R=y[L+1][b+1],P=y[L][b+1];(t>0||L!==0)&&(h.push(w,C,P),_+=3),(e>0||L!==r-1)&&(h.push(C,R,P),_+=3)}c.addGroup(d,_,0),d+=_}function A(M){let S=x,_=new _t,g=new V,b=0,L=M===!0?t:e,w=M===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*w,0),f.push(0,w,0),p.push(.5,.5),x++;let C=x;for(let R=0;R<=s;R++){let D=R/s*l+a,F=Math.cos(D),U=Math.sin(D);g.x=L*U,g.y=m*w,g.z=L*F,u.push(g.x,g.y,g.z),f.push(0,w,0),_.x=F*.5+.5,_.y=U*.5*w+.5,p.push(_.x,_.y),x++}for(let R=0;R<s;R++){let P=S+R,D=C+R;M===!0?h.push(D,D+1,P):h.push(D+1,D,P),b+=3}c.addGroup(d,b,M===!0?1:2),d+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new ue;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(he(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(he(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Is=class extends yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wo=class extends Is{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Bh=new V,zh=new V,Gl=new Pc,Vl=new Pc,Hl=new Pc,Xo=class extends yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(zh.subVectors(s[0],s[1]).add(s[0]),c=zh);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Bh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),Gl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,y,m),Vl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,y,m),Hl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,y,m)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Vl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Hl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Gl.calc(l),Vl.calc(l),Hl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Nd(i,t){let e=1-i;return e*e*t}function Ud(i,t){return 2*(1-i)*i*t}function Fd(i,t){return i*i*t}function sr(i,t,e,n){return Nd(i,t)+Ud(i,e)+Fd(i,n)}function Od(i,t){let e=1-i;return e*e*e*t}function Bd(i,t){let e=1-i;return 3*e*e*i*t}function zd(i,t){return 3*(1-i)*i*i*t}function kd(i,t){return i*i*i*t}function rr(i,t,e,n,s){return Od(i,t)+Bd(i,e)+zd(i,n)+kd(i,s)}var xr=class extends yn{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(rr(t,s.x,r.x,o.x,a.x),rr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qo=class extends yn{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(rr(t,s.x,r.x,o.x,a.x),rr(t,s.y,r.y,o.y,a.y),rr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vr=class extends yn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends yn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends yn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(sr(t,s.x,r.x,o.x),sr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends yn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(sr(t,s.x,r.x,o.x),sr(t,s.y,r.y,o.y),sr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(kh(a,l.x,c.x,h.x,u.x),kh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},Zl=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:Xo,CubicBezierCurve:xr,CubicBezierCurve3:qo,EllipseCurve:Is,LineCurve:vr,LineCurve3:Yo,QuadraticBezierCurve:yr,QuadraticBezierCurve3:Zo,SplineCurve:_r}),Jo=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_n=class extends Jo{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new vr(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new yr(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new xr(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new _r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Is(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},hn=class extends _n{constructor(t){super(t),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _n().fromJSON(s))}return this}};function Gd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Fu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=qd(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let f=e;f<s;f+=e){let p=i[f],x=i[f+1];p<a&&(a=p),x<l&&(l=x),p>h&&(h=p),x>u&&(u=x)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Mr(r,o,e,a,l,c,0),o}function Fu(i,t,e,n,s){let r;if(s===ip(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Gh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Gh(o/n|0,i[o],i[o+1],r);return r&&Ls(r,r.next)&&(Sr(r),r=r.next),r}function Ki(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ls(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Sr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Kd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Hd(i,n,s,r):Vd(i)){t.push(l.i,i.i,c.i),Sr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Wd(Ki(i),t),Mr(i,t,e,n,s,r,2)):o===2&&Xd(i,t,e,n,s,r):Mr(Ki(i),t,e,n,s,r,1);break}}}function Vd(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=p&&ir(s,a,r,l,o,c,x.x,x.y)&&Ne(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Hd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ne(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,l,c),x=Math.min(h,u,f),y=Math.max(a,l,c),m=Math.max(h,u,f),d=Jl(p,x,t,e,n),v=Jl(y,m,t,e,n),A=i.prevZ,M=i.nextZ;for(;A&&A.z>=d&&M&&M.z<=v;){if(A.x>=p&&A.x<=y&&A.y>=x&&A.y<=m&&A!==s&&A!==o&&ir(a,h,l,u,c,f,A.x,A.y)&&Ne(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=p&&M.x<=y&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&ir(a,h,l,u,c,f,M.x,M.y)&&Ne(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=d;){if(A.x>=p&&A.x<=y&&A.y>=x&&A.y<=m&&A!==s&&A!==o&&ir(a,h,l,u,c,f,A.x,A.y)&&Ne(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=y&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&ir(a,h,l,u,c,f,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Wd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ls(n,s)&&Bu(n,e,e.next,s)&&br(n,s)&&br(s,n)&&(t.push(n.i,e.i,s.i),Sr(e),Sr(e.next),e=i=s),e=e.next}while(e!==i);return Ki(e)}function Xd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tp(o,a)){let l=zu(o,a);o=Ki(o,o.next),l=Ki(l,l.next),Mr(o,t,e,n,s,r,0),Mr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Fu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Qd(c))}s.sort(Yd);for(let r=0;r<s.length;r++)e=Zd(s[r],e);return e}function Yd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zd(i,t){let e=Jd(i,t);if(!e)return t;let n=zu(e,i);return Ki(n,n.next),Ki(e,e.next)}function Jd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ls(i,e))return e;do{if(Ls(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ou(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);br(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&$d(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function $d(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function Kd(i,t,e,n){let s=i;do s.z===0&&(s.z=Jl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jd(s)}function jd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Jl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ou(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ir(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ou(i,t,e,n,s,r,o,a)}function tp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ep(i,t)&&(br(i,t)&&br(t,i)&&np(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||Ls(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ls(i,t){return i.x===t.x&&i.y===t.y}function Bu(i,t,e,n){let s=Mo(Ne(i,t,e)),r=Mo(Ne(i,t,n)),o=Mo(Ne(e,n,i)),a=Mo(Ne(e,n,t));return!!(s!==r&&o!==a||s===0&&_o(i,e,t)||r===0&&_o(i,n,t)||o===0&&_o(e,i,n)||a===0&&_o(e,t,n))}function _o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Mo(i){return i>0?1:i<0?-1:0}function ep(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function br(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function np(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zu(i,t){let e=$l(i.i,i.x,i.y),n=$l(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gh(i,t,e,n){let s=$l(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $l(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ip(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Kl=class{static triangulate(t,e,n=2){return Gd(t,e,n)}},qi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vh(t),Hh(n,t);let o=t.length;e.forEach(Vh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Hh(n,e[l]);let a=Kl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Vh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Tn=class i extends we{constructor(t=new hn([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:sp,A,M=!1,S,_,g,b;if(d){A=d.getSpacedPoints(h),M=!0,f=!1;let nt=d.isCatmullRomCurve3?d.closed:!1;S=d.computeFrenetFrames(h,nt),_=new V,g=new V,b=new V}f||(m=0,p=0,x=0,y=0);let L=a.extractPoints(c),w=L.shape,C=L.holes;!qi.isClockWise(w)&&(w=w.reverse());for(let nt=0,pt=C.length;nt<pt;nt++){let vt=C[nt];qi.isClockWise(vt)&&(C[nt]=vt.reverse())}function P(nt){let vt=10000000000000001e-36,It=nt[0];for(let Mt=1;Mt<=nt.length;Mt++){let Yt=Mt%nt.length,Rt=nt[Yt],Xt=Rt.x-It.x,Kt=Rt.y-It.y,ne=Xt*Xt+Kt*Kt,W=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(It.x),Math.abs(It.y)),be=vt*W*W;if(ne<=be){nt.splice(Yt,1),Mt--;continue}It=Rt}}P(w),C.forEach(P);let D=C.length,F=w;for(let nt=0;nt<D;nt++){let pt=C[nt];w=w.concat(pt)}function U(nt,pt,vt){return pt||$t("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(pt,vt)}let N=w.length;function k(nt,pt,vt){let It,Mt,Yt,Rt=nt.x-pt.x,Xt=nt.y-pt.y,Kt=vt.x-nt.x,ne=vt.y-nt.y,W=Rt*Rt+Xt*Xt,be=Rt*ne-Xt*Kt;if(Math.abs(be)>Number.EPSILON){let te=Math.sqrt(W),le=Math.sqrt(Kt*Kt+ne*ne),it=pt.x-Xt/te,Bt=pt.y+Rt/te,ft=vt.x-ne/le,Nt=vt.y+Kt/le,I=((ft-it)*ne-(Nt-Bt)*Kt)/(Rt*ne-Xt*Kt);It=it+Rt*I-nt.x,Mt=Bt+Xt*I-nt.y;let T=It*It+Mt*Mt;if(T<=2)return new _t(It,Mt);Yt=Math.sqrt(T/2)}else{let te=!1;Rt>Number.EPSILON?Kt>Number.EPSILON&&(te=!0):Rt<-Number.EPSILON?Kt<-Number.EPSILON&&(te=!0):Math.sign(Xt)===Math.sign(ne)&&(te=!0),te?(It=-Xt,Mt=Rt,Yt=Math.sqrt(W)):(It=Rt,Mt=Xt,Yt=Math.sqrt(W/2))}return new _t(It/Yt,Mt/Yt)}let B=[];for(let nt=0,pt=F.length,vt=pt-1,It=nt+1;nt<pt;nt++,vt++,It++)vt===pt&&(vt=0),It===pt&&(It=0),B[nt]=k(F[nt],F[vt],F[It]);let z=[],X,Q=B.concat();for(let nt=0,pt=D;nt<pt;nt++){let vt=C[nt];X=[];for(let It=0,Mt=vt.length,Yt=Mt-1,Rt=It+1;It<Mt;It++,Yt++,Rt++)Yt===Mt&&(Yt=0),Rt===Mt&&(Rt=0),X[It]=k(vt[It],vt[Yt],vt[Rt]);z.push(X),Q=Q.concat(X)}let et;if(m===0)et=qi.triangulateShape(F,C);else{let nt=[],pt=[];for(let vt=0;vt<m;vt++){let It=vt/m,Mt=p*Math.cos(It*Math.PI/2),Yt=x*Math.sin(It*Math.PI/2)+y;for(let Rt=0,Xt=F.length;Rt<Xt;Rt++){let Kt=U(F[Rt],B[Rt],Yt);tt(Kt.x,Kt.y,-Mt),It===0&&nt.push(Kt)}for(let Rt=0,Xt=D;Rt<Xt;Rt++){let Kt=C[Rt];X=z[Rt];let ne=[];for(let W=0,be=Kt.length;W<be;W++){let te=U(Kt[W],X[W],Yt);tt(te.x,te.y,-Mt),It===0&&ne.push(te)}It===0&&pt.push(ne)}}et=qi.triangulateShape(nt,pt)}let H=et.length,J=x+y;for(let nt=0;nt<N;nt++){let pt=f?U(w[nt],Q[nt],J):w[nt];M?(g.copy(S.normals[0]).multiplyScalar(pt.x),_.copy(S.binormals[0]).multiplyScalar(pt.y),b.copy(A[0]).add(g).add(_),tt(b.x,b.y,b.z)):tt(pt.x,pt.y,0)}for(let nt=1;nt<=h;nt++)for(let pt=0;pt<N;pt++){let vt=f?U(w[pt],Q[pt],J):w[pt];M?(g.copy(S.normals[nt]).multiplyScalar(vt.x),_.copy(S.binormals[nt]).multiplyScalar(vt.y),b.copy(A[nt]).add(g).add(_),tt(b.x,b.y,b.z)):tt(vt.x,vt.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){let pt=nt/m,vt=p*Math.cos(pt*Math.PI/2),It=x*Math.sin(pt*Math.PI/2)+y;for(let Mt=0,Yt=F.length;Mt<Yt;Mt++){let Rt=U(F[Mt],B[Mt],It);tt(Rt.x,Rt.y,u+vt)}for(let Mt=0,Yt=C.length;Mt<Yt;Mt++){let Rt=C[Mt];X=z[Mt];for(let Xt=0,Kt=Rt.length;Xt<Kt;Xt++){let ne=U(Rt[Xt],X[Xt],It);M?tt(ne.x,ne.y+A[h-1].y,A[h-1].x+vt):tt(ne.x,ne.y,u+vt)}}}at(),Z();function at(){let nt=s.length/3;if(f){let pt=0,vt=N*pt;for(let It=0;It<H;It++){let Mt=et[It];Et(Mt[2]+vt,Mt[1]+vt,Mt[0]+vt)}pt=h+m*2,vt=N*pt;for(let It=0;It<H;It++){let Mt=et[It];Et(Mt[0]+vt,Mt[1]+vt,Mt[2]+vt)}}else{for(let pt=0;pt<H;pt++){let vt=et[pt];Et(vt[2],vt[1],vt[0])}for(let pt=0;pt<H;pt++){let vt=et[pt];Et(vt[0]+N*h,vt[1]+N*h,vt[2]+N*h)}}n.addGroup(nt,s.length/3-nt,0)}function Z(){let nt=s.length/3,pt=0;j(F,pt),pt+=F.length;for(let vt=0,It=C.length;vt<It;vt++){let Mt=C[vt];j(Mt,pt),pt+=Mt.length}n.addGroup(nt,s.length/3-nt,1)}function j(nt,pt){let vt=nt.length;for(;--vt>=0;){let It=vt,Mt=vt-1;Mt<0&&(Mt=nt.length-1);for(let Yt=0,Rt=h+m*2;Yt<Rt;Yt++){let Xt=N*Yt,Kt=N*(Yt+1),ne=pt+It+Xt,W=pt+Mt+Xt,be=pt+Mt+Kt,te=pt+It+Kt;ut(ne,W,be,te)}}}function tt(nt,pt,vt){l.push(nt),l.push(pt),l.push(vt)}function Et(nt,pt,vt){bt(nt),bt(pt),bt(vt);let It=s.length/3,Mt=v.generateTopUV(n,s,It-3,It-2,It-1);mt(Mt[0]),mt(Mt[1]),mt(Mt[2])}function ut(nt,pt,vt,It){bt(nt),bt(pt),bt(It),bt(pt),bt(vt),bt(It);let Mt=s.length/3,Yt=v.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);mt(Yt[0]),mt(Yt[1]),mt(Yt[3]),mt(Yt[1]),mt(Yt[2]),mt(Yt[3])}function bt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function mt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return rp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zl[s.type]().fromJSON(s)),new i(n,t.options)}},sp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],x=t[s*3+2],y=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-u),new _t(f,1-x),new _t(y,1-d)]:[new _t(a,1-l),new _t(h,1-u),new _t(p,1-x),new _t(m,1-d)]}};function rp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Mn=class i extends we{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new V,f=new _t,p=new V,x=new V,y=new V,m=0,d=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,p.x=d*1,p.y=-m,p.z=d*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(x)}for(let v=0;v<=e;v++){let A=n+v*h*s,M=Math.sin(A),S=Math.cos(A);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*M,u.y=t[_].y,u.z=t[_].x*S,o.push(u.x,u.y,u.z),f.x=v/e,f.y=_/(t.length-1),a.push(f.x,f.y);let g=l[3*_+0]*M,b=l[3*_+1],L=l[3*_+0]*S;c.push(g,b,L)}}for(let v=0;v<e;v++)for(let A=0;A<t.length-1;A++){let M=A+v*t.length,S=M,_=M+t.length,g=M+t.length+1,b=M+1;r.push(S,_,b),r.push(g,b,_)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Kn=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],x=[],y=[],m=[];for(let d=0;d<h;d++){let v=d*f-o;for(let A=0;A<c;A++){let M=A*u-r;x.push(M,-v,0),y.push(0,0,1),m.push(A/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let A=v+c*d,M=v+c*(d+1),S=v+1+c*(d+1),_=v+1+c*d;p.push(A,M,_),p.push(M,S,_)}this.setIndex(p),this.setAttribute("position",new Qt(x,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},wr=class i extends we{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,f=(e-t)/s,p=new V,x=new _t;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let d=r+m/n*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,h.push(x.x,x.y)}u+=f}for(let y=0;y<s;y++){let m=y*(n+1);for(let d=0;d<n;d++){let v=d+m,A=v,M=v+n+1,S=v+n+2,_=v+1;a.push(A,M,_),a.push(M,S,_)}}this.setIndex(a),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ar=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,f=new V,p=[],x=[],y=[],m=[];for(let d=0;d<=n;d++){let v=[],A=d/n,M=o+A*a,S=t*Math.cos(M),_=Math.sqrt(t*t-S*S),g=0;d===0&&o===0?g=.5/e:d===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let L=b/e,w=s+L*r;u.x=-_*Math.cos(w),u.y=S,u.z=_*Math.sin(w),x.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(L+g,1-A),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let A=h[d][v+1],M=h[d][v],S=h[d+1][v],_=h[d+1][v+1];(d!==0||o>0)&&p.push(A,M,_),(d!==n-1||l<Math.PI)&&p.push(M,S,_)}this.setIndex(p),this.setAttribute("position",new Qt(x,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tr=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new V,p=new V,x=new V;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let d=0;d<=s;d++){let v=d/s*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),x.subVectors(p,f).normalize(),h.push(x.x,x.y,x.z),u.push(d/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let d=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,A=(s+1)*(y-1)+m,M=(s+1)*y+m;l.push(d,v,M),l.push(v,A,M)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wh(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Wh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function op(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ic(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var ku={clone:ns,merge:rn},ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ge().setHex(s.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$o=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ds=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ko=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ql:r=t,a=2*e-n;break;case Yl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ql:o=t,l=2*n-e;break;case Yl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),y=x*x,m=y*x,d=-f*m+2*f*y-f*x,v=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*x+1,A=(-1-p)*m+(1.5+p)*y+.5*x,M=p*m-p*y;for(let S=0;S!==a;++S)r[S]=d*o[h+S]+v*o[c+S]+A*o[l+S]+M*o[u+S];return r}},Qo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ta=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ea=class extends Pi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(s-e),y=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*x;return r}let f=a*2,p=t-1;for(let x=0;x!==a;++x){let y=o[c+x],m=o[l+x],d=p*f+x*2,v=u[d],A=u[d+1],M=t*f+x*2,S=h[M],_=h[M+1],g=hp(n,e,v,S,s);r[x]=Gu(g,y,A,_,m)}return r}};function Gu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Gu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=cp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),bo(t.settings)&&(n.settings={inTangents:xs(t.settings.inTangents,Array),outTangents:xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ea(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case or:e=this.InterpolantFactoryMethodDiscrete;break;case Bo:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break;case Wl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return To;case this.InterpolantFactoryMethodBezier:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;bo(this.settings)&&(Xh(this.settings.inTangents,t),Xh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;bo(this.settings)&&(qh(this.settings.inTangents,t),qh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&hd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===To,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let x=0;x!==n;++x){let y=e[u+x];if(y!==e[f+x]||y!==e[p+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Bo;var Ii=class extends bn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=or;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};na.prototype.ValueTypeName="color";var ia=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};ia.prototype.ValueTypeName="number";var sa=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Zn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Er=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new sa(this.times,this.values,this.getValueSize(),t)}};Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends bn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=or;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends bn{constructor(t,e,n,s){super(t,e,n,s)}};ra.prototype.ValueTypeName="vector";var Co={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Yh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Yh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var oa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vu=new oa,Ns=class{constructor(t){this.manager=t!==void 0?t:Vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=new WeakMap,aa=class extends Ns{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Co.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=vs.get(o);u===void 0&&(u=[],vs.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Ss("img");function l(){h(),e&&e(this);let u=vs.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}vs.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Co.remove(`image:${t}`);let f=vs.get(this)||[];for(let p=0;p<f.length;p++){let x=f[p];x.onError&&x.onError(u)}vs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Co.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var mi=class extends Ns{constructor(t){super(t)}load(t,e,n,s){let r=new nn,o=new aa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var So=new V,wo=new Zn,Hn=new V,Cr=class extends Jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(So,wo,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,wo,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(So,wo,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,wo,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ai=new V,Zh=new _t,Jh=new _t,Ie=class extends Cr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,Jh),e.subVectors(Jh,Zh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Di=class extends Cr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ys=-90,_s=1,Us=class extends Jn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ie(ys,_s,t,e);s.layers=this.layers,this.add(s);let r=new Ie(ys,_s,t,e);r.layers=this.layers,this.add(r);let o=new Ie(ys,_s,t,e);o.layers=this.layers,this.add(o);let a=new Ie(ys,_s,t,e);a.layers=this.layers,this.add(a);let l=new Ie(ys,_s,t,e);l.layers=this.layers,this.add(l);let c=new Ie(ys,_s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},la=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lc="\\[\\]\\.:\\/",up=new RegExp("["+Lc+"]","g"),Dc="[^"+Lc+"]",fp="[^"+Lc.replace("\\.","")+"]",dp=/((?:WC+[\/:])*)/.source.replace("WC",Dc),pp=/(WCOD+)?/.source.replace("WCOD",fp),mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dc),gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dc),xp=new RegExp("^"+dp+pp+mp+gp+"$"),vp=["material","materials","bones","map"],Ao=["__proto__","constructor","prototype"],jl=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(up,"")}static parseTrackName(t){let e=xp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ao.includes(n)||Ao.includes(e.objectIndex)||Ao.includes(s)||Ao.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=jl;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vy=new Float32Array(1);var $h=new ue,Rr=class{constructor(t,e,n=0,s=1/0){this.ray=new fr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($h),this}intersectObject(t,e=!0,n=[]){return Ql(t,this,n,e),n.sort(Kh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ql(t[s],this,n,e);return n.sort(Kh),n}};function Kh(i,t){return i.distance-t.distance}function Ql(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ql(r[o],t,e,!0)}}var zc=class zc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};zc.prototype.isMatrix2=!0;var tc=zc;function Nc(i,t,e,n){let s=yp(n);switch(e){case Mc:return i*t;case zs:return i*t/s.components*s.byteLength;case pa:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case ma:return i*t*2/s.components*s.byteLength;case bc:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case ga:return i*t*4/s.components*s.byteLength;case Dr:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case va:case _a:return Math.max(i,16)*Math.max(t,8)/4;case xa:case ya:return Math.max(i,8)*Math.max(t,8)/2;case Ma:case ba:case wa:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case Or:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ga:case Va:case Ha:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Br:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yp(i){switch(i){case Sn:case xc:return{byteLength:1,components:1};case Bs:case vc:case On:return{byteLength:2,components:1};case fa:case da:return{byteLength:2,components:4};case Fn:case ua:case dn:return{byteLength:4,components:1};case yc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function uf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ep(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let x=1;x<f.length;x++){let y=f[p],m=f[x];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,f[p]=m)}f.length=p+1;for(let x=0,y=f.length;x<y;x++){let m=f[x];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rp=`#ifdef USE_ALPHAHASH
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
#endif`,Pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Np=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fp=`#ifdef USE_BATCHING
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
#endif`,Op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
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
#endif`,Vp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kp=`#define PI 3.141592653589793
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
} // validated`,jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,im="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ym=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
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
#endif`,Am=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Tm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Om=`#if defined( USE_POINTS_UV )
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
#endif`,Bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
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
#endif`,Km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fg=`float getShadowMask() {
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`#include <common>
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
}`,Ng=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define NORMAL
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,jg=`#define STANDARD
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
}`,Qg=`#define TOON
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
}`,t0=`#define TOON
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
}`,e0=`uniform float size;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 color;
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
}`,r0=`uniform float rotation;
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
}`,o0=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Cp,alphahash_pars_fragment:Rp,alphamap_fragment:Pp,alphamap_pars_fragment:Ip,alphatest_fragment:Lp,alphatest_pars_fragment:Dp,aomap_fragment:Np,aomap_pars_fragment:Up,batching_pars_vertex:Fp,batching_vertex:Op,begin_vertex:Bp,beginnormal_vertex:zp,bsdfs:kp,iridescence_fragment:Gp,bumpmap_pars_fragment:Vp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Wp,clipping_planes_pars_vertex:Xp,clipping_planes_vertex:qp,color_fragment:Yp,color_pars_fragment:Zp,color_pars_vertex:Jp,color_vertex:$p,common:Kp,defaultnormal_vertex:jp,displacementmap_pars_vertex:Qp,displacementmap_vertex:tm,emissivemap_fragment:em,emissivemap_pars_fragment:nm,colorspace_fragment:im,colorspace_pars_fragment:sm,envmap_fragment:rm,envmap_common_pars_fragment:om,envmap_pars_fragment:am,envmap_pars_vertex:lm,envmap_physical_pars_fragment:ym,envmap_vertex:cm,fog_vertex:hm,fog_pars_vertex:um,fog_fragment:fm,fog_pars_fragment:dm,gradientmap_pars_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:gm,lights_lambert_pars_fragment:xm,lights_pars_begin:vm,lights_toon_fragment:_m,lights_toon_pars_fragment:Mm,lights_phong_fragment:bm,lights_phong_pars_fragment:Sm,lights_physical_fragment:wm,lights_physical_pars_fragment:Am,lights_fragment_begin:Tm,lights_fragment_maps:Em,lights_fragment_end:Cm,lightprobes_pars_fragment:Rm,logdepthbuf_fragment:Pm,logdepthbuf_pars_fragment:Im,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Dm,map_fragment:Nm,map_pars_fragment:Um,map_particle_fragment:Fm,map_particle_pars_fragment:Om,metalnessmap_fragment:Bm,metalnessmap_pars_fragment:zm,morphinstance_vertex:km,morphcolor_vertex:Gm,morphnormal_vertex:Vm,morphtarget_pars_vertex:Hm,morphtarget_vertex:Wm,normal_fragment_begin:Xm,normal_fragment_maps:qm,normal_pars_fragment:Ym,normal_pars_vertex:Zm,normal_vertex:Jm,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:Km,clearcoat_normal_fragment_maps:jm,clearcoat_pars_fragment:Qm,iridescence_pars_fragment:tg,opaque_fragment:eg,packing:ng,premultiplied_alpha_fragment:ig,project_vertex:sg,dithering_fragment:rg,dithering_pars_fragment:og,roughnessmap_fragment:ag,roughnessmap_pars_fragment:lg,shadowmap_pars_fragment:cg,shadowmap_pars_vertex:hg,shadowmap_vertex:ug,shadowmask_pars_fragment:fg,skinbase_vertex:dg,skinning_pars_vertex:pg,skinning_vertex:mg,skinnormal_vertex:gg,specularmap_fragment:xg,specularmap_pars_fragment:vg,tonemapping_fragment:yg,tonemapping_pars_fragment:_g,transmission_fragment:Mg,transmission_pars_fragment:bg,uv_pars_fragment:Sg,uv_pars_vertex:wg,uv_vertex:Ag,worldpos_vertex:Tg,background_vert:Eg,background_frag:Cg,backgroundCube_vert:Rg,backgroundCube_frag:Pg,cube_vert:Ig,cube_frag:Lg,depth_vert:Dg,depth_frag:Ng,distance_vert:Ug,distance_frag:Fg,equirect_vert:Og,equirect_frag:Bg,linedashed_vert:zg,linedashed_frag:kg,meshbasic_vert:Gg,meshbasic_frag:Vg,meshlambert_vert:Hg,meshlambert_frag:Wg,meshmatcap_vert:Xg,meshmatcap_frag:qg,meshnormal_vert:Yg,meshnormal_frag:Zg,meshphong_vert:Jg,meshphong_frag:$g,meshphysical_vert:Kg,meshphysical_frag:jg,meshtoon_vert:Qg,meshtoon_frag:t0,points_vert:e0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:r0,sprite_frag:o0},Gr=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:ji});r.uniforms.tEquirect.value=e;let o=new sn(s,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=$e),new Us(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$a=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Us(1,10,null),this._boxMesh=new sn(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===gi||t.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ka(i,t,e){return new Gr(i,{minFilter:xi,generateMipmaps:t,type:On,colorSpace:ar,depthBuffer:e})}function Vs(i,t,e){return new De({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:un,blending:ji,depthTest:!1,depthWrite:!1})}function Hu(i){return Vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wu(i){return Vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a0=256,Xu=256,l0=512,Vc=class{constructor(t){this._cubeMapGenerator=new $a(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ya(6/r),16),a0),a=Math.min(2*o,Xu),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ka(o,!1,!1),n.texture.minFilter=$e);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=c0());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===gi||t.mapping===Ui?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ya(s),Xu),l0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ka(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function c0(){return Vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ot={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ei={basic:{uniforms:rn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:rn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:rn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:rn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:rn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new ge(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:rn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:rn([Ot.points,Ot.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:rn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:rn([Ot.common,Ot.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:rn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:rn([Ot.sprite,Ot.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:rn([Ot.common,Ot.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:rn([Ot.lights,Ot.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};ei.physical={uniforms:rn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Za={r:0,b:0,g:0},h0=new ue,ff=new se;ff.set(-1,0,0,0,1,0,0,0,1);function u0(i,t,e,n,s,r){let o=new ge(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,p=new WeakMap,x=null;function y(S){let _=S.isScene===!0?S.background:null;if(_&&_.isTexture){let g=_.mapping;(g===gi||g===Ui||g===Ir||g===Lr)&&S.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(S):_=t.get(_)}return _}function m(S){let _=S.background,g=p.get(S);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(S,g));let b=S.backgroundBlurriness;if(g.texture!==_||g.version!==_.pmremVersion||g.blurriness!==b){let L=_.image;if(!(L&&(_.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;x===null&&(x=new Vc(i)),g.renderTarget=x.fromTexture(_,b,g.renderTarget),g.texture!==_&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),_.addEventListener("dispose",g.onTextureDispose),g.texture=_),g.version=_.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function d(S){let _=!1,g=y(S);g===null?A(o,a):g&&g.isColor&&(A(g,1),_=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,_){let g=y(_);g&&g.isCubeTexture?(c===void 0&&(c=new sn(new Ri(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:ns(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(_.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ff),c.material.toneMapped=fe.getTransfer(g.colorSpace)!==Me,(h!==g||u!==g.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new sn(new Kn(2,2),new De({name:"BackgroundMaterial",uniforms:ns(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=fe.getTransfer(g.colorSpace)!==Me,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function A(S,_){S.getRGB(Za,Ic(i)),e.buffers.color.setClear(Za.r,Za.g,Za.b,_,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),a=_,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,A(o,a)},render:d,addToRenderList:v,dispose:M}}function f0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,R,P,D,F){let U=!1,N=u(C,D,P,R);r!==N&&(r=N,c(r.object)),U=p(C,D,P,F),U&&x(C,D,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,M(C,R,P,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,R,P,D){let F=D.wireframe===!0,U=n[R.id];U===void 0&&(U={},n[R.id]=U);let N=C.isInstancedMesh===!0?C.id:0,k=U[N];k===void 0&&(k={},U[N]=k);let B=k[P.id];B===void 0&&(B={},k[P.id]=B);let z=B[F];return z===void 0&&(z=f(l()),B[F]=z),z}function f(C){let R=[],P=[],D=[];for(let F=0;F<e;F++)R[F]=0,P[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:D,object:C,attributes:{},index:null}}function p(C,R,P,D){let F=r.attributes,U=R.attributes,N=0,k=P.getAttributes();for(let B in k)if(k[B].location>=0){let X=F[B],Q=U[B];if(Q===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),X===void 0||X.attribute!==Q||Q&&X.data!==Q.data)return!0;N++}return r.attributesNum!==N||r.index!==D}function x(C,R,P,D){let F={},U=R.attributes,N=0,k=P.getAttributes();for(let B in k)if(k[B].location>=0){let X=U[B];X===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(X=C.instanceColor));let Q={};Q.attribute=X,X&&X.data&&(Q.data=X.data),F[B]=Q,N++}r.attributes=F,r.attributesNum=N,r.index=D}function y(){let C=r.newAttributes;for(let R=0,P=C.length;R<P;R++)C[R]=0}function m(C){d(C,0)}function d(C,R){let P=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;P[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),F[C]!==R&&(i.vertexAttribDivisor(C,R),F[C]=R)}function v(){let C=r.newAttributes,R=r.enabledAttributes;for(let P=0,D=R.length;P<D;P++)R[P]!==C[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function A(C,R,P,D,F,U,N){N===!0?i.vertexAttribIPointer(C,R,P,F,U):i.vertexAttribPointer(C,R,P,D,F,U)}function M(C,R,P,D){y();let F=D.attributes,U=P.getAttributes(),N=R.defaultAttributeValues;for(let k in U){let B=U[k];if(B.location>=0){let z=F[k];if(z===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),z!==void 0){let X=z.normalized,Q=z.itemSize,et=t.get(z);if(et===void 0)continue;let H=et.buffer,J=et.type,at=et.bytesPerElement,Z=J===i.INT||J===i.UNSIGNED_INT||z.gpuType===ua;if(z.isInterleavedBufferAttribute){let j=z.data,tt=j.isInterleavedBuffer===!0?j.stride:j.itemSize,Et=z.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let ut=0;ut<B.locationSize;ut++)d(B.location+ut,j.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ut=0;ut<B.locationSize;ut++)m(B.location+ut);i.bindBuffer(i.ARRAY_BUFFER,H);for(let ut=0;ut<B.locationSize;ut++)A(B.location+ut,Q/B.locationSize,J,X,tt*at,(Et+Q/B.locationSize*ut)*at,Z)}else{if(z.isInstancedBufferAttribute){for(let j=0;j<B.locationSize;j++)d(B.location+j,z.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let j=0;j<B.locationSize;j++)m(B.location+j);i.bindBuffer(i.ARRAY_BUFFER,H);for(let j=0;j<B.locationSize;j++)A(B.location+j,Q/B.locationSize,J,X,Q*at,Q/B.locationSize*j*at,Z)}}else if(N!==void 0){let X=N[k];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(B.location,X);break;case 3:i.vertexAttrib3fv(B.location,X);break;case 4:i.vertexAttrib4fv(B.location,X);break;default:i.vertexAttrib1fv(B.location,X)}}}}v()}function S(){L();for(let C in n){let R=n[C];for(let P in R){let D=R[P];for(let F in D){let U=D[F];for(let N in U)h(U[N].object),delete U[N];delete D[F]}}delete n[C]}}function _(C){if(n[C.id]===void 0)return;let R=n[C.id];for(let P in R){let D=R[P];for(let F in D){let U=D[F];for(let N in U)h(U[N].object),delete U[N];delete D[F]}}delete n[C.id]}function g(C){for(let R in n){let P=n[R];for(let D in P){let F=P[D];if(F[C.id]===void 0)continue;let U=F[C.id];for(let N in U)h(U[N].object),delete U[N];delete F[C.id]}}}function b(C){for(let R in n){let P=n[R],D=C.isInstancedMesh===!0?C.id:0,F=P[D];if(F!==void 0){for(let U in F){let N=F[U];for(let k in N)h(N[k].object),delete N[k];delete F[U]}delete P[D],Object.keys(P).length===0&&delete n[R]}}}function L(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function d0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function p0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Bn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Sn&&g!==dn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:M,maxSamples:S,samples:_}}function m0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Nn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,A=v*4,M=d.clippingState||null;l.value=M,M=h(x,f,A,p);for(let S=0;S!==A;++S)M[S]=e[S];d.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,x){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let d=p+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let A=0,M=p;A!==y;++A,M+=4)o.copy(u[A]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var qu=256,g0=3,x0=20,df=256,pf=16,v0=3,y0=new V,_0=new ge,ja=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $a(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=y0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(_0));let m=new Us(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=x,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qu,Ya(t))}_fromTexture(t,e){t.mapping===gi||t.mapping===Ui?this._setSize(t.image.length===0?qu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ka(t,!1,!1),n=Math.log2(t)-g0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ka(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=M0(),this._integrationMaterial=b0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-v0)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(df*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=S0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function M0(){return Vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${df}u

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
	`)}function b0(){return Vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pf}},`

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
	`)}function S0(){return Vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x0}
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
	`)}function w0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Ir||p===Lr)if(t.has(f)){let x=t.get(f).texture;return a(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let y=new Gr(x.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,x=p===Ir||p===Lr,y=p===gi||p===Ui;if(x||y){let m=e.get(f),d=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new ja(i)),m=x?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return x&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new ja(i)),m=x?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,p){return p===Ir?f.mapping=gi:p===Lr&&(f.mapping=Ui),f}function l(f){let p=0,x=6;for(let y=0;y<x;y++)f[y]!==void 0&&p++;return p===x}function c(f){let p=f.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function A0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xn("WebGLRenderer: "+n+" extension not supported."),s}}}function T0(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(x){let y=x.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function u(x){let y=x.index,m=x.attributes.position,d=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,A=m.count>=65535?Rs:Cs,M=new A(Math.ceil(v/3)*6,1),S=M.array;if(y!==null){let g=y.array;d=y.version;for(let b=0,L=0;b<v;b+=3){let w=g[b+0],C=g[b+1],R=g[b+2];S[L++]=w,S[L++]=C,S[L++]=C,S[L++]=R,S[L++]=R,S[L++]=w}}else{d=m.version;for(let g=0,b=0;g<v;g+=3){let L=g+0,w=g+1,C=g+2;S[b++]=L,S[b++]=w,S[b++]=w,S[b++]=C,S[b++]=C,S[b++]=L}}M.version=d;let _=r.get(x);_&&t.remove(_),r.set(x,M)}function f(x){let y=r.get(x);if(y){let m=x.index;m!==null&&y.version<m.version&&u(x)}else u(x);return r.get(x)}function p(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function E0(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let y=0;for(let m=0;m<p;m++)y+=f[m];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function C0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function R0(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let L=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],A=0;p===!0&&(A=1),x===!0&&(A=2),y===!0&&(A=3);let M=a.attributes.position.count*A,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*S*4*u),g=new hr(_,M,S,u);g.type=dn,g.needsUpdate=!0;let b=A*4;for(let w=0;w<u;w++){let C=m[w],R=d[w],P=v[w],D=M*S*4*w;for(let F=0;F<C.count;F++){let U=F*b;p===!0&&(s.fromBufferAttribute(C,F),_[D+U+0]=s.x,_[D+U+1]=s.y,_[D+U+2]=s.z,_[D+U+3]=0),x===!0&&(s.fromBufferAttribute(R,F),_[D+U+4]=s.x,_[D+U+5]=s.y,_[D+U+6]=s.z,_[D+U+7]=0),y===!0&&(s.fromBufferAttribute(P,F),_[D+U+8]=s.x,_[D+U+9]=s.y,_[D+U+10]=s.z,_[D+U+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new _t(M,S)},n.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function P0(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var I0={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[fc]:"CUSTOM_TONE_MAPPING"};function L0(i,t,e,n,s,r){let o=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new we;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new sn(h,u),p=new Di(-1,1,1,-1,0,1),x=null,y=null,m=!1,d,v=null,A=[],M=!1,S=performance.now();this.setSize=function(_,g){o.setSize(_,g),a!==null&&a.setSize(_,g),l!==null&&l.setSize(_,g);for(let b=0;b<A.length;b++){let L=A[b];L.setSize&&L.setSize(_,g)}},this.setEffects=function(_){A=_,M=A.length>0&&A[0].isRenderPass===!0;let g=o.width,b=o.height;A.length>0&&a===null&&(a=new Ke(g,b,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(g,b,{type:On,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&A.some(w=>w.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new vn(g,b),r===!0&&(c.format=Qn,c.type=ts)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let w=0;w<A.length;w++){let C=A[w];C.setSize&&C.setSize(g,b),L&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(_,g){if(m||_.toneMapping===jn&&A.length===0)return!1;if(v=g,g!==null){let b=g.width,L=g.height;(o.width!==b||o.height!==L)&&this.setSize(b,L)}return M===!1&&_.setRenderTarget(o),d=_.toneMapping,_.toneMapping=jn,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=d,m=!0;let g=performance.now(),b=(g-S)/1e3;S=g;let L=o,w=a;for(let C=0;C<A.length;C++){let R=A[C];R.enabled!==!1&&(R.render(_,w,L,b),R.needsSwap!==!1&&(L=w,w=w===a?l:a))}if(x!==_.outputColorSpace||y!==_.toneMapping){x=_.outputColorSpace,y=_.toneMapping,u.defines={},fe.getTransfer(x)===Me&&(u.defines.SRGB_TRANSFER="");let C=I0[y];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,_.setRenderTarget(v),_.render(f,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var mf=new nn,gf=new vn(1,1),xf=new mr(1),vf=new hr,yf=new Vo,_f=new pr,Yu=[],Zu=[],Ju=new Float32Array(16),$u=new Float32Array(9),Ku=new Float32Array(4);function Hs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yu[s];if(r===void 0&&(r=new Float32Array(s),Yu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tl(i,t){let e=Zu[t];e===void 0&&(e=new Int32Array(t),Zu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function D0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function O0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Ku.set(n),i.uniformMatrix2fv(this.addr,!1,Ku),He(e,n)}}function B0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;$u.set(n),i.uniformMatrix3fv(this.addr,!1,$u),He(e,n)}}function z0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Ju.set(n),i.uniformMatrix4fv(this.addr,!1,Ju),He(e,n)}}function k0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function V0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function W0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function el(i){return i.version===0&&(i.compareFunction=Tc,i.needsUpdate=!0),i}function Z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=el(gf):r=mf,e.setTexture2D(t||r,s)}function J0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yf,s)}function $0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=el(xf):r=_f,e.setTextureCube(t||r,s)}function K0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vf,s)}function j0(i){switch(i){case 5126:return D0;case 35664:return N0;case 35665:return U0;case 35666:return F0;case 35674:return O0;case 35675:return B0;case 35676:return z0;case 5124:case 35670:return k0;case 35667:case 35671:return G0;case 35668:case 35672:return V0;case 35669:case 35673:return H0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return K0}}function Q0(i,t){i.uniform1fv(this.addr,t)}function tx(i,t){let e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function ex(i,t){let e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function nx(i,t){let e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function ix(i,t){let e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sx(i,t){let e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rx(i,t){let e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ox(i,t){i.uniform1iv(this.addr,t)}function ax(i,t){i.uniform2iv(this.addr,t)}function lx(i,t){i.uniform3iv(this.addr,t)}function cx(i,t){i.uniform4iv(this.addr,t)}function hx(i,t){i.uniform1uiv(this.addr,t)}function ux(i,t){i.uniform2uiv(this.addr,t)}function fx(i,t){i.uniform3uiv(this.addr,t)}function dx(i,t){i.uniform4uiv(this.addr,t)}function px(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=el(gf):o=mf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function mx(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yf,r[o])}function gx(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=el(xf):o=_f;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function xx(i,t,e){let n=this.cache,s=t.length,r=tl(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vf,r[o])}function vx(i){switch(i){case 5126:return Q0;case 35664:return tx;case 35665:return ex;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ox;case 35667:case 35671:return ax;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return hx;case 36294:return ux;case 36295:return fx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return mx;case 35680:case 36300:case 36308:case 36293:return gx;case 36289:case 36303:case 36311:case 36292:return xx}}var Hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j0(e.type)}},Wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vx(e.type)}},Xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},kc=/(\w+)(\])?(\[|\.)?/g;function ju(i,t){i.seq.push(t),i.map[t.id]=t}function yx(i,t,e){let n=i.name,s=n.length;for(kc.lastIndex=0;;){let r=kc.exec(n),o=kc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ju(e,c===void 0?new Hc(a,i,t):new Wc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Xc(a),ju(e,u)),e=u}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);yx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Qu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _x=37297,Mx=0;function bx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var tf=new se;function Sx(i){fe._getMatrix(tf,fe.workingColorSpace,i);let t=`mat3( ${tf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case lr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ef(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+bx(i.getShaderSource(t),a)}else return r}function wx(i,t){let e=Sx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ax={[lc]:"Linear",[cc]:"Reinhard",[hc]:"Cineon",[uc]:"ACESFilmic",[dc]:"AgX",[pc]:"Neutral",[fc]:"Custom"};function Tx(i,t){let e=Ax[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ja=new V;function Ex(){fe.getLuminanceCoefficients(Ja);let i=Ja.x.toFixed(4),t=Ja.y.toFixed(4),e=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function Rx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Px(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function kr(i){return i!==""}function nf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(Ix,Lx)}function Lx(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qc(e)}var Dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rf(i){return i.replace(Dx,Nx)}function Nx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function of(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ux={[Pr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function Fx(i){return Ux[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ox={[Ui]:"ENVMAP_MODE_REFRACTION"};function Bx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ox[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zx={[ac]:"ENVMAP_BLENDING_MULTIPLY",[yu]:"ENVMAP_BLENDING_MIX",[_u]:"ENVMAP_BLENDING_ADD"};function kx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zx[i.combine]||"ENVMAP_BLENDING_NONE"}function Gx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Fx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Bx(e),u=kx(e),f=Cx(e),p=Rx(r),x=s.createProgram(),y,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(kr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(kr).join(`
`),m.length>0&&(m+=`
`)):(y=[of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),m=[of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?ce.tonemapping_pars_fragment:"",e.toneMapping!==jn?Tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,wx("linearToOutputTexel",e.outputColorSpace),Ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),o=qc(o),o=nf(o,e),o=sf(o,e),a=qc(a),a=nf(a,e),a=sf(a,e),o=rf(o),a=rf(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=d+y+o,A=d+m+a,M=Qu(s,s.VERTEX_SHADER,v),S=Qu(s,s.FRAGMENT_SHADER,A);s.attachShader(x,M),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function _(w){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",R=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(S)||"",D=C.trim(),F=R.trim(),U=P.trim(),N=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,S);else{let B=ef(s,M,"vertex"),z=ef(s,S,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+B+`
`+z)}else D!==""?jt("WebGLProgram: Program Info Log:",D):(F===""||U==="")&&(k=!1);k&&(w.diagnostics={runnable:N,programLog:D,vertexShader:{log:F,prefix:y},fragmentShader:{log:U,prefix:m}})}s.deleteShader(M),s.deleteShader(S),g=new Gs(s,x),b=Px(s,x)}let g;this.getUniforms=function(){return g===void 0&&_(this),g};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,_x)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var Vx=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zc(t),e.set(t,n)),n}},Zc=class{constructor(t){this.id=Vx++,this.code=t,this.usedTimes=0}};function Hx(i){return i===Fi||i===Or||i===Br}function Wx(i,t,e,n,s,r){let o=new Ts,a=new Yc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,b,L,w,C,R){let P=w.fog,D=C.geometry,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=t.get(g.envMap||F,U),k=f[g.type],B=n.precision;g.precision!==null&&(B=n.getMaxPrecision(g.precision),B!==g.precision&&jt("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));let z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,X=z!==void 0?z.length:0,Q=0;D.morphAttributes.position!==void 0&&(Q=1),D.morphAttributes.normal!==void 0&&(Q=2),D.morphAttributes.color!==void 0&&(Q=3);let et,H,J,at;if(k){let Ut=ei[k];et=Ut.vertexShader,H=Ut.fragmentShader}else{et=g.vertexShader,H=g.fragmentShader;let Ut=a.getVertexShaderStage(g),ee=a.getFragmentShaderStage(g);a.update(g,Ut,ee),J=Ut.id,at=ee.id}let Z=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),tt=C.isInstancedMesh===!0,Et=C.isBatchedMesh===!0,ut=!!g.map,bt=!!g.matcap,mt=!!N,nt=mt&&N.isPMREMTexture===!0,pt=!!g.aoMap,vt=!!g.lightMap,It=!!g.bumpMap&&g.wireframe===!1,Mt=!!g.normalMap,Yt=!!g.displacementMap,Rt=!!g.emissiveMap,Xt=!!g.metalnessMap,Kt=!!g.roughnessMap,ne=g.anisotropy>0,W=g.clearcoat>0,be=g.diffuseRoughness>0,te=g.dispersion>0,le=g.retroreflectivity>0,it=g.iridescence>0,Bt=g.sheen>0,ft=g.transmission>0,Nt=ne&&!!g.anisotropyMap,I=W&&!!g.clearcoatMap,T=W&&!!g.clearcoatNormalMap,q=W&&!!g.clearcoatRoughnessMap,lt=be&&!!g.diffuseRoughnessMap,ht=it&&!!g.iridescenceMap,St=it&&!!g.iridescenceThicknessMap,Ct=Bt&&!!g.sheenColorMap,ot=Bt&&!!g.sheenRoughnessMap,ct=!!g.specularMap,gt=!!g.specularColorMap,Ft=!!g.specularIntensityMap,O=ft&&!!g.transmissionMap,rt=ft&&!!g.thicknessMap,dt=!!g.gradientMap,yt=!!g.alphaMap,wt=g.alphaTest>0,At=!!g.alphaHash,Zt=!!g.extensions,xt=jn;g.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(xt=i.toneMapping);let qt=nt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,kt={shaderID:k,shaderType:g.type,shaderName:g.name,vertexShader:et,fragmentShader:H,defines:g.defines,customVertexShaderID:J,customFragmentShaderID:at,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:Et,batchingColor:Et&&C._colorsTexture!==null,instancing:tt,instancingColor:tt&&C.instanceColor!==null,instancingMorph:tt&&C.morphTexture!==null,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ut,matcap:bt,envMap:mt,envMapMode:mt&&N.mapping,envMapPMREM:nt,envMapMaxLod:nt?qt.length-1:null,envMapSize:nt?qt[0].width:null,aoMap:pt,lightMap:vt,bumpMap:It,normalMap:Mt,displacementMap:Yt,emissiveMap:Rt,normalMapObjectSpace:Mt&&g.normalMapType===Su,normalMapTangentSpace:Mt&&g.normalMapType===Sc,packedNormalMap:Mt&&g.normalMapType===Sc&&Hx(g.normalMap.format),metalnessMap:Xt,roughnessMap:Kt,anisotropy:ne,anisotropyMap:Nt,clearcoat:W,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:be,diffuseRoughnessMap:lt,dispersion:te,retroreflection:le,iridescence:it,iridescenceMap:ht,iridescenceThicknessMap:St,sheen:Bt,sheenColorMap:Ct,sheenRoughnessMap:ot,specularMap:ct,specularColorMap:gt,specularIntensityMap:Ft,transmission:ft,transmissionMap:O,thicknessMap:rt,gradientMap:dt,opaque:g.transparent===!1&&g.blending===Os&&g.alphaToCoverage===!1,alphaMap:yt,alphaTest:wt,alphaHash:At,combine:g.combine,mapUv:ut&&p(g.map.channel),aoMapUv:pt&&p(g.aoMap.channel),lightMapUv:vt&&p(g.lightMap.channel),bumpMapUv:It&&p(g.bumpMap.channel),normalMapUv:Mt&&p(g.normalMap.channel),displacementMapUv:Yt&&p(g.displacementMap.channel),emissiveMapUv:Rt&&p(g.emissiveMap.channel),metalnessMapUv:Xt&&p(g.metalnessMap.channel),roughnessMapUv:Kt&&p(g.roughnessMap.channel),anisotropyMapUv:Nt&&p(g.anisotropyMap.channel),clearcoatMapUv:I&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:St&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(g.sheenRoughnessMap.channel),specularMapUv:ct&&p(g.specularMap.channel),specularColorMapUv:gt&&p(g.specularColorMap.channel),specularIntensityMapUv:Ft&&p(g.specularIntensityMap.channel),transmissionMapUv:O&&p(g.transmissionMap.channel),thicknessMapUv:rt&&p(g.thicknessMap.channel),alphaMapUv:yt&&p(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Mt||ne),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(ut||yt),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&Mt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:ut&&g.map.isVideoTexture===!0&&fe.getTransfer(g.map.colorSpace)===Me,decodeVideoTextureEmissive:Rt&&g.emissiveMap.isVideoTexture===!0&&fe.getTransfer(g.emissiveMap.colorSpace)===Me,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Xe,flipSided:g.side===un,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Zt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&g.extensions.multiDraw===!0||Et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function y(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)b.push(L),b.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(b,g),d(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function d(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let b=f[g.type],L;if(b){let w=ei[b];L=ku.clone(w.uniforms)}else L=g.uniforms;return L}function A(g,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new Gx(i,b,g,s),c.push(L),h.set(b,L)),L}function M(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function _(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:_}}function Xx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function af(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,x,y,m,d){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:x,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:d},i[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=x,v.materialVariant=o(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=m,v.group=d),t++,v}function l(f,p,x,y,m,d,v){v.reversedDepth===!0&&(m=-m);let A=a(f,p,x,y,m,d);x.transmission>0?n.push(A):x.transparent===!0?s.push(A):e.push(A)}function c(f,p,x,y,m,d){let v=a(f,p,x,y,m,d);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,p){e.length>1&&e.sort(f||qx),n.length>1&&n.sort(p||af),s.length>1&&s.sort(p||af)}function u(){for(let f=t,p=i.length;f<p;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Yx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new lf,i.set(n,[o])):s>=r.length?(o=new lf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new ge};break;case"SpotLight":e={position:new V,direction:new V,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $x=0;function Kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jx(i){let t=new Zx,e=Jx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new ue,o=new ue;function a(c){let h=0,u=0,f=0,p=0,x=0,y=0,m=0,d=0,v=0,A=0,M=0,S=0,_=0,g=0,b=0,L=0;c.sort(Kx);for(let C=0,R=c.length;C<R;C++){let P=c[C],D=P.color,F=P.intensity,U=P.distance,N=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Fi?N=P.shadow.map.texture:N=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*F,u+=D.g*F,f+=D.b*F;else if(P.isSunLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,z=e.get(P);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[x]=z,n.sunShadowMap[x]=N;let X=B.getViewportCount();for(let Q=0;Q<X;Q++)n.sunShadowMatrix[y+Q]=B.getMatrix(Q),n.sunShadowCascade[y+Q]=B._cascadeData[Q];y+=X,x++}n.sun[p]=k,p++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,z=e.get(P);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=P.shadow.matrix,S++}n.directional[m]=k,m++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(D).multiplyScalar(F),k.distance=U,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[v]=k;let B=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,B.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[v]=B.matrix,P.castShadow){let z=e.get(P);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=N,g++}v++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(D).multiplyScalar(F),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=k,A++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let B=P.shadow,z=e.get(P);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,z.shadowCameraNear=B.camera.near,z.shadowCameraFar=B.camera.far,n.pointShadow[d]=z,n.pointShadowMap[d]=N,n.pointShadowMatrix[d]=P.shadow.matrix,_++}n.point[d]=k,d++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(F),k.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[M]=k,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.sunLength!==p||w.directionalLength!==m||w.pointLength!==d||w.spotLength!==v||w.rectAreaLength!==A||w.hemiLength!==M||w.numSunShadows!==x||w.numDirectionalShadows!==S||w.numPointShadows!==_||w.numSpotShadows!==g||w.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=A,n.point.length=d,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,w.sunLength=p,w.directionalLength=m,w.pointLength=d,w.spotLength=v,w.rectAreaLength=A,w.hemiLength=M,w.numSunShadows=x,w.numDirectionalShadows=S,w.numPointShadows=_,w.numSpotShadows=g,w.numSpotMaps=b,n.version=$x++)}function l(c,h){let u=0,f=0,p=0,x=0,y=0,m=0,d=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let M=c[v];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(d),u++}else if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),f++}else if(M.isSpotLight){let S=n.spot[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),x++}else if(M.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),o.identity(),r.copy(M.matrixWorld),r.premultiply(d),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(d),p++}else if(M.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(d),m++}}}return{setup:a,setupView:l,state:n}}function cf(i){let t=new jx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Qx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new cf(i),t.set(s,[a])):r>=o.length?(a=new cf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],iv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],hf=new ue,zr=new V,Gc=new V;function sv(i,t,e){let n=new Ji,s=new _t,r=new _t,o=new Ee,a=new Ds,l=new Ko,c={},h=e.maxTextureSize,u={[Ni]:un,[un]:Ni,[Xe]:Xe},f=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:tv,fragmentShader:ev}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new we;x.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new sn(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let d=this.type;this.render=function(_,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===tu&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let L=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ji),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=d!==this.type;P&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=_.length;D<F;D++){let U=_[D],N=U.shadow;if(N===void 0){jt("WebGLShadowMap:",U,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let k=N.getFrameExtents();s.multiply(k),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,N.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=B,N.map===null||P===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Fs){if(U.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Ke(s.x,s.y,{format:Fi,type:On,minFilter:$e,magFilter:$e,generateMipmaps:!1}),N.map.texture.name=U.name+".shadowMap",N.map.depthTexture=new vn(s.x,s.y,dn),N.map.depthTexture.name=U.name+".shadowMapDepth",N.map.depthTexture.format=qn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ue,N.map.depthTexture.magFilter=Ue}else U.isPointLight?(N.map=new Gr(s.x),N.map.depthTexture=new mr(s.x,Fn)):(N.map=new Ke(s.x,s.y),N.map.depthTexture=new vn(s.x,s.y,Fn)),N.map.depthTexture.name=U.name+".shadowMap",N.map.depthTexture.format=qn,this.type===Pr?(N.map.depthTexture.compareFunction=B?Ac:wc,N.map.depthTexture.minFilter=$e,N.map.depthTexture.magFilter=$e):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ue,N.map.depthTexture.magFilter=Ue);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();U.isPointLight!==!0&&N.updateMatrices(U,b);let X=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:b.layers;for(let Q=0;Q<z;Q++){let et=N.getCamera(Q);if(U.isPointLight){let H=N.camera,J=N.matrix,at=U.distance||H.far;at!==H.far&&(H.far=at,H.updateProjectionMatrix()),zr.setFromMatrixPosition(U.matrixWorld),H.position.copy(zr),Gc.copy(H.position),Gc.add(nv[Q]),H.up.copy(iv[Q]),H.lookAt(Gc),H.updateMatrixWorld(),J.makeTranslation(-zr.x,-zr.y,-zr.z),hf.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),N._frustum.setFromProjectionMatrix(hf,H.coordinateSystem,H.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(N.map),i.clear());let H=N.getViewport(Q);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),R.viewport(o)}n=N.getFrustum(Q),M(g,b,et,U,X,this.type)}N.isPointLightShadow!==!0&&this.type===Fs&&v(N,b),N.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(L,w,C)};function v(_,g){let b=t.update(y);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new Ke(s.x,s.y,{format:Fi,type:On}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(g,null,b,f,y,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(g,null,b,p,y,null)}function A(_,g,b,L){let w=null,C=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(C!==void 0)w=C;else if(w=b.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let R=w.uuid,P=g.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let F=D[P];F===void 0&&(F=w.clone(),D[P]=F,g.addEventListener("dispose",S)),w=F}if(w.visible=g.visible,w.wireframe=g.wireframe,L===Fs?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:u[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=i.properties.get(w);R.light=b}return w}function M(_,g,b,L,w,C){if(_.visible===!1)return;if(_.layers.test(w)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&C===Fs)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);let D=t.update(_),F=_.material;if(Array.isArray(F)){let U=D.groups;for(let N=0,k=U.length;N<k;N++){let B=U[N],z=F[B.materialIndex];if(z&&z.visible){let X=A(_,z,L,C);_.onBeforeShadow(i,_,g,b,D,X,B),i.renderBufferDirect(b,null,D,X,_,B),_.onAfterShadow(i,_,g,b,D,X,B)}}}else if(F.visible){let U=A(_,F,L,C);_.onBeforeShadow(i,_,g,b,D,U,null),i.renderBufferDirect(b,null,D,U,_,null),_.onAfterShadow(i,_,g,b,D,U,null)}}let P=_.children;for(let D=0,F=P.length;D<F;D++)M(P[D],g,b,L,w,C)}function S(_){_.target.removeEventListener("dispose",S);for(let b in c){let L=c[b],w=_.target.uuid;w in L&&(L[w].dispose(),delete L[w])}}}function rv(i,t){function e(){let O=!1,rt=new Ee,dt=null,yt=new Ee(0,0,0,0);return{setMask:function(wt){dt!==wt&&!O&&(i.colorMask(wt,wt,wt,wt),dt=wt)},setLocked:function(wt){O=wt},setClear:function(wt,At,Zt,xt,qt){qt===!0&&(wt*=xt,At*=xt,Zt*=xt),rt.set(wt,At,Zt,xt),yt.equals(rt)===!1&&(i.clearColor(wt,At,Zt,xt),yt.copy(rt))},reset:function(){O=!1,dt=null,yt.set(-1,0,0,0)}}}function n(){let O=!1,rt=!1,dt=null,yt=null,wt=null;return{setReversed:function(At){if(rt!==At){let Zt=t.get("EXT_clip_control");At?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),rt=At;let xt=wt;wt=null,this.setClear(xt)}},getReversed:function(){return rt},setTest:function(At){At?j(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(At){dt!==At&&!O&&(i.depthMask(At),dt=At)},setFunc:function(At){if(rt&&(At=Nu[At]),yt!==At){switch(At){case Ro:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=At}},setLocked:function(At){O=At},setClear:function(At){wt!==At&&(wt=At,rt&&(At=1-At),i.clearDepth(At))},reset:function(){O=!1,dt=null,yt=null,wt=null,rt=!1}}}function s(){let O=!1,rt=null,dt=null,yt=null,wt=null,At=null,Zt=null,xt=null,qt=null;return{setTest:function(kt){O||(kt?j(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(kt){rt!==kt&&!O&&(i.stencilMask(kt),rt=kt)},setFunc:function(kt,Ut,ee){(dt!==kt||yt!==Ut||wt!==ee)&&(i.stencilFunc(kt,Ut,ee),dt=kt,yt=Ut,wt=ee)},setOp:function(kt,Ut,ee){(At!==kt||Zt!==Ut||xt!==ee)&&(i.stencilOp(kt,Ut,ee),At=kt,Zt=Ut,xt=ee)},setLocked:function(kt){O=kt},setClear:function(kt){qt!==kt&&(i.clearStencil(kt),qt=kt)},reset:function(){O=!1,rt=null,dt=null,yt=null,wt=null,At=null,Zt=null,xt=null,qt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,x=[],y=null,m=!1,d=null,v=null,A=null,M=null,S=null,_=null,g=null,b=new ge(0,0,0),L=0,w=!1,C=null,R=null,P=null,D=null,F=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=k>=1):B.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=k>=2);let z=null,X={},Q=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),H=new Ee().fromArray(Q),J=new Ee().fromArray(et);function at(O,rt,dt,yt){let wt=new Uint8Array(4),At=i.createTexture();i.bindTexture(O,At),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<dt;Zt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(rt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return At}let Z={};Z[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(bs),Mt(!1),Yt(ec),j(i.CULL_FACE),vt(ji);function j(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function tt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Et(O,rt){return O===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===rt&&f[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),f[i.DRAW_FRAMEBUFFER]=rt,f[i.READ_FRAMEBUFFER]=rt,!0):f[O]===rt?!1:(i.bindFramebuffer(O,rt),f[O]=rt,!0)}function ut(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),f[O]||null}function bt(O,rt){let dt=x,yt=!1;if(O){dt=p.get(rt),dt===void 0&&(dt=[],p.set(rt,dt));let wt=O.textures;if(dt.length!==wt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Zt=wt.length;At<Zt;At++)dt[At]=i.COLOR_ATTACHMENT0+At;dt.length=wt.length,yt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(dt)}function mt(O){return y!==O?(i.useProgram(O),y=O,!0):!1}let nt={[Qi]:i.FUNC_ADD,[nu]:i.FUNC_SUBTRACT,[iu]:i.FUNC_REVERSE_SUBTRACT};nt[su]=i.MIN,nt[ru]=i.MAX;let pt={[ou]:i.ZERO,[au]:i.ONE,[lu]:i.SRC_COLOR,[rc]:i.SRC_ALPHA,[pu]:i.SRC_ALPHA_SATURATE,[fu]:i.DST_COLOR,[hu]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[oc]:i.ONE_MINUS_SRC_ALPHA,[du]:i.ONE_MINUS_DST_COLOR,[uu]:i.ONE_MINUS_DST_ALPHA,[mu]:i.CONSTANT_COLOR,[gu]:i.ONE_MINUS_CONSTANT_COLOR,[xu]:i.CONSTANT_ALPHA,[vu]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(O,rt,dt,yt,wt,At,Zt,xt,qt,kt){if(O===ji){m===!0&&(tt(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),O!==eu){if(O!==d||kt!==w){if((v!==Qi||S!==Qi)&&(i.blendEquation(i.FUNC_ADD),v=Qi,S=Qi),kt)switch(O){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nc:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",O);break}else switch(O){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ic:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",O);break}A=null,M=null,_=null,g=null,b.set(0,0,0),L=0,d=O,w=kt}return}wt=wt||rt,At=At||dt,Zt=Zt||yt,(rt!==v||wt!==S)&&(i.blendEquationSeparate(nt[rt],nt[wt]),v=rt,S=wt),(dt!==A||yt!==M||At!==_||Zt!==g)&&(i.blendFuncSeparate(pt[dt],pt[yt],pt[At],pt[Zt]),A=dt,M=yt,_=At,g=Zt),(xt.equals(b)===!1||qt!==L)&&(i.blendColor(xt.r,xt.g,xt.b,qt),b.copy(xt),L=qt),d=O,w=!1}function It(O,rt){O.side===Xe?tt(i.CULL_FACE):j(i.CULL_FACE);let dt=O.side===un;rt&&(dt=!dt),Mt(dt),O.blending===Os&&O.transparent===!1?vt(ji):vt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let yt=O.stencilWrite;a.setTest(yt),yt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Xt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(O){C!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),C=O)}function Yt(O){O!==jh?(j(i.CULL_FACE),O!==R&&(O===ec?i.cullFace(i.BACK):O===Qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),R=O}function Rt(O){O!==P&&(N&&i.lineWidth(O),P=O)}function Xt(O,rt,dt){O?(j(i.POLYGON_OFFSET_FILL),(D!==rt||F!==dt)&&(D=rt,F=dt,o.getReversed()&&(rt=-rt,dt=-dt),i.polygonOffset(rt,dt))):tt(i.POLYGON_OFFSET_FILL)}function Kt(O){O?j(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function ne(O){O===void 0&&(O=i.TEXTURE0+U-1),z!==O&&(i.activeTexture(O),z=O)}function W(O,rt,dt){dt===void 0&&(z===null?dt=i.TEXTURE0+U-1:dt=z);let yt=X[dt];yt===void 0&&(yt={type:void 0,texture:void 0},X[dt]=yt),(yt.type!==O||yt.texture!==rt)&&(z!==dt&&(i.activeTexture(dt),z=dt),i.bindTexture(O,rt||Z[O]),yt.type=O,yt.texture=rt)}function be(){let O=X[z];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function it(){try{i.texSubImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function I(){try{i.texStorage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function T(){try{i.texStorage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function q(){try{i.texImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function lt(){try{i.texImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function ht(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function St(O,rt){u[O]!==rt&&(i.pixelStorei(O,rt),u[O]=rt)}function Ct(O){H.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),H.copy(O))}function ot(O){J.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),J.copy(O))}function ct(O,rt){let dt=c.get(rt);dt===void 0&&(dt=new WeakMap,c.set(rt,dt));let yt=dt.get(O);yt===void 0&&(yt=i.getUniformBlockIndex(rt,O.name),i.uniformBlockBinding(rt,yt,yt),dt.set(O,yt))}function gt(O,rt,dt){let wt=c.get(rt).get(O);l[wt]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,dt),l[wt]=dt)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,X={},f={},l={},p=new WeakMap,x=[],y=null,m=!1,d=null,v=null,A=null,M=null,S=null,_=null,g=null,b=new ge(0,0,0),L=0,w=!1,C=null,R=null,P=null,D=null,F=null,H.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:tt,bindFramebuffer:Et,getBoundFramebuffer:ut,drawBuffers:bt,useProgram:mt,setBlending:vt,setMaterial:It,setFlipSided:Mt,setCullFace:Yt,setLineWidth:Rt,setPolygonOffset:Xt,setScissorTest:Kt,activeTexture:ne,bindTexture:W,unbindTexture:be,compressedTexImage2D:te,compressedTexImage3D:le,texImage2D:q,texImage3D:lt,pixelStorei:St,getParameter:ht,updateUBOMapping:ct,uniformBlockBinding:gt,texStorage2D:I,texStorage3D:T,texSubImage2D:it,texSubImage3D:Bt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Nt,scissor:Ct,viewport:ot,reset:Ft}}function ov(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,u=new Set,f,p=new WeakMap,x=new Set,y=new FinalizationRegistry(I=>x.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,T){return m?new OffscreenCanvas(I,T):Ss("canvas")}function v(I,T,q){let lt=1,ht=Nt(I);if((ht.width>q||ht.height>q)&&(lt=q/Math.max(ht.width,ht.height)),lt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let St=Math.floor(lt*ht.width),Ct=Math.floor(lt*ht.height);f===void 0&&(f=d(St,Ct));let ot=T?d(St,Ct):f;return ot.width=St,ot.height=Ct,ot.getContext("2d").drawImage(I,0,0,St,Ct),jt("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+St+"x"+Ct+")."),ot}else return"data"in I&&jt("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),I;return I}function A(I){return I.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,T,q,lt,ht,St=!1){if(I!==null){if(i[I]!==void 0)return i[I];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ct;lt&&(Ct=t.get("EXT_texture_norm16"),Ct||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=T;if(T===i.RED&&(q===i.FLOAT&&(ot=i.R32F),q===i.HALF_FLOAT&&(ot=i.R16F),q===i.UNSIGNED_BYTE&&(ot=i.R8),q===i.UNSIGNED_SHORT&&Ct&&(ot=Ct.R16_EXT),q===i.SHORT&&Ct&&(ot=Ct.R16_SNORM_EXT)),T===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.R8UI),q===i.UNSIGNED_SHORT&&(ot=i.R16UI),q===i.UNSIGNED_INT&&(ot=i.R32UI),q===i.BYTE&&(ot=i.R8I),q===i.SHORT&&(ot=i.R16I),q===i.INT&&(ot=i.R32I)),T===i.RG&&(q===i.FLOAT&&(ot=i.RG32F),q===i.HALF_FLOAT&&(ot=i.RG16F),q===i.UNSIGNED_BYTE&&(ot=i.RG8),q===i.UNSIGNED_SHORT&&Ct&&(ot=Ct.RG16_EXT),q===i.SHORT&&Ct&&(ot=Ct.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RG8UI),q===i.UNSIGNED_SHORT&&(ot=i.RG16UI),q===i.UNSIGNED_INT&&(ot=i.RG32UI),q===i.BYTE&&(ot=i.RG8I),q===i.SHORT&&(ot=i.RG16I),q===i.INT&&(ot=i.RG32I)),T===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),q===i.UNSIGNED_INT&&(ot=i.RGB32UI),q===i.BYTE&&(ot=i.RGB8I),q===i.SHORT&&(ot=i.RGB16I),q===i.INT&&(ot=i.RGB32I)),T===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),q===i.UNSIGNED_INT&&(ot=i.RGBA32UI),q===i.BYTE&&(ot=i.RGBA8I),q===i.SHORT&&(ot=i.RGBA16I),q===i.INT&&(ot=i.RGBA32I)),T===i.RGB&&(q===i.UNSIGNED_SHORT&&Ct&&(ot=Ct.RGB16_EXT),q===i.SHORT&&Ct&&(ot=Ct.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),T===i.RGBA){let ct=St?lr:fe.getTransfer(ht);q===i.FLOAT&&(ot=i.RGBA32F),q===i.HALF_FLOAT&&(ot=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ot=ct===Me?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Ct&&(ot=Ct.RGBA16_EXT),q===i.SHORT&&Ct&&(ot=Ct.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function g(I,T){let q;return I?T===null||T===Fn||T===ts?q=i.DEPTH24_STENCIL8:T===dn?q=i.DEPTH32F_STENCIL8:T===Bs&&(q=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fn||T===ts?q=i.DEPTH_COMPONENT24:T===dn?q=i.DEPTH_COMPONENT32F:T===Bs&&(q=i.DEPTH_COMPONENT16),q}function b(I,T){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ue&&I.minFilter!==$e?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function L(I){let T=new WeakRef(I);n.get(I).__ref=T,x.add(T),y.register(I,T,T)}function w(I){let T=n.get(I).__ref;T!==void 0&&(x.delete(T),y.unregister(T))}function C(I){P(I.target)}function R(I){D(I.target)}function P(I){I.removeEventListener("dispose",C),w(I),U(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function D(I){I.removeEventListener("dispose",R),w(I),k(I)}function F(){for(let I of x){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):P(T))}x.clear(),u.clear()}function U(I){let T=n.get(I);if(T.__webglInit===void 0)return;let q=I.source,lt=p.get(q);if(lt){let ht=lt[T.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&N(I),Object.keys(lt).length===0&&p.delete(q)}n.remove(I)}function N(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let q=I.source,lt=p.get(q);delete lt[T.__cacheKey],o.memory.textures--}function k(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=I.depthTexture;if(q&&q.renderTarget===I&&P(q),I.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(T.__webglFramebuffer[ht]))for(let St=0;St<T.__webglFramebuffer[ht].length;St++)i.deleteFramebuffer(T.__webglFramebuffer[ht][St]);else i.deleteFramebuffer(T.__webglFramebuffer[ht]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ht])}else{if(Array.isArray(T.__webglFramebuffer))for(let ht=0;ht<T.__webglFramebuffer.length;ht++)i.deleteFramebuffer(T.__webglFramebuffer[ht]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ht=0;ht<T.__webglColorRenderbuffer.length;ht++)T.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ht]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let lt=I.textures;for(let ht=0,St=lt.length;ht<St;ht++){let Ct=n.get(lt[ht]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(lt[ht])}n.remove(I)}let B=0;function z(){B=0}function X(){return B}function Q(I){B=I}function et(){let I=B;return I>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,I}function H(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function J(I,T){let q=n.get(I);if(I.isVideoTexture&&Bt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let lt=I.image;if(lt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(q,I,T);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+T)}function at(I,T){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){vt(q,I,T);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+T)}function Z(I,T){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){vt(q,I,T);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+T)}function j(I,T){let q=n.get(I);if(I.version>0&&q.__version!==I.version){It(q,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+T)}let tt={[Fo]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},Et={[Ue]:i.NEAREST,[ha]:i.NEAREST_MIPMAP_NEAREST,[gc]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[Mu]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},ut={[Au]:i.NEVER,[Tc]:i.ALWAYS,[Tu]:i.LESS,[wc]:i.LEQUAL,[Eu]:i.EQUAL,[Ac]:i.GEQUAL,[Cu]:i.GREATER,[Ru]:i.NOTEQUAL};function bt(I,T){let q=T.magFilter,lt=T.minFilter;if(T.type===dn&&T.format!==qn&&T.format!==Qn&&t.has("OES_texture_float_linear")===!1&&((q!==Ue||lt!==Ue&&lt!==ha)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ue,lt=lt!==Ue&&lt!==$e&&T.mipmaps.length>0?ha:Ue),i.texParameteri(I,i.TEXTURE_WRAP_S,tt[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,tt[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,tt[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Et[q]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Et[lt]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ue||T.minFilter!==gc&&T.minFilter!==xi||T.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function mt(I,T){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C),L(T));let lt=T.source,ht=p.get(lt);ht===void 0&&(ht={},p.set(lt,ht));let St=H(T);if(St!==I.__cacheKey){ht[St]===void 0&&(ht[St]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ht[St].usedTimes++;let Ct=ht[I.__cacheKey];Ct!==void 0&&(ht[I.__cacheKey].usedTimes--,Ct.usedTimes===0&&N(T)),I.__cacheKey=St,I.__webglTexture=ht[St].texture}return q}function nt(I,T,q){return Math.floor(Math.floor(I/q)/T)}function pt(I,T,q,lt){let St=I.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,q,lt,T.data);else{St.sort((Ft,O)=>Ft.start-O.start);let Ct=0;for(let Ft=1;Ft<St.length;Ft++){let O=St[Ct],rt=St[Ft],dt=O.start+O.count,yt=nt(rt.start,T.width,4),wt=nt(O.start,T.width,4);rt.start<=dt+1&&yt===wt&&nt(rt.start+rt.count-1,T.width,4)===yt?O.count=Math.max(O.count,rt.start+rt.count-O.start):(++Ct,St[Ct]=rt)}St.length=Ct+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ft=0,O=St.length;Ft<O;Ft++){let rt=St[Ft],dt=Math.floor(rt.start/4),yt=Math.ceil(rt.count/4),wt=dt%T.width,At=Math.floor(dt/T.width),Zt=yt,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,wt,At,Zt,xt,q,lt,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function vt(I,T,q){let lt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(lt=i.TEXTURE_3D);let ht=mt(I,T),St=T.source;e.bindTexture(lt,I.__webglTexture,i.TEXTURE0+q);let Ct=n.get(St);if(St.version!==Ct.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let xt=fe.getPrimaries(fe.workingColorSpace),qt=T.colorSpace===vi?null:fe.getPrimaries(T.colorSpace),kt=T.colorSpace===vi||xt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ct=v(T.image,!1,s.maxTextureSize);ct=ft(T,ct);let gt=r.convert(T.format,T.colorSpace),Ft=r.convert(T.type),O=_(T.internalFormat,gt,Ft,T.normalized,T.colorSpace,T.isVideoTexture);bt(lt,T);let rt,dt=T.mipmaps,yt=T.isVideoTexture!==!0,wt=Ct.__version===void 0||ht===!0,At=St.dataReady,Zt=b(T,ct);if(T.isDepthTexture)O=g(T.format===Qn,T.type),wt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,O,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,O,ct.width,ct.height,0,gt,Ft,null));else if(T.isDataTexture)if(dt.length>0){yt&&wt&&e.texStorage2D(i.TEXTURE_2D,Zt,O,dt[0].width,dt[0].height);for(let xt=0,qt=dt.length;xt<qt;xt++)rt=dt[xt],yt?At&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,rt.width,rt.height,gt,Ft,rt.data):e.texImage2D(i.TEXTURE_2D,xt,O,rt.width,rt.height,0,gt,Ft,rt.data);T.generateMipmaps=!1}else yt?(wt&&e.texStorage2D(i.TEXTURE_2D,Zt,O,ct.width,ct.height),At&&pt(T,ct,gt,Ft)):e.texImage2D(i.TEXTURE_2D,0,O,ct.width,ct.height,0,gt,Ft,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){yt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,O,dt[0].width,dt[0].height,ct.depth);for(let xt=0,qt=dt.length;xt<qt;xt++)if(rt=dt[xt],T.format!==Bn)if(gt!==null)if(yt){if(At)if(T.layerUpdates.size>0){let kt=Nc(rt.width,rt.height,T.format,T.type);for(let Ut of T.layerUpdates){let ee=rt.data.subarray(Ut*kt/rt.data.BYTES_PER_ELEMENT,(Ut+1)*kt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Ut,rt.width,rt.height,1,gt,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,rt.width,rt.height,ct.depth,gt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,O,rt.width,rt.height,ct.depth,0,rt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,rt.width,rt.height,ct.depth,gt,Ft,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,O,rt.width,rt.height,ct.depth,0,gt,Ft,rt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{yt&&wt&&e.texStorage2D(i.TEXTURE_2D,Zt,O,dt[0].width,dt[0].height);for(let xt=0,qt=dt.length;xt<qt;xt++)rt=dt[xt],T.format!==Bn?gt!==null?yt?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,rt.width,rt.height,gt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,O,rt.width,rt.height,0,rt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?At&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,rt.width,rt.height,gt,Ft,rt.data):e.texImage2D(i.TEXTURE_2D,xt,O,rt.width,rt.height,0,gt,Ft,rt.data)}else if(T.isDataArrayTexture)if(yt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,O,ct.width,ct.height,ct.depth),At)if(T.layerUpdates.size>0){let xt=Nc(ct.width,ct.height,T.format,T.type);for(let qt of T.layerUpdates){let kt=ct.data.subarray(qt*xt/ct.data.BYTES_PER_ELEMENT,(qt+1)*xt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,ct.width,ct.height,1,gt,Ft,kt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,gt,Ft,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,ct.width,ct.height,ct.depth,0,gt,Ft,ct.data);else if(T.isData3DTexture)yt?(wt&&e.texStorage3D(i.TEXTURE_3D,Zt,O,ct.width,ct.height,ct.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,gt,Ft,ct.data)):e.texImage3D(i.TEXTURE_3D,0,O,ct.width,ct.height,ct.depth,0,gt,Ft,ct.data);else if(T.isFramebufferTexture){if(wt)if(yt)e.texStorage2D(i.TEXTURE_2D,Zt,O,ct.width,ct.height);else{let xt=ct.width,qt=ct.height;for(let kt=0;kt<Zt;kt++)e.texImage2D(i.TEXTURE_2D,kt,O,xt,qt,0,gt,Ft,null),xt>>=1,qt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xt=i.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==xt){xt.appendChild(ct),u.add(T),xt.onpaint=ee=>{let Le=ee.changedElements;for(let fn of u)Le.includes(fn.image)&&(fn.needsUpdate=!0)},xt.requestPaint();return}let qt;try{qt=xt.getElementImageDefaultSize(ct)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;xt.requestPaint();return}let kt=Math.ceil(qt.width),Ut=Math.ceil(qt.height);if(kt===0||Ut===0)return;(wt||I.__width!==kt||I.__height!==Ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,Ut,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=kt,I.__height=Ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:kt,height:Ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(yt&&wt){let xt=Nt(dt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,O,xt.width,xt.height)}for(let xt=0,qt=dt.length;xt<qt;xt++)rt=dt[xt],yt?At&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,gt,Ft,rt):e.texImage2D(i.TEXTURE_2D,xt,O,gt,Ft,rt);T.generateMipmaps=!1}else if(yt){if(wt){let xt=Nt(ct);e.texStorage2D(i.TEXTURE_2D,Zt,O,xt.width,xt.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Ft,ct)}else e.texImage2D(i.TEXTURE_2D,0,O,gt,Ft,ct);A(T)&&T.mipmapsAutoUpdate===!0&&M(lt),Ct.__version=St.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function It(I,T,q){if(T.image.length!==6)return;let lt=mt(I,T),ht=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let St=n.get(ht);if(ht.version!==St.__version||lt===!0){e.activeTexture(i.TEXTURE0+q);let Ct=fe.getPrimaries(fe.workingColorSpace),ot=T.colorSpace===vi?null:fe.getPrimaries(T.colorSpace),ct=T.colorSpace===vi||Ct===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let gt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ft=T.image[0]&&T.image[0].isDataTexture,O=[];for(let Ut=0;Ut<6;Ut++)!gt&&!Ft?O[Ut]=v(T.image[Ut],!0,s.maxCubemapSize):O[Ut]=Ft?T.image[Ut].image:T.image[Ut],O[Ut]=ft(T,O[Ut]);let rt=O[0],dt=r.convert(T.format,T.colorSpace),yt=r.convert(T.type),wt=_(T.internalFormat,dt,yt,T.normalized,T.colorSpace),At=T.isVideoTexture!==!0,Zt=St.__version===void 0||lt===!0,xt=ht.dataReady,qt=b(T,rt);bt(i.TEXTURE_CUBE_MAP,T);let kt;if(T.isDepthTexture){if(wt=g(T.format===Qn,T.type),Zt)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,rt.width,rt.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,wt,rt.width,rt.height,0,dt,yt,null)}else if(gt){At&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,wt,rt.width,rt.height);for(let Ut=0;Ut<6;Ut++){kt=O[Ut].mipmaps;for(let ee=0;ee<kt.length;ee++){let Le=kt[ee];T.format!==Bn?dt!==null?At?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ee,0,0,Le.width,Le.height,dt,Le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ee,wt,Le.width,Le.height,0,Le.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ee,0,0,Le.width,Le.height,dt,yt,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ee,wt,Le.width,Le.height,0,dt,yt,Le.data)}}}else{if(kt=T.mipmaps,At&&Zt){kt.length>0&&qt++;let Ut=Nt(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,wt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(Ft){At?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,O[Ut].width,O[Ut].height,dt,yt,O[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,wt,O[Ut].width,O[Ut].height,0,dt,yt,O[Ut].data);for(let ee=0;ee<kt.length;ee++){let fn=kt[ee].image[Ut].image;At?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ee+1,0,0,fn.width,fn.height,dt,yt,fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ee+1,wt,fn.width,fn.height,0,dt,yt,fn.data)}}else{At?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,dt,yt,O[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,wt,dt,yt,O[Ut]);for(let ee=0;ee<kt.length;ee++){let Le=kt[ee];At?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ee+1,0,0,dt,yt,Le.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ee+1,wt,dt,yt,Le.image[Ut])}}}A(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),St.__version=ht.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Mt(I,T,q,lt,ht,St){let Ct=r.convert(q.format,q.colorSpace),ot=r.convert(q.type),ct=_(q.internalFormat,Ct,ot,q.normalized,q.colorSpace),gt=n.get(T),Ft=n.get(q);if(Ft.__renderTarget=T,!gt.__hasExternalTextures){let O=Math.max(1,T.width>>St),rt=Math.max(1,T.height>>St);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,St,ct,O,rt,T.depth,0,Ct,ot,null):e.texImage2D(ht,St,ct,O,rt,0,Ct,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),it(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,ht,Ft.__webglTexture,0,le(T)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,ht,Ft.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(I,T,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let lt=T.depthTexture,ht=lt&&lt.isDepthTexture?lt.type:null,St=g(T.stencilBuffer,ht),Ct=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;it(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(T),St,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(T),St,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,St,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,I)}else{let lt=T.textures;for(let ht=0;ht<lt.length;ht++){let St=lt[ht],Ct=r.convert(St.format,St.colorSpace),ot=r.convert(St.type),ct=_(St.internalFormat,Ct,ot,St.normalized,St.colorSpace);it(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(T),ct,T.width,T.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(T),ct,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ct,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(I,T,q){let lt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(T.depthTexture);ht.__renderTarget=T;let St=lt?T.depthTexture.image[0]:T.depthTexture.image;(!ht.__webglTexture||St.width!==T.width||St.height!==T.height)&&(St.width=T.width,St.height=T.height,T.depthTexture.needsUpdate=!0),lt?j(T.depthTexture,0):J(T.depthTexture,0);let Ct=ht.__webglTexture,ot=le(T),ct=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,gt=T.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===qn)it(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,ct,Ct,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,gt,ct,Ct,0);else if(T.depthTexture.format===Qn)it(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,ct,Ct,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,gt,ct,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(I){let T=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let lt=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),lt){let ht=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,lt.removeEventListener("dispose",ht)};lt.addEventListener("dispose",ht),T.__depthDisposeCallback=ht}T.__boundDepthTexture=lt}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let lt=0;lt<6;lt++)Rt(T.__webglFramebuffer[lt],I,lt);else I.texture.mipmaps.length>0?Rt(T.__webglFramebuffer[0],I,0):Rt(T.__webglFramebuffer,I,0);else if(q){T.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[lt]),T.__webglDepthbuffer[lt]===void 0)T.__webglDepthbuffer[lt]=i.createRenderbuffer(),Yt(T.__webglDepthbuffer[lt],I,!1);else{let ht=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,St)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Yt(T.__webglDepthbuffer,I,!1);else{let ht=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(I,T,q){let lt=n.get(I);T!==void 0&&Mt(lt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Xt(I)}function ne(I){let T=I.texture,q=n.get(I),lt=n.get(T);I.addEventListener("dispose",R),L(I);let ht=I.textures,St=I.isWebGLCubeRenderTarget===!0,Ct=ht.length>1;if(Ct||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=T.version,o.memory.textures++),St){q.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(T.mipmaps.length>0){q.__webglFramebuffer[ot]=[];for(let ct=0;ct<T.mipmaps.length;ct++)q.__webglFramebuffer[ot][ct]=i.createFramebuffer()}else q.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let ot=0;ot<T.mipmaps.length;ot++)q.__webglFramebuffer[ot]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let ot=0,ct=ht.length;ot<ct;ot++){let gt=n.get(ht[ot]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&it(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ot=0;ot<ht.length;ot++){let ct=ht[ot];q.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ot]);let gt=r.convert(ct.format,ct.colorSpace),Ft=r.convert(ct.type),O=_(ct.internalFormat,gt,Ft,ct.normalized,ct.colorSpace,I.isXRRenderTarget===!0),rt=le(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,O,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,q.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),bt(i.TEXTURE_CUBE_MAP,T);for(let ot=0;ot<6;ot++)if(T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)Mt(q.__webglFramebuffer[ot][ct],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ct);else Mt(q.__webglFramebuffer[ot],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);A(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let ot=0,ct=ht.length;ot<ct;ot++){let gt=ht[ot],Ft=n.get(gt),O=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Ft.__webglTexture),bt(O,gt),Mt(q.__webglFramebuffer,I,gt,i.COLOR_ATTACHMENT0+ot,O,0),A(gt)&&M(O)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,lt.__webglTexture),bt(ot,T),T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)Mt(q.__webglFramebuffer[ct],I,T,i.COLOR_ATTACHMENT0,ot,ct);else Mt(q.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,ot,0);A(T)?M(ot):T.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Xt(I)}function W(I){let T=I.textures;for(let q=0,lt=T.length;q<lt;q++){let ht=T[q];if(A(ht)&&ht.mipmapsAutoUpdate===!0){let St=S(I),Ct=n.get(ht).__webglTexture;e.bindTexture(St,Ct),M(St),e.unbindTexture()}}}let be=[];function te(I){if(I.samples>0){if(it(I)===!1){let T=I.textures,q=I.width,lt=I.height,ht=i.COLOR_BUFFER_BIT,St=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(I),ot=T.length>1;if(ot)for(let gt=0;gt<T.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let gt=0;gt<T.length;gt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[gt]);let Ft=n.get(T[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,q,lt,0,0,q,lt,ht,i.NEAREST),l===!0&&(be.length=0,be.push(i.COLOR_ATTACHMENT0+gt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&be.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let gt=0;gt<T.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[gt]);let Ft=n.get(T[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function le(I){return Math.min(s.maxSamples,I.samples)}function it(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Bt(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function ft(I,T){let q=I.colorSpace,lt=I.format,ht=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==ar&&q!==vi&&(fe.getTransfer(q)===Me?(lt!==Bn||ht!==Sn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",q)),T}function Nt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=z,this.getTextureUnits=X,this.setTextureUnits=Q,this.setTexture2D=J,this.setTexture2DArray=at,this.setTexture3D=Z,this.setTextureCube=j,this.rebindTextures=Kt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=it,this.dispose=F}function av(i,t){function e(n,s=vi){let r,o=fe.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===fa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xc)return i.BYTE;if(n===vc)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===ua)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Mc)return i.ALPHA;if(n===bc)return i.RGB;if(n===Bn)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===zs)return i.RED;if(n===pa)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===ma)return i.RG_INTEGER;if(n===ga)return i.RGBA_INTEGER;if(n===Dr||n===Nr||n===Ur||n===Fr)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xa||n===va||n===ya||n===_a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ma||n===ba||n===Sa||n===wa||n===Aa||n===Or||n===Ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ma||n===ba)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sa)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wa)return r.COMPRESSED_R11_EAC;if(n===Aa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Or)return r.COMPRESSED_RG11_EAC;if(n===Ta)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ea||n===Ca||n===Ra||n===Pa||n===Ia||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ea)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ca)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ra)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pa)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ia)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===La)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Da)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Na)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ua)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fa)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oa)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ba)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===za)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ka)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ga||n===Va||n===Ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ga)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Va)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wa||n===Xa||n===Br||n===qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends Yn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,x=null,y=typeof XRWebGLBinding<"u",m=new Jc,d={},v=e.getContextAttributes(),A=null,M=null,S=[],_=[],g=new _t,b=null,L=null,w=new Ie;w.viewport=new Ee;let C=new Ie;C.viewport=new Ee;let R=[w,C],P=new la,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let J=S[H];return J===void 0&&(J=new Es,S[H]=J),J.getTargetRaySpace()},this.getControllerGrip=function(H){let J=S[H];return J===void 0&&(J=new Es,S[H]=J),J.getGripSpace()},this.getHand=function(H){let J=S[H];return J===void 0&&(J=new Es,S[H]=J),J.getHandSpace()};function U(H){let J=_.indexOf(H.inputSource);if(J===-1)return;let at=S[J];at!==void 0&&(at.update(H.inputSource,H.frame,c||o),at.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",k);for(let H=0;H<S.length;H++){let J=_[H];J!==null&&(_[H]=null,S[H].disconnect(J))}D=null,F=null,m.reset();for(let H in d)delete d[H];if(t.setRenderTarget(A),p=null,f=null,u=null,s=null,M=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),L!==null){let H=L.camera;H.fov=L.fov,H.zoom=L.zoom,H.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,Z=null,j=null;v.depth&&(j=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=v.stencil?Qn:qn,Z=v.stencil?ts:Fn);let tt={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Ke(f.textureWidth,f.textureHeight,{format:Bn,type:Sn,depthTexture:new vn(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let at={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ke(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(H){for(let J=0;J<H.removed.length;J++){let at=H.removed[J],Z=_.indexOf(at);Z>=0&&(_[Z]=null,S[Z].disconnect(at))}for(let J=0;J<H.added.length;J++){let at=H.added[J],Z=_.indexOf(at);if(Z===-1){for(let tt=0;tt<S.length;tt++)if(tt>=_.length){_.push(at),Z=tt;break}else if(_[tt]===null){_[tt]=at,Z=tt;break}if(Z===-1)break}let j=S[Z];j&&j.connect(at)}}function B(H,J){J===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(J.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let J=H.near,at=H.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(at=m.depthFar)),P.near=C.near=w.near=J,P.far=C.far=w.far=at,(D!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,F=P.far),P.layers.mask=H.layers.mask|6,w.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Z=H.parent,j=P.cameras;B(P,Z);for(let tt=0;tt<j.length;tt++)B(j[tt],Z);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),L===null&&H.isPerspectiveCamera&&(L={camera:H,fov:H.fov,zoom:H.zoom}),z(H,P,Z)};function z(H,J,at){at===null?H.matrix.copy(J.matrixWorld):(H.matrix.copy(at.matrixWorld),H.matrix.invert(),H.matrix.multiply(J.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=zo*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(H){return d[H]};let X=null;function Q(H,J){if(h=J.getViewerPose(c||o),x=J,h!==null){let at=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Z=!1;at.length!==P.cameras.length&&(P.cameras.length=0,Z=!0);for(let ut=0;ut<at.length;ut++){let bt=at[ut],mt=null;if(p!==null)mt=p.getViewport(bt);else{let pt=u.getViewSubImage(f,bt);mt=pt.viewport,ut===0&&(t.setRenderTargetTextures(M,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(M))}let nt=R[ut];nt===void 0&&(nt=new Ie,nt.layers.enable(ut),nt.viewport=new Ee,R[ut]=nt),nt.matrix.fromArray(bt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(bt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(mt.x,mt.y,mt.width,mt.height),ut===0&&(P.matrix.copy(nt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Z===!0&&P.cameras.push(nt)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let ut=u.getDepthInformation(at[0]);ut&&ut.isValid&&ut.texture&&m.init(ut,s.renderState)}if(j&&j.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let ut=0;ut<at.length;ut++){let bt=at[ut].camera;if(bt){let mt=d[bt];mt||(mt=new gr,d[bt]=mt);let nt=u.getCameraImage(bt);mt.sourceTexture=nt}}}}for(let at=0;at<S.length;at++){let Z=_[at],j=S[at];Z!==null&&j!==void 0&&j.update(Z,J,c||o)}X&&X(H,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),x=null}let et=new uf;et.setAnimationLoop(Q),this.setAnimationLoop=function(H){X=H},this.dispose=function(){}}},hv=new ue,Mf=new se;Mf.set(-1,0,0,0,1,0,0,0,1);function uv(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Ic(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,A,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,v,A):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===un&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===un&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=t.get(d),A=v.envMap,M=v.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Mf),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,A){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=A*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===un&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fv(i,t,e,n){let s={},r={};function o(v,A){let M=A.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,A){let M=s[v.id];M===void 0&&(x(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let S=A.program;n.updateUBOMapping(v,S);let _=t.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function l(v){let A=i.createBuffer(),M=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],M=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let _=0,g=M.length;_<g;_++){let b=M[_];if(Array.isArray(b))for(let L=0,w=b.length;L<w;L++)h(b[L],_,L,S);else h(b,_,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,A,M,S){if(f(v,A,M,S)===!0){let _=v.__offset,g=v.value;if(Array.isArray(g)){let b=0;for(let L=0;L<g.length;L++){let w=g[L],C=y(w,!0);u(w,v.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function u(v,A,M){typeof v=="number"||typeof v=="boolean"?A[M]=v:v.isMatrix3?(A[M]=v.elements[0],A[M+1]=v.elements[1],A[M+2]=v.elements[2],A[M+3]=0,A[M+4]=v.elements[3],A[M+5]=v.elements[4],A[M+6]=v.elements[5],A[M+7]=0,A[M+8]=v.elements[6],A[M+9]=v.elements[7],A[M+10]=v.elements[8],A[M+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-M),M):v.toArray(A,M)}function f(v,A,M,S){let _=v.value,g=A+"_"+M;if(Array.isArray(_)){S[g]===void 0&&(S[g]=[]);let b=S[g],L=!1;for(let w=0;w<_.length;w++)p(_[w],b,w)===!0&&(L=!0);return L}return p(_,S,g)}function p(v,A,M){if(A[M]===void 0)return typeof v=="number"||typeof v=="boolean"?A[M]=v:ArrayBuffer.isView(v)?A[M]=v.slice():A[M]=v.clone(),!0;{let S=A[M];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return A[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function x(v){let A=v.uniforms,M=0,S=16;for(let g=0,b=A.length;g<b;g++){let L=Array.isArray(A[g])?A[g]:[A[g]];for(let w=0,C=L.length;w<C;w++){let R=L[w],P=Array.isArray(R.value)?R.value:[R.value],D=Array.isArray(A[g])||Array.isArray(R.value),F=M;for(let N=0,k=P.length;N<k;N++){let B=P[N],z=y(B,D),X=M%S,Q=X%z.boundary,et=X+Q;M+=Q,et!==0&&S-et<z.storage&&(M+=S-et),N===0&&(F=M),M+=z.storage}let U=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new U((M-F)/Float32Array.BYTES_PER_ELEMENT),R.__offset=F}}let _=M%S;return _>0&&(M+=S-_),v.__size=M,v.__cache={},this}function y(v,A){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let A=v.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:d}}var dv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function pv(){return ti===null&&(ti=new Zi(dv,16,16,Fi,On),ti.name="DFG_LUT",ti.minFilter=$e,ti.magFilter=$e,ti.wrapS=Wn,ti.wrapT=Wn,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Qa=class{constructor(t={}){let{canvas:e=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Sn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let y=p,m=new Set([ga,ma,pa]),d=new Set([Sn,Fn,Bs,ts,fa,da]),v=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,_=null,g=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,R=null,P=null,D=null,F=null;this._outputColorSpace=cn;let U=0,N=0,k=null,B=-1,z=null,X=new Ee,Q=new Ee,et=null,H=new ge(0),J=0,at=e.width,Z=e.height,j=1,tt=null,Et=null,ut=new Ee(0,0,at,Z),bt=new Ee(0,0,at,Z),mt=!1,nt=new Ji,pt=new Ho,vt=!1,It=!1,Mt=new ue,Yt=new V,Rt=new Ee,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function ne(){return k===null?j:1}let W=n;function be(E,G){return e.getContext(E,G)}let te,le,it,Bt,ft,Nt,I,T,q,lt,ht,St,Ct,ot,ct,gt,Ft,O,rt,dt,yt,wt,At;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),W===null){let G="webgl2";if(W=be(G,E),W===null)throw be(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(E){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),$t("WebGLRenderer: "+E.message),E}function Zt(){te=new A0(W),te.init(),yt=new av(W,te),le=new p0(W,te,t,yt),it=new rv(W,te),le.reversedDepthBuffer&&f&&it.buffers.depth.setReversed(!0),P=W.createFramebuffer(),D=W.createFramebuffer(),F=W.createFramebuffer(),Bt=new C0(W),ft=new Xx,Nt=new ov(W,te,it,ft,le,yt,Bt),I=new w0(w),T=new Ep(W),wt=new f0(W,T),q=new T0(W,T,Bt,wt),lt=new P0(W,q,T,wt,Bt),O=new R0(W,le,Nt),ct=new m0(ft),ht=new Wx(w,I,te,le,wt,ct),St=new uv(w,ft),Ct=new Yx,ot=new Qx(te),Ft=new u0(w,I,it,lt,x,l),gt=new sv(w,lt,le),At=new fv(W,Bt,le,it),rt=new d0(W,te,Bt),dt=new E0(W,te,Bt),Bt.programs=ht.programs,w.capabilities=le,w.extensions=te,w.properties=ft,w.renderLists=Ct,w.shadowMap=gt,w.state=it,w.info=Bt}y!==Sn&&(L=new L0(y,e.width,e.height,a,s,r));let xt=new $c(w,W);this.xr=xt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=te.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=te.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(E){E===void 0||E===j||(j=E,this.setSize(at,Z,!1))},this.getSize=function(E){return E.set(at,Z)},this.setSize=function(E,G,K=!0){if(xt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}at=E,Z=G,e.width=Math.floor(E*j),e.height=Math.floor(G*j),K===!0&&(e.style.width=E+"px",e.style.height=G+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(at*j,Z*j).floor()},this.setDrawingBufferSize=function(E,G,K){at=E,Z=G,j=K,e.width=Math.floor(E*K),e.height=Math.floor(G*K),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(y===Sn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(X)},this.getViewport=function(E){return E.copy(ut)},this.setViewport=function(E,G,K,Y){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,G,K,Y),it.viewport(X.copy(ut).multiplyScalar(ne()).round())},this.getScissor=function(E){return E.copy(bt)},this.setScissor=function(E,G,K,Y){E.isVector4?bt.set(E.x,E.y,E.z,E.w):bt.set(E,G,K,Y),it.scissor(Q.copy(bt).multiplyScalar(ne()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(E){it.setScissorTest(mt=E)},this.setOpaqueSort=function(E){tt=E},this.setTransparentSort=function(E){Et=E},this.getClearColor=function(E){return E.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,K=!0){let Y=0;if(E){let $=!1;if(k!==null){let Pt=k.texture.format;$=m.has(Pt)}if($){let Pt=k.texture.type,Lt=d.has(Pt),Tt=Ft.getClearColor(),Dt=Ft.getClearAlpha(),zt=Tt.r,Wt=Tt.g,ae=Tt.b;Lt?(v[0]=zt,v[1]=Wt,v[2]=ae,v[3]=Dt,W.clearBufferuiv(W.COLOR,0,v)):(A[0]=zt,A[1]=Wt,A[2]=ae,A[3]=Dt,W.clearBufferiv(W.COLOR,0,A))}else Y|=W.COLOR_BUFFER_BIT}G&&(Y|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Y|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&W.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),R=E},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),L!==null&&L.dispose(),Ft.dispose(),Ct.dispose(),ot.dispose(),Nt.dispose(),ft.dispose(),I.dispose(),lt.dispose(),q.dispose(),wt.dispose(),At.dispose(),ht.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",st),xt.removeEventListener("sessionend",Ht),Jt.stop()};function qt(E){E.preventDefault(),Cc("WebGLRenderer: Context Lost."),C=!0}function kt(){Cc("WebGLRenderer: Context Restored."),C=!1;let E=Bt.autoReset,G=gt.enabled,K=gt.autoUpdate,Y=gt.needsUpdate,$=gt.type;Zt(),Bt.autoReset=E,gt.enabled=G,gt.autoUpdate=K,gt.needsUpdate=Y,gt.type=$}function Ut(E){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ee(E){let G=E.target;G.removeEventListener("dispose",ee),Le(G)}function Le(E){fn(E),ft.remove(E)}function fn(E){let G=ft.get(E).programs;G!==void 0&&(G.forEach(function(K){ht.releaseProgram(K)}),(E.isShaderMaterial||E.isNodeMaterial)&&ht.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,K,Y,$,Pt){G===null&&(G=Xt);let Lt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Tt=on(E,G,K,Y,$);it.setMaterial(Y,Lt);let Dt=K.index,zt=1;if(Y.wireframe===!0){if(Dt=q.getWireframeAttribute(K),Dt===void 0)return;zt=2}let Wt=K.drawRange,ae=K.attributes.position,Gt=Wt.start*zt,ie=(Wt.start+Wt.count)*zt;Pt!==null&&(Gt=Math.max(Gt,Pt.start*zt),ie=Math.min(ie,(Pt.start+Pt.count)*zt)),Dt!==null?(Gt=Math.max(Gt,0),ie=Math.min(ie,Dt.count)):ae!=null&&(Gt=Math.max(Gt,0),ie=Math.min(ie,ae.count));let Oe=ie-Gt;if(Oe<0||Oe===1/0)return;wt.setup($,Y,Tt,K,Dt);let Te,Ae=rt;if(Dt!==null&&(Te=T.get(Dt),Ae=dt,Ae.setIndex(Te)),$.isMesh)Y.wireframe===!0?(it.setLineWidth(Y.wireframeLinewidth*ne()),Ae.setMode(W.LINES)):Ae.setMode(W.TRIANGLES);else if($.isLine){let je=Y.linewidth;je===void 0&&(je=1),it.setLineWidth(je*ne()),$.isLineSegments?Ae.setMode(W.LINES):$.isLineLoop?Ae.setMode(W.LINE_LOOP):Ae.setMode(W.LINE_STRIP)}else $.isPoints?Ae.setMode(W.POINTS):$.isSprite&&Ae.setMode(W.TRIANGLES);if($.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Ae.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let je=$._multiDrawStarts,Vt=$._multiDrawCounts,ln=$._multiDrawCount,ye=Dt?T.get(Dt).bytesPerElement:1,zi=ft.get(Y).currentProgram.getUniforms();for(let Qe=0;Qe<ln;Qe++)zi.setValue(W,"_gl_DrawID",Qe),Ae.render(je[Qe]/ye,Vt[Qe])}else if($.isInstancedMesh)Ae.renderInstances(Gt,Oe,$.count);else if(K.isInstancedBufferGeometry){let je=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Vt=Math.min(K.instanceCount,je);Ae.renderInstances(Gt,Oe,Vt)}else Ae.render(Gt,Oe)};function $s(E,G,K,Y){R!==null&&E.isNodeMaterial&&R.setObject(Y,E),vt===!0&&ct.setState(E,K,!1),E.transparent===!0&&E.side===Xe&&E.forceSinglePass===!1?(E.side=un,E.needsUpdate=!0,Ce(E,G,Y),E.side=Ni,E.needsUpdate=!0,Ce(E,G,Y),E.side=Xe):Ce(E,G,Y)}this.compile=function(E,G,K=null){K===null&&(K=E),R!==null&&R.renderStart(E,G,K),_=ot.get(K),_.init(G),b.push(_),K.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),E!==K&&E.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),_.setupLights(),R!==null&&R.updateLights(_.state.lightsArray),It=this.localClippingEnabled,vt=ct.init(this.clippingPlanes,It),vt===!0&&ct.setGlobalState(this.clippingPlanes,G),R!==null&&gt.render(_.state.shadowsArray,K,G);let Y=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Pt=$.material;if(Pt)if(Array.isArray(Pt))for(let Lt=0;Lt<Pt.length;Lt++){let Tt=Pt[Lt];$s(Tt,K,G,$),Y.add(Tt)}else $s(Pt,K,G,$),Y.add(Pt)}),_=b.pop(),R!==null&&R.renderEnd(),Y},this.compileAsync=function(E,G,K=null){let Y=this.compile(E,G,K);return new Promise($=>{function Pt(){if(Y.forEach(function(Lt){let Dt=ft.get(Lt).currentProgram;(Dt===void 0||Dt.isReady())&&Y.delete(Lt)}),Y.size===0){$(E);return}setTimeout(Pt,10)}te.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Bi=null;function xl(E){Bi&&Bi(E)}function st(){Jt.stop()}function Ht(){Jt.start()}let Jt=new uf;Jt.setAnimationLoop(xl),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(E){Bi=E,xt.setAnimationLoop(E),E===null?Jt.stop():Jt.start()},xt.addEventListener("sessionstart",st),xt.addEventListener("sessionend",Ht),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(E,G);let K=xt.enabled===!0&&xt.isPresenting===!0,Y=L!==null&&(k===null||K)&&L.begin(w,k);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(G),G=xt.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,G,k),_=ot.get(E,b.length),_.init(G),_.state.textureUnits=Nt.getTextureUnits(),b.push(_),Mt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?pt.setFromArrayCamera(G):nt.setFromProjectionMatrix(Mt,An,G.reversedDepth),It=this.localClippingEnabled,vt=ct.init(this.clippingPlanes,It),S=Ct.get(E,g.length),S.init(),g.push(S),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Lt=w.xr.getDepthSensingMesh();Lt!==null&&ve(Lt,G,-1/0,w.sortObjects)}ve(E,G,0,w.sortObjects),S.finish(),R!==null&&R.updateLights(_.state.lightsArray),w.sortObjects===!0&&S.sort(tt,Et),Kt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Kt&&Ft.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),vt===!0&&ct.beginShadows();let $=_.state.shadowsArray;if(gt.render($,E,G),vt===!0&&ct.endShadows(),(Y&&L.hasRenderPass())===!1){let Lt=S.opaque,Tt=S.transmissive;if(_.setupLights(),G.isArrayCamera){let Dt=G.cameras;if(Tt.length>0)for(let zt=0,Wt=Dt.length;zt<Wt;zt++){let ae=Dt[zt];pe(Lt,Tt,E,ae)}Kt&&Ft.render(E);for(let zt=0,Wt=Dt.length;zt<Wt;zt++){let ae=Dt[zt];xe(S,E,ae,ae.viewport)}}else Tt.length>0&&pe(Lt,Tt,E,G),Kt&&Ft.render(E),xe(S,E,G)}k!==null&&N===0&&(Nt.updateMultisampleRenderTarget(k),Nt.updateRenderTargetMipmap(k)),Y&&L.end(w),E.isScene===!0&&E.onAfterRender(w,E,G),wt.resetDefaultState(),B=-1,z=null,b.pop(),b.length>0?(_=b[b.length-1],Nt.setTextureUnits(_.state.textureUnits),vt===!0&&ct.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,R!==null&&R.renderEnd()};function ve(E,G,K,Y){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){let Lt=G.isArrayCamera?pt:nt;if(!E.frustumCulled||E.intersectsFrustum(Lt)){Y&&Rt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);let Tt=lt.update(E),Dt=E.material;Dt.visible&&S.push(E,Tt,Dt,K,Rt.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let Lt=G.isArrayCamera?pt:nt;if(!E.frustumCulled||E.intersectsFrustum(Lt)){let Tt=lt.update(E),Dt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Rt.copy(E.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Rt.copy(Tt.boundingSphere.center)),Rt.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(Dt)){let zt=Tt.groups;for(let Wt=0,ae=zt.length;Wt<ae;Wt++){let Gt=zt[Wt],ie=Dt[Gt.materialIndex];ie&&ie.visible&&S.push(E,Tt,ie,K,Rt.z,Gt,G)}}else Dt.visible&&S.push(E,Tt,Dt,K,Rt.z,null,G)}}}let Pt=E.children;for(let Lt=0,Tt=Pt.length;Lt<Tt;Lt++)ve(Pt[Lt],G,K,Y)}function xe(E,G,K,Y){let{opaque:$,transmissive:Pt,transparent:Lt}=E;_.setupLightsView(K),vt===!0&&ct.setGlobalState(w.clippingPlanes,K),Y&&it.viewport(X.copy(Y)),$.length>0&&re($,G,K),Pt.length>0&&re(Pt,G,K),Lt.length>0&&re(Lt,G,K),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function pe(E,G,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Y.id]===void 0){let Gt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Y.id]=new Ke(1,1,{generateMipmaps:!0,type:Gt?On:Sn,minFilter:xi,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Pt=_.state.transmissionRenderTarget[Y.id],Lt=Y.viewport||X;Pt.setSize(Lt.z*w.transmissionResolutionScale,Lt.w*w.transmissionResolutionScale);let Tt=w.getRenderTarget(),Dt=w.getActiveCubeFace(),zt=w.getActiveMipmapLevel();w.setRenderTarget(Pt),w.getClearColor(H),J=w.getClearAlpha(),J<1&&w.setClearColor(16777215,.5),w.clear(),Kt&&Ft.render(K);let Wt=w.toneMapping;w.toneMapping=jn;let ae=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),_.setupLightsView(Y),vt===!0&&ct.setGlobalState(w.clippingPlanes,Y),re(E,K,Y),Nt.updateMultisampleRenderTarget(Pt),Nt.updateRenderTargetMipmap(Pt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let ie=0,Oe=G.length;ie<Oe;ie++){let Te=G[ie],{object:Ae,geometry:je,material:Vt,group:ln}=Te;if(Vt.side===Xe&&Ae.layers.test(Y.layers)){let ye=Vt.side;Vt.side=un,Vt.needsUpdate=!0,oe(Ae,K,Y,je,Vt,ln),Vt.side=ye,Vt.needsUpdate=!0,Gt=!0}}Gt===!0&&(Nt.updateMultisampleRenderTarget(Pt),Nt.updateRenderTargetMipmap(Pt))}w.setRenderTarget(Tt,Dt,zt),w.setClearColor(H,J),ae!==void 0&&(Y.viewport=ae),w.toneMapping=Wt}function re(E,G,K){let Y=G.isScene===!0?G.overrideMaterial:null;for(let $=0,Pt=E.length;$<Pt;$++){let Lt=E[$],{object:Tt,geometry:Dt,group:zt}=Lt,Wt=Lt.material;Wt.allowOverride===!0&&Y!==null&&(Wt=Y),Tt.layers.test(K.layers)&&oe(Tt,G,K,Dt,Wt,zt)}}function oe(E,G,K,Y,$,Pt){R!==null&&$.isNodeMaterial&&R.setObject(E,$),E.onBeforeRender(w,G,K,Y,$,Pt),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(w,G,K,Y,E,Pt),$.transparent===!0&&$.side===Xe&&$.forceSinglePass===!1?($.side=un,$.needsUpdate=!0,w.renderBufferDirect(K,G,Y,$,E,Pt),$.side=Ni,$.needsUpdate=!0,w.renderBufferDirect(K,G,Y,$,E,Pt),$.side=Xe):w.renderBufferDirect(K,G,Y,$,E,Pt),E.onAfterRender(w,G,K,Y,$,Pt)}function de(E){let G=0;for(let K of E)K.texture!==null&&G++;return G}function Ce(E,G,K){G.isScene!==!0&&(G=Xt);let Y=ft.get(E),$=_.state.lights,Pt=_.state.shadowsArray,Lt=$.state.version,Tt=ht.getParameters(E,$.state,Pt,G,K,_.state.lightProbeGridArray),Dt=ht.getProgramCacheKey(Tt),zt=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;let Wt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=I.get(E.envMap||Y.environment,Wt),Y.envMapRotation=Y.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",ee),zt=new Map,Y.programs=zt,Y.programVariants=new Map);let ae=zt.get(Dt);if(ae!==void 0){if(Y.currentProgram===ae&&Y.lightsStateVersion===Lt)return Fe(E,Tt),ae}else Tt.uniforms=ht.getUniforms(E),R!==null&&E.isNodeMaterial&&R.build(E,K,Tt),E.onBeforeCompile(Tt,w),ae=ht.acquireProgram(Tt,Dt),zt.set(Dt,ae),Y.uniforms=Tt.uniforms;let Gt=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Gt.clippingPlanes=ct.uniform),Fe(E,Tt),Y.needsLights=an(E),Y.lightsStateVersion=Lt,Y.needsLights&&(Gt.ambientLightColor.value=$.state.ambient,Gt.sunLights.value=$.state.sun,Gt.sunLightShadows.value=$.state.sunShadow,Gt.directionalLights.value=$.state.directional,Gt.directionalLightShadows.value=$.state.directionalShadow,Gt.spotLights.value=$.state.spot,Gt.spotLightShadows.value=$.state.spotShadow,Gt.rectAreaLights.value=$.state.rectArea,Gt.ltc_1.value=$.state.rectAreaLTC1,Gt.ltc_2.value=$.state.rectAreaLTC2,Gt.pointLights.value=$.state.point,Gt.pointLightShadows.value=$.state.pointShadow,Gt.hemisphereLights.value=$.state.hemi,Gt.sunShadowMatrix.value=$.state.sunShadowMatrix,Gt.sunShadowCascade.value=$.state.sunShadowCascade,Gt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Gt.spotLightMatrix.value=$.state.spotLightMatrix,Gt.spotLightMap.value=$.state.spotLightMap,Gt.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=de(_.state.lightProbeGridArray),Y.currentProgram=ae,Y.uniformsList=null,ae}function Se(E,G,K,Y,$){let Pt=ft.get(E),Lt=Pt.currentProgram.id+","+Y+","+$,Tt=Pt.programVariants.get(Lt);return Tt===void 0?(Tt=Ce(E,G,K),Pt.programVariants.set(Lt,Tt)):(Pt.currentProgram=Tt,Pt.uniformsList=null,Pt.outputColorSpace=Y,Pt.toneMapping=$),Tt}function ze(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=Gs.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Fe(E,G){let K=ft.get(E);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function on(E,G,K,Y,$){G.isScene!==!0&&(G=Xt),Nt.resetTextureUnits();let Pt=G.fog,Lt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,Tt=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:fe.workingColorSpace,Dt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,zt=I.get(Y.envMap||Lt,Dt),Wt=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ae=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Gt=!!K.morphAttributes.position,ie=!!K.morphAttributes.normal,Oe=!!K.morphAttributes.color,Te=jn;Y.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Te=w.toneMapping);let Ae=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,je=Ae!==void 0?Ae.length:0,Vt=ft.get(Y),ln=_.state.lights;if(vt===!0&&(It===!0||E!==z)){let Re=E===z&&Y.id===B;ct.setState(Y,E,Re)}let ye=!1,zi=!1;Y.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==ln.state.version||$.isBatchedMesh&&Vt.batching===!1||!$.isBatchedMesh&&Vt.batching===!0||$.isBatchedMesh&&Vt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Vt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Vt.instancing===!1||!$.isInstancedMesh&&Vt.instancing===!0||$.isSkinnedMesh&&Vt.skinning===!1||!$.isSkinnedMesh&&Vt.skinning===!0||$.isInstancedMesh&&Vt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Vt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Vt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Vt.instancingMorph===!1&&$.morphTexture!==null||Vt.envMap!==zt||Y.fog===!0&&Vt.fog!==Pt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ct.numPlanes||Vt.numIntersection!==ct.numIntersection)||Vt.vertexAlphas!==Wt||Vt.vertexTangents!==ae||Vt.morphTargets!==Gt||Vt.morphNormals!==ie||Vt.morphColors!==Oe||Vt.morphTargetsCount!==je||Vt.numLightProbeGrids!==de(_.state.lightProbeGridArray)?ye=!0:(Vt.outputColorSpace!==Tt||Vt.toneMapping!==Te)&&(zi=!0):(ye=!0,Vt.__version=Y.version);let Qe=Vt.currentProgram;(ye===!0||zi===!0)&&(Qe=zi===!0?Se(Y,G,$,Tt,Te):Ce(Y,G,$),R&&Y.isNodeMaterial&&R.onUpdateProgram(Y,Qe,Vt));let $r=!1,Mi=!1,ki=!1,me=Qe.getUniforms(),We=Vt.uniforms;if(it.useProgram(Qe.program)&&($r=!0,Mi=!0,ki=!0),Y.id!==B&&(B=Y.id,Mi=!0),$r||z!==E){it.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),me.setValue(W,"projectionMatrix",E.projectionMatrix),me.setValue(W,"viewMatrix",E.matrixWorldInverse);let ke=me.map.cameraPosition;ke!==void 0&&ke.setValue(W,Yt.setFromMatrixPosition(E.matrixWorld)),le.logarithmicDepthBuffer&&me.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&me.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),z!==E&&(z=E,Mi=!0,ki=!0)}if(Vt.needsLights&&(ln.state.sunShadowMap.length>0&&me.setValue(W,"sunShadowMap",ln.state.sunShadowMap,Nt),ln.state.directionalShadowMap.length>0&&me.setValue(W,"directionalShadowMap",ln.state.directionalShadowMap,Nt),ln.state.spotShadowMap.length>0&&me.setValue(W,"spotShadowMap",ln.state.spotShadowMap,Nt),ln.state.pointShadowMap.length>0&&me.setValue(W,"pointShadowMap",ln.state.pointShadowMap,Nt)),$.isSkinnedMesh){me.setOptional(W,$,"bindMatrix"),me.setOptional(W,$,"bindMatrixInverse");let Re=$.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),me.setValue(W,"boneTexture",Re.boneTexture,Nt))}$.isBatchedMesh&&(me.setOptional(W,$,"batchingTexture"),me.setValue(W,"batchingTexture",$._matricesTexture,Nt),me.setOptional(W,$,"batchingIdTexture"),me.setValue(W,"batchingIdTexture",$._indirectTexture,Nt),me.setOptional(W,$,"batchingColorTexture"),$._colorsTexture!==null&&me.setValue(W,"batchingColorTexture",$._colorsTexture,Nt));let Rn=K.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&O.update($,K,Qe),(Mi||Vt.receiveShadow!==$.receiveShadow)&&(Vt.receiveShadow=$.receiveShadow,me.setValue(W,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(We.envMapIntensity.value=G.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=pv()),Mi){if(me.setValue(W,"toneMappingExposure",w.toneMappingExposure),Vt.needsLights&&ai(We,ki),Pt&&Y.fog===!0&&St.refreshFogUniforms(We,Pt),St.refreshMaterialUniforms(We,Y,j,Z,_.state.transmissionRenderTarget[E.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Re=M,ke=0;for(let Gn of _.state.lightProbeGridArray)Gn.texture!==null&&(Re.textures[ke]=Gn.texture,Re.min[ke]=Gn.boundingBox.min,Re.max[ke]=Gn.boundingBox.max,Re.resolution[ke]=Gn.resolution,Re.intensity[ke]=Gn.intensity,ke++);for(let Gn in Re)Re[Gn].length=ke;We.probesSH.value=Re.textures,We.probesMin.value=Re.min,We.probesMax.value=Re.max,We.probesResolution.value=Re.resolution,We.probesIntensity.value=Re.intensity}Gs.upload(W,ze(Vt),We,Nt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Gs.upload(W,ze(Vt),We,Nt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&me.setValue(W,"center",$.center),me.setValue(W,"modelViewMatrix",$.modelViewMatrix),me.setValue(W,"normalMatrix",$.normalMatrix),me.setValue(W,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let Re=Y.uniformsGroups;for(let ke=0,Gn=Re.length;ke<Gn;ke++){let gh=Re[ke];At.update(gh,Qe),At.bind(gh,Qe)}}return Qe}function ai(E,G){E.ambientLightColor.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function an(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(E,G,K){let Y=ft.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ft.get(E.texture).__webglTexture=G,ft.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:K,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let K=ft.get(E);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,K=0){k=E,U=G,N=K;let Y=null,$=!1,Pt=!1;if(E){let Tt=ft.get(E);if(Tt.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(W.FRAMEBUFFER,Tt.__webglFramebuffer),X.copy(E.viewport),Q.copy(E.scissor),et=E.scissorTest,it.viewport(X),it.scissor(Q),it.setScissorTest(et),B=-1;return}else if(Tt.__webglFramebuffer===void 0)Nt.setupRenderTarget(E);else if(Tt.__hasExternalTextures)Nt.rebindTextures(E,ft.get(E.texture).__webglTexture,ft.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Wt=E.depthTexture;if(Tt.__boundDepthTexture!==Wt){if(Wt!==null&&ft.has(Wt)&&(E.width!==Wt.image.width||E.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(E)}}let Dt=E.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Pt=!0);let zt=ft.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[G])?Y=zt[G][K]:Y=zt[G],$=!0):E.samples>0&&Nt.useMultisampledRTT(E)===!1?Y=ft.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?Y=zt[K]:Y=zt,X.copy(E.viewport),Q.copy(E.scissor),et=E.scissorTest}else X.copy(ut).multiplyScalar(j).round(),Q.copy(bt).multiplyScalar(j).round(),et=mt;if(K!==0&&(Y=P),it.bindFramebuffer(W.FRAMEBUFFER,Y)&&it.drawBuffers(E,Y),it.viewport(X),it.scissor(Q),it.setScissorTest(et),$){let Tt=ft.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+G,Tt.__webglTexture,K)}else if(Pt){let Tt=G;for(let Dt=0;Dt<E.textures.length;Dt++){let zt=ft.get(E.textures[Dt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Dt,zt.__webglTexture,K,Tt)}}else if(E!==null&&K!==0){let Tt=ft.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Tt.__webglTexture,K)}B=-1};function Je(E){let G=ft.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=le.textureFormatReadable(E.format),G.__typeReadable=le.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,K,Y,$,Pt,Lt,Tt=0){if(!(E&&E.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(Dt=Dt[Lt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let zt=it.getBoundFramebuffer(W.READ_FRAMEBUFFER);it.bindFramebuffer(W.READ_FRAMEBUFFER,Dt);try{let Wt=E.textures[Tt],ae=Wt.format,Gt=Wt.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Tt);let ie=Je(Wt);if(ie.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-Y&&K>=0&&K<=E.height-$&&W.readPixels(G,K,Y,$,yt.convert(ae),yt.convert(Gt),Pt)}finally{it.bindFramebuffer(W.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,G,K,Y,$,Pt,Lt,Tt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Lt!==void 0&&(Dt=Dt[Lt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(G>=0&&G<=E.width-Y&&K>=0&&K<=E.height-$){let zt=it.getBoundFramebuffer(W.READ_FRAMEBUFFER);it.bindFramebuffer(W.READ_FRAMEBUFFER,Dt);let Wt=E.textures[Tt],ae=Wt.format,Gt=Wt.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Tt);let ie=Je(Wt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Oe),W.bufferData(W.PIXEL_PACK_BUFFER,Pt.byteLength,W.STREAM_READ),W.readPixels(G,K,Y,$,yt.convert(ae),yt.convert(Gt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),it.bindFramebuffer(W.READ_FRAMEBUFFER,zt);let Te=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Du(W,Te,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Oe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Pt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Oe),W.deleteSync(Te),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,K=0){let Y=Math.pow(2,-K),$=Math.floor(E.image.width*Y),Pt=Math.floor(E.image.height*Y),Lt=G!==null?G.x:0,Tt=G!==null?G.y:0;Nt.setTexture2D(E,0),it.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,K,0,0,Lt,Tt,$,Pt),it.unbindTexture()},this.copyTextureToTexture=function(E,G,K=null,Y=null,$=0,Pt=0){let Lt,Tt,Dt,zt,Wt,ae,Gt,ie,Oe,Te=E.isCompressedTexture?E.mipmaps[Pt]:E.image;if(K!==null)Lt=K.max.x-K.min.x,Tt=K.max.y-K.min.y,Dt=K.isBox3?K.max.z-K.min.z:1,zt=K.min.x,Wt=K.min.y,ae=K.isBox3?K.min.z:0;else{let me=Math.pow(2,-$);Lt=Math.floor(E.width*me),Tt=Math.floor(E.height*me),E.isDataArrayTexture?Dt=Te.depth:E.isData3DTexture?Dt=Math.floor(Te.depth*me):Dt=1,zt=0,Wt=0,ae=0}Y!==null?(Gt=Y.x,ie=Y.y,Oe=Y.z):(Gt=0,ie=0,Oe=0);let Ae=yt.convert(G.format),je=yt.convert(G.type),Vt;G.isData3DTexture?(Nt.setTexture3D(G,0),Vt=W.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Nt.setTexture2DArray(G,0),Vt=W.TEXTURE_2D_ARRAY):(Nt.setTexture2D(G,0),Vt=W.TEXTURE_2D),it.activeTexture(W.TEXTURE0),it.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),it.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),it.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);let ln=it.getParameter(W.UNPACK_ROW_LENGTH),ye=it.getParameter(W.UNPACK_IMAGE_HEIGHT),zi=it.getParameter(W.UNPACK_SKIP_PIXELS),Qe=it.getParameter(W.UNPACK_SKIP_ROWS),$r=it.getParameter(W.UNPACK_SKIP_IMAGES);it.pixelStorei(W.UNPACK_ROW_LENGTH,Te.width),it.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Te.height),it.pixelStorei(W.UNPACK_SKIP_PIXELS,zt),it.pixelStorei(W.UNPACK_SKIP_ROWS,Wt),it.pixelStorei(W.UNPACK_SKIP_IMAGES,ae);let Mi=E.isDataArrayTexture||E.isData3DTexture,ki=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let me=ft.get(E),We=ft.get(G),Rn=ft.get(me.__renderTarget),Re=ft.get(We.__renderTarget);it.bindFramebuffer(W.READ_FRAMEBUFFER,Rn.__webglFramebuffer),it.bindFramebuffer(W.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ke=0;ke<Dt;ke++)Mi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ft.get(E).__webglTexture,$,ae+ke),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ft.get(G).__webglTexture,Pt,Oe+ke)),W.blitFramebuffer(zt,Wt,zt+Lt,Wt+Tt,Gt,ie,Gt+Lt,ie+Tt,W.DEPTH_BUFFER_BIT,W.NEAREST);it.bindFramebuffer(W.READ_FRAMEBUFFER,null),it.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||ft.has(E)){let me=ft.get(E),We=ft.get(G);it.bindFramebuffer(W.READ_FRAMEBUFFER,D),it.bindFramebuffer(W.DRAW_FRAMEBUFFER,F);for(let Rn=0;Rn<Dt;Rn++)Mi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,me.__webglTexture,$,ae+Rn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,me.__webglTexture,$),ki?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,We.__webglTexture,Pt,Oe+Rn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,We.__webglTexture,Pt),$!==0?W.blitFramebuffer(zt,Wt,zt+Lt,Wt+Tt,Gt,ie,Gt+Lt,ie+Tt,W.COLOR_BUFFER_BIT,W.NEAREST):ki?W.copyTexSubImage3D(Vt,Pt,Gt,ie,Oe+Rn,zt,Wt,Lt,Tt):W.copyTexSubImage2D(Vt,Pt,Gt,ie,zt,Wt,Lt,Tt);it.bindFramebuffer(W.READ_FRAMEBUFFER,null),it.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ki?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(Vt,Pt,Gt,ie,Oe,Lt,Tt,Dt,Ae,je,Te.data):G.isCompressedArrayTexture?W.compressedTexSubImage3D(Vt,Pt,Gt,ie,Oe,Te.width,Te.height,Dt,Ae,Te.data):W.texSubImage3D(Vt,Pt,Gt,ie,Oe,Lt,Tt,Dt,Ae,je,Te):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Pt,Gt,ie,Lt,Tt,Ae,je,Te.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Pt,Gt,ie,Te.width,Te.height,Ae,Te.data):W.texSubImage2D(W.TEXTURE_2D,Pt,Gt,ie,Lt,Tt,Ae,je,Te);it.pixelStorei(W.UNPACK_ROW_LENGTH,ln),it.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ye),it.pixelStorei(W.UNPACK_SKIP_PIXELS,zi),it.pixelStorei(W.UNPACK_SKIP_ROWS,Qe),it.pixelStorei(W.UNPACK_SKIP_IMAGES,$r),Pt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&W.generateMipmap(Vt),it.unbindTexture()},this.initRenderTarget=function(E){ft.get(E).__webglFramebuffer===void 0&&Nt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Nt.setTextureCube(E,0):E.isData3DTexture?Nt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Nt.setTexture2DArray(E,0):Nt.setTexture2D(E,0),it.unbindTexture()},this.resetState=function(){U=0,N=0,k=null,it.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var nl=[["10 g","63.7","12.0"],["20 g","63.7","12.8"],["30 g","63.7","15.8"],["50 g","63.7","22.0"],["100 g","87.7","21.8"],["125 g","87.7","26.0"],["200 g","102.4","37.2"],["250 g","102.4","37.2"],["500 g","141.7","35.6"],["1 kg","183.1","41.3"]];var mv=3.11,qe=.545,gv=qe+.27,Kc=new Map(nl.map(([i,t,e])=>[i,{d:Number(t),h:Number(e)}])),il=Kc.get("30 g"),xv=Kc.get("1 kg");function pn(i){let{d:t,h:e}=Kc.get(i)??il;return{diameter:t/il.d,aspect:e/t*(mv/gv),coverage:.9+.1*(t-il.d)/(xv.d-il.d)}}var is=!!(navigator.connection?.saveData||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4);function ni(i,t,e,n=1.5,s=176e4,r=devicePixelRatio,o=is){if(!t||!e)return;let a=o?Math.min(82e4,s):s,l=Math.min(Math.max(n,r),o?1.5:2,Math.sqrt(a/(t*e))),c=Math.round(t*l),h=Math.round(e*l),u=i.domElement;(u.width!==c||u.height!==h)&&i.setSize(c,h,!1)}function bf(i,t){let e=i.rotation*Math.PI/180,n=2*i.scale/100/Math.hypot(1,t),s=n*t,{x:r,y:o}=i,a=Math.hypot(r,o);if(a){let l=Math.cos(e),c=Math.sin(e),h=(Math.abs(r*l+o*c)*n+Math.abs(o*l-r*c)*s)/(2*a),u=Math.sqrt(Math.max(0,1-(n*n+s*s)/4)+h*h)-h,f=Math.min(1,u/a);r*=f,o*=f}return{x:r,y:o,w:n,h:s,radians:e}}function sl(i,t){if(i.artwork||t.finish==="Custom")return!1;let e=t.options;return!e||!(e.method==="label"||e.location!=="lid"||e.brand||e.caption||e.variety||e.showWeight||e.bodyText||e.seal!=="none")}function rl(i,t){let e=t.options;return!i.artwork&&(!e||e.location!=="body"&&e.method==="print"&&!e.brand&&!e.variety&&!e.caption&&!e.showWeight)}function Sf(i){let t=i.uniforms,e=t.stamp.value,n,s;return(r,o)=>{s!==r&&(s=r,n?.dispose(),n=null,s&&(n=new Un(s),n.anisotropy=4));let a=s?o.ink:"Gold foil";t.stamp.value=n||e,t.part.value=s?.matte||0,t.kind.value=a==="Original"?7:a==="White"?5:4,a==="White"?t.tint.value.set(1,1,1):t.tint.value.set(.91,.72,.41);let l=s?s.height/s.width:341/900;return{ratio:l,layout:s&&bf(o,l)}}}var jc=1.235;function ii(i,t,e){let{foil:n}=i,s=n.uniforms.stamp.value,r=Sf(n),o,a,l=[];function c(u,f=!1){let p=f&&!u.children.length;p&&i.plane(u,n,2,2*341/900,0,.235,0,-Math.PI/2),u.traverse(x=>{x.material===n&&l.push({plane:x,width:x.scale.x,lid:f,plain:p,z:x.position.z})})}function h(u=!0){let f=e?null:window.TinPrint?.selected,p=e||f,x=e?t.artwork:f?.image,y=r(x,p);x&&e&&(e.x=y.layout.x,e.y=y.layout.y);let m=e?.options,d=m?.boxMode==="match"&&e.boxMatch,v=d?.logo?t.matchArtwork:null;v&&!a&&(o=i.material(4,[.91,.72,.41],s),a=Sf(o));let A=a?.(v,d);for(let{plane:M,width:S,lid:_,plain:g,z:b}of l){let L=!_&&d;_||(M.material=L&&v?o:n);let{ratio:w,layout:C}=L&&v?A:y;L?M.visible=!!v:m?M.visible=(!!x||u&&!m.brand.trim())&&(_?m.location!=="body":m.boxMode==="match"):g&&(M.visible=!!x);let R=_?jc:1.72;M.position.x=C?C.x*R:0,M.position.z=b+(C?C.y*R:0),M.rotation.z=C?-C.radians:0;let P=C?C.w*R:S,D=P*w;if(_&&m&&(m.brand||m.variety||m.caption||m.showWeight||m.seal!=="none")){let F=M.rotation.z,U=Math.abs(P*Math.sin(F))+Math.abs(D*Math.cos(F)),N=m.brand||m.variety?.9:1.36,k=x?p.scale/100:1,B=Math.min(1,N*k/U,1.82*k/P);P*=B,D*=B}M.scale.set(P,D,1)}}return{add:c,apply:h}}var Vr=new V;function En(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Vr.copy(t),Vr[n]=0,Vr.normalize();let c=.5*o/(o+a),h=1-Vr.angleTo(i)/l;return Math.sign(Vr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ol=class i extends Ri{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,h=new V(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,x=u.length/6,y=new V,m=.5/o;for(let d=0,v=0;d<u.length;d+=3,v+=2)switch(l.fromArray(u,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[d+0]=h.x*Math.sign(l.x)+c.x*r,u[d+1]=h.y*Math.sign(l.y)+c.y*r,u[d+2]=h.z*Math.sign(l.z)+c.z*r,f[d+0]=c.x,f[d+1]=c.y,f[d+2]=c.z,Math.floor(d/x)){case 0:y.set(1,0,0),p[v+0]=En(y,c,"z","y",r,n),p[v+1]=1-En(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),p[v+0]=1-En(y,c,"z","y",r,n),p[v+1]=1-En(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),p[v+0]=1-En(y,c,"x","z",r,t),p[v+1]=En(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),p[v+0]=1-En(y,c,"x","z",r,t),p[v+1]=1-En(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),p[v+0]=1-En(y,c,"x","y",r,t),p[v+1]=1-En(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),p[v+0]=En(y,c,"x","y",r,t),p[v+1]=1-En(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var vv=`
varying vec3 N, P, V;
varying vec3 axisX, axisZ;
varying vec2 tex;
varying float seed;
varying vec3 local;
void main(){
  vec4 p = vec4(position,1.);
  vec3 n = normal;
  seed = 0.;
  local = normal;
  #ifdef USE_INSTANCING
    p = instanceMatrix * p;
    // Leaning shells have non-orthogonal axes. Transform their normals with
    // the whole instance matrix so the highlights follow the actual contour.
    n = transpose(inverse(mat3(instanceMatrix))) * normal;
    // Anchor pigment and glints to each grain, independent of creation order.
    vec3 id=fract(instanceMatrix[3].xzy*vec3(19.19,21.73,37.31));
    id+=dot(id,id.yzx+33.33);
    seed=fract((id.x+id.y)*id.z);
  #endif
  vec4 mv = modelViewMatrix*p;
  V = -mv.xyz;
  N = normalMatrix*n;
  axisX = normalize(modelViewMatrix[0].xyz);
  axisZ = normalize(modelViewMatrix[2].xyz);
  P = p.xyz;
  tex = uv;
  gl_Position = projectionMatrix*mv;
}`,yv=`
varying vec3 N, P, V;
varying vec3 axisX, axisZ;
varying vec2 tex;
varying float seed;
varying vec3 local;
uniform vec3 tint;
uniform float kind, shade, part, alloy;
uniform sampler2D stamp;
float square(float x){return x*x;}
float beam(float x,float s){return exp(-square(x/s));}
// Squared chord distance keeps each strip continuous across a full turn.
float strip(vec2 ray,vec2 direction,float width){
  vec2 d=ray-direction;
  return exp(-dot(d,d)/(width*width));
}
float grain(vec2 p){
  vec3 t=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  t+=dot(t,t.yzx+33.33);
  return fract((t.x+t.y)*t.z)-.5;
}
float coating(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(grain(i),grain(i+vec2(1.,0.)),f.x),mix(grain(i+vec2(0.,1.)),grain(i+vec2(1.,1.)),f.x),f.y);
}
void main(){
  vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 v=normalize(V);
  vec3 r=reflect(-v,n);
  float face=max(0.,dot(n,v));
  float rim=pow(1.-min(face,1.),3.);
  vec3 key=vec3(-.53,.81,.24);
  float light=dot(n,key);
  float diffuse=.57+.38*light+.24*n.z;
  vec3 rgb;
  float opacity=1.;
  float noise=grain(floor((P.xy+P.zz*vec2(.6,.81))*219.));
  if(kind==1.){
    // Horizontal brushing follows the draw direction of the sheet. Filter the
    // fine scratches with the screen footprint to avoid shimmer at a distance.
    float ring=length(P.xz);
    bool facePlate=part==2. && ring<1.38 && P.y<.239;
    float h=(part==3. && P.y<.13) || facePlate || (part==4. && P.y>.225) ? ring : P.y;
    float footprint=fwidth(h);
    float brush=grain(vec2(floor(h*114.),1.))*(1.-smoothstep(.004,.016,footprint))
      +.62*grain(vec2(floor(h*56.),3.))*(1.-smoothstep(.01,.035,footprint));
    // 0 is the original studio finish, 1 bright tinplate, 2 satin aluminium.
    bool tinplate=alloy==1.;
    float aluminium=step(1.5,alloy);
    float x=n.x-.16*v.x+.015*brush;
    // Broad softboxes broken by black flags. The narrower reflection only
    // catches the rolled edges and the satin finish on the cylindrical wall.
    // Side flags and elongated strip lights reflected across the circular draw.
    float fall=.04*(P.y-.42);
    float leftBox=1.-smoothstep(.108,.20,abs(x+.376+fall));
    float rightBox=1.-smoothstep(.052,.126,abs(x-.433-fall));
    float wall=.105+.17*beam(x+.16,.75)+.54*beam(x+.776,.17)
      +.62*beam(x+.35,.27)+.22*leftBox+.26*beam(x+.26,.045)
      +.39*beam(x-.485,.24)+.52*rightBox+.47*beam(x-.43,.052)
      +1.25*beam(x-.824,.055)+.51*beam(x-.886,.028);
    wall+=.32*beam(x+.87,.025)+.085*beam(x+.011,.16);
    // Sample the strip lights by the reflected eye ray in the tin's own
    // rotating frame. This also follows an orbiting camera and a tilted lid.
    // The local axes are unit length even when a format scales only in height.
    if(part!=0.){
      vec2 ray=vec2(dot(r,axisX),dot(r,axisZ));
      float span=length(ray);
      ray/=max(.001,span);
      ray+=vec2(ray.y,-ray.x)*(.024*brush+.048*P.y);
      float s=aluminium;
      float studio=.24
        +.79*strip(ray,vec2(-.906,-.423),.39+.32*s)
        +.73*strip(ray,vec2(-.669,.743),.48+.17*s)
        +.55*strip(ray,vec2(-.500,.866),.119+.21*s)
        +.59*strip(ray,vec2(.839,.545),.48+.13*s)
        +.94*strip(ray,vec2(.809,.588),.153+.22*s)
        +1.31*strip(ray,vec2(.788,-.616),.197+.23*s)
        +.47*strip(ray,vec2(-.174,-.985),.65+.21*s);
      float tube=smoothstep(.22,.62,span)*smoothstep(1.25,1.42,ring);
      wall=mix(wall,studio,.81*tube);
      wall=mix(wall,.38+.39*wall,s);
    }
    float edge=.19+.42*beam(r.y-.49,.29)+.48*beam(r.y+.53,.24)
      +1.09*beam(r.y-.829,.112)+.98*beam(r.y+.106,.065);
    float bevel=smoothstep(.03,.78,abs(local.y));
    float amount=mix(wall,edge*(.57+.65*wall),bevel)+.29*rim;
    if(part==1.){
      // Reflected foot, recess below the bead and the cast shadow of the rim.
      amount*=.68+.34*smoothstep(.04,.23,h)-.26*beam(h-.114,.022)
        -.23*beam(h-.496,.022)-.19*smoothstep(.51,.605,h);
      amount+=.12*beam(h-.147,.014);
    }else if(part==2.){
      amount*=.79+.49*bevel;
      if(facePlate){
        // Diffuse softbox streaks across the brushed, unprinted lid.
        float streak=P.x+.42*P.z+1.6*r.x;
        float satin=.61+.34*beam(streak+.62,.74)+.27*beam(streak-.92,.28);
        satin-=.13*beam(streak-.37,.32)+.16*beam(ring-1.34,.049);
        amount=mix(satin,amount,smoothstep(1.33,1.376,ring));
      }
    }else if(part==4.){
      float streak=.59*P.x-.48*P.z+2.6*r.x;
      float top=.72+.32*beam(streak+.48,.53)+.27*beam(streak-.93,.41)
        +.104*cos(5.3*P.x+2.3*r.y)-.28*beam(ring-1.304,.026);
      float roll=.44+.29*wall+.17*edge+.27*beam(ring-1.491,.019);
      float band=mix(roll,top,smoothstep(.70,.96,local.y));
      amount=mix(.12+.44*wall+.16*bevel,band,smoothstep(.20,.25,P.y));
      amount+=.25*beam(P.y-.226,.017)+.54*beam(P.y-.049,.021)
        +.44*beam(ring-1.333,.009)-.23*beam(P.y-.084,.019);
      if(ring<1.333)amount*=.55+.45*smoothstep(1.31,1.333,ring);
    }else if(part==5.){
      amount=.49+.47*bevel+.23*edge+.08*wall;
    }else if(part==3.){
      float plate=1.-smoothstep(1.295,1.396,ring);
      float satin=.67+.19*sin(4.1*r.x+2.7*r.z+P.x)+.16*beam(P.x+.52*P.z,.64);
      amount=mix(.73*amount+.14,satin,plate);
      amount*=1.-.59*beam(ring-1.355,.067)*(1.-smoothstep(.11,.35,P.y));
    }
    amount*=1.+mix(.109,.041,aluminium)*brush+.018*noise;
    if(part==1.){
      amount+=.052*beam(h-.172,.003)-.078*beam(h-.18,.005)+.061*beam(h-.436,.004)-.081*beam(h-.441,.003);
    }
    // Tinplate retains a bright mirror band. Aluminium diffuses that band
    // over a wider angle, including on the flat inner face and rolled edge.
    // A broad overhead diffuser and the white sweep reflected in the foot.
    // Keep the brightest rim facets separate from the soft wall reflection.
    if(tinplate){
      float ceiling=beam(r.y-.62,.36)*(.52+.48*beam(r.x+.28,.67));
      float bounce=beam(r.y+.65,.32)*smoothstep(.0,.13,P.y);
      amount=.94*amount+.13*ceiling+.12*bounce+.02;
      if(part==1.)amount+=.13*beam(1.7*x-.26,.18)*smoothstep(.15,.43,h);
    }
    if(aluminium>0.){
      amount=mix(amount,.76,.19)+.10*beam(r.y+.47,.39)-.09*beam(x-.26,.23);
    }
    vec3 metal=part==0.?tint*vec3(1.,.80,.46):tint;
    // Muted shadows retain a trace of metal colour. Bright sources roll off to white.
    float reflected=max(0.,amount);
    float gloss=.94*smoothstep(.74,1.71,reflected);
    rgb=mix(pow(metal,vec3(1.38-.4*min(reflected,1.)))*min(reflected,.986),
      mix(vec3(1.,.99,.926),vec3(.99,1.,1.),smoothstep(.6,.91,tint.b)),gloss);
    #ifdef GALLERY
      if(metal.r>.35){
        float panel=.59+.43*beam(.44*P.x+.57*P.z+1.1*r.x-.47,1.06);
        float plate=mix(.73+.18*amount,panel,float(facePlate));
        vec3 base=metal.b>.8?vec3(.56,.57,.59):vec3(.743,.62,.44);
        vec3 bright=metal.b>.8?vec3(.998,1.,1.):vec3(1.,.971,.909);
        float body=1.-smoothstep(.01,.18,abs(local.y));
        rgb=mix(rgb,mix(base,bright,smoothstep(.56,1.04,plate)),float(facePlate)*.95);
        rgb=mix(rgb,base*(.93+.26*amount)+.13,body*.72);
      }
    #endif
    if(metal.r<.35){
      float sheen=mix(.52*gloss,.22*smoothstep(.57,1.08,reflected),aluminium);
      rgb=mix(metal*(.27+.54*reflected),vec3(.77,.78,.8),sheen+.125*rim);
    }
  }else if(kind==2.){
    // Cool skylight and a warm bounce below the surface of each semi-transparent egg.
    vec3 u=normalize(local);
    float pigment=fract(seed*29.57), glint=fract(seed*9.39);
    float high=smoothstep(.47,.67,P.y);
    float ambient=(.28+.72*high)*(.42+.58*smoothstep(-.38,.58,u.y));
    ambient*=1.-.22*smoothstep(1.13,1.47,length(P.xz));
    float fillLight=.83+.17*P.x+.14*sin(P.x*5.-3.*P.z);
    ambient*=clamp(fillLight,.62,1.14);
    float scatter=pow(max(0.,dot(n,vec3(.32,-.41,.84))),4.);
    vec3 shell=mix(vec3(.027,.043,.053),vec3(.151,.109,.047),pigment*pigment);
    rgb=shell*(.48+1.88*scatter)+vec3(.14,.125,.098)*rim;
    float facing=dot(n,normalize(vec3(.64-.78*seed,-.72,.51)));
    rgb+=vec3(.159,.113,.063)*pow(max(0.,facing),19.)*pigment;
    // Water films slightly distort the reflected strips of light. Independent
    // pearl orientations prevent every glint from having the same footprint.
    vec2 shift=vec2(seed-.5,glint-.5)*.34;
    vec2 wet=n.xy+shift+.044*sin(u.zy*7.7+u.xy*4.1+seed*17.);
    float aa=min(.17,length(fwidth(n.xy))*.3);
    vec2 a=wet-vec2(-.292,.47);
    a+=vec2(a.y,-a.x)*(.68*(pigment-.5));
    vec2 b=wet-vec2(.615,.366);
    float soft=beam(a.x,.47)*beam(a.y,.39);
    float keybox=beam(a.x-.48*a.y,.173+aa)*beam(a.y+.14*a.x,.05+aa);
    float glimmer=beam(a.x-.09,.048+aa)*beam(a.y-.126,.039+aa);
    float kicker=beam(b.x+.5*b.y,.051+aa)*beam(b.y,.117+.085*glint+aa);
    float back=beam(wet.x+.73,.129+aa)*beam(wet.y-.364,.102+aa);
    float strip=beam(wet.x+.15,.23+aa)*beam(wet.y+.74,.06+aa);
    rgb+=vec3(.128,.131,.15)*soft;
    rgb+=((1.48+.85*glint)*vec3(.93,.97,1.)*keybox
      +vec3(1.,.992,.98)*glimmer
      +vec3(1.46,1.41,1.35)*kicker+vec3(.7,.74,.84)*back
      +vec3(.41,.309,.147)*strip)*(.55+1.18*seed)/(1.+5.*aa);
    rgb*=ambient;
  }else if(kind==6.){
    // Recessed lacquer and foiled rules on the lid, antialiased in local space.
    float d=length(P.xz);
    float pix=max(.001,fwidth(d));
    float line=1.-smoothstep(-.5*pix,.5*pix,min(abs(d-1.315)-.0065,abs(d-1.276)-.0037));
    float glow=beam(P.x-.52*P.z+.41+1.4*r.x,.79);
    float bevel=beam(d-1.35,.028);
    float diagonal=P.x-.5*P.z+1.24*r.x;
    float ribbon=beam(diagonal+.91,.65)*(.41+.59*smoothstep(-.56,1.24,-P.z));
    float softbox=1.-smoothstep(.15,.55,abs(diagonal+1.16));
    rgb=vec3(.028,.026,.031)+vec3(.044,.045,.055)*glow+.011*noise-.019*bevel;
    rgb+=vec3(.16,.164,.173)*ribbon+.051*softbox+vec3(.064,.046,.026)*beam(d-1.355,.019);
    rgb+=vec3(.06,.046,.03)*beam(diagonal-1.16,.41);
    if(part==1.){
      // Slight variation in the deposited lacquer, anchored to the lid.
      float layer=coating(P.xz*4.3)+.58*coating(P.xz*12.);
      float stipple=coating(P.xz*56.)+.56*coating(P.xz*112.);
      rgb+=(.049*layer+.023*stipple+.008*noise)*(.83+1.6*ribbon+.56*glow);
    }
    // A second, softer flag breaks up the lacquer on the right. The
    // foil border catches the moving strip independently from the ink.
    float soft=beam(P.x+.37*P.z-1.1+.77*r.x,.55);
    rgb+=vec3(.033,.035,.041)*soft+.014*coating(P.xz*94.);
    #ifdef GALLERY
      rgb+=vec3(.34,.34,.345)*smoothstep(-1.6,1.3,P.z)+.094;
    #endif
    rgb=mix(rgb,tint*(.73+.23*glow+.41*ribbon+.19*soft),line);
  }else if(kind==3.){
    // Stock and paper fibres
    vec2 q=vec2(P.x+P.z,P.y+.79*P.z);
    float fiber=grain(floor(q*vec2(34.,256.)))+.45*grain(floor(q*vec2(90.,24.)));
    float fleck=grain(floor(q*103.));
    float tooth=.084*noise+.051*fiber+.055*fleck-.082*step(.48,fleck);
    rgb=(tint+tooth)*(.67+.34*light+.22*n.z+.11*n.y)+.07*rim;
  }else if(kind>=4.){
    vec4 ink=texture2D(stamp,tex);
    opacity=ink.a;
    if(kind!=7. && part!=0.){
      float luminance=dot(ink.rgb,vec3(.2126,.7152,.0722));
      opacity*=part>0. ? 1.-smoothstep(.72,.975,luminance) : smoothstep(.08,.38,luminance);
    }
    if(opacity<.003)discard;
    rgb=kind==7.?ink.rgb:tint;
    if(kind==4.){
      float sweep=tex.x-.48+.21*tex.y+.46*n.x;
      float gleam=.73*beam(sweep,.18)+.36*beam(sweep-.45,.065);
      rgb=mix(tint,vec3(1.,.99,.84),gleam)*(.96+.07*n.y+.055*noise);
    }
  }else{
    // Fine-grain black paper with satin edges
    float edgeLight=beam(r.y-.43,.64)*beam(r.x+.75,.41);
    rgb=tint*(diffuse+.17)+vec3(.9,.94,1.)*(.04*edgeLight+.132*rim+.032*max(0.,light));
    float reflection=beam(P.x+.28*P.z+1.68+1.8*n.x,1.72);
    rgb+=(.07*reflection+.018)*(.66+.39*n.y);
    rgb+=.025*noise;
    if(part==6.){
      // The soft nap catches light on the bevels, just above the recesses.
      float lip=beam(P.z-.427,.008)*(1.-abs(local.z)*.65);
      rgb+=.033*noise+.164*lip+.048*lip*noise;
      rgb*=.14+.86*smoothstep(.401,.426,P.z);
    }
  }
  gl_FragColor=vec4(clamp(rgb*shade,0.,1.),opacity);
}`;function si(i,t=!1){let e=new Map;function n(S,_,g=null,b=0){return new De({vertexShader:vv,fragmentShader:yv,defines:t?{GALLERY:1}:{},uniforms:{kind:{value:S},part:{value:b},alloy:{value:0},tint:{value:new V(..._)},stamp:{value:g},shade:{value:1}},side:Xe,transparent:!!g,depthWrite:!g,forceSinglePass:!0})}function s(S,_,g=0,b=0,L=0){return _.position.set(g,b,L),S?.add(_),_}let r=(S,..._)=>s(S,new di,..._),o=(S,_,g,...b)=>s(S,new sn(_,g),...b),a=new Kn(1,1);function l(S,_,g,b,L,w,C,R=0,P=0,D=0){let F=o(S,a,_,L,w,C);return F.scale.set(g,b,1),F.rotation.set(R,P,D),F}function c(S,_,g,b,L,w,C,R,P=.014){let D=[g,b,L,P].join();return e.has(D)||e.set(D,new ol(g,b,L,2,Math.min(g/2,b/2,L/2,P))),o(S,e.get(D),_,w,C,R)}function h(S,_,g){let b=document.createElement("canvas");b.width=_,b.height=g,S(b.getContext("2d"),_,g);let L=new Un(b);return L.colorSpace=cn,L.anisotropy=4,new Ci({map:L,transparent:!0,depthWrite:!1,side:Xe,forceSinglePass:!0})}function u(S,_,g,b,L,w,C=.86,R=!1){let P=h((F,U)=>{let N=F.createRadialGradient(U/2,U/2,0,U/2,U/2,U/2);if(R)F.shadowColor="#000",F.shadowBlur=22,F.shadowOffsetX=256,F.fillRect(-223,33,U-66,U-66);else{for(let[k,B]of[[0,1],[.5,.9],[.75,.52],[1,0]])N.addColorStop(k,"rgba(0,0,0,"+B+")");F.fillStyle=N,F.fillRect(0,0,U,U)}},256,256);P.opacity=C;let D=l(S,P,_,g,b,L,w,-Math.PI/2);return D.renderOrder=-2,D}let f=n(0,[.052,.051,.056]),p=n(1,[1,1,1]),x=n(0,[.025,.023,.02]),y=n(3,[.77,.57,.37]),m=n(3,[.6,.41,.235]),d=n(3,[.49,.327,.19]),v=n(0,[.074,.07,.062]),A=n(4,[.91,.72,.41],i),M=n(5,[.125,.094,.069],i);return{mesh:o,group:r,plane:l,box:c,material:n,texture:h,shadow:u,black:f,gold:p,ink:x,paper:y,edge:m,inside:d,tape:v,foil:A,print:M}}var Qc=Math.PI/2,ss={gold:[1,.831,.547],silver:[.905,.93,.966],black:[.205,.204,.221]};function ri(i,t,e="gold",n=!1){let{group:s,mesh:r,material:o,plane:a,foil:l,shadow:c}=i,h=s(),u=s(h),f=s(h),p=ss[e]||ss.gold,x=e==="silver"?ss.silver:ss.gold,y=[];function m(Z,j){let tt=o(1,Z,null,j);return y.push([tt,j===3]),tt}let d=(Z,j,tt,Et,ut)=>r(Z,new $i(tt,tt,ut,128),j,0,Et,0),v=Z=>new Mn(Z.map(([j,tt])=>new _t(j,tt)),144),A=(Z,j,tt)=>r(Z,v(tt),j),M=A(u,m(p,1),[[0,.038],[1.28,.038],[1.32,.014],[1.36,0],[1.439,0],[1.459,.006],[1.47,.018],[1.476,.034],[1.476,.074],[1.474,.084],[1.465,.102],[1.453,.108],[1.445,.121],[1.443,.132],[1.445,.145],[1.451,.16],[1.456,.174],[1.457,.19],[1.457,.206],[1.457,.438],[1.457,.457],[1.454,.471],[1.449,.486],[1.448,.499],[1.451,.511],[1.463,.525],[1.488,.56],[1.497,.59],[1.497,.606],[1.483,.622]]),S=m(x,3);A(u,S,[[1.483,.622],[1.452,.62],[1.448,.605],[1.445,.592],[1.407,.536],[1.397,.505],[1.396,.47],[1.396,.442],[1.396,.21],[1.395,.183],[1.392,.16],[1.378,.135],[1.354,.118],[1.335,.11],[1.31,.106],[1.285,.105],[0,.105]]),A(u,m(p,2),[[1.466,.596],[1.496,.595],[1.51,.599],[1.519,.609],[1.523,.622],[1.521,.633],[1.515,.644],[1.504,.651],[1.492,.654],[1.474,.654],[1.462,.65],[1.454,.643],[1.45,.629],[1.45,.61],[1.466,.596]]);let _=A(f,m(p,2),[[1.524,.009],[1.542,.014],[1.552,.023],[1.555,.034],[1.553,.047],[1.545,.057],[1.54,.064],[1.538,.07],[1.538,.084],[1.538,.183],[1.538,.201],[1.535,.211],[1.526,.222],[1.497,.234],[1.474,.261],[1.461,.268],[1.451,.27],[1.432,.27],[1.417,.264],[1.397,.24],[1.385,.234],[1.369,.233],[0,.232],[0,.192],[1.344,.192],[1.405,.169],[1.501,.169],[1.514,.029],[1.524,.009]]),g=[M.geometry,_.geometry],b,L,w=_.geometry,C=2,R="standard",P,D,F;function U(Z,j=!1){let tt=Z==="Aluminium";tt&&!b&&(b=[v([[0,.038],[1.29,.038],[1.33,.012],[1.36,0],[1.387,0],[1.414,.004],[1.439,.014],[1.46,.031],[1.476,.056],[1.482,.083],[1.483,.104],[1.483,.132],[1.483,.451],[1.483,.48],[1.485,.51],[1.493,.541],[1.497,.575],[1.497,.606],[1.483,.622]]),v([[1.523,.009],[1.536,.01],[1.547,.016],[1.555,.026],[1.555,.04],[1.55,.164],[1.55,.184],[1.544,.207],[1.531,.228],[1.509,.243],[1.477,.27],[1.417,.27],[1.402,.266],[1.389,.25],[1.369,.233],[0,.232],[0,.192],[1.344,.192],[1.405,.169],[1.501,.169],[1.514,.029],[1.523,.009]])]);let Et=tt?b:g;M.geometry=Et[0],j&&!tt&&(L??(L=v([[1.525,.009],[1.54,.011],[1.552,.018],[1.555,.03],[1.555,.043],[1.552,.056],[1.541,.065],[1.528,.07],[1.518,.08],[1.516,.093],[1.516,.199],[1.515,.218],[1.511,.235],[1.503,.248],[1.487,.26],[1.464,.267],[1.443,.27],[1.353,.27],[1.338,.265],[1.328,.258],[1.324,.243],[1.312,.234],[1.297,.233],[0,.232],[0,.192],[1.31,.192],[1.417,.181],[1.5,.17],[1.51,.031],[1.525,.009]]))),w=j&&!tt?L:Et[1],C=j&&!tt?4:2,B(R);for(let[ut]of y)ut.uniforms.alloy.value=tt?2:1}let N=s(f),k=n?null:o(6,x);if(k){y.push([k,!0]),d(N,k,1.372,.238,.012);let Z=2.025;a(N,l,Z,Z*341/900,0,.248,0,-Qc)}function B(Z="standard"){R=Z;let j=Z==="vacuum",tt=Z==="easy-open";if(j&&(P??(P=v([[1.525,.009],[1.54,.012],[1.551,.022],[1.555,.034],[1.554,.045],[1.549,.054],[1.54,.059],[1.535,.066],[1.535,.081],[1.54,.089],[1.55,.098],[1.553,.11],[1.553,.164],[1.548,.183],[1.531,.199],[1.517,.207],[1.508,.223],[1.496,.249],[1.484,.263],[1.47,.27],[1.46,.268],[1.453,.262],[1.446,.243],[1.44,.237],[1.435,.238],[1.427,.253],[1.42,.258],[1.414,.257],[1.407,.25],[1.399,.218],[1.392,.211],[1.387,.212],[1.379,.228],[1.373,.232],[0,.232],[0,.192],[1.35,.192],[1.386,.174],[1.403,.174],[1.438,.195],[1.488,.176],[1.509,.158],[1.514,.024],[1.525,.009]]))),tt&&(D??(D=v([[1.525,.009],[1.535,.012],[1.541,.023],[1.541,.114],[1.537,.128],[1.537,.144],[1.542,.153],[1.552,.166],[1.555,.181],[1.553,.196],[1.542,.215],[1.531,.227],[1.512,.241],[1.484,.264],[1.466,.27],[1.45,.268],[1.435,.259],[1.424,.237],[1.416,.2],[1.407,.184],[1.392,.18],[1.379,.184],[1.37,.203],[1.363,.224],[1.355,.231],[1.347,.231],[1.341,.218],[1.334,.218],[1.329,.231],[1.322,.232],[1.263,.232],[1.25,.228],[1.233,.209],[1.224,.207],[1.211,.21],[1.196,.228],[1.184,.232],[0,.232],[0,.191],[1.18,.191],[1.22,.169],[1.267,.191],[1.34,.191],[1.381,.152],[1.409,.151],[1.461,.191],[1.493,.19],[1.511,.163],[1.514,.028],[1.525,.009]])),!F)){let Et=o(1,S.uniforms.tint.value.toArray(),null,2);Et.uniforms.alloy.value=S.uniforms.alloy.value,y.push([Et,!0]),F=s(f,0,0,-.65),F.rotation.y=Qc,_v(i,F,Et)}F&&(F.visible=tt),_.geometry=tt?D:j?P:w,_.material.uniforms.part.value=tt||j?2:C}let z=c(h,4.6,4.6,0,-.013,0,.94),X=c(h,3.8,3.8,0,-.004,0,.96),Q=s(h),et=1;function H(Z,j){if(u.scale.y=f.scale.y=j,Q.position.y=.654*(j-1/Z),Q.scale.y=1/Z,Z!==et){et=Z;for(let tt of Q.children)tt.dispose?.(),tt.geometry.dispose(),tt.material.dispose();Q.clear()}}function J(Z=1,j=0){Q.visible=j<.98,S.uniforms.shade.value=Q.visible?.095:1,!(!Q.visible||Q.children.length)&&rs(Q,i,t,et,1.394)}function at(Z,j){let tt=Z==="custom"&&/^#[a-f0-9]{6}$/i.test(j)?j.slice(1).match(/../g).map(Et=>parseInt(Et,16)/255):ss[Z]||ss.gold;for(let[Et,ut]of y){let bt=ut&&Z!=="silver"?ss.gold:tt;Et.uniforms.tint.value.fromArray(bt)}}return{body:h,lid:f,print:N,lacquer:k,fill:J,glow:z,shade:X,setFinish:at,setMaterial:U,setClosure:B,resize:H}}function _v(i,t,e){let n=new hn;n.moveTo(.029,.244),n.bezierCurveTo(-.397,.294,-.397,-.294,.029,-.244),n.lineTo(.517,-.14),n.bezierCurveTo(.685,-.107,.685,.107,.517,.14),n.closePath();let s=new _n;s.absellipse(-.023,0,.202,.176,0,Math.PI*2,!0);let r=new _n;r.absarc(.476,0,.093,.65,Math.PI*2-.65,!1),r.absarc(.476,0,.079,Math.PI*2-.65,.65,!0),r.closePath(),n.holes.push(s,r);let o=new Tn(n,{depth:.005,bevelThickness:.0045,bevelSize:.004,bevelSegments:4,curveSegments:32});o.rotateX(-Qc);let a=i.material(0,[.112,.089,.057]);i.mesh(t,o,a,0,.2497,.005).scale.set(1.015,.1,1.045),i.mesh(t,o,e,0,.2555,0);let c=(u,f,p)=>{let x=new Mn(p.map(([y,m])=>new _t(y,m)),64);return i.mesh(t,x,u,f,0,0)},h=c(e,-.023,[[.2,.252],[.2,.262],[.205,.267],[.21,.269],[.215,.268],[.219,.266],[.22,.263]]);h.scale.z=.176/.202,c(a,.476,[[0,.2],[.044,.2],[.044,.262],[.073,.264],[.073,.266],[0,.266]]),c(e,.476,[[.067,.265],[.065,.267],[.059,.268],[.048,.269],[.025,.2695],[0,.27]])}function Mv(i){let t=new Ar(1,i,2*Math.round(i*.36)),{position:e,normal:n}=t.attributes;for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s),a=e.getZ(s),l=.963-.004*r-.012*o-.032*r*(r*r-3*a*a);e.setXYZ(s,l*r,o,l*a);let c=-.004-.096*(r*r-a*a),h=-.012,u=.192*r*a,f=(r*r+a*a)/(l+r*c+a*u);n.setXYZ(s,(r-f*c)/l,o-f*h,(a-f*u)/l)}return t.normalizeNormals(),t}function rs(i,t,e,n,s=1.422){let l=t.material(0,[.01,.01,.009]);l.uniforms.shade.value=.18;let c=[[0,.535],[s-.08,.535],[s-.022,.565],[s,.578],[s,.34]];t.mesh(i,new Mn(c.map(([w,C])=>new _t(w,C)),144),l);let h=5018,u=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function f(){let w;do w=Math.sqrt(-2*Math.log(1-u()))*Math.cos(2*Math.PI*u());while(w<-1.45||w>1.5);return .056*(1+.2*w)}function p(w,C,R,P){let D=w.c*C-w.s*P,F=w.s*C+w.c*P,U=w.r*D,N=w.minor*F,k=w.lean*F+w.height*R;return Math.sqrt(U*U+N*N+k*k)}function x(w){let C=[],R=0;for(;R<.781*w*w;){let D=f(),F=u()*2*Math.PI,U=Math.cos(F),N=Math.sin(F),k=D*(.78+.15*u()),B=D*(.04+.08*u()),z=D*(.78+.14*u());C.push({r:D,c:U,s:N,minor:k,lean:B,height:z,x:0,y:.648-z,z:0,next:-1}),R+=D*Math.sqrt(k*k+B*B)}let P=w*Math.sqrt(Math.PI/C.length);for(let[D,F]of C.entries()){let U=(w-.056)*Math.sqrt((D+.5)/C.length),N=2.39996323*D+2*(u()-.5)*P/U;F.x=U*Math.cos(N),F.z=U*Math.sin(N)}return C}let y=2.65*.056,m=1.422*n,d=Math.ceil(2*m/y)+2,v=new Int32Array(d*d),A=w=>1+Math.floor((w.x+m)/y)+(1+Math.floor((w.z+m)/y))*d;function M(w,C){w.r*=C,w.minor*=C,w.lean*=C,w.height*=C,w.y=.648-w.height}function S(w,C){for(let P=0;P<=96;P++){let D=!1;v.fill(-1);for(let F=0;F<w.length;F++){let U=w[F],N=A(U);for(let k=N-d;k<=N+d;k+=d)for(let B=k-1;B<=k+1;B++)for(let z=v[B];z>=0;z=w[z].next){let X=w[z],Q=X.x-U.x,et=X.z-U.z,H=Q*Q+et*et;if(!H||H>=(U.r+X.r)**2)continue;let J=p(U,Q,0,et),at=p(X,Q,0,et),Z=J+at;if(H>=Z)continue;if(P===96){let tt=1-.0392/U.r,Et=1-.056*.7/X.r,ut=(Z-H)/(J*tt+at*Et);M(U,1-ut*tt),M(X,1-ut*Et);continue}D=!0;let j=.54*(Z/H-1);U.x-=j*Q,U.z-=j*et,X.x+=j*Q,X.z+=j*et}U.next=v[N],v[N]=F}for(let F of w){let U=(C-F.r)/Math.hypot(F.x,F.z);U<1&&(F.x*=U,F.z*=U)}if(!D&&P>1)break}}let _=x(1.394*n),g=x(m);S(_,1.394*n),S(g,m);for(let w of _){w.y-=.056;let C=A(w);for(let R=C-d;R<=C+d;R+=d)for(let P=R-1;P<=R+1;P++)for(let D=v[P];D>=0;D=g[D].next){let F=g[D],U=F.x-w.x,N=F.z-w.z,k=U*U+N*N,B=w.r+F.r;if(k>=B*B)continue;let z=Math.sqrt(B*B-k),X=(p(w,U,z,N)+p(F,U,z,N)-k)/z;w.y=Math.min(w.y,F.y-X)}}function b(w,C,R){let P=t.material(2,[1,1,1]);P.uniforms.shade.value=R;let D=new dr(Mv(C),P,w.length),F=new ue,U=new ue;w.forEach(({x:N,y:k,z:B,c:z,s:X,r:Q,minor:et,lean:H,height:J},at)=>{F.set(z*Q/n,X*H/n,X*et/n,N/n,0,J,0,k,-X*Q/n,z*H/n,z*et/n,B/n,0,0,0,1),D.setMatrixAt(at,F.multiply(U.makeRotationY(u()*2*Math.PI)))}),i.add(D)}let L=Math.max(10,Math.round((e?12:16)/Math.sqrt(n)));b(_,9,.62),b(g,L,1)}function wf(i,t,e,n){let s=i.querySelector(".cutaway-view"),r=t.domElement,o=new xn,a=si(e),l=ri(a,matchMedia("(max-width:760px)").matches),c=ii(a);c.add(l.print,!0),c.apply(),window.addEventListener("tc-print",()=>{c.apply(),B()});let{aspect:h}=pn();l.resize(1,h);let{body:u,lid:f,shade:p,glow:x,fill:y}=l,m=new Ie(20,1,.1,80);o.add(u);let d=[[1.332,-.014],[1.339,-.024],[1.357,-.029],[1.46,-.029],[1.476,-.025],[1.482,-.015],[1.482,.014],[1.476,.023],[1.46,.027],[1.357,.027],[1.338,.023],[1.332,.014],[1.332,-.014]],v=a.mesh(u,new Mn(d.map(et=>new _t(...et)),160),a.material(0,[.781,.745,.663])),A=new V,M=[...i.querySelectorAll(".cutaway-label")],S=et=>Math.min(1,Math.max(0,et)),_=(et,H,J)=>{let at=S((et-H)/(J-H));return at*at*(3-2*at)},g=0,b=0;function L(et){if(!r.clientWidth||!r.clientHeight)return;(g!==r.clientWidth||b!==r.clientHeight)&&(g=r.clientWidth,b=r.clientHeight,m.aspect=g/b,ni(t,g,b,1.45));let H=_(et,.02,.5),J=_(et,.5,.96),at=H+J,Z=qe*h+1.85*H+1.59*J;f.position.y=Z,y(1,1-H),v.position.y=Z+.141*h-1.57*J,u.rotation.y=.27-.47*_(et,0,.91),f.rotation.y=.22*H-.13*J,x.material.opacity=.22-.035*at,p.material.opacity=.49;let j=.59-.145*H-.105*J,tt=.43+.884*H+.765*J,Et=3.52+1*H+1.32*J,bt=Math.max(Et,(4.25+.94*_(et,.31,.94))/m.aspect)/(2*Math.tan(m.fov*Math.PI/360));m.position.set(0,tt+bt*Math.sin(j),bt*Math.cos(j)),m.lookAt(0,tt,0),m.setViewOffset(g,b,Math.round(g*.084*_(et,.36,.91)),0,g,b),t.render(o,m);let mt=[Z+.13,v.position.y,.34];for(let[nt,pt]of M.entries()){let vt=_(et,.68+.037*nt,.865+.037*nt);if(pt.style.setProperty("--alpha",vt),!vt){pt.style.removeProperty("--x");continue}A.set(nt===1?1.455:1.49,mt[nt],.13).project(m),pt.style.setProperty("--x",(A.x+1)*50+"%"),pt.style.setProperty("--y",(1-A.y)*50+"%")}i.classList.add("depicted")}let w=i.closest(".faq-head"),C=i.closest("#faq")?.querySelector(".questions"),R=s,P=0,D=1,F=!1,U=0,N=0,k=-1;function B(){let et=w&&getComputedStyle(w);if(C&&et.position==="sticky")R=C,D=Math.max(250,Math.min(390,innerHeight*.42)),P=parseFloat(et.top)+.17*D;else{R=s;let H=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;D=Math.max(160,innerHeight*.8-s.clientHeight/2-H),P=H+D}k=-1,X()}function z(et){if(U=0,!F||t.getContext().isContextLost())return;let H=n.matches?1:S((P-R.getBoundingClientRect().top)/D);if(H===k)return;let J=H-k;k<0||n.matches||Math.abs(J)<6e-4?k=H:(k+=J*(1-Math.exp(-Math.min(40,et-N)/48)),X()),L(k),N=et}function X(){F&&!U&&(U=requestAnimationFrame(z))}new IntersectionObserver(([et])=>{F=et.isIntersecting,F&&B()},{rootMargin:"160px"}).observe(s),new ResizeObserver(B).observe(r),window.addEventListener("scroll",X,{passive:!0}),window.addEventListener("resize",B),window.addEventListener("pageshow",B),n.addEventListener("change",B),r.addEventListener("webglcontextlost",et=>{et.preventDefault(),i.classList.remove("depicted")}),r.addEventListener("webglcontextrestored",B)}function al(i,t=i,e){let n=i.querySelector("canvas"),s=matchMedia("(prefers-reduced-motion: reduce)"),r=!1,o,a;function l(){clearTimeout(a),o?.remove(),o=null}function c(){r=!0,l()}function h(){r=!0;let u=e?e.valueAsNumber>50?26:74:50;o=document.createElement("span"),o.className="rotation-hint",o.setAttribute("aria-hidden","true"),o.style.cssText=`pointer-events:none;position:absolute;z-index:2;left:${u}%;top:46%;translate:-50% -50%;width:clamp(122px,29%,176px);background:radial-gradient(ellipse,#080704e6 0%,#080704a8 42%,transparent 71%);color:#fffaf0;line-height:0`,o.innerHTML=`<svg viewBox="0 0 160 136" width="100%" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" style="filter:drop-shadow(0 1px 3px #000b)">
      <text x="80" y="46" text-anchor="middle" fill="currentColor" stroke="none" style="font:500 19px var(--sans)">360\xB0</text>
      <path d="M44 34C17 43 23 63 80 63S143 43 116 34M34 31l10 3-5 8M126 31l-10 3 5 8" stroke="#f8dca8"/>
      <g>
        <circle cx="80" cy="63" r="8" fill="#eac27d" stroke="none" opacity=".38"/>
        <path d="M78 109c-6-4-10-12-17-20-4-5 1-10 6-6l9 7V64a4 4 0 0 1 8 0v11a4 4 0 0 1 8 0v3a4 4 0 0 1 8 0v4a4 4 0 0 1 8 0v8c0 8-3 14-6 19ZM84 75v4M92 78v3M100 82v2" fill="#201c16" transform="rotate(-10 80 63)"/>
      </g></svg>`,i.matches(".design-model")?o.style.cssText+=";left:15%;top:clamp(92px,18%,135px);width:clamp(74px,18%,114px)":(i.dataset.mesh||i.dataset.model==="gift"||i.closest(".live"))&&(o.style.cssText+=";left:14%;top:12%;width:clamp(74px,18%,114px)"),i.append(o),s.matches||(o.animate([{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.82},{opacity:0}],2e3),o.querySelector("g").animate([0,-19,20,0].map(f=>({transform:"translateX("+f+"px)",easing:"ease-in-out"})),1800)),a=setTimeout(l,2e3)}for(let u of["pointerdown","keydown","click"])t.addEventListener(u,c,!0);n.addEventListener("webglcontextlost",c),new IntersectionObserver(u=>{for(let f of u)if(!f.isIntersecting||f.intersectionRatio<.04)r=!1,l();else if(!r&&f.intersectionRatio>=.5){if(i.matches(".placing")||i.querySelector('[data-pose]:not([data-pose="studio"])[aria-pressed="true"]'))continue;h()}},{threshold:[0,.04,.5],rootMargin:e?"0px":"-56px 0px 0px"}).observe(n)}function bv(i){let t=document.createElement("canvas");t.width=900,t.height=341;let e=t.getContext("2d");e.lineWidth=4.5,e.strokeRect(2.25,2.25,895.5,336.5),e.fillRect(112,223,676,5);function n(s,r,o,a){e.font='160px "Times New Roman",serif';let l=e.measureText(s),c=e.measureText("H").actualBoundingBoxAscent||106;e.save(),e.translate((900-o)/2,r),e.scale(o/l.width,a/c),e.fillText(s,0,0),e.restore()}return n("Fine Caviar",194,682,114),n("Classic Tins \xB7 Fine Selection",280,555,32),i.texture((s,r)=>{s.shadowColor="#fff",s.shadowOffsetX=r,s.shadowBlur=5,s.drawImage(t,-r,0),s.shadowColor="transparent",s.globalAlpha=.12,s.drawImage(t,0,0)},t.width,t.height).map}function Sv(i){let{points:t}=i.geometry.parameters,e=[];t.forEach((f,p)=>{let x=t[p+1];if(e.push(f),x&&x.y-f.y>.1)for(let y=1;y<16;y++)e.push(f.clone().lerp(x,y/16))});let n=352,s=new Mn(e,n),{position:r,normal:o}=s.attributes,{sin:a,cos:l,PI:c}=Math;for(let f=0;f<=n;f++){let p=2*c*f/n;for(let x=0;x<e.length;x++){let{x:y,y:m}=e[x];if(m<=.09||m>=.55)continue;let d=(m-.09)/.46,v=p+.027*a(7*p+4*d)+.012*a(14*p-5*d),A=a(c*d)**2*(.012*a(9*v+3*d)+.007*l(17*v-3*d)+.0045*a(31*v+2*d)+.0019*a(57*v-1.6*d)+.0021*l(32*d+3*a(7*p)));r.setXYZ(f*e.length+x,(y+A)*a(p),m,(y+A)*l(p))}}s.computeVertexNormals();let h=new V,u=new V;for(let f=0;f<e.length;f++){let p=f+n*e.length;h.fromBufferAttribute(o,f).add(u.fromBufferAttribute(o,p)).normalize(),o.setXYZ(f,h.x,h.y,h.z),o.setXYZ(p,h.x,h.y,h.z)}i.geometry.dispose(),i.geometry=s,i.material.fragmentShader=`
    #define main studioFinish
    ${i.material.fragmentShader}
    #undef main
    void main(){
      studioFinish();
      float t=P.y;
      float wear=smoothstep(.05,.16,t)*(1.-smoothstep(.475,.55,t));
      float h=t+.005*coating(P.xz*4.5)+.0017*coating(P.xz*17.);
      float width=fwidth(h);
      float coarse=coating(vec2(h*44.,P.x*1.6+P.z*1.4));
      float cut=coating(vec2(h*105.,P.x*5.-P.z*2.));
      float fine=coating(vec2(h*246.,P.x*9.+P.z*6.));
      float lines=.32*coarse+.49*cut*(1.-smoothstep(.005,.015,width))
        +.55*fine*(1.-smoothstep(.002,.006,width));
      float fleck=.14*coating((P.xy+P.zz*vec2(.61,.78))*528.)
        *(1.-smoothstep(.003,.011,width));
      vec3 satin=mix(gl_FragColor.rgb,tint*.55,.18);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,satin*(.93+lines+fleck),wear);
    }`}function wv(){return new De({vertexShader:`
      varying vec2 coord;
      void main(){
        coord=position.xy*26.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 coord;
      float hash(vec2 p){
        vec3 t=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        t+=dot(t,t.yzx+33.33);
        return fract((t.x+t.y)*t.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
      }
      float ridge(float x,float k){return exp(-abs(x)*k);}
      void main(){
        vec2 q=coord, p=mat2(.866,.5,-.5,.866)*q;
        float grit=hash(floor(coord*187.))-.5;
        float dust=noise(p*78.)-.5;
        float a=noise(p*2.7),b=noise(p*6.);
        float stone=.53*noise(p*.85)+.21*a+.14*b+.08*noise(p*15.)+.04*noise(p*45.);
        float wash=clamp(.65+.2*q.y-.19*q.x,0.,1.);
        vec3 col;
          float wave=stone-.55+.24*sin(2.6*p.y+.45*p.x);
          float seamline=sin(p.x*3.1-p.y*.6+stone*2.35+dust*.054);
          float seam=.43*ridge(wave,86.)+.3*ridge(wave-.036,130.);
          float glint=pow(stone,6.)+seam*(.12+.87*b*b);
          col=vec3(.084,.082,.08)*(.25+.61*stone+.18*grit+.26*dust);
          col+=vec3(.19,.178,.168)*stone*(.36+.7*wash);
          col+=glint*vec3(.78,.575,.34)*.53+vec3(.61,.49,.314)*ridge(seamline,46.)*smoothstep(.35,.76,stone);
          col+=vec3(.255,.19,.102)*ridge(p.x-1.6,1.9)*smoothstep(.42,2.4,q.y);
          col+=vec3(.12,.111,.098)*smoothstep(1.45,3.,q.y);
        col*=1.-.54*(1.-smoothstep(1.25,2.4,length((q+vec2(-.41,.22))*vec2(.92,.91))));
        col*=.21+.79*smoothstep(1.44,1.63,length(q));
        float inFront=smoothstep(1.20,1.72,-q.y);
        float glints=.13+.87*ridge(abs(q.x+.08)-.57,6.)+.8*ridge(abs(q.x)-1.12,8.);
        col+=vec3(.48,.285,.119)*inFront*glints*ridge(q.y+1.53+grit*.04,3.55);
        col+=vec3(.046,.032,.019)*smoothstep(1.46,1.63,length(q))*ridge(length(q)-1.58,5.1);
        gl_FragColor=vec4(col,1.);
      }`})}function Av(i){let t=new Ie(20,1.3333333333333333,.1,80),e=8.32,n=.486;t.position.set(0,.39+e*Math.sin(n),Math.cos(n)*e),t.lookAt(0,.39,0);let s=[];for(let r of[!0,!1]){let o=new xn,a=si(i),l=ri(a,!1,"gold");a.foil.uniforms.tint.value.set(1,.809,.475),r&&(a.foil.uniforms.stamp.value=bv(a),l.lacquer.uniforms.part.value=1);let{aspect:c}=pn();l.resize(1,c),l.lid.position.y=qe*c,o.add(l.body),l.body.rotation.y=-.07,l.body.traverse(u=>{u.material?.map&&u.renderOrder<0&&(u.material.opacity*=.45);let f=u.material?.uniforms;r&&f?.kind?.value===1&&f.part.value===1&&Sv(u)}),a.plane(o,wv(),26,26,0,-.02,0,-Math.PI/2);let h=ii(a);h.add(l.print,!0),s.push({scene:o,body:l.body,brand:h})}return{camera:t,pair:s}}function Af(i,t,e,n){let{pair:s,camera:r}=Av(e),o=t.domElement,a=i.querySelector(".wipe"),l=a.querySelector("input"),c=i.querySelector(".compare-turn"),h=c.querySelector(".spin"),u=i.querySelector(".face-front"),f=i.querySelector(".loupe"),p=f.getContext("2d"),x=Math.PI*2,y=0,m=0,d=!1,v=0,A=null,M=null,S=()=>{for(let{brand:R}of s)R.apply();b()};window.addEventListener("tc-print",S),S(),t.setScissorTest(!0);function _(R,P,D){t.setViewport(0,0,R,P),s.forEach(({body:F,scene:U},N)=>{if(N?D>=R:D<=0)return;let k=Math.min(R,Math.max(0,D));F.rotation.y=y-.07,t.setScissor(N?k:0,0,N?R-k:k,P),t.render(U,r)})}function g(R){if(v=0,!d)return;if(A){let U=Math.min(1,Math.max(0,(R-A.start)/A.duration));y=A.from+U*x-Math.sin(U*x),U<1?b():(y=A.from,w())}else{let U=m-y;n.matches||Math.abs(U)<.001?y=m:(y+=U*.18,b())}let P=o.width,D=o.height;if(!f.hidden&&f.region){let{u:U,v:N,span:k,cut:B}=f.region,z=f.width;r.setViewOffset(4,3,U*4,N*3,k*4,k*4),_(z,z,B),p.drawImage(o,0,D-z,z,z,0,0,z,z),p.fillStyle="#fffe",p.fillRect(B,0,1.5,z),r.clearViewOffset()}_(P,D,Math.round(P*l.valueAsNumber/100));let F=!!A||Math.abs(Math.sin(y*.5))<.001;u.hidden!==F&&(u.hidden=F),o.requestDetail||(i.classList.add("rendered"),o.requestDetail=()=>{!v&&d&&g(performance.now())})}function b(){!v&&d&&(v=requestAnimationFrame(g))}function L(){let R=o.clientWidth;R&&(ni(t,R,R*.75,1.45,1520*1140),b())}function w(R=y){A=null,m=R,i.classList.remove("turning"),h.title="Ruota di 360\xB0",h.setAttribute("aria-label","Ruota entrambe le lattine di 360\xB0")}function C(){A&&w(),b()}al(a,i,l),new ResizeObserver(L).observe(o),new IntersectionObserver(([R])=>{d=R.isIntersecting,d?L():A&&w(0)}).observe(i),c.addEventListener("click",R=>{let P=R.target.closest("button");if(P){if(P!==h)A&&w(),m+=Number(P.dataset.turn)*Math.PI/6;else if(A)w();else{let D=y%x;w(),A={start:performance.now(),duration:3800,from:D},i.classList.add("turning"),h.title="Sospendi la rotazione",h.setAttribute("aria-label","Sospendi la rotazione")}b()}}),u.addEventListener("click",()=>{y=Math.atan2(Math.sin(y),Math.cos(y)),w(0),h.focus({preventScroll:!0}),b()}),l.addEventListener("input",C),a.addEventListener("pointerdown",R=>{!R.isPrimary||R.button!==0||!o.requestDetail||(C(),!(R.target.closest("input,button")||a.classList.contains("zoom-mode"))&&(a.setPointerCapture(R.pointerId),a.classList.add("rotating"),M={id:R.pointerId,x:R.clientX,from:y}))}),a.addEventListener("pointermove",R=>{M?.id===R.pointerId&&(y=m=M.from+(R.clientX-M.x)*x/a.clientWidth,b())}),a.addEventListener("lostpointercapture",R=>{M?.id===R.pointerId&&(M=null,a.classList.remove("rotating"))}),n.addEventListener("change",()=>{w(0),b()}),o.addEventListener("webglcontextlost",R=>{R.preventDefault(),i.classList.remove("rendered"),u.hidden=!0,o.requestDetail=null,d=!1,w(0)}),o.addEventListener("webglcontextrestored",()=>{d=!0,L()}),w()}var Tv=new Di(-1,1,1,-1,0,1),th=class extends we{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}},Ev=new th,ll=class{constructor(t){this._mesh=new sn(Ev,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Tv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Cv=`
varying vec3 P,N,V;
varying vec2 tex;
void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.);
  P=position;
  N=normalMatrix*normal;
  V=-mv.xyz;
  tex=uv;
  gl_Position=projectionMatrix*mv;
}`,Rv=`
varying vec3 P,N,V;
varying vec2 tex;
uniform sampler2D stamp;
uniform float kind,part;
uniform vec2 lamp,frame;
float beam(float d,float w){return exp(-d*d/(w*w));}
float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z)-.5;
}
float grain(vec2 p){
  vec2 i=floor(p),u=fract(p);
  u=u*u*(3.-2.*u);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}
// A warm base, champagne midtones and the white reflection of the diffuser.
vec3 gold(float f){
  vec3 c=mix(vec3(.092,.048,.019),vec3(.86,.64,.331),clamp(f,0.,1.));
  return mix(c,vec3(1.,.992,.921),smoothstep(.77,1.73,f));
}
void main(){
  vec3 n=normalize(N),v=normalize(V);
  vec3 r=reflect(-v,n);
  vec2 uv=gl_FragCoord.xy/frame-.5;
  float x=uv.x+.24*uv.y;
  float travel=lamp.x-.5;
  float light=beam(x-travel,.158)*beam(uv.y-lamp.y+.5,.59);
  float tooth=hash(floor((P.xy+P.zz*vec2(.55,.88))*1160.));
  vec3 col;
  float alpha=1.;
  if(kind==6.){
    float d=length(P.xz);
    float aa=max(.0004,fwidth(d));
    float line=1.-smoothstep(-.5*aa,.5*aa,min(abs(d-1.315)-.0065,abs(d-1.276)-.0037));
    float grainy=grain(P.xz*356.)+.48*grain(P.xz*926.);
    float reflection=.102*beam(x+.47,.37)+.067*beam(x-.41,.27)+.148*light;
    col=vec3(.044,.041,.045)+vec3(.93,.934,1.)*reflection;
    col+=(.046*grainy+.027*tooth)*(.5+2.*reflection);
    col*=1.-.55*smoothstep(1.335,1.374,d);
    col=mix(col,gold(.91+.72*light+.44*beam(x+.35,.095)+.11*tooth),line);
  }else if(kind>=4.){
    vec4 print=texture2D(stamp,tex);
    alpha=print.a;
    if(kind!=7. && part!=0.){
      float luminance=dot(print.rgb,vec3(.2126,.7152,.0722));
      alpha*=part>0. ? 1.-smoothstep(.72,.975,luminance) : smoothstep(.08,.38,luminance);
    }
    float edge=clamp(dFdy(alpha)-.6*dFdx(alpha),-1.,1.);
    float foil=.8+.42*beam(x+.4,.17)+.29*beam(x-.34,.24)+.84*light;
    foil+=.22*grain(tex*vec2(512.,220.))+.14*tooth-.58*edge;
    col=kind==4.?gold(foil):(kind==7.?print.rgb:vec3(1.))*(.92+.105*light);
  }else{
    // Follow the circumference, including the slight curve visible at the
    // top and bottom of the brushed section. Filter sub-pixel machining marks.
    float arc=atan(P.x,P.z);
    float pix=fwidth(P.y);
    float wall=part==1.?smoothstep(.131,.181,P.y)*(1.-smoothstep(.44,.505,P.y)):0.;
    vec2 p=vec2(arc,P.y);
    float striae=.113*grain(p*vec2(8.,278.))+.25*grain(p*vec2(15.,684.))*(1.-smoothstep(.001,.003,pix))
      +.25*grain(p*vec2(34.,1220.))*(1.-smoothstep(.0006,.0015,pix));
    float brush=striae*(.14+.86*wall)+tooth*(.035+.053*wall);
    // Large luminous panels and narrow flags reflected by the rolled lip.
    float h=r.y+.14*r.x;
    float bands=.94*beam(h-.77,.28)+.67*beam(h+.62,.17)+.54*beam(h-.12,.13)
      +.56*beam(h-.98,.072)+.49*beam(h+.955,.068);
    float az=r.x+.25*r.y;
    float studio=.18+bands+.48*beam(az+.63,.24)-.33*beam(az-.17,.13)
      +.46*beam(az-.63,.078)+.31*beam(az+.14,.26);
    float satin=.48+.60*beam(x+.39,.218)+.27*beam(x-.39,.12)-.17*beam(x+.02,.23);
    float spot=beam(az-1.2*travel,.34)*(.75+.25*lamp.y);
    float surface=mix(studio+.56*spot,satin+.74*light+.39*spot,wall);
    if(part==1.)surface*=.54+.46*smoothstep(.03,.25,P.y)-.34*smoothstep(.4,.55,P.y);
    col=gold(surface+brush);
    col*=1.+brush*.4;
  }
  gl_FragColor=vec4(col,alpha);
}`;function Pv(i,t){return new ll(new De({uniforms:{film:{value:i.texture},depth:{value:i.depthTexture},near:{value:t.near},far:{value:t.far},focus:{value:0},aperture:{value:0}},vertexShader:`
      varying vec2 coord;
      void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      varying vec2 coord;
      uniform sampler2D film,depth;
      uniform float near,far,focus,aperture;
      void main(){
        float z=texture2D(depth,coord).x;
        float distance=near*far/(far-z*(far-near));
        float blur=abs(1.-focus/distance)*aperture;
        float lod=log2(clamp(blur,1.,10.));
        vec3 col=textureLod(film,coord,lod).rgb;
        col*=1.-.42*dot(coord-.5,coord-.5);
        gl_FragColor=vec4(col,1.);
      }`}))}function Tf(i,t,e,n){let s=new xn,r=new Ie(20,1.2,.1,12),o=si(e),a=ri(o,!1),{aspect:l}=pn();a.resize(1,l),a.lid.position.y=qe*l,a.glow.visible=a.shade.visible=!1,s.add(a.body);let c=ii(o);c.add(a.print,!0);let h={value:new _t},u={value:new _t};a.body.traverse(z=>{if(!(!z.isMesh||!z.material.uniforms)){if(z.geometry.type==="LatheGeometry"){let X=z.geometry;z.geometry=new Mn(X.parameters.points,512),X.dispose()}Object.assign(z.material.uniforms,{frame:h,lamp:u}),z.material.vertexShader=Cv,z.material.fragmentShader=Rv}});let f=matchMedia("(hover: none), (pointer: coarse)"),p=new Ke(1,1,{depthTexture:new vn(1,1),generateMipmaps:!0,minFilter:xi,samples:f.matches||is?0:2}),x=Pv(p,r),y=x.material.uniforms,m=t.domElement,d=t.getContext();t.setClearColor(1446932,1),t.debug.onShaderError=()=>{throw Error("Macro shader unavailable")};let v=[[-.036,(qe+.248)*l,0,.87,-.22,3.54,1.74,14],[.76,(qe+.24)*l,1.08,.75,.17,2.77,1.19,24],[0,.328*l,1.457,.17,-.265,2.38,.71,86]],A=a.print.children.find(z=>z.material===o.foil),M=new V,S=new V;function _(z){let[X,Q,et,H,J,at,Z,j]=v[z],tt=z===0&&window.TinPrint?.selected;tt?A.getWorldPosition(M):M.set(X,Q,et),r.position.set(0,Math.sin(H)*at,Math.cos(H)*at).add(M),r.lookAt(M),r.rotateZ(J);let Et=Z;if(tt){r.updateMatrixWorld();for(let ut of[-.5,.5])for(let bt of[-.5,.5]){S.set(ut,bt,0).applyMatrix4(A.matrixWorld).applyMatrix4(r.matrixWorldInverse);let mt=Math.max(Math.abs(S.x),Math.abs(S.y)*r.aspect);Et=Math.max(Et,2.18*mt*at/-S.z)}}r.fov=360/Math.PI*Math.atan(Et/(r.aspect*2*at)),r.updateProjectionMatrix(),o.foil.visible=z===0,y.focus.value=at,y.aperture.value=j*p.width/800}function g({index:z,ctx:X,point:Q}){let{canvas:et}=X,{width:H,height:J}=p;(et.width!==H||et.height!==J)&&(et.width=H,et.height=J),_(z),u.value.copy(Q),t.setRenderTarget(p),t.render(s,r),t.setRenderTarget(null),x.render(t),X.drawImage(m,0,0),et.parentElement.classList.add("lit")}let b=0,L=0,w=!1,C=()=>{!w&&!b&&(b=requestAnimationFrame(D))},R=Array.from(i.querySelectorAll(".craft-view"),(z,X)=>{let Q=z.querySelector("canvas").getContext("2d",{alpha:!1}),et=new _t([.4,.56,.63][X],.58),H=et.clone();z.addEventListener("pointermove",at=>{if(n.matches||at.pointerType==="touch")return;let Z=z.getBoundingClientRect();H.set((at.clientX-Z.left)/Z.width,1-(at.clientY-Z.top)/Z.height),C()});function J(){H.copy(et),C()}return z.addEventListener("pointerleave",J),z.addEventListener("pointercancel",J),{view:z,ctx:Q,index:X,rest:et,target:H,point:et.clone(),visible:!1,dirty:!0}}).filter(z=>z.ctx);if(!R.length)return;function P(){w=!0,cancelAnimationFrame(b),b=0;for(let{view:z}of R)z.classList.remove("lit")}function D(z){if(b=0,f.matches&&z-L<31){C();return}if(R.some(X=>X.visible))try{F(z)}catch(X){P(),console.warn("Macro views unavailable",X)}}function F(z){let X=Math.min(48,z-L);L=z;let Q=R.find(J=>J.visible&&J.view.clientWidth);if(!Q)return;let{clientWidth:et,clientHeight:H}=Q.view;if(!(!et||!H)){if(ni(t,et,H,1.5,11e5),t.getDrawingBufferSize(h.value),r.aspect=h.value.x/h.value.y,p.width!==h.value.x||p.height!==h.value.y){if(p.setSize(h.value.x,h.value.y),t.setRenderTarget(p),d.checkFramebufferStatus(d.FRAMEBUFFER)!==d.FRAMEBUFFER_COMPLETE)throw Error("Unsupported render target");t.setRenderTarget(null)}for(let J of R){if(!J.visible)continue;let{point:at,target:Z,rest:j}=J;if(n.matches)Z.copy(j);else if(f.matches){let{top:tt,height:Et}=J.view.getBoundingClientRect(),ut=Math.max(0,Math.min(1,(innerHeight-tt)/(innerHeight+Et)));Z.set(.05+.9*ut,.32+.43*ut)}at.equals(Z)&&!J.dirty||(J.dirty||n.matches||at.distanceTo(Z)<.002?at.copy(Z):(at.lerp(Z,1-Math.exp(-X/100)),C()),g(J),J.dirty=!1)}}}let U=new IntersectionObserver(z=>{for(let X of z){let Q=R.find(et=>et.view===X.target);Q.visible=X.isIntersecting,Q.visible&&(Q.dirty=!0,C())}},{rootMargin:"80px"});function N(){for(let z of R)z.dirty=!0;C()}let k=new ResizeObserver(N);for(let{view:z}of R)U.observe(z),k.observe(z);function B(){c.apply(),N()}window.addEventListener("tc-print",B),B(),window.addEventListener("scroll",()=>{f.matches&&!n.matches&&R.some(z=>z.visible)&&C()},{passive:!0}),n.addEventListener("change",N),m.addEventListener("webglcontextlost",z=>{z.preventDefault(),P()}),m.addEventListener("webglcontextrestored",()=>{w=!1,N()})}function Ef(i){let t=i.querySelector("[data-expand]"),e=i.parentElement.querySelector(".design-full");function n(s){t.title=s,t.setAttribute("aria-label",s)}i.querySelector("canvas").addEventListener("contextmenu",s=>{s.preventDefault(),i.querySelector("[data-work=export]").click()}),t.onclick=()=>{if(e.open)return e.close();e.append(i),e.showModal(),n("Esci da schermo intero"),t.focus({preventScroll:!0})},e.addEventListener("close",()=>{e.before(i),n("Schermo intero"),t.focus({preventScroll:!0})})}var Iv=new Float64Array(1),xb=new Int32Array(Iv.buffer);function Cf(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,o;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)o=s.array;else{o=new Float64Array(r*3);for(let S=0;S<r;S++)o[3*S+0]=s.getX(S),o[3*S+1]=s.getY(S),o[3*S+2]=s.getZ(S)}let a=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let S=0;S<c;S++){let _=9*S,g=o[_+0],b=o[_+1],L=o[_+2],w=o[_+3],C=o[_+4],R=o[_+5],P=o[_+6],D=o[_+7],F=o[_+8],U=P-w,N=D-C,k=F-R,B=g-w,z=b-C,X=L-R,Q=N*X-k*z,et=k*B-U*X,H=U*z-N*B,J=1/(Math.sqrt(Q*Q+et*et+H*H)||1);h[3*S+0]=Q*J,h[3*S+1]=et*J,h[3*S+2]=H*J}let u=new Int32Array(r),f=new Float64Array(r*3),p=1;for(;p<r*2;)p<<=1;let x=p-1,y=new Int32Array(p),m=0;for(let S=0;S<r;S++){let _=3*S,g=Math.trunc(o[_+0]*l),b=Math.trunc(o[_+1]*l),L=Math.trunc(o[_+2]*l),w=(Math.imul(g,73856093)^Math.imul(b,19349663)^Math.imul(L,83492791))&x;for(;;){let C=y[w];if(C===0){let P=3*m;f[P+0]=g,f[P+1]=b,f[P+2]=L,y[w]=m+1,u[S]=m++;break}let R=3*(C-1);if(f[R+0]===g&&f[R+1]===b&&f[R+2]===L){u[S]=C-1;break}w=w+1&x}}let d=new Int32Array(m+1);for(let S=0;S<r;S++)d[u[S]+1]++;for(let S=0;S<m;S++)d[S+1]+=d[S];let v=new Int32Array(r),A=d.slice(0,m);for(let S=0;S<c;S++){let _=3*S;v[A[u[_+0]]++]=S,v[A[u[_+1]]++]=S,v[A[u[_+2]]++]=S}let M=new Float32Array(r*3);for(let S=0;S<c;S++){let _=3*S,g=h[_+0],b=h[_+1],L=h[_+2];for(let w=0;w<3;w++){let C=_+w,R=u[C],P=0,D=0,F=0;for(let N=d[R],k=d[R+1];N<k;N++){let B=3*v[N],z=h[B+0],X=h[B+1],Q=h[B+2];g*z+b*X+L*Q>a&&(P+=z,D+=X,F+=Q)}let U=1/(Math.sqrt(P*P+D*D+F*F)||1);M[3*C+0]=P*U,M[3*C+1]=D*U,M[3*C+2]=F*U}}return n.setAttribute("normal",new Ge(M,3,!1)),n}function Rf(i){let t=new hn;return t.moveTo(-.298,1.14),t.lineTo(.298,1.14),t.bezierCurveTo(.476,1.14,.585,.995,.585,.81),t.bezierCurveTo(.585,.523,.171,.538,.171,.115),i?(t.lineTo(.171,i),t.lineTo(-.171,i)):(t.lineTo(.171,-1.033),t.quadraticCurveTo(.171,-1.075,.135,-1.075),t.lineTo(-.135,-1.075),t.quadraticCurveTo(-.171,-1.075,-.171,-1.033)),t.lineTo(-.171,.115),t.bezierCurveTo(-.171,.538,-.585,.523,-.585,.81),t.bezierCurveTo(-.585,.995,-.476,1.14,-.298,1.14),t}var Lv=`
varying vec3 P,N,V;
varying float face;
void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.);
  P=position;
  N=normalMatrix*normal;
  V=-mv.xyz;
  face=abs(normal.z);
  gl_Position=projectionMatrix*mv;
}`,Dv=`
varying vec3 P,N,V;
varying float face;
float beam(float x,float s){
  return exp(-x*x/(s*s));
}
float hash(vec2 p){
  vec3 t=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  t+=dot(t,t.yzx+33.33);
  return fract((t.x+t.y)*t.z)-.5;
}
float brushing(vec2 p){
  vec2 a=floor(p),b=fract(p);
  b=b*b*(3.-2.*b);
  return mix(mix(hash(a),hash(a+vec2(1.,0.)),b.x),
    mix(hash(a+vec2(0.,1.)),hash(a+vec2(1.,1.)),b.x),b.y);
}
void main(){
  vec3 v=normalize(V),n=normalize(N),r=reflect(-v,n);
  float h=P.y;
  // Elongated grooves in the sheet catch the light across the width of the key.
  float footprint=fwidth(h);
  float brush=brushing(P.xy*vec2(6.,312.))*(1.-smoothstep(.003,.01,footprint))
    +.62*brushing(P.xy*vec2(9.,104.))*(1.-smoothstep(.009,.028,footprint));
  float flecks=hash(floor(P.xy*640.));
  float streak=.85*P.x+.35*h+2.6*r.x+.32*r.z;
  float satin=.57+.48*beam(streak+.28,.62)+.19*beam(streak-.68,.26)
    +.46*beam(h+.95-.2*r.x,.067)-.16*beam(h+.71,.21)
    +.095*beam(h-.69-.18*r.z,.24)-.14*beam(h-1.11,.25);
  float edge=.13+.28*beam(r.y-.28,.47)+.47*beam(r.y+.62,.25)
    +1.02*beam(r.y-.85,.11)+1.08*beam(r.x+.56,.12)
    +1.16*beam(r.y+.022,.15)+.81*beam(r.x-.82,.065);
  edge=(edge*.39+.86*beam(r.x+.887,.04))*(1.+1.72*smoothstep(.05,.81,face));
  float light=mix(edge,satin,smoothstep(.93,.998,face))+.47*beam(face-.88,.045);
  light*=1.+.112*brush+.022*flecks;
  vec3 gold=pow(vec3(1.,.823,.514),vec3(1.48-.48*min(1.,light)));
  vec3 color=mix(gold*min(.995,light),vec3(1.,.985,.935),smoothstep(.87,1.56,light));
  gl_FragColor=vec4(clamp(color,0.,1.),1.);
}`;function Pf(i,t){let e=i.group(t),n=new De({vertexShader:Lv,fragmentShader:Dv}),s={bevelThickness:.013,bevelSize:.013,bevelSegments:5,curveSegments:18},r=Rf(),o=new _n;o.absarc(.26,.873,.158,-Math.PI/2,Math.PI/2),o.absarc(-.26,.873,.158,Math.PI/2,3*Math.PI/2),o.closePath(),r.holes.push(o);let a=new Tn(r,{...s,depth:.064}),l=new hn;l.moveTo(-.975,0),l.lineTo(-1.033,0),l.bezierCurveTo(-1.15,0,-1.151,.14,-1.045,.14),l.lineTo(-1.017,.14),l.lineTo(-1.017,.101),l.bezierCurveTo(-1.076,.101,-1.08,.064,-1.034,.064),l.lineTo(-.975,.064),l.closePath();let c=new Tn(l,{...s,depth:.342});c.rotateX(Math.PI/2).rotateZ(Math.PI/2).translate(-.171,0,0);for(let u of[a,c]){let f=u.attributes.normal,p=Cf(u);for(let x=0;x<f.count;x++)Math.abs(f.getZ(x))>.9999&&p.attributes.normal.setXYZ(x,0,0,Math.sign(f.getZ(x)));i.mesh(e,p,n,0,.013,0).rotation.x=-Math.PI/2}e.name="gift-key";let h=Math.min(...l.getPoints(s.curveSegments).map(u=>u.x));return{tool:e,contour:Rf(h).getPoints(s.curveSegments).slice(0,-1),bevel:s.bevelSize}}var Cn=Uint8Array,Ws=Uint16Array,Nv=Int32Array,If=new Cn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Lf=new Cn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Uv=new Cn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Df=function(i,t){for(var e=new Ws(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Nv(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Nf=Df(If,2),Uf=Nf.b,Fv=Nf.r;Uf[28]=258,Fv[258]=28;var Ff=Df(Lf,0),Ov=Ff.b,bb=Ff.r,ih=new Ws(32768);for(_e=0;_e<32768;++_e)yi=(_e&43690)>>1|(_e&21845)<<1,yi=(yi&52428)>>2|(yi&13107)<<2,yi=(yi&61680)>>4|(yi&3855)<<4,ih[_e]=((yi&65280)>>8|(yi&255)<<8)>>1;var yi,_e,Hr=(function(i,t,e){for(var n=i.length,s=0,r=new Ws(t);s<n;++s)i[s]&&++r[i[s]-1];var o=new Ws(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Ws(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],u=o[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[ih[u]>>l]=c}else for(a=new Ws(n),s=0;s<n;++s)i[s]&&(a[s]=ih[o[i[s]-1]++]>>15-i[s]);return a}),Wr=new Cn(288);for(_e=0;_e<144;++_e)Wr[_e]=8;var _e;for(_e=144;_e<256;++_e)Wr[_e]=9;var _e;for(_e=256;_e<280;++_e)Wr[_e]=7;var _e;for(_e=280;_e<288;++_e)Wr[_e]=8;var _e,Of=new Cn(32);for(_e=0;_e<32;++_e)Of[_e]=5;var _e;var Bv=Hr(Wr,9,1);var zv=Hr(Of,5,1),eh=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},zn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},nh=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},kv=function(i){return(i+7)/8|0},Gv=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Cn(i.subarray(t,e))};var Vv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],kn=function(i,t,e){var n=new Error(t||Vv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,kn),!e)throw n;return n},Hv=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new Cn(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new Cn(s*3));var c=function(ut){var bt=e.length;if(ut>bt){var mt=new Cn(Math.max(bt*2,ut));mt.set(e),e=mt}},h=t.f||0,u=t.p||0,f=t.b||0,p=t.l,x=t.d,y=t.m,m=t.n,d=s*8;do{if(!p){h=zn(i,u,1);var v=zn(i,u+1,3);if(u+=3,v)if(v==1)p=Bv,x=zv,y=9,m=5;else if(v==2){var _=zn(i,u,31)+257,g=zn(i,u+10,15)+4,b=_+zn(i,u+5,31)+1;u+=14;for(var L=new Cn(b),w=new Cn(19),C=0;C<g;++C)w[Uv[C]]=zn(i,u+C*3,7);u+=g*3;for(var R=eh(w),P=(1<<R)-1,D=Hr(w,R,1),C=0;C<b;){var F=D[zn(i,u,P)];u+=F&15;var A=F>>4;if(A<16)L[C++]=A;else{var U=0,N=0;for(A==16?(N=3+zn(i,u,3),u+=2,U=L[C-1]):A==17?(N=3+zn(i,u,7),u+=3):A==18&&(N=11+zn(i,u,127),u+=7);N--;)L[C++]=U}}var k=L.subarray(0,_),B=L.subarray(_);y=eh(k),m=eh(B),p=Hr(k,y,1),x=Hr(B,m,1)}else kn(1);else{var A=kv(u)+4,M=i[A-4]|i[A-3]<<8,S=A+M;if(S>s){l&&kn(0);break}a&&c(f+M),e.set(i.subarray(A,S),f),t.b=f+=M,t.p=u=S*8,t.f=h;continue}if(u>d){l&&kn(0);break}}a&&c(f+131072);for(var z=(1<<y)-1,X=(1<<m)-1,Q=u;;Q=u){var U=p[nh(i,u)&z],et=U>>4;if(u+=U&15,u>d){l&&kn(0);break}if(U||kn(2),et<256)e[f++]=et;else if(et==256){Q=u,p=null;break}else{var H=et-254;if(et>264){var C=et-257,J=If[C];H=zn(i,u,(1<<J)-1)+Uf[C],u+=J}var at=x[nh(i,u)&X],Z=at>>4;at||kn(3),u+=at&15;var B=Ov[Z];if(Z>3){var J=Lf[Z];B+=nh(i,u)&(1<<J)-1,u+=J}if(u>d){l&&kn(0);break}a&&c(f+131072);var j=f+H;if(f<B){var tt=r-B,Et=Math.min(B,j);for(tt+f<0&&kn(3);f<Et;++f)e[f]=n[tt+f]}for(;f<j;++f)e[f]=e[f-B]}}t.l=p,t.p=Q,t.b=f,t.f=h,p&&(h=1,t.m=y,t.d=x,t.n=m)}while(!h);return f!=e.length&&o?Gv(e,0,f):e.subarray(0,f)};var Wv=new Cn(0);var Xv=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&kn(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&kn(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function cl(i,t){return Hv(i.subarray(Xv(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var qv=typeof TextDecoder<"u"&&new TextDecoder,Yv=0;try{qv.decode(Wv,{stream:!0}),Yv=1}catch{}function Zv(){return JSON.parse('{"key":"pearl-spoon","photo":{"position":[2.413571834564209,-4.758093357086182,4.574878215789795],"lens":76.0,"shift":[-0.036208443343639374,-0.024429213255643845]},"center":[-0.052629999816417694,-0.0048699998296797276,0.005979999899864197],"direction":[4,-8,7.5],"span":3.85873,"groups":[["Mother of pearl",2962,17760,0]],"bounds":[-0.5463,-1.3652,0.2207,-0.4996,-1.3895,0.2216,-0.5451,-1.3656,0.2233,-0.5427,-1.3665,0.2249,-0.5392,-1.3679,0.2259,-0.5318,-1.3707,0.2266,-0.5345,-1.3697,0.2265,-0.4972,-1.3903,0.2247,-0.5074,-1.3852,0.2263,-0.4985,-1.3886,0.2266,-0.4335,-1.4084,0.2266,-0.4308,-1.4095,0.2265,-0.4242,-1.412,0.2254,-0.4261,-1.4113,0.2259,-0.4213,-1.4132,0.2242,-0.4189,-1.4141,0.219,-0.4261,-1.4113,0.2088,-0.4366,-1.4073,0.2039,-0.4905,-1.3866,0.1975,-0.4985,-1.3886,0.2081,-0.5411,-1.3672,0.21,-0.5818,-1.3394,0.2183,-0.5808,-1.3398,0.2223,-0.6171,-1.3034,0.2213,-0.6181,-1.303,0.2193,-0.5796,-1.3403,0.2236,-0.578,-1.3409,0.2245,-0.613,-1.3049,0.2233,-0.6154,-1.304,0.2226,-0.5758,-1.3417,0.2251,-0.5732,-1.3427,0.2255,-0.384,-1.4154,0.2255,-0.3814,-1.4164,0.2251,-0.3793,-1.4172,0.2245,-0.3292,-1.4139,0.2233,-0.3776,-1.4178,0.2236,-0.3764,-1.4183,0.2223,-0.3251,-1.4154,0.2213,-0.3268,-1.4148,0.2226,-0.3754,-1.4187,0.2183,-0.3237,-1.416,0.2168,-0.324,-1.4158,0.2193,-0.3251,-1.4154,0.211,-0.3776,-1.4178,0.2115,-0.3292,-1.4139,0.2052,-0.3871,-1.4142,0.2031,-0.3807,-1.3941,0.1754,-0.4224,-1.3781,0.1641,-0.4711,-1.3594,0.1602,-0.5317,-1.3361,0.1665,-0.5532,-1.3504,0.1946,-0.6062,-1.3075,0.1991,-0.6171,-1.3034,0.211,-0.6505,-1.2549,0.2141,-0.6488,-1.2556,0.2187,-0.6744,-1.1978,0.2151,-0.676,-1.1972,0.2134,-0.6766,-1.197,0.2107,-0.6466,-1.2564,0.2197,-0.2717,-1.4003,0.2197,-0.2695,-1.4012,0.2187,-0.2118,-1.3754,0.2151,-0.2682,-1.4017,0.2168,-0.2678,-1.4018,0.2141,-0.2682,-1.4017,0.2108,-0.2183,-1.3729,0.1938,-0.3117,-1.385,0.1716,-0.2531,-1.3595,0.1631,-0.5765,-1.2833,0.1561,-0.6066,-1.2718,0.1716,-0.6435,-1.2576,0.1998,-0.6488,-1.2556,0.2073,-0.6717,-1.1988,0.1986,-0.676,-1.1972,0.2071,-0.6947,-1.1313,0.2101,-0.6954,-1.1311,0.2073,-0.6929,-1.132,0.2115,-0.7007,-1.061,0.2076,-0.7028,-1.0602,0.2064,-0.7035,-1.0599,0.2037,-0.1541,-1.3388,0.2115,-0.1007,-1.2913,0.2076,-0.1522,-1.3396,0.2101,-0.1516,-1.3398,0.2073,-0.0979,-1.2923,0.2037,-0.0986,-1.2921,0.2064,-0.1522,-1.3396,0.2034,-0.1007,-1.2913,0.1945,-0.0986,-1.2921,0.1996,-0.1572,-1.3376,0.1937,-0.1916,-1.3244,0.1581,-0.1321,-1.2792,0.1569,-0.2338,-1.2402,0.0813,-0.3117,-1.2784,0.0869,-0.2541,-1.2324,0.071,-0.3594,-1.26,0.0739,-0.39,-1.2483,0.0697,-0.4235,-1.2354,0.068,-0.4875,-1.2108,0.0739,-0.5133,-1.201,0.0798,-0.5353,-1.1925,0.0869,-0.5473,-1.1198,0.071,-0.6448,-1.1505,0.1493,-0.6589,-1.077,0.147,-0.6897,-1.1332,0.1937,-0.7007,-1.061,0.1945,-0.6947,-1.1313,0.2034,-0.7028,-1.0602,0.1996,-0.6966,-0.9862,0.2021,-0.6973,-0.9859,0.1993,-0.6943,-0.9871,0.2031,-0.6746,-0.9103,0.1967,-0.6753,-0.91,0.1938,-0.056,-1.2321,0.2031,-0.0216,-1.161,0.1977,-0.0538,-1.233,0.2021,-0.053,-1.2333,0.1993,-0.0186,-1.1621,0.1938,-0.0193,-1.1618,0.1967,-0.0538,-1.233,0.1951,-0.056,-1.2321,0.1897,-0.0216,-1.161,0.1839,-0.0193,-1.1618,0.1895,-0.0894,-1.2193,0.1483,-0.0557,-1.1479,0.1407,-0.1975,-1.1778,0.0637,-0.1659,-1.1056,0.0523,-0.1456,-1.1134,0.065,-0.2993,-1.1387,0.0236,-0.2696,-1.0658,0.0104,-0.2385,-1.0777,0.0188,-0.3355,-1.1248,0.0178,-0.3752,-1.1096,0.0155,-0.4148,-1.0944,0.0178,-0.4511,-1.0805,0.0236,-0.4243,-1.0064,0.0104,-0.4554,-0.9944,0.0188,-0.5312,-1.0497,0.0521,-0.5528,-1.0414,0.0637,-0.528,-0.9666,0.0523,-0.6609,-0.9999,0.1483,-0.6706,-0.9962,0.1585,-0.6943,-0.9871,0.1897,-0.6723,-0.9112,0.1839,-0.6966,-0.9862,0.1951,-0.6746,-0.9103,0.1895,-0.2104,-0.9972,0.0164,-0.3164,-0.9565,0.0,0.5188,1.1024,0.0079,0.4406,1.1324,0.0079,0.3763,1.3285,0.0715,0.3748,1.329,0.0584,0.3782,1.3277,0.0769,0.3841,1.3254,0.0858,0.6754,1.2137,0.0972,0.6899,1.2081,0.0858,0.6978,1.2051,0.0715,0.6959,1.2058,0.0769,0.6993,1.2045,0.0584,0.6978,1.2051,0.0456,0.6959,1.2058,0.0405,0.6858,1.2097,0.0292,0.6899,1.2081,0.0326,0.6809,1.2115,0.0262,0.6498,1.1525,0.0185,0.662,1.2188,0.0189,0.5528,1.1897,0.0084,0.5339,1.197,0.0083,0.4927,1.2128,0.0083,0.4738,1.2201,0.0084,0.412,1.3147,0.0189,0.3768,1.2573,0.0185,0.3595,1.2639,0.0266,0.3931,1.322,0.0262,0.3518,1.2669,0.0336,0.3841,1.3254,0.0326,0.3763,1.3285,0.0456,0.3782,1.3277,0.0405,0.4073,1.3715,0.0615,0.4087,1.3709,0.0742,0.4442,1.399,0.0758,0.4431,1.3994,0.0641,0.4128,1.3694,0.0839,0.4477,1.3976,0.0847,0.4457,1.3984,0.0806,0.4196,1.3667,0.0919,0.4536,1.3954,0.0921,0.4504,1.3966,0.0885,0.4291,1.3631,0.099,0.4573,1.3939,0.0954,0.472,1.3883,0.1042,0.4561,1.3527,0.1105,0.4646,1.3495,0.1128,0.4997,1.3777,0.1128,0.4919,1.3807,0.111,0.5174,1.3709,0.1158,0.5082,1.3744,0.1144,0.5396,1.3624,0.1177,0.5693,1.3509,0.1184,0.5991,1.3395,0.1177,0.6213,1.331,0.1158,0.639,1.3242,0.1128,0.6305,1.3275,0.1144,0.6547,1.2765,0.1105,0.6468,1.3212,0.111,0.6666,1.3136,0.1042,0.6817,1.2661,0.099,0.6721,1.3115,0.1014,0.6912,1.2625,0.0919,0.6851,1.3065,0.0921,0.6813,1.3079,0.0954,0.698,1.2599,0.0839,0.6909,1.3043,0.0847,0.6883,1.3053,0.0885,0.7021,1.2583,0.0742,0.693,1.3035,0.0806,0.7035,1.2578,0.0615,0.6956,1.3025,0.0641,0.7021,1.2583,0.049,0.6944,1.3029,0.0525,0.7004,1.259,0.0441,0.698,1.2599,0.04,0.6909,1.3043,0.0441,0.693,1.3035,0.048,0.6949,1.2611,0.0363,0.6851,1.3065,0.0377,0.6868,1.2642,0.0301,0.6666,1.3136,0.0281,0.6721,1.3115,0.0301,0.6624,1.2735,0.021,0.639,1.3242,0.0224,0.6468,1.3212,0.0235,0.6213,1.331,0.0208,0.4997,1.3777,0.0224,0.4561,1.3527,0.0194,0.4919,1.3807,0.0235,0.4484,1.3557,0.021,0.4291,1.3631,0.0274,0.4666,1.3904,0.0301,0.424,1.3651,0.0301,0.4536,1.3954,0.0377,0.4159,1.3682,0.0363,0.4128,1.3694,0.04,0.4477,1.3976,0.0441,0.4087,1.3709,0.049,0.4442,1.399,0.0525,0.4457,1.3984,0.048,0.4802,1.4141,0.0654,0.5152,1.4187,0.0662,0.4838,1.4127,0.0829,0.4884,1.4109,0.0891,0.5193,1.4171,0.0821,0.4986,1.407,0.0968,0.5282,1.4137,0.0901,0.5076,1.4035,0.1011,0.5127,1.4016,0.1029,0.5184,1.3994,0.1046,0.5384,1.3917,0.1084,0.5512,1.4048,0.0976,0.5912,1.3715,0.1103,0.5936,1.3886,0.0996,0.6197,1.3605,0.1084,0.6396,1.3529,0.1046,0.6279,1.3754,0.0957,0.6504,1.3487,0.1011,0.6552,1.3469,0.099,0.6355,1.3725,0.0932,0.6633,1.3438,0.0944,0.6446,1.369,0.0883,0.6696,1.3413,0.0891,0.6523,1.3661,0.0797,0.6758,1.339,0.0794,0.6779,1.3382,0.0654,0.6548,1.3651,0.0662,0.6758,1.339,0.0517,0.6523,1.3661,0.0529,0.6721,1.3404,0.0454,0.6633,1.3438,0.0381,0.647,1.3681,0.0464,0.6595,1.3452,0.0361,0.6388,1.3712,0.0415,0.6453,1.3507,0.0313,0.6335,1.3552,0.029,0.6279,1.3754,0.0379,0.5912,1.3715,0.0264,0.5936,1.3886,0.0347,0.5464,1.3887,0.0269,0.5563,1.4029,0.0357,0.5466,1.4066,0.037,0.5184,1.3994,0.03,0.5028,1.4054,0.0343,0.4947,1.4085,0.0381,0.5255,1.4147,0.0446,0.4884,1.4109,0.0427,0.5193,1.4171,0.0505,0.4822,1.4133,0.0517,0.5626,1.4134,0.0675,0.5509,1.4145,0.0823,0.5589,1.4114,0.0864,0.5985,1.3962,0.0896,0.6004,1.3989,0.0822,0.6255,1.3858,0.0823,0.632,1.3834,0.067,0.6255,1.3858,0.0518,0.6004,1.3989,0.0529,0.5985,1.3962,0.0446,0.5589,1.4114,0.0477,0.5509,1.4145,0.0518,0.5901,1.4051,0.068],"data":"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"}')}function Jv(){let{center:i,groups:t,data:e,units:n=1e4}=Zv(),[[,s,r]]=t,o=cl(Uint8Array.from(atob(e),p=>p.charCodeAt(0))),a=new Int16Array(o.buffer,o.byteOffset,s*6),l=new Uint16Array(o.buffer,o.byteOffset+a.byteLength,r);for(let p=6;p<a.length;p++)a[p]+=a[p-6];for(let p=1;p<r;p++)l[p]+=l[p-1];let c=new we;c.setIndex(new Ge(l.slice(),1));let h=21*Math.PI/180,u=Math.cos(h),f=Math.sin(h);for(let[p,x,y]of[["position",0,n],["normal",3,127]]){let m=[];for(let d=x;d<a.length;d+=6){let v=a[d]/y+(x?0:i[0]),A=a[d+1]/y+(x?0:i[1]);m.push(u*v-f*A,a[d+2]/y,-f*v-u*A)}c.setAttribute(p,new Qt(m,3))}return c}function $v({attributes:{position:i}}){let t=Array.from({length:i.count},(n,s)=>new _t(Math.abs(i.getX(s)),-i.getZ(s)));t.sort((n,s)=>s.y-n.y);let e=[];for(let n of t){let s=e[e.length-1];s&&s.y-n.y<.001?s.x=Math.max(s.x,n.x):e.push(n)}return e[0].x=e[e.length-1].x=0,[...e,...e.slice(1,-1).reverse().map(n=>new _t(-n.x,n.y))]}var hl;function Bf(i,t){hl??(hl=Jv());let e=new De({vertexShader:`
      varying vec3 P,N,V;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        P=position;N=normalMatrix*normal;V=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec3 P,N,V;
      float grain(vec2 p){
        vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float cloud(vec2 p){
        vec2 i=floor(p),t=fract(p);
        t=t*t*(3.-2.*t);
        return mix(mix(grain(i),grain(i+vec2(1.,0.)),t.x),
          mix(grain(i+vec2(0.,1.)),grain(i+1.),t.x),t.y);
      }
      void main(){
        vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
        float soft=.5+.5*dot(n,normalize(vec3(-.5,1.,.5)));
        float strip=exp(-pow(abs(r.x+.47)*5.,2.))+.6*exp(-pow(abs(r.y-.6)*8.,2.));
        float flake=cloud(P.xz*vec2(36.,11.)+5.*cloud(P.xz*5.));
        float luster=cloud(P.xz*17.+3.*flake);
        float hue=sin(9.*flake+5.*luster+3.*r.x);
        vec3 pearl=vec3(.92,.9,.863)+vec3(.010,-.006,.015)*hue+.057*luster;
        gl_FragColor=vec4(pearl*(.49+.408*soft)+.16*strip+.09*(1.-dot(n,v)),1.);
      }`}),n=i.mesh(t,hl,e);n.name="pearl-spoon";let s=i.texture((a,l)=>{let c=a.createRadialGradient(l/2,l/2,l*.265,l/2,l/2,l/2);c.addColorStop(0,"transparent"),c.addColorStop(.24,"rgba(0,0,0,.2)"),c.addColorStop(1,"transparent"),a.fillStyle=c,a.fillRect(0,0,l,l)},128,128);i.plane(t,s,1.02,1.15,0,.705,1.11,-Math.PI/2);let r=$v(hl),o=r.map(({x:a,y:l})=>{let c=Math.max(0,Math.min(1,(-l-.27)/.6));return new _t(a*(1-.23*c),l+.36*Math.max(0,-l-1.11))});return{tool:n,contour:r,seat:o,bevel:0}}var qr=4.72,oi=3.85,Oi=-.54,sh=.908+.003,ul=.031,Xr=.052;function zf(i,t){let e=[],n=[],s=[];function a(x,y,m,d,v,A=m){let M=e.length/3;for(let S=0;S<4;S++){let _=S<2?m:A,g=(S===0||S===3?1:-1)*(qr/2-x-_),b=(S<2?1:-1)*(oi/2-x-_);for(let L=0;L<=8;L++){let w=(S+L/8)*Math.PI/2,C=Math.cos(w),R=Math.sin(w),P=e.length/3,D=M+(P-M+1)%36;e.push(g+_*C,y,b+_*R),n.push(d*C,v,d*R),M&&s.push(P-36,P,D,P-36,D,D-36)}}}function l(x){for(let y=0;y<=5;y++){let m=y*Math.PI/10;x(Math.cos(m),Math.sin(m))}}let c=.088,h=.023,u=(x,y,m,d)=>a(x,y,Xr-x,m,d,.034-x);l((x,y)=>u(.032*(1-y),.032*(1-x),y,-x)),l((x,y)=>u(.01*(1-x),i-.01*(1-y),x,y)),l((x,y)=>a(c-.01*(1-y),i-.01*(1-x),h+.01*(1-y),-y,x)),l((x,y)=>a(c+.006*(1-x),t+.006*(1-y),h-.006*(1-x),-x,y));let f=e.length/3;e.push(0,0,0,0,t,0),n.push(0,-1,0,0,1,0);for(let x=0;x<36;x++){let y=(x+1)%36;s.push(f,x,y,f+1,f-36+y,f-36+x)}let p=new we;return p.setAttribute("position",new Qt(e,3)),p.setAttribute("normal",new Qt(n,3)),p.setIndex(s),p}function Kv(){let i=qr/2-Xr,t=oi/2-Xr,e=.002,n=Xr-.0225-e,s=Xr-.0475+e,r=new hn;return r.moveTo(-i-n,-t),r.lineTo(-i-n,t),r.absarc(-i,t,n,Math.PI,Math.PI/2,!0),r.absarc(i,t,n,Math.PI/2,0,!0),r.lineTo(i+n,-t),r.lineTo(i+s,-t),r.absarc(i,t,s,0,Math.PI/2),r.absarc(-i,t,s,Math.PI/2,Math.PI),r.lineTo(-i-s,-t),r.closePath(),new Tn(r,{depth:.008,bevelSize:e,bevelThickness:e,bevelSegments:3}).rotateX(Math.PI/2).translate(0,.004,0)}function fl(i){let{group:t,plane:e,mesh:n,box:s,material:r,foil:o,shadow:a}=i,l=t(),c=t(l),h=qr,u=oi,f=t(l,0,sh,-u/2);function p(Z,j){let tt=r(0,Z);return tt.uniforms.shade.value=j,tt}let x=p([.025,.024,.031],.59),y=p([.009,.008,.01],.24),m=p([.047,.042,.049],.94),d=r(1,[1,.81,.52],null,5),v=new hn,A=h/2-.128,M=u/2-.128;v.moveTo(-A,-M),v.lineTo(A,-M),v.lineTo(A,M),v.lineTo(-A,M),v.closePath();let S=new hn,_=.14,g=h/2-.11-_,b=u/2-.11-_;for(let[Z,[j,tt]]of[[g,b],[-g,b],[-g,-b],[g,-b]].entries())S.absarc(j,tt,_,Z*Math.PI/2,(Z+1)*Math.PI/2);let L=new hn(S.getPoints(6)),w=p([.024,.023,.03],.62),C=p([.955,.906,.808],.77),R=p([.6,.53,.45],.74);w.uniforms.part.value=C.uniforms.part.value=6;function P(Z,j){let tt=Z.length,Et=Z.map((ut,bt)=>{let mt=Z[(bt+1)%tt];return new _t(ut.y-mt.y,mt.x-ut.x).normalize()});return Z.map((ut,bt)=>{let mt=Et[bt],nt=Et[(bt+tt-1)%tt];return ut.clone().addScaledVector(mt.clone().add(nt),j/(1+mt.dot(nt)))})}function D(Z){let j=t(c),{tool:tt,contour:Et,seat:ut=Et,bevel:bt}=Z(i,j),mt=new Tn(new hn(P(ut,bt+.009)),{depth:.392,bevelEnabled:!1}),nt=n(j,mt,y,0,.258,0);return nt.rotation.x=-Math.PI/2,tt.position.y=.65,(pt,vt,It,Mt)=>{if(j.visible=pt!==void 0,!j.visible)return;j.scale.set(Mt,1,Mt),tt.scale.y=Mt,j.rotation.y=It,j.position.set(pt,0,vt),nt.material=B===L?R:y;let Yt=new _t,Rt=new _t(pt,-vt),Xt=B===L?P(ut,bt+.025/Mt):P(Et,bt+.072/Mt);B.holes.push(new _n(Xt.map(Kt=>Kt.multiplyScalar(Mt).rotateAround(Yt,It).add(Rt))))}}let F=D(Pf),U,N,k,B,z;function X(Z="key",j="standard"){let tt=j==="custom",Et=tt?L:v;if(Z===k&&B===Et)return;k=Z,B=Et;let ut=new _n;ut.absarc(Oi,0,tt?1.518:1.598,0,Math.PI*2,!0),B.holes=[ut],Z==="key"?F(1.69,.049,.024,.637):Z==="both"?F(1.33,-.78,0,.58):F(),Z==="spoon"||Z==="both"?(U??(U=D(Bf)),Z==="both"?U(1.81,.29,0,.8):U(1.66,0,-.042,1)):U?.();let bt=new Tn(B,{depth:.405,bevelEnabled:!0,bevelThickness:.033,bevelSize:tt?.012:.034,bevelSegments:5,curveSegments:56});if(N?(N.geometry.dispose(),N.geometry=bt):(N=n(c,bt,w,0,.266,0),N.rotation.x=-Math.PI/2),N.material=tt?C:w,tt&&!z){let mt=new Tr(1.581,.017,12,160).rotateX(-Math.PI/2);z=n(c,mt,d,Oi,.705,0),z.scale.y=.58}z&&(z.visible=tt),J.opacity=tt?.38:1}let Q=Kv();n(c,zf(.9055,.24),m),s(c,y,h-.182,.02,u-.182,0,.24,0,.008),n(c,Q,d,0,.902,0);let et=n(l,new $i(ul,ul,h-.008,32),m,0,sh,-u/2);et.rotation.z=Math.PI/2;let H=a(c,6.52,5.86,0,-.013,0,.99,!0);a(c,3.54,3.54,Oi,.252,0,.92);let J=i.texture((Z,j)=>{let tt=Z.createRadialGradient(j/2,j/2,j*.424,j/2,j/2,j/2);tt.addColorStop(0,"rgba(0,0,0,.87)"),tt.addColorStop(.55,"rgba(0,0,0,.33)"),tt.addColorStop(1,"rgba(0,0,0,0)"),Z.fillStyle=tt,Z.fillRect(0,0,j,j)},384,384);e(c,J,3.66,3.66,Oi,.705,0,-Math.PI/2),X(),n(f,zf(.376,.14),m,0,.378,u/2).rotation.z=Math.PI,n(f,Q,d,0,.003,u/2),s(f,x,h-.185,.046,u-.185,0,.218,u/2,.024),e(f,o,2.85,2.85*341/900,0,.381,u/2,-Math.PI/2);function at(Z){c.scale.y=f.scale.y=Z,et.position.y=f.position.y=sh*Z,l.position.y=-.25*Z}return{body:l,flap:f,ground:H,leather:m,setAccessories:X,resize:at}}var jv=new URL("products/tc-cofanetto.jpg",document.currentScript.src),Gf=1.253,rh;function kf(i,t=!1){return new De({uniforms:{photo:{value:i},seal:{value:t}},side:Xe,vertexShader:`
      varying vec2 at,face;
      varying vec3 N,V;
      void main(){
        at=uv;
        face=position.xz/${Gf};
        vec4 mv=modelViewMatrix*vec4(position,1.);
        N=normalMatrix*normal;
        V=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform sampler2D photo;
      uniform bool seal;
      varying vec2 at,face;
      varying vec3 N,V;
      // Fit both foil circles in the source photograph. Undo its perspective
      // before the 3D camera projects the lid from a new viewing angle.
      vec2 paperUV(vec2 p){
        float w=1.+.00731*p.x-.054*p.y;
        vec2 xy=vec2(367.552,593.579)+mat2(153.236,-14.509,32.259,124.19)*p/w;
        return vec2(xy.x/840.,1.-xy.y/1050.);
      }
      void main(){
        vec3 r=reflect(-normalize(V),normalize(N));
        vec2 uv=seal ? vec2(at.x,1.-at.y) : paperUV(face);
        vec3 print=texture2D(photo,uv).rgb;
        // Leave the narrow lower arc of the grey stock unprinted. Keep the
        // large curved lettering and the foil keyline on either side of it.
        float d=length(face);
        vec2 dir=face/max(d,.001);
        float margin=smoothstep(.781,.803,d)*(1.-smoothstep(.864,.875,d))
          *smoothstep(.754,.804,dir.y);
        if(!seal)print=mix(print,texture2D(photo,paperUV(dir*.792)).rgb,margin);
        float gloss=exp(-pow(abs(4.5*(uv.x-.4)+.67*r.x+.36*r.y),2.));
        gl_FragColor=vec4(print*(.944+.061*gloss)+.018*gloss,1.);
      }`})}function Qv(i,t,e){let n=i.group(t.lid);n.rotation.y=-.107;let s=kf(e,!0),r=new wr(0,Gf,192);r.rotateX(-Math.PI/2),i.mesh(n,r,kf(e),0,.24,0);let o=[[1.222,.241],[1.28,.247],[1.32,.27],[1.35,.275],[1.454,.276],[1.476,.273],[1.509,.259],[1.535,.239],[1.55,.222],[1.557,.196],[1.557,.088],[1.565,.045],[1.564,.016],[1.544,-.005],[1.5,-.031],[1.49,-.13]];for(let a of[-1,1]){let l=[],c=[],h=[];for(let[p,[x,y]]of o.entries())for(let m=0;m<=16;m++){let d=m/16-.5,v=d*(.327+.068*Math.exp(-p));l.push(a*Math.sqrt(x*x-v*v),y,v);let A=Math.min(1,(x-1.222)/.335),M=a===1?519+31*A:216-41*A,S=a===1?578-1.2*A:610+6*A;c.push((M+6.6*d)/840,(S+30*d)/1050);let _=p*17+m;p&&m&&h.push(_-16-2,_-1,_,_-16-2,_,_-16-1)}let f=new we;f.setIndex(h),f.setAttribute("position",new Qt(l,3)),f.setAttribute("uv",new Qt(c,2)),f.computeVertexNormals(),i.mesh(n,f,s)}return n}function Yr(i,t,e,n){t.example=e,t.paper?(t.paper.visible=e,t.print.visible=!e):e&&!t.labelReady&&(rh??(rh=new mi().loadAsync(jv.href)),t.labelReady=rh.then(s=>{s.anisotropy=4,t.paper=Qv(i,t,s),t.paper.visible=t.example,t.print.visible=!t.example,n()}).catch(()=>{t.print.visible=!0}))}var Ye={closure:"standard",color:"#245448",colorRef:"",method:"print",location:"lid",labelColor:"#202327",borderColor:"#d6b578",textColor:"#222222",brand:"",variety:"",caption:"",showWeight:!1,seal:"none",sealLogo:!1,sealColor:"#273f39",sealText:"",bodyText:"",bodyColor:"#222222",boxMode:"match",boxOriginal:!1,boxColor:"#222222",boxText:"",boxInk:"#d6b578",boxScale:70,accessories:"key",insert:"standard",trace:"",other:""},Vf={brand:30,variety:32,caption:60,bodyText:56,sealText:32,boxText:48,colorRef:40,trace:140,other:350},oh={closure:{standard:"Tradizionale",vacuum:"Sottovuoto","easy-open":"Apertura facilitata"},method:{print:"Stampa diretta",label:"Etichetta adesiva"},location:{lid:"Coperchio",body:"Corpo",both:"Coperchio e corpo"},seal:{none:"Nessuno",strip:"Fascia continua",tabs:"Due sigilli laterali"},boxMode:{match:"Logo della lattina",independent:"Grafica indipendente",plain:"Senza grafica"},accessories:{key:"Chiave",spoon:"Cucchiaino",both:"Chiave e cucchiaino",none:"Nessuno"},insert:{standard:"Standard",custom:"Su misura"}};function ty(i,t){if(!Object.hasOwn(Ye,i))return!1;if(i==="boxScale")return Number.isInteger(t)&&t>=10&&t<=100;if(typeof Ye[i]=="boolean")return typeof t=="boolean";if(typeof t!="string")return!1;if(Object.hasOwn(oh,i))return Object.hasOwn(oh[i],t);if(Object.hasOwn(Vf,i)){let e=i==="trace"||i==="other"?/[\x00-\x08\x0b\x0c\x0e-\x1f]/:/[\x00-\x1f]/;return t.length<=Vf[i]&&!e.test(t)}return/^#[a-f0-9]{6}$/i.test(t)}function Hf(i){let t={...Ye};if(i&&typeof i=="object")for(let[e,n]of Object.entries(i))ty(e,n)&&(t[e]=n);return t}var hh='"DM Sans", sans-serif',ah="Cormorant, Georgia, serif";function Xs(i,t,e,n,s,r,o=hh){if(!t)return;i.textAlign="center",i.textBaseline="middle",i.font="600 "+s+"px "+o;let a=r/i.measureText(t).width;a<1&&(i.font="600 "+s*a+"px "+o),i.fillText(t,e,n,r)}function ey(i,t,e,n,s,r){i.translate(t/2,t/2),i.scale(t/1e3,t/1e3);let o=a=>{i.beginPath(),i.arc(0,0,a,0,Math.PI*2)};if(e.method==="label"){o(498),i.fillStyle=e.labelColor||Ye.labelColor,i.fill();let a=i.createLinearGradient(-480,-240,480,240);a.addColorStop(0,"#ffffff0a"),a.addColorStop(.33,"#ffffff19"),a.addColorStop(.72,"#00000012"),a.addColorStop(1,"#ffffff0e"),i.fillStyle=a,i.fill(),i.strokeStyle=e.borderColor||Ye.borderColor;for(let[l,c]of[[472,5],[456,2]])o(l),i.lineWidth=c,i.stroke()}if(i.fillStyle=e.textColor||Ye.textColor,e.caption){i.save(),i.font="600 49px "+hh,i.textAlign="center",i.textBaseline="middle";let a=Array.from(e.caption.normalize()),l=a.map(u=>i.measureText(u).width+6),c=l.reduce((u,f)=>u+f,0),h=Math.max(397,c/2.1);i.scale(397/h,397/h),i.rotate(-c/(2*h)),a.forEach((u,f)=>{let p=l[f]/(2*h);i.rotate(p),i.fillText(u,0,-h),i.rotate(p)}),i.restore()}Xs(i,r,0,s?-238:0,s?85:133,s?570:754,ah),e.seal==="strip"?Xs(i,[e.variety,n].filter(Boolean).join(" \xB7 "),0,219,57,570):(Xs(i,e.variety,0,222,64,620),Xs(i,n,0,351,55,370,ah))}function Wf(i,t,e,n,s=0,r=0,o=0){let a=Math.cos(o),l=Math.sin(o),c=new Kn(e,n,Math.ceil(e/.042),Math.max(1,Math.ceil(Math.abs(l)*n/.042))),h=c.attributes.position;for(let u=0;u<h.count;u++){let f=h.getX(u),p=h.getY(u),x=(s+a*f+l*p)/i;h.setXYZ(u,i*Math.sin(x),.32+(r+a*p-l*f)/t,i*Math.cos(x))}return c.computeVertexNormals(),c}function lh(i,t,e){return e?[[i?1.19:1.04,.251],[1.3,.251],[1.34,.274],[1.37,.277],[1.464,.277],[1.483,.271],[1.514,.25],[1.536,.235],[1.554,.212],[1.558,.187],[1.558,.067],[1.563,.035],[1.561,.018],[1.548,.003]]:[[1.548,qe+.003],[1.503,.513],[1.491,.49],[t+.004,.448],[t+.004,.2]]}var Ze=20,ch=(i,t)=>i?.92+(t-.5)*.264:(t-.5)*.4,Xf=(i,t,e)=>i?.5+e/2.86:Math.min(1,(t-1.04)/.316),qf=i=>.6+.4*Math.min(1,Math.max(0,(i-.18)/.067));function ny(i,t,e){let n=lh(i,t,e),s=[],r=[],o=[],a=[],l=i&&e?[...n.slice().reverse().map(([h,u])=>[-h,u]),...n]:n;for(let[h,[u,f]]of l.entries())for(let p=0;p<=Ze;p++){let x=p/Ze,y=ch(i,x),m=Math.sign(u)*Math.sqrt(u*u-y*y);s.push(m,f,y),r.push(e?Xf(i,u,m):.997,1-x);let d=e?qf(f):.65;a.push(d,d,d);let v=h*(Ze+1)+p;h&&p&&o.push(v-Ze-2,v-1,v,v-Ze-2,v,v-Ze-1)}let c=new we;return c.setIndex(o),c.setAttribute("position",new Qt(s,3)),c.setAttribute("color",new Qt(a,3)),c.setAttribute("uv",new Qt(r,2)),c}function iy(i,t,e,n,s,r,o){let a=t*(r?o?.15:.34:.72),l=e*(r?.6:o?.35:.64),c=Math.min(a,l*n.width/n.height),h=c*n.height/n.width,u=o&&r?t*.284:t/2,f=o&&!r?e*.292:e/2;if(i.drawImage(n,u-c/2,f-h/2,c,h),n.matte){let p=i.getImageData(0,0,t,e),x=p.data;for(let y=0;y<x.length;y+=4){let m=(.2126*x[y]+.7152*x[y+1]+.0722*x[y+2])/255;x[y+3]*=Math.min(1,Math.max(0,n.matte>0?(.975-m)/.255:(m-.08)/.3))}i.putImageData(p,0,0)}i.globalCompositeOperation="source-in",i.fillStyle=s,i.fillRect(0,0,t,e),i.globalCompositeOperation="destination-over"}function _i(i,t,e){let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}function sy(i,t,e,n){let s=lh(i,t,!0),r=lh(i,t,!1),o=s.map(([g,b])=>[g,qe+b,qf(b)]);i&&o.unshift([0,o[0][1],1]);for(let[g,b]of r.slice(1))o.push([g,b,.65]);let a=[],l=ch(i,.5),c=(g,b)=>g?Math.sqrt(g*g-b*b):0,h=0;for(let[g,[b,L,w]]of o.entries()){let[C,R,P]=o[g-1]||o[0],D=c(b,l)-c(C,l),F=(L-R)*e,U=Math.hypot(D,F),N=Math.max(1,Math.ceil(U/.055));for(let k=1;k<=N;k++){let B=k/N;h+=U/N,a.push({length:h,step:U/N,angle:Math.atan2(F,D),light:P+(w-P)*B,x:z=>c(C,z)*(1-B)+c(b,z)*B,r:C+(b-C)*B})}}let u=(i?2*a.length-1:a.length)*(Ze+1),f=[],p=new Float32Array(u),x=new Float32Array(u*2),y=[];for(let g of i?[-1,1]:[n])for(let[b,L]of a.entries()){let{step:w,angle:C,light:R,r:P}=L,D=(i?a.length-1+b*g:b)*(Ze+1),F=L.length/h;if(f.push({step:w,angle:C,light:R,sign:g,start:D,first:!b,peel:.18*(1-F),curl:.78*_i(.72,1,F)}),!(i&&g>0&&!b))for(let U=0;U<=Ze;U++){let N=D+U,k=U/Ze,B=L.x(ch(i,k));p[N]=B-L.x(l);let z=Xf(i,P,g*B);x[2*N]=!i&&g<0?1-z:z,x[2*N+1]=1-k,D&&U&&y.push(N-Ze-2,N-1,N,N-Ze-2,N,N-Ze-1)}}let m=new we,d=new Qt(u*3,3).setUsage(es),v=new Qt(u*3,3).setUsage(es);m.setIndex(y),m.setAttribute("position",d),m.setAttribute("color",v),m.setAttribute("uv",new Qt(x,2));let A=i?.264:.4,M=new Float32Array(Ze+1),S=new Float32Array(Ze+1);function _(g,b){let L=_i(.17,.34,g),w=_i(.21,.56,g),C=.81*w;for(let D=0;D<=Ze;D++){let F=1-D/Ze;M[D]=C?A*(1-Math.cos(C*F))/C:0,S[D]=A*(.5-(C?Math.sin(C*F)/C:F))}let R,P;for(let D of f){D.first&&(R=b,P=0);let F=D.angle*(1-_i(D.peel,D.peel+.17,g))+D.curl*w;R+=D.step*Math.cos(F),P+=D.step*Math.sin(F);let U=D.light+(1-D.curl*.33-D.light)*L;for(let N=0;N<=Ze;N++){let k=D.start+N;d.setXYZ(k,D.sign*(R+p[k]*(1-L)),P+M[N],S[N]),v.setXYZ(k,U,U,U)}}d.needsUpdate=v.needsUpdate=!0}return{geometry:m,bend:_,length:h}}function dl(i,t,e,n){let s=i.group(n.body),r=i.group(n.body),o=[],a=0;r.visible=!1;let l=new Map,c,h=0;function u(d,v){let A=l.get(d);if(A){for(let M of[...A.meshes,...A.detached||[]])M.removeFromParent(),M.geometry.dispose();A.paint&&A.paint!==v&&(A.paint.map?.dispose(),A.paint.dispose()),l.delete(d)}}function f(d,v,A){if(!v)return u(d);let M=JSON.stringify(v),S=l.get(d);if(S?.key===M)return;let _=A((g,b,L)=>{let w=S?.paint,C=w?.map?.image;if(C?.width!==b||C.height!==L)return i.texture(g,b,L);let R=C.getContext("2d");return R.resetTransform(),R.clearRect(0,0,b,L),g(R,b,L),w.map.needsUpdate=!0,w});u(d,_.paint),l.set(d,{key:M,..._})}function p(d=!0){let v=e.options||Ye,A=s.scale.y=n.lid.scale.y,M=e.material==="Aluminium"?1.487:1.461,S=v.showWeight?e.size:"",_=!!t.artwork&&v.location!=="body",g=v.seal==="strip",b=!t.artwork&&v.location==="body"?"":v.brand,L=v.method==="label"||b||v.variety||v.caption||S;f("lid",L&&[v.method,v.labelColor,v.borderColor,v.textColor,b,v.variety,v.caption,S,_,g],H=>{let J=H((Z,j)=>ey(Z,j,v,S,_,b),1536,1536),at=i.mesh(n.print,new Kn(2.67,2.67),J,0,.246,0);return at.rotation.x=-Math.PI/2,at.renderOrder=-1,{meshes:[at],paint:J}});let w=v.location==="body"||v.location==="both",C=w&&!t.artwork&&(v.brand.trim()||d&&"TinCaviar"),R=[C,v.bodyText].filter(Boolean).join(" \xB7 "),P=w&&!!t.artwork,D=g?2.16:3.18,F=.275*A,U=P&&R?Math.min(D*.4,F*4):0,N=D-U;f("text",R&&[R,v.bodyColor,N,U,M,A],H=>{let J=H((at,Z,j)=>{at.fillStyle=v.bodyColor||Ye.bodyColor,Xs(at,R,Z/2,j/2,j*.85,Z*.96,C&&!v.bodyText?ah:hh)},1536,Math.round(1536*F/N));return{meshes:[i.mesh(s,Wf(M,A,N,F,U/2),J)],paint:J}});let k=t.artwork?t.artwork.height/t.artwork.width:341/900,{scale:B=86,rotation:z=0,x:X=0,y:Q=0}=e;f("logo",P&&[k,M,A,D,U,B,z,X,Q,!!t.artwork,v.bodyColor],()=>{let H=Math.PI*z/180,J=Math.abs(Math.cos(H)),at=Math.abs(Math.sin(H)),Z=U||D,j=Math.min(Z/(J+k*at),F/(at+k*J))*Math.min(1,B/100),tt=X*(Z-j*(J+k*at))/2-(D-Z)/2,Et=-Q*(F-j*(at+k*J))/2;return{meshes:[i.mesh(s,Wf(M,A,j,j*k,tt,Et,H),i.foil)]}});let et=v.sealLogo&&t.artwork;et!==c&&(c=et,h++),f("seal",(g||v.seal==="tabs")&&[g,v.sealColor,v.sealText,M,A,h],H=>{let J=H((tt,Et,ut)=>{let bt=v.sealColor||Ye.sealColor,[mt,nt,pt]=bt.slice(1).match(/../g).map(Kt=>parseInt(Kt,16)),vt=.299*mt+.587*nt+.114*pt>150?"#1e1b14":"#fff4d8";et&&iy(tt,Et,ut,et,vt,g,!!v.sealText),tt.fillStyle=bt,tt.fillRect(0,0,Et,ut),tt.globalCompositeOperation="source-over",tt.fillStyle=vt,tt.globalAlpha=.72;for(let Kt of[.084,.9])tt.fillRect(0,ut*Kt,Et,ut*.016);tt.globalAlpha=1;let It=g?[v.sealText]:(v.sealText||"").trim().split(/\s+/),Mt=ut*Math.min(g?.55:.32,(et&&!g?.34:.71)/It.length),Yt=et&&g?.568:.5,Rt=et&&!g?.674:.5,Xt=Et*(g?et?.38:.54:.92);It.forEach((Kt,ne)=>Xs(tt,Kt,Yt*Et,Rt*ut+Mt*(ne-(It.length-1)/2),Mt,Xt))},g?1536:316,g?142:400);J.transparent=!1,J.depthWrite=!0,J.vertexColors=!0;let at=[];for(let tt of[!0,!1]){let Et=ny(g,M,tt),ut=tt?n.lid:s;if(at.push(i.mesh(ut,Et,J)),!g||!tt){let bt=Et.clone().scale(-1,1,1);if(tt){let mt=bt.attributes.uv;for(let nt=0;nt<mt.count;nt++)mt.setX(nt,1-mt.getX(nt))}at.push(i.mesh(ut,bt,J))}}let Z=(g?[0]:[-1,1]).map(tt=>sy(g,M,A,tt)),j=Z.map(({geometry:tt},Et)=>{let ut=i.mesh(r,tt,J);return ut.frustumCulled=!1,o[Et]??(o[Et]=i.shadow(r,1,1,0,.002,0,.4)),ut});for(let[tt,Et]of o.entries()){if(Et.visible=tt<Z.length,!Et.visible)continue;let ut=Z[tt].length;Et.scale.set((g?2:1)*ut*1.14,g?.52:.74,1),Et.position.x=g?0:(tt?1:-1)*(.11+ut/2)}return{meshes:at,detached:j,sheets:Z,strip:g,paint:J}}),x(a)}function x(d){a=d;let v=l.get("seal");if(!v)return r.visible=!1,d;let A=Math.min(.78,d);if(A!==v.time){v.time=A,r.visible=A>0;for(let S of v.meshes)S.visible=!r.visible;if(r.visible){let{strip:S}=v,_=_i(.19,.44,A),g=_i(.28,.72,A),b=_i(.41,.78,A),L=((qe+.251)*s.scale.y+.26*_i(.11,.29,A))*(1-b)+.005*b,w=S?.92:0;r.position.set(2.31*g,L,w+(1.87-w)*_-.38*g),r.rotation.y=.3*g;let C=S?0:1.04-.93*_i(.22,.57,A);for(let R of v.sheets)R.bend(A,C);for(let R of o)R.position.y=.002-L,R.material&&(R.material.opacity=.08*_+.36*b**2)}}let M=Math.max(0,(d-.44)/.56);return M*M*(2-M)}function y(d,v,A){if(!r.visible)return-1/0;let{x:M,y:S,z:_}=r.position,g=Math.cos(r.rotation.y),b=Math.sin(r.rotation.y),L=g*d-b*A,w=b*d+g*A,C=-1/0;for(let{geometry:R}of l.get("seal").sheets){let P=R.attributes.position.array;for(let D=0;D<P.length;D+=3)C=Math.max(C,P[D]*L+P[D+1]*v+P[D+2]*w)}return M*d+S*v+_*A+C}function m(){for(let d of l.keys())u(d);s.removeFromParent(),r.removeFromParent();for(let d of o)d.material?.map?.dispose(),d.material?.dispose()}return{apply:p,openSeal:x,sealExtent:y,dispose:m}}function uh(i,t){let e=parseInt(t.slice(1),16);i.uniforms.tint.value.set(e>>16,e>>8&255,e&255).divideScalar(255)}function pl(i,t,e,n){let s=n.leather.uniforms.tint.value,r=s.clone(),o=oi/2,a,l,c,h;function u(m){let d=new Un(m);d.anisotropy=4;let v=i.material(5,[1,1,1],d,m.matte||0);return i.plane(n.flap,v,1,1,0,.381,o,-Math.PI/2)}function f(m){m&&(m.removeFromParent(),m.material.uniforms.stamp.value.dispose(),m.material.dispose())}function p(m){if(!l){let g=document.createElement("canvas");g.width=1536,g.height=256,l=u(g)}let d=l.material.uniforms.stamp.value,{width:v,height:A}=d.image,M=d.image.getContext("2d");M.clearRect(0,0,v,A),M.textAlign="center",M.font="180px Georgia, serif";let S=180*Math.min(1,(v-48)/M.measureText(m).width);M.font=S+"px Georgia, serif";let _=M.measureText(m);M.fillText(m,v/2,(A+_.actualBoundingBoxAscent-_.actualBoundingBoxDescent)/2),d.needsUpdate=!0,h=m}function x(){let m=e?.options||Ye;n.setAccessories(m.accessories,m.insert);let d=m.boxMode==="independent";d?uh(n.leather,m.boxColor||Ye.boxColor):s.copy(r);let v=d?t.boxArtwork:null,A=m.boxMode==="match"&&e?.boxMatch,M=d?m.boxText?.trim():A?A.brand?.trim():m.boxMode==="match"&&!t.artwork?m.brand?.trim():"";if(c!==v&&(f(a),a=v?u(v):null,c=v),M&&M!==h&&p(M),l&&(l.visible=!!M),!v&&!M)return;let S=(d?m.boxScale??Ye.boxScale:Ye.boxScale)/100,_=d&&m.boxInk||Ye.boxInk,g=v&&M?.14:0,b=v?Math.min(4.12,(M?2.36:3.18)*v.width/v.height):0,L=v?b*v.height/v.width:0;a&&(a.material.uniforms.kind.value=m.boxOriginal?7:5,uh(a.material,_),a.scale.set(b*S,L*S,1),a.position.z=o-(M?(.68+g)*S/2:0)),M&&(uh(l.material,_),l.scale.set(4.08*S,.68*S,1),l.position.z=o+(L+g)*S/2)}function y(){f(a),f(l),s.copy(r)}return{apply:x,dispose:y}}var Yf={"125g":[["metal",0,.668712,.617113,1.600525,0]],"200g":[["metal",0,0,.8916,1.8688,0]],aluminium:[["metal",-.66,.49,.656,1.5038,0],["metal",.92,-.75,.467,1.2118,0]],custom:[["tin",-.68,.4,.544,1.6848,.465],["tin",1.05,-.76,.446,1.3416,.465]],gift:[["royal",-.374,0,.58969,1.549576,.04]],printed:[["tin",0,0,.678,2.0592,.09]],sterile:[["metal",0,0,1.546,1.8542,0]],tinplate:[["metal",-.63,.15,1.237,1.4016,0],["metal",.88,-.85,.514,1.1023,0]],traditional:[["metal",-.81,.23,1.213,1.2994,0],["metal",.938,-.26,.644,1.1899,0]],vacuum:[["metal",0,0,.684,1.752,0]],"vacuum-black":[["tin",0,0,.544,1.872,.465]],"vacuum-silver":[["metal",0,0,.684,1.752,0]]};function ml(i,t,e,n,s=0,r=new ue,o=1,a=1){let l=new ue().makeRotationZ(s).setPosition(i,t,e);return l.scale(new V(n*o,n*a,1)),l.premultiply(r).invert()}function oy(i,t){if(i==="labels")return{type:"label"};if(i==="empty")return{type:"metal",panels:[ml(1.01,-.88,0,1.41474,0,void 0,1,-1)]};if(i==="roe"){let s=new ue().makeRotationX(76*Math.PI/180).setPosition(.24,1.58,1.133);return{type:"metal",panels:[ml(0,0,-.022,1.6863,0,s,-1)]}}let e=Yf[i];if(!e)return;let n={type:e[0][0],panels:e.map(([,s,r,o,a,l])=>ml(s,r,o,a,l))};if(i==="gift"){let s=new ue().makeRotationX(t.angle*Math.PI/180).setPosition(...t.pivot);n.cover={type:"case",panels:[ml(0,-t.pivot[1],.282,2.18,0,s)]}}return n}function ay(i){let t=new Map;function e(n,{artwork:s,hasArtwork:r}){let o=window.TinPrint?.stamp(n);s.value?.dispose(),s.value=o?new Un(o):null,r.value=!!o,o&&(s.value.anisotropy=4)}return window.addEventListener("tc-print",()=>{for(let[n,s]of t)e(n,s);i.dispatchEvent(new CustomEvent("design",{detail:"imprint"}))}),n=>{if(!t.has(n)){let s={artwork:{value:null},hasArtwork:{value:!1}};t.set(n,s),e(n,s)}return t.get(n)}}function Zf(i,t,e){let n=oy(i,e);if(!n)return;let s=t.cataloguePrintMaps??(t.cataloguePrintMaps=ay(t));return(r,o,a)=>{let{type:l,panels:c}=a&&n.cover||n;l==="metal"&&o!==2&&o!==3||l==="tin"&&![2,15,18].includes(o)||l==="case"&&o!==15||l==="royal"&&o!==17||l==="label"&&o!==5&&o!==12||(Object.assign(r.uniforms,s(l)),r.defines.TC_IMPRINT=1,l==="label"?r.defines.TC_ROLL=1:(r.defines.TC_PANELS=c.length,r.uniforms.printPanels={value:c},l==="tin"&&(r.defines.TC_FOIL=1),l==="case"&&(r.defines.TC_COVER=1)))}}var Jf=`
#ifdef TC_IMPRINT
uniform sampler2D artwork;
uniform bool hasArtwork;
#ifdef TC_PANELS
uniform mat4 printPanels[TC_PANELS];
#endif
vec3 imprint(vec3 col,vec3 p,float soft){
  if(!hasArtwork)return col;
  vec2 uv=vec2(2.);
  #ifdef TC_ROLL
    // Invert the two radii of the continuous paper strip in accessories.labels.
    float radius=4.6/6.28318530718;
    vec2 d=p.xy-vec2(-.72,.24);
    float r=abs(length(d)-radius)<.017?radius:4.42;
    float u=atan(d.x,r-radius-d.y)*r;
    uv=vec2((fract(u/1.15)-.5)*1.15/.752,(p.z-.675)/.196);
  #else
    for(int i=0;i<TC_PANELS;i++){
      vec3 local=(printPanels[i]*vec4(p,1.)).xyz;
      if(abs(local.z)<.01)uv=local.xy;
    }
    if(uv.x>1.)return col;
  #endif
  // Sample before clipping so texture derivatives stay valid at every edge.
  vec4 mark=texture2D(artwork,uv+.5);
  #if defined(TC_COVER) || defined(TC_ROLL)
    if(any(greaterThan(abs(uv),vec2(.5))))return col;
  #else
    if(length(uv)>.5)return col;
  #endif
  #ifdef TC_FOIL
    // The widest hairline ends at .455 of the transfer's diameter.
    if(finish==2 || finish==18){
      if(length(uv)<.46)discard;
      return col;
    }
  #endif
  #ifdef TC_ROLL
    if(finish==5)discard;
    // Let the black label stock continue through the transfer's blank margin.
    vec3 stock=texture2D(artwork,vec2(.01)).rgb;
    mark.a*=smoothstep(0.,.03,distance(mark.rgb,stock));
  #endif
  return mix(col,mark.rgb*(.91+.09*soft),mark.a);
}
#endif
`;var qs=i=>Math.max(0,Math.min(1,i)),Ys=i=>i*i*(3-2*i);function $f(i,t,e,n,s,r){if(i==="cooler"){let[{group:u,pivot:f,seat:p,turn:x,lift:y}]=t,m=r.clone();return m.y+=p,d=>{let v=1-d;u.position.lerpVectors(f,m,Ys(v)),u.position.y+=y*Math.sin(Math.PI*v),u.rotation.x=v*x*Math.PI/180}}let o=["ot","ot-1000","ot-1700","stapled","traditional","custom"].includes(i),a=i==="roe",l=i==="125g",c=i==="sterile"?.18:i==="stapled"?.12:0;function h(){let u=n.group(e);rs(u,n,s.clientWidth<760,1);for(let[f,{pivot:p,radius:x,depth:y}]of t.entries()){let m=f?u.clone():u;f&&e.add(m);let d=(x-(y?.045:.033))/1.422;m.scale.setScalar(d),m.position.copy(p),m.position.y-=(y?.075:.03)+.648*d}}return u=>{let f=qs((u-c)/(1-c));o&&f>0&&!e.children.length&&h(),e.visible=f>0;for(let[p,{group:x,pivot:y,radius:m,depth:d}]of t.entries()){if(x.position.copy(y),a){let _=1-u,g=Ys(qs((_-.05)/.78));x.rotation.x=g*104*Math.PI/180,x.position.x+=(r.x-y.x)*g,x.position.z+=(r.z-y.z)*g,x.position.y+=(r.y+.812-y.y)*_+1.23*Math.sin(_*Math.PI);continue}if(l&&u<=.5){let _=2*u;x.rotation.set(0,0,0),x.position.z+=(r.z-y.z)*(1-Ys(qs((_-.24)/.76))),x.position.y+=d*(Ys(qs(_/.24))-1)+.075*Math.sin(Math.PI*_);continue}let v=l?2*u-1:f,A=l?0:d+.04,M=Ys(qs((v-(A>.2?.32:.12))/(A>.2?.68:.88))),S=t.length===1?.7:p?.95:-.77;x.position.x+=S*m*M,x.position.z-=(l?.52:1.04)*m*M,x.position.y+=A*Ys(qs(v/.34))+m*1.14*v,x.rotation.set(.77*M,-.16*S*M,-.13*S*M)}}}var dh=i=>Math.max(0,Math.min(1,i));function fh(i){let t=dh(i);return t*t*(3-2*t)}function Kf(i,t,e,n){let r=[],o=i.children.map(c=>{let{position:h,normal:u}=c.geometry.attributes;for(let f=0;f<h.count;f+=101)r.push(new V);return h.setUsage(es),u.setUsage(es),c.frustumCulled=!1,{id:c.userData.peel,position:h,normal:u,rest:h.array.slice(),direction:u.array.slice()}}),a;function l(c){if(c===a)return;if(a=c,c>0&&!t.children.length){let w=.9127988748241913;t.scale.setScalar(w),t.position.y=.515-.648*w,rs(t,e,n.clientWidth<760,1,1.44)}t.visible=c>0;let h=0,u=.57*fh(c/.24)+.81*fh((c-.19)/.39),f=Math.max(0,1.18*(u-.16)),p=dh((c-.21)/.79),x=1.45*p*(1.72-.72*p),y=.27,m=.673-1.796*p,d=.659,v=.945,A=Math.sin(x),M=Math.cos(x),S=v-m-y*x,_=d+y*(1-M)+S*A,g=m+y*A+S*M,b=Math.sin(u),L=Math.cos(u);for(let{id:w,position:C,normal:R,rest:P,direction:D}of o){let F=C.array,U=R.array;if(c===0)F.set(P),U.set(D);else for(let N=0;N<F.length;N+=3){let k=P[N+1],B=P[N+2],z=M,X=A;if(w===1&&B<m+y*x){let Q=Math.max(0,(B-m)/y);if(z=Math.cos(Q),X=Math.sin(Q),Q>0){let et=y-(k-d);k=d+y-et*z,B=m+et*X}}else{if(w===2){let H=k-.707,J=B-v;k=.707+H*L-J*b,B=v+H*b+J*L,z=M*L+A*b,X=A*L-M*b}else if(w===1&&B>.926){let H=P[N],J=dh((Math.abs(H)-.19)/.33),at=.016,Z=Math.min(f*(1-fh(J)),(B-.926)/at),j=at+k-d,tt=B-.926-Z*at,Et=Math.cos(Z),ut=Math.sin(Z),bt=-Math.sign(H)*f*6*J*(1-J)/.33;U[N]=D[N]+bt*(tt*D[N+1]-(k-d)*D[N+2]),k=d-at+j*Et-tt*ut,B=.926+j*ut+tt*Et,z=M*Et+A*ut,X=A*Et-M*ut}let Q=k-d,et=B-v;k=_+Q*M+et*A,B=g-Q*A+et*M}F[N+1]=k,F[N+2]=B,U[N+1]=D[N+1]*z+D[N+2]*X,U[N+2]=D[N+2]*z-D[N+1]*X}C.needsUpdate=R.needsUpdate=!0;for(let N=0;N<F.length;N+=303)r[h++].fromArray(F,N)}}return{draw:l,points:r}}var ph=document.currentScript.src;async function Zs(i){let t=i.dataset.model,e=i.dataset.mesh==="vacuum"&&t!=="gold"?"vacuum-"+t:i.dataset.mesh,n=i.studies??(i.studies=new Map);n.has(e)||n.set(e,(async()=>{let r=document.createElement("script");r.viewer={},r.src=new URL("models/"+e+".js",ph);try{await new Promise((f,p)=>{r.onload=f,r.onerror=p,document.head.append(r)})}finally{r.remove()}let o=r.viewer.catalogue;if(o?.key!==e)throw Error("Missing product mesh "+e);let a=new mi,l=o.source||new URL("images/studio/"+e+".webp",ph).href,c=e==="gift"?"products/tc-cofanetto.jpg":e==="printed"?"images/tincaviar-pdf26.png":null,[h,u]=await Promise.all([o.supports?null:a.loadAsync(l),c&&a.loadAsync(new URL(c,ph).href)]);return h&&(h.anisotropy=4),{...o,image:h,art:u}})().catch(r=>{throw n.delete(e),r}));let s;try{s=await n.get(e)}catch(r){if(t!==i.dataset.model)return Zs(i);throw r}return t!==i.dataset.model?Zs(i):(i.catalogue=s,s)}var jf=`
#ifdef TC_FOIL
// Sample subpixel bevels inside their triangles when masking the raised foil.
centroid varying vec3 P;
#else
varying vec3 P;
#endif
varying vec3 N,V;
varying vec4 lightSpace;
varying float sheetEdge;
`,ly=`
${jf}
#ifdef SALMON_ROE
attribute vec4 oil;
varying vec3 oilRay;
varying vec2 tint;
#endif
uniform mat4 reference;
uniform vec3 sheetNormal;
#ifdef CLIP
uniform float opening;
#endif
void main(){
  P=position;
  #ifdef CLIP
    // Let the folded fasteners clear the seam before lifting the sleeve.
    P.xz+=normalize(P.xz)*.055*smoothstep(0.,.12,opening);
  #endif
  #ifdef SALMON_ROE
    // Measure the surface in radii of the oil droplet inside this egg.
    oilRay=(position-oil.xyz)/oil.w;
    tint=fract(oil.xz*vec2(91.73,67.17)+oil.y*23.15);
  #endif
  sheetEdge=1.-abs(dot(normal,sheetNormal));
  N=mat3(modelMatrix)*normal;
  V=cameraPosition-(modelMatrix*vec4(P,1.)).xyz;
  lightSpace=reference*vec4(position,1.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
}`,cy=`
${jf}
#ifdef SALMON_ROE
varying vec3 oilRay;
varying vec2 tint;
#endif
uniform int finish;
uniform sampler2D studioLight,referenceDepth,ink;
uniform vec3 eye;
uniform float fidelity;
uniform float opening;
#ifdef WORK_SURFACE
uniform sampler2D lowerShade,upperShade;
uniform vec3 levels;
#endif
uniform vec3 origin;
${Jf}
#ifdef SALMON_ROE
// Intersect the reflected ray with the same rectangular lights as the still.
float softbox(vec3 ray,vec3 source,vec2 size){
  vec3 axis=normalize(source-vec3(0.,.4,0.));
  vec3 across=normalize(cross(vec3(0.,1.,0.),axis));
  vec3 toLight=source-(P-origin);
  vec3 hit=ray*(dot(toLight,axis)/max(.1,dot(ray,axis)))-toLight;
  vec2 uv=abs(vec2(dot(hit,across),dot(hit,cross(axis,across))));
  float blur=.66+1.12*tint.y;
  vec2 panel=1.-smoothstep(.44*size-blur,.44*size+blur,uv);
  return panel.x*panel.y;
}
#endif
float beam(float x,float w){return exp(-x*x/(w*w));}
float noise2(vec2 uv){
  vec3 p=fract(vec3(uv.xyx)*vec3(.1031,.103,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float cloud(vec2 xy){
  vec2 p=floor(xy),u=fract(xy);
  u=u*u*(3.-2.*u);
  return mix(mix(noise2(p),noise2(p+vec2(1.,0.)),u.x),
             mix(noise2(p+vec2(0.,1.)),noise2(p+vec2(1.)),u.x),u.y);
}
void main(){
  vec3 v=normalize(V),n=normalize(N);
  if(dot(n,v)<0.)n=-n;
  vec3 r=reflect(-v,n);
  float facing=clamp(dot(n,v),0.,1.);
  float rim=pow(1.-facing,3.);
  float top=smoothstep(.86,.999,n.y);
  float soft=dot(n,normalize(vec3(-.5,1.,.5)))*.5+.5;
  float key=beam(r.x+.46,.43)*beam(r.y-.65,.4);
  float strip=beam(r.x-.76,.12)+.75*beam(r.x+.91,.12)+.7*beam(r.y-.31,.16);
  float ribbon=beam(r.y-.61,.19)+.62*beam(r.y+.14,.12)+.32*beam(r.y+.85,.16);
  float section=.43+.19*soft+.32*strip+.34*ribbon+.23*rim
                     -.21*beam(r.x+.19,.21)-.17*beam(r.x-.5,.14);
  float highlight=beam(.54*P.x-.25*P.z+1.65*r.x+.32,.53);
  float window=beam(.38*P.x+.69*P.z+1.3*(r.x+.34)-.47,.99);
  float metal=mix(section,.49+.51*window+.07*key-.07*beam(r.z+.92,.22),top);
  vec3 col;
  float alpha=1.;
  if(finish==0){
    // Soft champagne sheet. The broad window follows the viewer without
    // introducing a brushed texture or a black band along the die cut.
    float lengthwise=dot(P.xz,vec2(.225,-.97436));
    float crosswise=dot(P.xz,vec2(.97436,.225));
    float glint=beam(lengthwise-.42*crosswise+1.18*r.x-.37*r.z+.54,.89);
    glint*=beam(crosswise-.145,.54);
    float face=.25+.765*glint-.19*smoothstep(.32,1.52,lengthwise);
    vec3 sheet=mix(vec3(.683,.555,.352),vec3(1.,.971,.925),clamp(face,0.,1.));
    vec3 edge=mix(vec3(.79,.65,.453),vec3(1.,.93,.84),clamp(.31+.51*soft+.15*ribbon+.11*strip+.09*rim,0.,1.));
    col=mix(edge,sheet,top)+.06*beam(n.y-.65,.23);
  }else if(finish==1){
    float shine=.31+.11*soft+.75*beam(r.y-.61,.36)+.18*beam(r.y+.9,.28)+.39*beam(n.y,.058);
    col=mix(vec3(.43,.29,.12),vec3(1.,.906,.757),smoothstep(.15,.83,shine));
    col=mix(col,vec3(1.,.982,.95),smoothstep(.8,1.1,shine));
    if(length(vec2(dot(P.xz,vec2(.225,-.97436))+1.4283,P.y-.1288))<.055)col*=.3;
  }else if(finish==2){
    float wall=(1.-top)*(1.-smoothstep(.06,.32,abs(n.y)));
    float panel=mix(metal,.735+.14*soft+.045*strip+.053*ribbon-.085*beam(r.x-.51,.41),wall);
    panel-=.155*(1.-top)*(1.-wall)*beam(r.y+.46,.39);
    col=mix(vec3(.29,.181,.045),vec3(.749,.632,.459),smoothstep(.17,.61,panel));
    col=mix(col,vec3(1.,.975,.916),smoothstep(.56,1.031,panel));
    #ifdef PULL_TAB
      // Match the pressed tab in tins.easy_open, including the open finger hole.
      if(P.y>.60 && P.y<.696){
        vec2 uv=P.xz+vec2(.014,-.26);
        float head=length(uv*vec2(1.,1.10))-.424;
        float nose=length((uv-vec2(0.,.653))*vec2(1.,1.20))-.275;
        float taper=max(abs(uv.y-.375)-.31,abs(uv.x)-(.438-.224*uv.y));
        float hole=length(uv*vec2(1.,1.12))-.288;
        float contact=max(min(min(head,nose),taper),-hole);
        col*=1.-.48*(1.-smoothstep(-.032,.085,contact))*(1.-smoothstep(0.,.18,opening));
      }else if(P.y>=.696)col*=.9+.107*soft-.23*beam(soft-.63,.154);
    #endif
    #ifdef AJAR
      // The offset cover shades the inside of the 125 g tin.
      float radius=length(P.xz);
      if(P.y<.46 && radius<1.002){
        float occlusion=1.-smoothstep(.63,1.54,length(P.xz+vec2(0.,.66)));
        col*=mix(vec3(1.,.934,.81)*(1.-.59*occlusion),vec3(1.),smoothstep(.5,.8,opening));
      }
    #endif
  }else if(finish==3){
    col=vec3(.978,.99,1.)*clamp(metal+.035,.21,1.);
  }else if(finish==4){
    col=vec3(.025,.229,.518)*(.69+.56*soft)+vec3(.37,.35,.36)*(.096*key+.31*strip+.13*ribbon+.69*rim);
    col+=.024*highlight*top;
  }else if(finish==5){
    col=vec3(.965,.808,.53)*(.85+.13*soft+.16*strip);
  }else if(finish==6){
    float flake=cloud(P.xz*vec2(36.,11.)+5.*cloud(P.xz*5.));
    float luster=cloud(P.xz*17.+3.*flake);
    float hue=sin(9.*flake+5.*luster+3.*r.x);
    col=vec3(.792,.789,.781)+.054*soft+.055*luster+.016*hue*vec3(.5,-.22,.72)
        +.046*key+.049*strip+.064*rim+.042*ribbon-.145*(1.-soft);
  }else if(finish==7){
    col=vec3(.023,.023,.026)+.055*soft+.38*pow(key,2.)+.226*strip+.173*rim+.146*ribbon+.025*highlight+.12*beam(r.x-.14,.22)*beam(r.y-.8,.27);
  }else if(finish==8){
    col=vec3(.922,.89,.837)*(.79+.23*soft)+.041*rim;
  }else if(finish==9){
    col=vec3(.16,.109,.081)+.41*soft;
  }else if(finish==10){
    col=vec3(.955,.944,.912)*(.79+.23*soft);
  }else if(finish==11){
    col=vec3(.801,.73,.604)*(.91+.11*soft);
  }else if(finish==12){
    col=vec3(.099,.094,.112)+.112*soft+.059*strip;
  }else if(finish==13){
    col=vec3(.97,.986,1.);
    alpha=.047+.12*strip+.23*rim+.04*key;
  }else if(finish==15){
    col=vec3(.11,.106,.12)+.118*soft+.047*strip+.17*rim+.11*window*top;
  }else if(finish==16){
    col=vec3(.087,.084,.093)+.063*soft+.019*noise2(floor(P.xy*300.))+.06*rim;
  }else if(finish==17){
    vec2 d=((P-origin).xz-vec2(-.374,0.))/.938;
    d=mat2(.9992,.03999,-.03999,.9992)*d;
    vec2 xy=d/.826;
    float w=1.+.00731*xy.x-.054*xy.y;
    vec2 pixel=vec2(367.552,593.579)+mat2(153.236,-14.509,32.259,124.19)*xy/w;
    if(abs(d.x)>.80 && abs(d.y)<.105)pixel=vec2(d.x>0.?536.:198.,595.+148.*d.y);
    col=texture2D(ink,vec2(pixel.x/840.,1.-pixel.y/1050.)).rgb;
  }else if(finish==18){
    vec2 uv=mat2(.99595,.08988,-.08988,.99595)*P.xz;
    float mask=texture2D(ink,uv/vec2(1.7688,-.67018)+.5).a;
    if(mask<.45)discard;
    col=vec3(.976,.86,.648)*(.85+.17*soft);
  }else if(finish==19){
    #ifdef SALMON_ROE
    // Follow the refracted sight line to the off-centre oil droplet. The
    // membrane stays depth-writing so tightly packed eggs need no alpha sort.
    vec2 ripple=vec2(cloud(56.*P.xz+37.*P.y),cloud(59.*P.zx-41.*P.y))-.5;
    vec3 film=normalize(n+vec3(ripple.x,ripple.y,-ripple.x)*(.19+.15*tint.x));
    vec3 ray=refract(-v,film,1./1.35);
    float travel=-dot(oilRay,ray);
    float distance=length(oilRay+travel*ray);
    float haze=smoothstep(1.4,4.7,travel);
    float core=(1.-smoothstep(.35-.25*haze,1.26+.54*haze,distance))*(.75-.58*haze);
    // Light through a short path at the edge is honey-coloured. The recessed
    // layer and the contact areas absorb more light than the exposed crowns.
    float edge=1.-facing;
    float crown=smoothstep(.54,.687,P.y);
    float bounced=cloud(29.*(P.xz+.09*ray.xz));
    float glow=.11*soft+.26*tint.x+.19*edge+.57*bounced+.22*ripple.x;
    float caustic=beam(facing-.51,.21)*(1.-soft)*bounced;
    col=mix(vec3(.676,.122,.001),vec3(.883,.469,.032),glow);
    col+=vec3(.16,.29,.066)*caustic;
    col=mix(col,vec3(.768,.128,.014),core);
    col*=.81+.14*crown+.07*ripple.y+.06*n.y;
    col*=1.-.17*rim;
    r=reflect(-v,film);
    float wet=.44*softbox(r,vec3(-3.7,6.6,3.3),vec2(4.2,5.5))
             +.52*softbox(r,vec3(3.6,3.8,-.6),vec2(1.4,5.4))
             +.63*softbox(r,vec3(-.2,5.8,-4.),vec2(5.,2.));
    col=mix(col,vec3(1.,.965,.931),crown*(wet*(.94+.34*tint.y)+.039*key+.11*rim));
    #else
    // A translucent amber core under a wet membrane. Keep the pigment fixed
    // in the tin as the softbox highlight travels across each uneven grain.
    float tone=cloud(9.*P.xz);
    float glow=.34+.41*soft+.18*facing+.07*tone;
    col=mix(vec3(.63,.09,.009),vec3(1.,.437,.065),glow*glow);
    col*=.70+.30*smoothstep(.57,.694,P.y);
    col+=.40*pow(key,3.)+.085*strip*strip+.09*rim+.045*ribbon;
    #endif
  }else if(finish==33){
    col=vec3(.67,.163,.012);
  }else if(finish==20){
    float grain=noise2(floor(vec2(P.x*27.,(P.z+P.y)*630.)));
    col=vec3(.991,.982,.966)*(.35+.29*metal+.21*soft+.085*window+.036*grain);
    col*=1.-.25*beam(P.y-.669,.046);
  }else if(finish==21){
    col=vec3(.73,.766,.698)*(.79+.20*soft)+.052*strip;
  }else if(finish==22){
    col=vec3(.047,.065,.078)+.05*soft;
  }else if(finish==23){
    // EPS beads and a soft falloff towards the recessed floor of the box.
    vec2 uv=P.xz+P.y*vec2(.73,.83);
    float bead=cloud(uv*111.);
    float inside=1.-smoothstep(.97,1.02,max(abs(P.x+.06)/1.21,abs(P.z-.349)/.805));
    col=vec3(.984,.985,1.)*(.711+.21*soft+.071*bead+.029*rim);
    col*=1.-inside*.18*(1.-smoothstep(.16,1.16,P.y));
  }else if(finish==24){
    // White laminate with fine irregular frost anchored in object space.
    vec2 frostUV=P.xz+P.y*vec2(.64,.83);
    float frostAmount=cloud(frostUV*6.)*.65+cloud(frostUV*17.)*.35;
    float speckle=cloud(frostUV*151.);
    col=mix(vec3(.82,.855,.88),vec3(.992,.991,.989),frostAmount);
    col*=.754+.205*soft+.073*top+.055*(speckle-.5);
    col+=.023*rim+.021*key+.011*ribbon;
  }else if(finish==25){
    col=vec3(.977,.982,.985)*(.82+.168*soft)+.032*strip;
  }else if(finish==27){
    float brush=noise2(floor(vec2(P.x+P.z,P.y)*vec2(23.,420.)));
    col=vec3(.997,.99,.982)*(.26+.32*metal+.21*soft+.095*window+.024*brush);
  }else if(finish==28){
    col=vec3(.032,.067,.135)*(.78+.46*soft)+.115*strip+.084*ribbon+.16*rim;
  }else if(finish==29){
    float tone=cloud(19.*P.xz);
    float sheen=pow(key,3.)+.32*pow(.7*strip,3.)+.09*ribbon;
    col=mix(vec3(.032,.030,.029),vec3(.103,.091,.065),tone)*(.29+soft)
      +(.36+.24*tone)*sheen+.072*rim;
    col*=.52+.48*smoothstep(.475,.521,P.y);
  }else if(finish==30){
    // A thick acrylic edge absorbs more light than the broad faces.
    float edge=smoothstep(.04,.79,sheetEdge);
    col=mix(vec3(.58,.65,.71),vec3(.145,.186,.21),edge)+.24*strip+.16*key;
    alpha=.079+.22*rim+.073*strip+.035*key+.52*edge;
  }else if(finish==31){
    col=vec3(.034,.042,.044)+.025*soft+.036*ribbon+.044*strip;
  }else if(finish==32){
    col=vec3(.96,.883,.71);
  }else if(finish==34){
    col=vec3(.082,.25,.68)+vec3(.083,.16,.265)*soft+.056*strip+.061*window;
  }else if(finish==36){
    col=vec3(.16,.88,.57)+.08*soft;
  }else if(finish==37){
    col=vec3(.94,.21,.15)+.09*soft;
  }else if(finish==26){
    col=vec3(.652,.71,.752)*(.8+.24*soft)+.05*strip;
  }else{
    col=vec3(.955,.955,.94)*(.83+.17*soft);
  }
  if(finish>=24 && finish<=26){
    // Occlusion on the lower pack follows the rigid upper pack's footprint.
    vec2 uv=mat2(.99619,.08716,-.08716,.99619)*(vec2(P.x,-P.z)+vec2(.22978,.32748));
    float edge=max(abs(uv.x)-1.22,abs(uv.y)-.765);
    col*=1.-.26*(1.-smoothstep(-.04,.18,edge))*(1.-smoothstep(.243,.28,P.y));
  }
  float occlusion=finish<2?.031:.125;
  col*=1.-occlusion*exp(-max(0.,P.y)*18.);
  #ifdef COLD_BAYS
    // Light falls off towards the rear, between the insulated side walls.
    vec3 local=P-origin;
    vec2 bay=abs(vec2(abs(local.x+.4)-.5845,local.y-.95));
    if(bay.x<.556 && bay.y<.545 && local.z>-.61 && local.z<.602){
      float depth=smoothstep(-.6,.68,local.z);
      col*=.39+.492*depth-.085*smoothstep(.43,.54,max(bay.x,bay.y));
    }
  #endif
  #ifdef WORK_SURFACE
    // These are actual footprint shadows, evaluated on the tray, weighing
    // plate or vacuum bed, even where the initial camera could not see.
    if(finish==2){
      // Warm, rolled metal with soft side reflections and a satin face.
      float sheen=clamp(.24+.27*soft+.45*strip+.23*ribbon+.13*rim-.24*beam(r.x-.31,.29),0.,1.);
      vec3 goldWall=mix(vec3(.49,.291,.086),vec3(1.,.916,.752),sheen);
      vec3 goldFace=mix(vec3(.672,.481,.229),vec3(1.,.929,.797),
        clamp(.11+.60*window+.29*soft+.063*strip+.11*key,0.,1.));
      col=mix(goldWall,goldFace,top)+.12*beam(n.y-.68,.19);
    }
    vec2 uv=P.xz/levels.z+.5;
    if(abs(P.y-levels.x)<.001 && (finish==27 || finish==14)){
      float shade=texture2D(lowerShade,uv).r;
      if(finish==27)col=mix(col,vec3(.856,.847,.835),.41);
      col*=1.-1.36*shade;
      if(finish==14)col*=.91;
    }
    if(abs(P.y-levels.y)<.001 && finish==20)col*=1.-1.25*texture2D(upperShade,uv).r;
  #else
  // Use only the radiance of the matching visible surface, in the original
  // camera coordinates. Depth rejection prevents labels crossing onto backs,
  // the interior, through holes, or from one stacked can onto the next.
  vec3 q=lightSpace.xyz/lightSpace.w*.5+.5;
  float depth=texture2D(referenceDepth,q.xy).x;
  float aligned=dot(normalize(eye-P),v);
  float visible=1.-smoothstep(.00004,.00023,abs(depth-q.z));
  float matchView=smoothstep(.72,1.,aligned)*fidelity;
  #ifdef SALMON_ROE
  // Keep the studio hand-off short so baked glints don't cling to moving eggs.
  matchView=smoothstep(.95,1.,aligned)*fidelity;
  #endif
  float weight=finish==30?0.:visible*matchView;
  #ifdef TC_ROLL
  if(hasArtwork && finish==12)weight=0.;
  #endif
  // The reference already includes reflections transmitted by the sleeve.
  // Fade in the live acrylic highlights as the viewing angle changes.
  if(finish==13)alpha*=1.-matchView;
  vec3 lit=texture2D(studioLight,q.xy).rgb;
  col=mix(col,lit,weight);
  #endif
  #ifdef TC_IMPRINT
    col=imprint(col,(P-origin).xzy*vec3(1.,-1.,1.),soft);
  #endif
  #ifdef WRAPPER
    alpha*=1.-smoothstep(0.,.18,opening);
  #endif
  gl_FragColor=vec4(clamp(col,0.,1.),alpha);
}`,hy={"Polished fold":1,Champagne:2,"Gilt tin plate":2,"Satin steel":3,"Bright silver":3,"Drawn aluminium":3,"Cobalt tin enamel":4,"OT gold ink":5,"Foil ink":5,"Mother of pearl":6,"Black polymer":7,Graphite:7,Silicone:8,"Silicone liner":8,"Cardboard core":9,"Release liner":10,"Wound stock":11,"Label print":12,"Clear smoked acrylic":13,Porcelain:14,"Lid seal":8,"Key satin":2,Velvet:16,"Charcoal lining":16,Rubber:16,"Royal Oscietra paper":17,"Printed foil":18,"Roe membrane":19,"Salmon bed":33,"Brushed inox":20,"LCD grey":21,"LCD ink":22,"Expanded polystyrene":23,"Frozen pouch":24,"Welded film":25,"Frost emboss":26,"Cabinet steel":27,"Midnight enamel":28,"Sturgeon roe":29,"Clear pressure plate":30,"Display glass":31,"Display warm white":32,Gunmetal:15,"Blue LCD":34,"Status green":36,"Stop red":37,"Gauge needle":37};function uy({photo:i,direction:t}){let[e,n,s]=i.position,[r,o,a]=t,l=new Ie(Math.atan(18/i.lens)*360/Math.PI,1,.25,100);return l.position.set(e,s,-n),l.lookAt(new V(e-r,s-a,-n+o)),l.updateMatrixWorld(),l.projectionMatrix.elements[8]=2*i.shift[0],l.projectionMatrix.elements[9]=2*i.shift[1],l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),l}function Qf(i,t,e,n,s,r,o){let a=t.group(e),l=t.group(a),c=t.group(a),h=uy(i),u=new ue().multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),f=is?512:768,p=i.supports?null:new Ke(f,f,{depthTexture:new vn(f,f)}),{key:x,hinges:y=[],lids:m,supports:d}=i,[v]=y,A=Zf(x,o,v),M=(m||y).map((it,Bt)=>({...it,group:Bt?t.group(a):c,points:ut(it.moving)})),S=new V(0,1,0);v?.axis==="X"&&S.applyAxisAngle(new V(1,0,0),v.angle*Math.PI/180);let _={opening:{value:0},sheetNormal:{value:S},reference:{value:u},eye:{value:h.position},studioLight:{value:i.image},referenceDepth:{value:p?.depthTexture},ink:{value:i.art}},g={value:1},b={value:1},L=x==="gift",w=x==="empty",C=x==="printed",R=x.startsWith("vacuum"),P=x==="roe"||x==="cooler",D=new V(-i.center[0],-i.center[2],i.center[1]);_.origin={value:D},d&&(_.levels={value:new V(d[0],d[1]??-1,i.span)},_.lowerShade={value:null},_.upperShade={value:null});let F=cl(Uint8Array.from(atob(i.data),it=>it.charCodeAt(0))),U=[],N={},k=0,B=0;for(let[it,Bt,ft,Nt]of i.groups){let I=new Int16Array(F.buffer,F.byteOffset+k,Bt*6);k+=I.byteLength;let T=new Uint16Array(F.buffer,F.byteOffset+k,ft);k+=T.byteLength;let q=new we;for(let gt=6;gt<I.length;gt++)I[gt]+=I[gt-6];for(let gt=1;gt<ft;gt++)T[gt]+=T[gt-1];for(let[gt,Ft,O]of[["position",0,i.units||1e4],["normal",3,127]]){let rt=new Float32Array(Bt*3);for(let dt=Ft,yt=0;yt<rt.length;dt+=6,yt+=3)rt[yt]=I[dt]/O,rt[yt+1]=I[dt+2]/O,rt[yt+2]=-I[dt+1]/O;q.setAttribute(gt,new Ge(rt,3))}q.setIndex(new Ge(T.slice(),1));let lt=x==="opener"&&it==="Champagne"?0:it==="Graphite"&&x!=="spatula"?15:hy[it];if(lt===void 0)throw Error("Missing finish "+it);let ht=x==="roe"&&lt===19&&i.roeFaces&&i.roeOil;if(ht){let gt=new Ge(new Float32Array(Bt*4),4),Ft=i.roeFaces*3;for(let O=0;O<ft;O+=Ft){let[rt,dt,yt,wt]=i.roeOil.slice(B,B+4);B+=4;for(let At=O;At<O+Ft;At++)gt.setXYZW(T[At],rt,yt,-dt,wt)}q.setAttribute("oil",gt)}let St=x==="sterile"&&(lt===13||lt===14),Ct=lt===13||lt===30||St,ot=new De({vertexShader:ly,fragmentShader:cy,uniforms:{..._,finish:{value:lt},fidelity:Nt?b:g},defines:ht?{SALMON_ROE:1}:d?{WORK_SURFACE:1}:x==="cold-table"?{COLD_BAYS:1}:i.key==="125g"?{AJAR:1}:i.key==="easy-open"?{PULL_TAB:1}:{},side:Xe,transparent:Ct,depthWrite:!Ct,forceSinglePass:!0});St&&(ot.defines.WRAPPER=1),x==="stapled"&&lt===3&&(ot.defines.CLIP=1),A?.(ot,lt,Nt);let ct=t.mesh(Nt?M[Nt-1]?.group??c:l,q,ot);i.panel&&(N[it]=ct),x==="easy-open"&&(ct.userData.peel=Nt),(lt===13||lt===30||lt===18)&&U.push(ct)}if(d){let it=function(Bt){let ft=k+65536*(Bt+1),Nt=new Zi(F.slice(ft,ft+65536),256,256,zs);return Nt.minFilter=Nt.magFilter=$e,Nt.needsUpdate=!0,Nt};_.lowerShade.value=it(0),_.upperShade.value=d.length>1?it(1):_.lowerShade.value}function z(){if(d)return;let it=s.getRenderTarget(),Bt=new Ds({side:Xe});r.overrideMaterial=Bt,s.setRenderTarget(p);try{for(let ft of U)ft.visible=!1;s.render(r,h)}finally{for(let ft of U)ft.visible=!0;s.setRenderTarget(it),r.overrideMaterial=null,Bt.dispose()}}z();let X=t.group(a),Q=t.texture(it=>{let Bt=it.createImageData(256,256);for(let ft=0;ft<65536;ft++)Bt.data[ft*4+3]=F[k+ft];it.putImageData(Bt,0,0)},256,256);Q.opacity=x==="opener"?.55:.88,t.plane(X,Q,i.span,i.span,.007,-.001,.008,-Math.PI/2).renderOrder=-2;let et=w&&t.shadow(X,2.77,2.77,D.x-.7,-.002,D.z-.38,.35),H=t.group(a);for(let it of M){let[Bt,ft,Nt]=it.pivot;it.pivot=D.clone().add(new V(Bt,Nt,-ft)),it.group.position.copy(it.pivot);for(let I of it.group.children)I.position.copy(it.pivot).negate()}let J=M.length?M[0].pivot:w?D.clone().add(new V(1.01,0,.88)):new V(0,C?.48:.61,0);if(!M.length){for(let it of c.children)it.position.copy(J).negate();c.position.copy(J)}let at=x==="easy-open"?Kf(c,H,t,o):null,Z=m&&$f(x,M,H,t,o,D);function j(it,Bt){if(_.opening.value=it,at)at.draw(it);else if(Z)Z(it);else if(v)for(let[ft,Nt]of M.entries()){let I=ft?Bt:it;Nt.group.rotation[Nt.axis==="X"?"x":"y"]=(I-1)*Nt.angle*Math.PI/180}else if(w){let ft=1-it,{aspect:Nt}=pn(o.dataset.size),I=2.138*.815/3.11*Nt;l.scale.y=(I-.029)/.503,c.rotation.x=ft*Math.PI,c.position.set(J.x-1.71*ft,I*ft+1.47*Math.sin(ft*Math.PI),J.z-1.26*ft),Q.opacity=.88*it,et.visible=ft>0,et.material.opacity=.21*ft}else if(C||R){if(c.rotation.set(.79*it,-.12*it,-.1*it),c.position.copy(J).addScaledVector(tt,it),it>.01&&!H.children.length){let ft=C?1.204:1.168,Nt=x==="vacuum-black"?.47:C?.613:.61,I=ft/1.422;H.scale.setScalar(I),H.position.y=Nt-.648*I,rs(H,t,o.clientWidth<760,1)}H.visible=it>.01}!v&&!at&&!m&&(b.value=g.value*(w?it:1-it))}let tt=new V(.84,1.47,-1.32);function Et(){let it=a.visible;a.visible=!0;for(let Bt of e.children)Bt!==a&&(Bt.visible=!1);X.visible=H.visible=!1,l.scale.setScalar(1),c.position.copy(J),c.rotation.set(0,0,0),_.opening.value=0,at?.draw(0);for(let Bt of M)Bt.group.position.copy(Bt.pivot),Bt.group.rotation.set(0,0,0);c.scale.setScalar(1),z(),X.visible=!0,a.visible=it}function ut(it){let Bt=[];for(let ft=0;ft<it.length;ft+=3)Bt.push(new V(it[ft],it[ft+2],-it[ft+1]));return Bt}let bt=ut(i.bounds),mt=i.fixed?ut(i.fixed):bt,[nt,pt,vt]=i.direction,It=Math.atan2(nt,-pt),Mt=Math.atan2(vt,Math.hypot(nt,pt)),Yt=new V(0,Math.max(...bt.map(it=>it.y))/2,0),Rt=new V(nt,vt,-pt).normalize(),Xt=h.position.clone().sub(Yt).dot(Rt),Kt=h.position.clone().addScaledVector(Rt,-Xt),ne=new V,W=new V,be=D.clone().add(new V(0,.45,0));function te(it,Bt,ft,Nt,I=ft){j(ft,I);let T=it+It,q=Math.max(.12,Math.min(1.55,Mt+Bt)),lt=1-Math.cos(it)*Math.cos(Bt),ht=P?1-ft:x==="125g"?Math.abs(2*ft-1):m||at?ft:0,St=Math.max(v?1-Math.min(ft,I):0,Math.min(1,lt*7),Math.min(1,ht*4));v&&(g.value=Math.max(0,1-St*4)**2,b.value=g.value),(m||at)&&(g.value=P?Math.max(0,1-St*6)**2:Math.max(0,1-ht*5),b.value=g.value);let Ct=L||w?1-ft:C||R?ft:0,ot=Math.max(St,Ct);W.copy(Kt).lerp(Yt,ot),w&&(W.x-=Ct*.855,W.z-=Ct*.63,W.y+=Math.sin(Ct*Math.PI)*.77),L&&(W.y-=Ct*.93),(C||R)&&W.addScaledVector(tt,ft*.59),Nt&&W.lerp(be,.94),n.position.set(Math.cos(q)*Math.sin(T),Math.sin(q),Math.cos(q)*Math.cos(T)).multiplyScalar(Xt).add(W),n.lookAt(W),n.updateMatrixWorld();let ct=1/0,gt=-1/0,Ft=1/0,O=-1/0;function rt(qt,kt){ne.copy(qt),kt&&ne.sub(kt.pivot).applyMatrix4(kt.group.matrix),ne.applyMatrix4(n.matrixWorldInverse);let Ut=-ne.x/ne.z,ee=-ne.y/ne.z;ct=Math.min(ct,Ut),gt=Math.max(gt,Ut),Ft=Math.min(Ft,ee),O=Math.max(O,ee)}for(let qt of mt)rt(qt);for(let qt of M){qt.group.updateMatrix();for(let kt of qt.points)rt(kt,qt)}if(at)for(let qt of at.points)rt(qt);let dt=36/i.photo.lens,yt=Math.min(n.aspect,1),wt=Math.max((gt-ct)/n.aspect,O-Ft,dt*.64/yt)/.8,At=dt/yt;!L&&!w&&!C&&!R&&(At+=(wt-At)*St),L&&(At*=Nt?.65:1-.23*Ct),w&&(At*=1-.28*Ct**4),(C||R)&&(At*=1+.76*ft),n.fov=Math.atan(At/2)*360/Math.PI,n.updateProjectionMatrix();let Zt=n.projectionMatrix.elements,xt=L||w||C||R?0:St;Zt[8]=2*i.photo.shift[0]*(1-ot)*dt/(At*n.aspect)+(gt+ct)*xt/(At*n.aspect),Zt[9]=2*i.photo.shift[1]*(1-ot)*dt/At+(O+Ft)*xt/At,n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),s.render(r,n)}function le(it,Bt){let ft=new Rr;ft.setFromCamera({x:it,y:Bt},n);let Nt=M.length?M.map(T=>T.group):[c];if(at)for(let T of c.children)T.geometry.computeBoundingSphere();let[I]=ft.intersectObjects([l,...Nt,...H.visible?[H]:[]],!0).filter(({object:T})=>!T.material.defines?.WRAPPER);if(I){if(Nt.includes(I.object.parent))return"lid";if(i.panel){let T=I.point.sub(D);for(let[q,[lt,ht,St]]of Object.entries(i.panel.buttons))if(Math.hypot(T.x-lt,T.y-St,T.z+ht)<.154)return q}}}return{draw:te,root:a,restore:Et,pick:le,display:N,origin:D}}function td({screen:i,gauge:t},{root:e,display:n,origin:s},r,o,a){let[l,c,h,u,f]=i,p=n["Blue LCD"].material.uniforms.finish,x=n["Status green"].material.uniforms.finish,y=n["Gauge needle"],m=r.group(y.parent,s.x+t[0],s.y+t[1],0);m.add(y),y.position.copy(m.position).negate();let d=r.plane(e,new Ci({color:12577535}),1,f*.22,0,s.y+h,s.z-c+.002,0),v=!0,A=3,M=0,S;function _(R){d.visible=v&&R>0,d.scale.x=u*.83*R,d.position.x=s.x+l-.415*u+d.scale.x/2,o()}function g(){clearTimeout(S),M&&a(!0),M=0,p.value=v?34:31,x.value=v?36:31,_(0)}function b(){let R=M-performance.now();if(R<=0)return g();_(R/(A*2e3)),S=setTimeout(b,250)}function L(R){if(R==="power")return v=!v,g();if(R==="stop")return g();if(!(!v||M)){if(R==="start")return a(!1),M=performance.now()+A*2e3,b();R==="program"?A=A<3?3:A<5?5:1:A=Math.max(1,Math.min(5,A+(R==="plus"?1:-1))),_(A/5)}}function w(R){let P=A*2e3-(M-performance.now()),D=M?R?1:Math.max(0,Math.min(1,(P-720)/Math.min(3200,A*1e3))):0;m.rotation.z=4.18*D*D*(3-2*D),M&&D<1&&o()}function C(){v=!0,A=3,g()}return{advance:w,press:L,reset:C,stop:g,get running(){return!!M}}}var fy=[{id:"10g",size:"10 g",unitsPerCarton:500,estimateCents:38e3},{id:"20g",size:"20 g",unitsPerCarton:500,estimateCents:39800},{id:"30g",size:"30 g",unitsPerCarton:500,estimateCents:40700},{id:"50g",size:"50 g",unitsPerCarton:500,estimateCents:49300},{id:"100g",size:"100 g",unitsPerCarton:300,estimateCents:60180},{id:"250g",size:"250 g",unitsPerCarton:120,estimateCents:36310},{id:"500g",size:"500 g",unitsPerCarton:100,estimateCents:38270},{id:"1000g",size:"1 kg",unitsPerCarton:36,estimateCents:17160}],ed=new Map(nl.map(([i,t,e])=>[i,{diameterMm:Number(t),heightMm:Number(e)}]));function nd(i){if(!ed.has(i.size))throw Error("Missing reference dimensions for "+i.size);return{...i,...ed.get(i.size)}}var dy=[{id:"125g",size:"125 g",referenceUnitsPerCarton:300},{id:"200g",size:"200 g",referenceUnitsPerCarton:140}].map(nd),mh=fy.map(nd),cS=mh.map(({size:i,unitsPerCarton:t})=>[i,t]);var gS=new Map(mh.map(i=>[i.size,i.unitsPerCarton]));function py(i){let{size:t,material:e,finish:n,gift:s,logo:r,logoFile:o,scale:a,rotation:l,x:c,y:h,ink:u,boxLogo:f,boxLogoFile:p}=i,x={size:t,material:e,finish:n,gift:s,logo:r,logoFile:o,scale:a,rotation:l,x:c,y:h,ink:u};return i.options&&Object.assign(x,{options:Hf(i.options),boxLogo:f,boxLogoFile:p}),i.gift&&i.boxSize&&(x.boxSize=i.boxSize),i.gift&&i.boxMatch&&i.options?.boxMode==="match"&&(x.boxMatch={...i.boxMatch}),x}function my(i){let{logoFile:t,boxLogoFile:e,...n}=py(i),s=n.options,r=n.gift&&s?.boxMode==="independent";r||delete n.boxLogo,s&&(n.finish!=="Custom"&&(delete s.color,delete s.colorRef),s.method!=="label"&&(delete s.labelColor,delete s.borderColor),s.seal==="none"&&(delete s.sealText,delete s.sealColor),(s.seal==="none"||!n.logo)&&delete s.sealLogo,n.boxLogo||delete s.boxOriginal,n.gift||(delete s.accessories,delete s.insert,delete s.boxMode),r||(delete s.boxText,delete s.boxColor,delete s.boxInk,delete s.boxScale));let o=n.boxMatch,a=o?.logo?o.logoFile:n.boxLogo?e:null;return o&&delete o.logoFile,{design:n,logo:n.logo?t:null,boxLogo:a}}function id(i){if(!i)return!1;if(i.logo||i.gift||i.size!=="30 g"||i.material==="Aluminium"||i.finish!=="Gold")return!0;let t=my(i).design.options;return!!t&&Object.entries(t).some(([e,n])=>n!==Ye[e]&&(e!=="textColor"||t.brand||t.caption||t.variety||t.showWeight)&&(e!=="bodyColor"||t.bodyText||t.location!=="lid"))}function sd(i,t,e,n){let s=t.domElement,r=i.closest(".live"),o=si(e,!!r),a=new Ie(21,1,.1,230),l=new Di,c=new xn,h=o.group(c),u=new Map,f,p,x=0,y=new V,m=new Map,d=i.closest("#designer")?.tinDesign,v=d&&document.querySelector(".project-recap canvas"),A=v?.getContext("2d"),M=!!A;A&&i.addEventListener("design",()=>{M=!0});let S=!i.dataset.mesh&&ii(o,i,d),_=i.querySelector("[data-lid]"),g=i.dataset.mesh==="easy-open",b=!!(i.dataset.mesh&&_&&i.dataset.mesh!=="cold-table"),L=i.dataset.mesh==="125g"?.5:+(_?.getAttribute("aria-expanded")==="true"),w=i.querySelector("[data-right-door]"),C=!0,R=1,P=i.querySelector("[data-framing]"),D=-.367,F=!1,U="studio",N=0,k=0,B=i.querySelectorAll("[data-pose]"),z=s.getAttribute("aria-label");d&&Ef(i);let X=i.querySelector("[data-pose=box]"),Q=i.closest("#designer")?.querySelector("[data-seal-view]"),et=!1,H=()=>d&&i.dataset.part,J=()=>H()==="tin"||H()!=="box"&&!!i.dataset.group&&i.dataset.group!=="gift",at={combined:-.36,closure:.28},Z=()=>bt==="gift"&&(H()==="box"||H()!=="tin"&&!et),j=()=>({body:"side",both:"combined",lid:"top"})[d.options?.location]||"top",tt=()=>U==="top"&&!!i.artwork&&d?.options?.location!=="body";function Et(st){U=st;for(let Ht of B)Ht.setAttribute("aria-pressed",Ht.dataset.pose===st);i.classList.toggle("placing",tt()),s.setAttribute("aria-label",tt()?"Sposta il logo trascinandolo o con i tasti freccia.":z)}function ut(st,Ht=st!=="box"&&(st!=="studio"||J())){H()==="box"&&st!=="box"&&(st="studio"),H()==="tin"&&st==="box"&&(st="studio"),et=Ht,Et(st in at||st==="tin"?"studio":st),F=!1,te=0,it=at[st]??0,ft=st==="studio"||st==="tin",be=ft?Z()?D:-.095:0,ht(),lt()}for(let st of B)st.onclick=()=>ut(st.dataset.pose);d&&(Q.onclick=()=>ut(ft&&!Z()?"top":"tin"),i.addEventListener("edit-group",({detail:st})=>{st==="art"?ut(j()):st==="label"?ut("top"):st==="size"?ut("side"):st==="material"||st==="finish"?ut("combined"):bt==="gift"&&ut("studio")}));let bt,mt,nt,pt,vt,It=!1,Mt=0,Yt=0,Rt=null,Xt=1,Kt=1,ne=1,W,be=0,te=0,le=0,it=0,Bt=0,ft=!1,Nt=0,I=matchMedia("(max-width:760px)").matches,T=st=>Math.max(0,Math.min(1,st)),q=st=>st*st*(3-2*st);function lt(){It&&!Mt&&(Mt=requestAnimationFrame(xt))}function ht(){if(_){if(w){for(let[st,Ht,Jt,ve]of[[_,ft,"sinistro","sx"],[w,C,"destro","dx"]]){let xe=Ht?"Chiudi":"Apri";st.textContent=xe+" "+ve,st.setAttribute("aria-label",xe+" lo sportello "+Jt),st.setAttribute("aria-expanded",String(Ht))}return}d&&(i.dataset.subject=Z()?"box":"tin",Q.textContent=ft&&!Z()?"Riapplica il sigillo":"Vedi il sigillo a parte"),_.textContent=ft?"Chiudi":"Apri",_.setAttribute("aria-expanded",String(!!ft)),_.setAttribute("aria-label",_.textContent+(Z()?" il cofanetto":bt==="sterilizer"?" lo sportello":" il coperchio")),P&&(P.hidden=!Z()||!ft,P.textContent=F?"Panoramica":"Dettaglio")}}function St(st){ft=st,ht(),lt()}function Ct(){i.dispatchEvent(new CustomEvent("doorchange",{detail:!ft}))}i.dataset.mesh==="sterilizer"&&i.addEventListener("doorchange",st=>St(st.detail));function ot(st=!1){if(d&&!st)return ut("studio");p?.reset(),bt==="sterilizer"&&!ft&&Ct(),bt==="gift"||i.catalogue?.hinges?(F=st,ft=!0,Bt=1,C=!0,R=1,ht()):f&&_&&(ft=L,ht()),it=te=0,be=f?0:bt==="gift"?D:d?-.095:ft?-.17:.39,lt()}function ct(st){f&&(f.root.visible=!1),u.has(st.key)||u.set(st.key,Qf(st,o,h,a,t,c,i)),f=u.get(st.key),st.panel&&(p??(p=td(st.panel,f,o,lt,St))),f.root.visible=!0,bt=i.dataset.model;let Ht=bt==="sterilizer"&&i.dataset.door==="closed";ft=L,Bt=Number(ft),ot(),Ht&&(ft=!1,Bt=0),ht()}function gt(st){if(st?.detail==="imprint")return lt();if(i.dataset.mesh){if(!st)return ct(i.catalogue);if(i.dataset.mesh!=="vacuum")return lt();let oe=++x;bt!==i.dataset.model&&i.classList.remove("ready"),Zs(i).then(de=>{oe===x&&(ct(de),i.dispatchEvent(new Event("available")))}).catch(()=>{oe===x&&i.dispatchEvent(new Event("unavailable"))});return}if(["placement","ink","scale"].includes(st?.detail)){S.apply(),pt?.apply(),d&&(Z()||U!=="top"&&!Rt)&&ut(j()),lt();return}let Ht=bt;bt=H()==="box"?"gift":i.dataset.model;let Jt=bt==="gift",ve=d||Jt?"custom":bt;if(mt&&(mt.body.visible=!1),nt&&(nt.body.visible=Jt),!m.has(ve)){let oe=ri(o,I,ve,ve==="empty"||!!r&&ve!=="custom");r&&(oe.glow.material.opacity=.14,oe.shade.material.opacity=.28),h.add(oe.body),S?.add(oe.print,!0),d&&(pt=dl(o,i,d,oe)),m.set(ve,oe)}mt=m.get(ve);let xe=d?sl(i,d):!window.TinPrint?.selected,pe=Jt&&xe;if((d||ve==="custom")&&mt.setMaterial(d?.material,pe),d){mt.setFinish(d.finish.toLowerCase(),d.options?.color),mt.setClosure(d.options?.closure),mt.lacquer.visible=rl(i,d),X.hidden=!Jt||H()==="tin";for(let oe of B)["top","side"].includes(oe.dataset.pose)&&(oe.hidden=H()==="box")}Yr(o,mt,pe,lt),mt.body.visible=!0,Jt&&!nt&&(nt=fl(o),h.add(nt.body),S?.add(nt.flap),d&&(vt=pl(o,i,d,nt)));let re=pn(d?.size||i.dataset.size);if(ne=re.diameter,Xt=re.aspect,mt.resize(ne,Xt),W=d?.boxSize?pn(d.boxSize):re,Jt&&nt.resize(W.aspect),Kt=d||i.dataset.size?re.coverage:1,S?.apply(),pt?.apply(),Jt&&vt?.apply(),(!Ht||Jt!==(Ht==="gift")||!d&&Ht!==bt)&&(F=!1,ft=Jt||bt==="empty"||!!d,Bt=Number(ft),ot(),Ht||(le=be),Nt=d?0:1),d){let oe=st?.detail||"";oe==="boxSize"||H()==="box"&&oe==="resume"?(ut("studio"),Bt=1,N=k=0,le=be):Jt&&oe.startsWith("box")?ut("box"):oe==="closure"?ut("closure"):["bodyText","bodyColor","size"].includes(oe)||oe==="brand"&&!i.artwork&&d.options.location==="body"?ut("side"):["logo","location"].includes(oe)?ut(j()):["method","labelColor","borderColor","textColor","brand","caption","variety","showWeight"].includes(oe)||oe.startsWith("seal")&&(!ft||Z())?ut("top"):["gift","accessories","insert","resume","clear"].includes(oe)?ut("studio"):["finish","color","material"].includes(oe)?ut("combined"):!Ht&&J()?i.dispatchEvent(new CustomEvent("edit-group",{detail:i.dataset.group})):Et(U)}else Jt&&st&&ot();ht(),lt()}let Ft=d&&o.shadow(h,2.95,1.2,1.2,-.005,-1.06,.22),O=d&&o.shadow(h,1.48,.46,.99,-.004,-.85,.54);function rt(){if(n.matches||d||f)return 0;let st=i.getBoundingClientRect();return Math.max(-1,Math.min(1,(innerHeight/2-st.y-st.height/2)/innerHeight))}let dt=!is&&(!!i.dataset.mesh||d&&i.closest("#designer").dataset.home!=="true"),yt=!0,wt=null,At=0;function Zt(st){st.type==="pointerdown"&&st.target===s||wt!==null&&(wt=null,lt())}if(dt){let st=i.closest("#designer")||i;for(let Ht of["pointerdown","keydown","design"])st.addEventListener(Ht,Zt,!0)}function xt(st){if(Mt=0,!It||i.hidden||!s.clientWidth||f&&bt!==i.dataset.model)return;let Ht=Math.min(65,st-Yt);Yt=st;let Jt=n.matches?1:1-Math.exp(-Ht/72),ve=rt(),xe=be+te+(bt==="gift"?.075:d?.22:.68)*ve;le+=(xe-le)*(Rt?1:Jt),Math.abs(xe-le)<=9e-4&&(le=xe),Nt=Math.max(0,Nt-(n.matches?1:Ht/560));let pe=d?d.options?.seal!=="none"?950:540:g?1620:i.catalogue?.lids?1e3:720;Bt=re(Bt,Number(ft),pe),w&&(R=re(R,Number(C),pe));function re(Se,ze,Fe=460){let on=n.matches?1:Ht/Fe;return Se+Math.sign(ze-Se)*Math.min(Math.abs(ze-Se),on)}let oe=+(U==="top"||U==="box"),de=+(U==="side");N=re(N,oe),k=re(k,de),(n.matches||U!=="studio")&&(wt=null),wt===0&&(wt=st);let Ce=wt===null?1:T((st-wt)/1250);if(Ce>=1&&(wt=null),At=wt===null?0:Math.sin(Math.PI*Ce)**2,Ut(q(Bt),le-.4*Nt*Nt-.21*At,.1*ve+it+.052*At,Nt),i.classList.add("ready"),wt!==null||N!==oe||k!==de||Math.abs(xe-le)>9e-4||Nt>0||Bt!==Number(ft)||R!==Number(C))lt();else if(A&&M){let Se=Math.max(s.width,s.height),ze=v.width*s.width/Se,Fe=v.height*s.height/Se;A.clearRect(0,0,v.width,v.height),A.drawImage(s,(v.width-ze)/2,(v.height-Fe)/2,ze,Fe),v.hidden=!1,M=!1}}let qt=new V;function kt(st,Ht,Jt,ve){let xe=Math.sin(st),pe=Math.cos(st),re=Math.cos(Ht),oe=Math.sin(Ht),{x:de,z:Ce}=mt.body.position,Se=mt.lid.position;y.set(0,1,0).applyQuaternion(mt.lid.quaternion);function ze(G,K,Y){if(ve){let Tt=nt.flap.rotation.x,Dt=nt.flap.position.y,zt=qr/2*Math.abs(G)+(nt.body.position.y+Dt-Jt)*K,Wt=oi/2*Math.abs(Y)+Math.max(0,-K*Dt),ae=-oi/2*Y+ul*Math.hypot(K,Y),Gt=K*Math.cos(Tt)+Y*Math.sin(Tt),ie=-oi/2*Y+W.aspect*Math.max(.382*Gt,-.004*Gt)+oi*Math.max(0,Y*Math.cos(Tt)-K*Math.sin(Tt));return zt+Math.max(Wt,ie,ae)}let $=y.x*G+y.y*K+y.z*Y,Pt=1.523*Math.hypot(G,Y)+Math.max(0,K*.654*Xt),Lt=Se.x*G+Se.y*K+Se.z*Y+Math.max(0,$*.27*Xt)+1.555*Math.sqrt(Math.max(0,G*G+K*K+Y*Y-$*$));return de*G-Jt*K+Ce*Y+Math.max(Pt,Lt,pt?.sealExtent(G,K,Y)??-1/0)}let Fe=1/(Math.tan(a.fov*Math.PI/360)*(ve?.906:.945)),on=Fe/a.aspect,ai=ze(re*xe+on*pe,oe,re*pe-on*xe),an=ze(re*xe-on*pe,oe,re*pe+on*xe),Je=ze((re-Fe*oe)*xe,oe+Fe*re,(re-Fe*oe)*pe),E=ze((re+Fe*oe)*xe,oe-Fe*re,(re+Fe*oe)*pe);return ve?(qt.set((ai-an)/(2*on),(Je-E)/(2*Fe),0),Math.max((an+ai)/2,(Je+E)/2)):Math.max(an,ai,Je,E)}function Ut(st,Ht,Jt,ve,xe=F,pe=!1){if(f)return p?.advance(n.matches),f.draw(Ht,Jt,st,xe,w?q(R):st);let re=pe?bt==="gift"&&!["tin","open","top","side"].includes(pe):Z();h.scale.setScalar(re?W.diameter:ne),nt&&(nt.body.visible=re),mt.body.visible=!re||(pe?!["case","closed","box"].includes(pe):H()!=="box");let oe=re?0:st,de=pt?.openSeal(oe)??oe,Ce=q(T((de-.23)/.77));d?(mt.body.position.set(-.94*de,0,.54*de),mt.lid.position.set(1.92*Ce,qe*Xt*(1-de)+1.441*de+1.05*Math.sin(Math.PI*de),-1.96*Ce),mt.lid.rotation.set(1.19*Ce,-.19*Ce,0,"YXZ"),Ft.visible=O.visible=de>.5,Ft.material.opacity=.19*Ce**3,O.material.opacity=.53*Ce**12,mt.shade.scale.set(3.35,3.35,1),mt.shade.material.opacity=.49,mt.glow.scale.set(4.09,3.86,1),mt.glow.material.opacity=.18,mt.glow.position.set(.16,-.014,-.12)):(mt.lid.position.set(.82*Ce,qe*Xt+de*1.57,-1.45*Ce),mt.lid.rotation.set(.72*Ce,-.08*Ce,-.12*Ce)),bt!=="empty"&&mt.fill(1,1-de),mt.shade.visible=mt.glow.visible=!re,re?(mt.body.position.x=Oi,nt.flap.rotation.x=-1.674*st):d||(mt.body.position.x=0);let Se=re&&xe?st*q(T((Math.cos(Ht-D)-.35)/.59)):0,ze=re?.67+.19*Se:d?.8-.385*de:r?(bt==="custom"?1.07:.696)-.18*de:.52+.13*de,Fe=pe?+(pe==="top"||pe==="box"):q(N),on=pe?+(pe==="side"):q(k),ai=ze*(1-Fe-on)+Math.PI/2*Fe,an=Math.max(0,Math.min(Math.PI/2,ai+Jt)),Je=(Fe+on)*(1-st);d&&(mt.shade.material.opacity*=1-.8*Je,mt.glow.material.opacity*=1-.58*Je,re&&(nt.ground.material.opacity=(pe?.38:.61)*(1-.82*Je)));let E=re?.42*W.aspect+1.8*st-1.832*Se:.41*Xt+(d?1.28-.41*Xt:1.25)*de,G=21-11*Se;a.fov=G,a.updateProjectionMatrix();let K=d&&!re?(Math.abs(Math.sin(Ht))*.36+Math.max(0,an-.5)*1.32)*de:0,Y=d?3.77+1.4*de+K-(3.77-1.42*Xt)*on:3.47+2.36*de,$=d?3.95+2.29*de:4.32+1.75*de,Pt=Math.max(Y,$/a.aspect)*(d||i.dataset.size?2.23:2.7)*(1+.1*ve),Lt=kt(Ht,an,E,re),Tt=Math.max(4.06,5.23/a.aspect)/(2*Math.tan(G*Math.PI/360)),Dt=re?Lt*(1+.05*ve)*(1-Se)+Se*Tt:d?Math.max(Lt,Math.max(Y,$/a.aspect)*2.65)/(.98+.02*Kt):Math.max(Pt,Lt)/Kt,zt=h.scale.x;if(a.position.set(Dt*Math.cos(an)*Math.sin(Ht),E+Dt*Math.sin(an),Dt*Math.cos(an)*Math.cos(Ht)).multiplyScalar(zt),a.lookAt(0,E*zt,0),re&&(a.translateX(qt.x*zt*(1-Se)),a.translateY(qt.y*zt*(1-Se))),Se&&a.rotateZ(.073*Se),Je){let Wt=Dt*zt;l.top=Wt*Math.tan(G*Math.PI/360),l.right=l.top*a.aspect,l.bottom=-l.top,l.left=-l.right,l.near=a.near,l.far=a.far,l.updateProjectionMatrix();let ae=a.projectionMatrix.elements,Gt=l.projectionMatrix.elements;for(let ie=0;ie<16;ie++)ae[ie]=ae[ie]*(1-Je)+Gt[ie]*Je*Wt;a.projectionMatrixInverse.copy(a.projectionMatrix).invert()}t.render(c,a)}function ee(){let st=s.clientWidth,Ht=s.clientHeight;!st||!Ht||(ni(t,st,Ht),a.aspect=st/Ht,a.updateProjectionMatrix(),lt())}function Le(){if(U!=="studio"){let st=U==="top"||U==="box";Et("studio"),it=st?.68:-.69,N=k=0}F&&(F=!1,ht())}function fn(st){Le(),te+=st*Math.PI/6,lt()}function $s(st){Le(),it=Math.min(1.1,Math.max(-.69,st)),lt()}_?.addEventListener("click",()=>{if(U!=="studio")return ut("studio",!Z());if(d&&!Z()&&!ft&&Object.values(at).includes(it))return ut("tin");if(bt==="sterilizer")return Ct();if(p?.running)return p.stop();ft=!ft,F=!1,ht(),lt()}),w?.addEventListener("click",()=>{C=!C,ht(),lt()}),P?.addEventListener("click",()=>{d&&F?ut("studio",!1):ot(!F)}),i.querySelector("[data-reset-view]")?.addEventListener("click",()=>ot()),i.querySelectorAll("[data-turn]").forEach(st=>st.addEventListener("click",()=>fn(Number(st.dataset.turn))));function Bi(st,Ht){d.x=st,d.y=Ht,i.dispatchEvent(new CustomEvent("design",{detail:"placement"}))}function xl(){let st=mt.print.localToWorld(new V(0,.248,0)).project(a),Ht=mt.print.localToWorld(new V(jc,.248,0)).project(a);return Math.max(1,Math.abs(Ht.x-st.x)*s.clientWidth/2)}s.addEventListener("keydown",st=>{if(["ArrowRight","ArrowLeft","ArrowUp","ArrowDown","Home"].includes(st.key)){if(st.preventDefault(),tt()){let Ht=st.shiftKey?.05:.01;st.key==="Home"?Bi(0,0):Bi(d.x+Ht*((st.key==="ArrowRight")-(st.key==="ArrowLeft")),d.y+Ht*((st.key==="ArrowDown")-(st.key==="ArrowUp")));return}st.key==="Home"?ot():st.key==="ArrowRight"||st.key==="ArrowLeft"?fn(st.key==="ArrowRight"?1:-1):$s(it+(st.key==="ArrowUp"?.12:-.12))}}),s.addEventListener("pointerdown",st=>{!st.isPrimary||st.button!==0||(s.setPointerCapture(st.pointerId),Rt={x:st.clientX,y:st.clientY,angle:te,tilt:it},tt()&&((Bt||N!==1)&&(Bt=le=k=0,N=1,Ut(0,0,0,0)),Object.assign(Rt,{px:d.x,py:d.y,r:xl()})))}),s.addEventListener("pointermove",st=>{if(!(!Rt||!st.isPrimary)){if(b&&!Rt.moved){if(Math.hypot(st.clientX-Rt.x,st.clientY-Rt.y)<6)return;Rt.moved=!0}if(Rt.r)return Bi(Rt.px+(st.clientX-Rt.x)/Rt.r,Rt.py+(st.clientY-Rt.y)/Rt.r);wt!==null&&(Rt.angle=le-be-.21*At,Rt.tilt=it+.052*At,wt=null),U!=="studio"&&(Le(),Rt.tilt=it),te=Rt.angle-(st.clientX-Rt.x)*Math.PI*2/s.clientWidth,$s(Rt.tilt+(st.clientY-Rt.y)*1.45/s.clientHeight)}}),s.addEventListener("pointerup",st=>{if(!b||!st.isPrimary||!Rt||Rt.moved||Math.hypot(st.clientX-Rt.x,st.clientY-Rt.y)>=6)return;let Ht=s.getBoundingClientRect(),Jt=(st.clientX-Ht.left)*2/Ht.width-1,ve=1-(st.clientY-Ht.top)*2/Ht.height,xe=f.pick(Jt,ve);xe==="lid"?_.click():xe&&p?.press(xe)}),s.addEventListener("lostpointercapture",()=>{Rt=null}),i.addEventListener("design",gt),S&&!d&&window.addEventListener("tc-print",()=>gt()),!d&&!i.dataset.mesh&&window.addEventListener("scroll",lt,{passive:!0}),n.addEventListener("change",lt),new ResizeObserver(ee).observe(s),new IntersectionObserver(st=>{for(let Ht of st)It=Ht.isIntersecting&&Ht.intersectionRatio>0,!It||Ht.intersectionRatio<.04?(yt=!0,wt=null):yt&&Ht.intersectionRatio>=.32&&(yt=!1,dt&&!n.matches&&!Rt&&!F&&U==="studio"&&!i.closest("dialog")&&(wt=0));It&&ee()},{threshold:[0,.04,.32],rootMargin:dt?"-56px 0px 0px":"0px"}).observe(s),s.addEventListener("webglcontextlost",st=>{st.preventDefault(),It=!1,i.classList.remove("ready")}),s.addEventListener("webglcontextrestored",()=>{for(let st of u.values())st.restore();for(let st of u.values())st.root.visible=st===f;It=!0,ee()}),d&&(d.preview=async(st="studio",Ht=!1)=>{if(t.getContext().isContextLost()||!e.image?.width)return null;mt.example&&await mt.labelReady;let Jt=document.createElement("canvas"),ve=bt==="gift",xe=ve&&(st==="current"?Z():!["tin","open","top","side"].includes(st)),pe=d.options,re=pe&&(pe.bodyText||pe.location!=="lid"),oe=pe&&(pe.seal!=="none"||pe.closure!=="standard"),de=!Ht&&st==="studio"&&(re||ve||oe),Ce=!Ht&&["tin","case","set"].includes(st);Jt.width=Ht?xe?2048:2560:Ce?560:de?1680:xe?1320:1680,Jt.height=Ht?xe?2560:1920:Ce?530:de&&ve?2220:xe?1480:1140;let Se=Jt.getContext("2d"),ze=Se.createRadialGradient(Jt.width/2,Jt.height/2,0,Jt.width/2,Jt.height/2,Jt.width*.63);ze.addColorStop(0,"#fafafa"),ze.addColorStop(1,"#efefee"),Se.fillStyle=ze,Se.fillRect(0,0,Jt.width,Jt.height);let{width:Fe,height:on}=s,ai=a.aspect,an=Math.round(Jt.width*(xe&&!de?.21:.16)),Je=Math.round(an*e.image.height/e.image.width),E=Math.round(Jt.width*.028),G=Jt.height-Je-E*2;function K(Lt,Tt,Dt,zt,Wt){if(t.setSize(zt,Wt,!1),s.width!==zt||t.getContext().drawingBufferHeight!==Wt)return!1;if(a.aspect=zt/Wt,a.updateProjectionMatrix(),Lt==="current")Ut(q(Bt),le,it,0);else{let ae=["studio","open","case","set"].includes(Lt),Gt=ae?ve&&Lt!=="open"?D:-.095:Lt==="closed"?.27:0;Ut(Number(ae),Gt,Lt==="tin"?-.23:0,0,!1,Lt)}return Se.drawImage(s,Tt,Dt),!0}let Y=st!=="current"&&!i.artwork&&id(d),$=mt.paper?.visible,Pt=mt.lacquer.visible;try{if(Y&&(mt.paper&&(mt.paper.visible=!1),mt.lacquer.visible=!1,S.apply(!1),pt.apply(!1)),de&&ve){let Lt=["tin","case","set","closed","top",re?"side":"open"],Tt=Jt.width/2,Dt=Math.floor(G/3);for(let[zt,Wt]of Lt.entries())if(!K(Wt,zt%2*Tt,18+Math.floor(zt/2)*Dt,Tt,Dt-12))return null}else if(de){let Lt=Jt.width/2;if(!K("studio",0,20,Lt,G))return null;let Tt=re?696:G;if(!K("top",Lt,20,Lt,Tt)||re&&!K("side",Lt,Tt+20,Lt,G-Tt))return null}else if(!K(st,0,Math.round(E*.6),Jt.width,G))return null;if(t.getContext().isContextLost())return null;Se.imageSmoothingQuality="high",Se.drawImage(e.image,Jt.width-E-an,Jt.height-E-Je,an,Je)}finally{Y&&(mt.paper&&(mt.paper.visible=$),mt.lacquer.visible=Pt,S.apply(),pt.apply()),t.setSize(Fe,on,!1),a.aspect=ai,a.updateProjectionMatrix(),Ut(q(Bt),le-.4*Nt*Nt,.1*rt()+it,Nt)}return new Promise(Lt=>Jt.toBlob(Lt,"image/png"))}),gt()}var Zr=Math.PI,Js=Zr/2,gl=i=>Math.max(0,Math.min(1,i));function rd(i){let t=gl(i);return t*t*(3-2*t)}function gy(i){i.strokeStyle=i.fillStyle="#312118",i.lineWidth=9,i.lineCap=i.lineJoin="round";for(let t of[70,145])i.beginPath(),i.moveTo(t,152),i.lineTo(t,35),i.moveTo(t-24,59),i.lineTo(t,35),i.lineTo(t+24,59),i.stroke();i.fillRect(31,175,154,10),i.beginPath(),i.arc(336,109,77,Zr,0),i.fill(),i.beginPath(),i.moveTo(336,24),i.lineTo(336,161),i.arc(315,161,21,0,Zr),i.stroke(),i.beginPath(),i.moveTo(509,34),i.lineTo(619,34),i.bezierCurveTo(614,155,514,155,509,34),i.closePath(),i.moveTo(564,126),i.lineTo(564,180),i.moveTo(521,180),i.lineTo(607,180),i.stroke()}function od(i){let{group:t,box:e,plane:n,paper:s,edge:r,inside:o,tape:a,print:l,foil:c,texture:h}=i,u=t(),f=5.02,p=4.46,x=.06,y=h((U,N,k)=>{U.fillStyle="#855f3e",U.fillRect(0,0,N,k),U.strokeStyle="#d4af7d",U.lineWidth=2,U.beginPath();for(let B=0;B<=N;B+=2)U.lineTo(B,k/2+4*Math.sin(B*Math.PI/8));U.stroke()},1024,16);e(u,o,f-.1,.13,p-.1,0,.065,0);function m(U,N){let k=U?p-2*x-.008:f,B=((U?f:p)-x)/2,z=U?1.57:1.64,X=B-.024,Q=t(u);Q.rotation.y=N,e(Q,s,k,z,x,0,z/2,B,.009),e(Q,r,k-.02,x*.9,x-.003,0,z,B,.021);let et=t(Q,0,z,B);return e(et,s,k-.024,X,x,0,X/2,0,.007),n(et,o,k-.04,X-.02,0,X/2,-x/2-.002,0,Zr),n(et,y,k-.045,.045,0,X+.002,0,-Js),et}let d=m(!0,-Js),v=m(!0,Js),A=m(!1,Zr),M=m(!1,0),S=341/900,_=n(u,l,2.67,2.67*S,0,.82,p/2+.003),g=n(u,h(gy,672,216),1.72,.553,f/2+.003,.68,0,0,Js),b=.91,L=1.83,w=e(u,a,f,.008,b,0,1.674,0,.003),C=n(u,c,L,L*S,0,1.68,0,-Js);C.geometry=C.geometry.clone();let R=C.geometry.attributes.uv,P=[-1,1].map(U=>e(u,a,.008,.43,b,U*(f/2+.003),0,0,.003));function D(U){let N=X=>.31-(Js+.31)*rd(X);d.rotation.x=N(U/.37),v.rotation.x=N((U-.05)/.38),A.rotation.x=N((U-.4)/.36),M.rotation.x=N((U-.46)/.36);let k=rd((U-.82)/.18),B=gl((k-.07)/.86);w.visible=B>0,w.scale.x=B,w.position.x=f*(B-1)/2;let z=gl(.5+(B-.5)*f/L);if(C.visible=z>0,C.scale.x!==z){C.scale.x=z,C.position.x=L*(z-1)/2;for(let X=0;X<R.count;X++)C.geometry.attributes.position.getX(X)>0&&R.setX(X,z);R.needsUpdate=!0}for(let X=0;X<2;X++){let Q=P[X],et=gl((k-X*.93)/.07);Q.visible=et>0,Q.scale.y=et,Q.position.y=X?1.678-.215*et:1.248+.215*et}}D(0);function F(U){u.scale.y=Math.max(1,U),_.scale.y=2.67*S/u.scale.y,g.scale.y=.553/u.scale.y}return{group:u,fold:D,resize:F}}var xy=document.currentScript.src,Jr=document.querySelector("#designer");for(let i of document.querySelectorAll("#assembly,#showroom,#sample-view,.comparison .compare-visual,#craft,#anatomy"))if(Jr&&i.id!=="showroom"){let t=new IntersectionObserver(([e])=>{e.isIntersecting&&(t.disconnect(),ad(i))},{rootMargin:"220px"});t.observe(i)}else ad(i);function ad(i){let t=i.matches(".comparison .compare-visual"),e=i.firstElementChild,n=i.id==="craft",s=n?document.createElement("canvas"):i.querySelector("canvas"),r=matchMedia("(prefers-reduced-motion: reduce)"),o=M=>Math.max(0,Math.min(1,M)),a=M=>M*M*(3-2*M),l=(M,S,_)=>a(o((M-S)/(_-S))),c=[0,.383,.575,1],h=.945,u=[0,.215,.454,.76,1],f=i.querySelector(".pack-steps"),p=Array.from(i.querySelectorAll(".pack-steps button"));function x(M){f.style.setProperty("--progress",M),i.showPackStep(u.slice(1,4).filter(S=>S<=M).length)}let y=[[0,-.12,.49,1.81,6.09,5.4,.15],[.185,.12,.6,1.68,5.98,4.92,0],[.27,.29,.63,1.17,5.32,4.8,0],[.375,.42,.71,.39,3.8,4.61,0],[.403,.41,.71,.39,3.91,4.65,0],[.467,.33,.73,-.5,7.88,7.64,0],[.49,.3,.73,-.38,9.4,7.8,0],[.565,.24,.62,1.99,8.94,7.8,0],[.603,.22,.61,2.01,8.94,7.8,0],[.643,.32,.68,1.65,8.65,7.85,0],[.7,.47,.63,.39,6.08,7.55,0],[.728,.465,.63,.39,6.08,7.55,0],[.778,.35,.89,-.75,9.78,9.85,0],[.838,.26,1.12,1.16,9.96,9.9,0],[.876,.21,1.06,1.24,9.68,9.6,0],[.94,.33,.84,.97,8.96,8.92,0],[1,.48,.53,.42,6.45,8.1,0]];function m(M){let S=y.findIndex(L=>L[0]>=M);if(S<1)return y[0];let _=y[S-1],g=y[S],b=l(M,_[0],g[0]);return _.map((L,w)=>L+(g[w]-L)*b)}function d(M,S,_){let g=si(S),b=new xn,L=new Ie(21,1,.1,95),w=ri(g,matchMedia("(max-width:760px)").matches),C=fl(g),R=od({...g,foil:g.material(4,[.91,.72,.41],S)}),{aspect:P}=pn(),D=.9,F;if(Jr){let X=Jr.querySelector("#showroom"),Q=Jr.tinDesign,et=ii(g,X,Q);et.add(w.print,!0),et.add(C.flap),F=dl(g,X,Q,w);let H=pl(g,X,Q,C),J=()=>{let at=pn(Q.size);P=at.aspect,D=at.coverage,w.resize(at.diameter,P),C.resize(P),R.resize(P);let Z=sl(X,Q);w.setMaterial(Q.material,Z),w.setFinish(Q.finish.toLowerCase(),Q.options?.color),w.setClosure(Q.options?.closure),w.lacquer.visible=rl(X,Q),Yr(g,w,Z,_),et.apply(),F.apply(),H.apply()};X.addEventListener("design",J),J()}else w.resize(1,P),C.resize(P),R.resize(P),w.setMaterial("Tinplate",!0),Yr(g,w,!0,_);b.add(w.body,C.body,R.group);let U=g.shadow(R.group,6.85,6.55,0,-.02,0,.98,!0),N=g.shadow(R.group,8.1,7.6,0,-.03,0,.74),k=1/(2*Math.tan(L.fov*Math.PI/360)),B=0,z=0;return X=>{let Q=s.clientWidth,et=s.clientHeight;if(!Q||!et)return;(B!==Q||z!==et)&&(B=Q,z=et,ni(M,B,z,1.38,161e4),L.aspect=B/z,L.updateProjectionMatrix());let[,H,J,at,Z,j,tt]=m(X),Et=Math.max(Z,j/L.aspect)*k/D;L.position.set(tt+Et*Math.cos(J)*Math.sin(H),at+Et*Math.sin(J),Et*Math.cos(J)*Math.cos(H)),L.lookAt(tt,at,0);let ut=l(X,.072,.264),bt=l(X,.216,.367),mt=l(X,.399,.555),nt=l(X,.593,.702),pt=l(X,.725,.838),vt=o((X-.833)/.155);if(w.body.visible=nt<.999,w.body.visible){w.body.position.x=Oi*l(X,.399,.505);let Mt=F?.openSeal(1-bt)??1-bt;w.fill(o(X/.214),1-Mt),w.lid.position.set(.68*(1-ut),qe*P+1.79*Mt+.18*Math.sin(Math.PI*ut),-1.42*(1-ut)),w.lid.rotation.set(.765*(1-ut),-.18*(1-ut),-.16*(1-ut)),w.shade.material.opacity=.96*(1-mt),w.glow.material.opacity=.94*(1-mt)}C.body.visible=mt>0&&vt<.425,C.body.position.y=-.25*P-12.5*(1-mt)**2.1,C.flap.rotation.x=-1.674*(1-nt),C.ground.material.opacity=.98*(1-pt),R.group.visible=pt>0,R.group.position.y=-.38*Math.max(1,P)-11*(1-pt)**1.75,R.group.visible&&(R.fold(vt),U.material.opacity=.98*pt,N.material.opacity=.74*pt);let It=Math.max(4*mt*(1-mt),4*pt*(1-pt));s.style.maskImage=It>0?"linear-gradient(#000 "+(100-24*It)+"%, transparent)":"none",M.render(b,L),x(X)}}function v(){if(n)return i.querySelectorAll(".lit").forEach(M=>M.classList.remove("lit"));if(i.id==="anatomy")return i.classList.remove("depicted");if(t)return i.classList.remove("rendered");if(i.id==="showroom"||i.id==="sample-view")return i.dispatchEvent(new Event("unavailable"));i.classList.remove("ready","travel"),x(0)}async function A(){let M=s.getContext("webgl2",{alpha:!0,antialias:!n,powerPreference:"low-power"});if(!M)return v();i.dataset.mesh&&await Zs(i);let S=i.dataset.mesh?null:await new mi().loadAsync(new URL("images/tincaviar-pdf26.png",xy).href);S&&(S.anisotropy=4);let _=new Qa({canvas:s,context:M,alpha:!0,antialias:!0});if(n)return Tf(i,_,S,r);if(i.id==="anatomy")return wf(i,_,S,r);if(t)return Af(i,_,S,r);if(i.id==="showroom"||i.id==="sample-view"){sd(i,_,S,r);let z=i.closest("#designer");al(i,z||i),z?.dispatchEvent(new Event("design-ready"));return}let g=d(_,S,N),b=0,L=!0,w=0,C=-1,R=0,P=()=>Math.max(1,(i.offsetHeight-e.offsetHeight)*h),D=()=>r.matches?w:o(e.offsetTop/P());function F(z){if(b=0,!L||M.isContextLost())return;let X=D();if(X===C)return;let Q=X-C;if(C<0||r.matches||Math.abs(Q)<6e-4)C=X;else{let et=Math.min(34,z-R);C+=Q*(1-Math.exp(-et/53)),U()}R=z,g(C),i.classList.add("ready")}function U(){L&&!b&&(b=requestAnimationFrame(F))}function N(){C=-1,U()}function k(){i.classList.toggle("travel",!r.matches),N()}p.forEach((z,X)=>z.addEventListener("click",()=>{if(w=c[X],r.matches)U();else{let Q=scrollY+i.getBoundingClientRect().top-parseFloat(getComputedStyle(e).top);window.scrollTo({top:Q+w*P(),behavior:"smooth"})}})),new IntersectionObserver(([z])=>{L=z.isIntersecting,L&&N()}).observe(i),new ResizeObserver(N).observe(s),Jr?.querySelector("#showroom").addEventListener("design",N),window.addEventListener("scroll",U,{passive:!0}),window.addEventListener("pageshow",N),r.addEventListener("change",k),s.addEventListener("webglcontextlost",z=>{z.preventDefault(),v()}),s.addEventListener("webglcontextrestored",k),k()}A().catch(M=>{v(),console.warn("3D preview unavailable",M)})}})();
