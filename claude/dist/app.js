(()=>{var A0=Object.defineProperty;var R0=(n,t,e)=>t in n?A0(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Qu=(n,t,e)=>R0(n,typeof t!="symbol"?t+"":t,e);var Pf=0,_h=1,If=2;var Ea=1,Lf=2,Pr=3,ws=0,Zn=1,si=2,Js=0,Ir=1,bh=2,Mh=3,Sh=4,Vi=5;var Ri=100,Df=101,Nf=102,kf=103,Lr=104,Ff=200,gi=201,Uf=202,Of=203,wh=204,Es=205,Bf=206,zf=207,Hf=208,Gf=209,Vf=210,Wf=211,Xf=212,qf=213,Yf=214,Ao=0,Ro=1,Co=2,_i=3,Po=4,Io=5,vs=6,Lo=7,Eh=0,$f=1,Zf=2,Wi=0,Th=1,Ah=2,Rh=3,Ch=4,Ph=5,Ih=6,Lh=7;var Dh=300,Ks=301,Dr=302,lc=303,hc=304,Do=1e3,zi=1001,No=1002,Cn=1003,Jf=1004;var Ta=1005;var hn=1006,uc=1007;var ri=1008;var xi=1009,Nh=1010,kh=1011,Nr=1012,fc=1013,Ci=1014,Pi=1015,Ii=1016,dc=1017,pc=1018,js=1020,Fh=35902,Uh=35899,Oh=1021,Bh=1022,Li=1023,ss=1026,os=1027,zh=1028,mc=1029,Ts=1030,gc=1031;var xc=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,yc=35840,vc=35841,_c=35842,bc=35843,Mc=36196,Sc=37492,wc=37496,Ec=37488,Tc=37489,Ia=37490,Ac=37491,Rc=37808,Cc=37809,Pc=37810,Ic=37811,Lc=37812,Dc=37813,Nc=37814,kc=37815,Fc=37816,Uc=37817,Oc=37818,Bc=37819,zc=37820,Hc=37821,Gc=36492,Vc=36494,Wc=36495,Xc=36283,qc=36284,La=36285,Yc=36286;var ea=2300,ko=2301,To=2302,hh=2303,uh=2400,fh=2401,dh=2402;var Kf=3200;var Hh=0,jf=1,Di="",Rn="srgb",na="srgb-linear",ia="linear",De="srgb";var ys=7680,Gh=7681;var Vh=517;var $c=519,Qf=512,td=513,ed=514,Wh=515,nd=516,id=517,Xh=518,qh=519,sd=35044,Yh=35048;var $h="300 es",vi=2e3,sa=2001;function C0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function P0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rd(){let n=ra("canvas");return n.style.display="block",n}var tf={},_r=null;function Zh(...n){let t="THREE."+n.shift();_r?_r("log",t,...n):console.log(t,...n)}function ad(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ne(...n){n=ad(n);let t="THREE."+n.shift();if(_r)_r("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function se(...n){n=ad(n);let t="THREE."+n.shift();if(_r)_r("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function jr(...n){let t=n.join(" ");t in tf||(tf[t]=!0,ne(...n))}function od(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var cd={[Ao]:Ao,[Co]:vs,[Po]:Po,[_i]:Io,[Ro]:Ro,[vs]:Co,[Lo]:Lo,[Io]:_i},Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zl=Math.PI/180,Fo=180/Math.PI;function Da(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function I0(n,t){return(n%t+t)%t}function Hl(n,t,e){return(1-e)*n+e*t}function ld(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function L0(n,t){if(t.constructor===Float32Array)return n;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function D0(n,t){if(t.constructor===Float32Array)return n;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var nu=class nu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nu.prototype.isVector2=!0;var Lt=nu,mn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],u=i[s+3],d=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==m||f!==g){let p=c*d+l*m+f*g+u*x;p<0&&(d=-d,m=-m,g=-g,x=-x,p=-p);let h=1-o;if(p<.9995){let y=Math.acos(p),b=Math.sin(y);h=Math.sin(h*y)/b,o=Math.sin(o*y)/b,c=c*h+d*o,l=l*h+m*o,f=f*h+g*o,u=u*h+x*o}else{c=c*h+d*o,l=l*h+m*o,f=f*h+g*o,u=u*h+x*o;let y=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=y,l*=y,f*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],u=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+f*u+c*m-l*d,t[e+1]=c*g+f*d+l*u-o*m,t[e+2]=l*g+f*m+o*d-c*u,t[e+3]=f*g-o*u-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),u=o(r/2),d=c(i/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*f*u+l*m*g,this._y=l*m*u-d*f*g,this._z=l*f*g+d*m*u,this._w=l*f*u-d*m*g;break;case"YXZ":this._x=d*f*u+l*m*g,this._y=l*m*u-d*f*g,this._z=l*f*g-d*m*u,this._w=l*f*u+d*m*g;break;case"ZXY":this._x=d*f*u-l*m*g,this._y=l*m*u+d*f*g,this._z=l*f*g+d*m*u,this._w=l*f*u-d*m*g;break;case"ZYX":this._x=d*f*u-l*m*g,this._y=l*m*u+d*f*g,this._z=l*f*g-d*m*u,this._w=l*f*u+d*m*g;break;case"YZX":this._x=d*f*u+l*m*g,this._y=l*m*u+d*f*g,this._z=l*f*g-d*m*u,this._w=l*f*u-d*m*g;break;case"XZY":this._x=d*f*u-l*m*g,this._y=l*m*u-d*f*g,this._z=l*f*g+d*m*u,this._w=l*f*u+d*m*g;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],u=e[10],d=i+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(f-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(i>o&&i>u){let m=2*Math.sqrt(1+i-o-u);this._w=(f-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-i-u);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+f)/m}else{let m=2*Math.sqrt(1+u-i-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},iu=class iu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ef.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ef.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),f=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*f,this.y=i+c*f+o*l-r*u,this.z=s+c*u+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};iu.prototype.isVector3=!0;var N=iu,Gl=new N,ef=new mn,su=class su{constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],u=i[7],d=i[2],m=i[5],g=i[8],x=s[0],p=s[3],h=s[6],y=s[1],b=s[4],v=s[7],E=s[2],T=s[5],_=s[8];return r[0]=a*x+o*y+c*E,r[3]=a*p+o*b+c*T,r[6]=a*h+o*v+c*_,r[1]=l*x+f*y+u*E,r[4]=l*p+f*b+u*T,r[7]=l*h+f*v+u*_,r[2]=d*x+m*y+g*E,r[5]=d*p+m*b+g*T,r[8]=d*h+m*v+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],u=f*a-o*l,d=o*c-f*r,m=l*r-a*c,g=e*u+i*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-f*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(f*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=m*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vl.makeScale(t,e)),this}rotate(t){return jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vl.makeRotation(-t)),this}translate(t,e){return jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};su.prototype.isMatrix3=!0;var ae=su,Vl=new ae,nf=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N0(){let n={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===De&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===De&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:t,whitePoint:i,transfer:ia,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:i,transfer:De,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}var be=N0();function is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ar,Uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ar===void 0&&(ar=ra("canvas")),ar.width=t.width,ar.height=t.height;let s=ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ar}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ra("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(is(e[i]/255)*255):e[i]=is(e[i]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},k0=0,br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Da(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wl(s[a].image)):r.push(Wl(s[a]))}else r=Wl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var F0=0,Xl=new N,$n=class n extends Hi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zi,s=zi,r=hn,a=ri,o=Li,c=xi,l=n.DEFAULT_ANISOTROPY,f=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Da(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Do:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Do:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Dh;$n.DEFAULT_ANISOTROPY=1;var ru=class ru{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],u=c[8],d=c[1],m=c[5],g=c[9],x=c[2],p=c[6],h=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(m+1)/2,E=(h+1)/2,T=(f+d)/4,_=(u+x)/4,w=(g+p)/4;return b>v&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=_/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=_/r,s=w/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-f)*(d-f));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-x)/y,this.z=(d-f)/y,this.w=Math.acos((l+m+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ru.prototype.isVector4=!0;var Ye=ru,Oo=class extends Hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends Oo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},aa=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bo=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var cc=class cc{constructor(t,e,i,s,r,a,o,c,l,f,u,d,m,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,f,u,d,m,g,x,p)}set(t,e,i,s,r,a,o,c,l,f,u,d,m,g,x,p){let h=this.elements;return h[0]=t,h[4]=e,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=u,h[14]=d,h[3]=m,h[7]=g,h[11]=x,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),a=1/or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*f,m=a*u,g=o*f,x=o*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=m+g*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*f,m=c*u,g=l*f,x=l*u;e[0]=d+x*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=m*o-g,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*f,m=c*u,g=l*f,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*f,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*f,m=a*u,g=o*f,x=o*u;e[0]=c*f,e[4]=g*l-m,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,m=a*l,g=o*c,x=o*l;e[0]=c*f,e[4]=x-d*u,e[8]=g*u+m,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=m*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,m=a*l,g=o*c,x=o*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=d*u+x,e[5]=a*f,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*f,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U0,t,O0)}lookAt(t,e,i){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),fs.crossVectors(i,hi),fs.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),fs.crossVectors(i,hi)),fs.normalize(),io.crossVectors(hi,fs),s[0]=fs.x,s[4]=io.x,s[8]=hi.x,s[1]=fs.y,s[5]=io.y,s[9]=hi.y,s[2]=fs.z,s[6]=io.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],u=i[5],d=i[9],m=i[13],g=i[2],x=i[6],p=i[10],h=i[14],y=i[3],b=i[7],v=i[11],E=i[15],T=s[0],_=s[4],w=s[8],k=s[12],C=s[1],R=s[5],L=s[9],O=s[13],I=s[2],H=s[6],Y=s[10],W=s[14],it=s[3],X=s[7],j=s[11],nt=s[15];return r[0]=a*T+o*C+c*I+l*it,r[4]=a*_+o*R+c*H+l*X,r[8]=a*w+o*L+c*Y+l*j,r[12]=a*k+o*O+c*W+l*nt,r[1]=f*T+u*C+d*I+m*it,r[5]=f*_+u*R+d*H+m*X,r[9]=f*w+u*L+d*Y+m*j,r[13]=f*k+u*O+d*W+m*nt,r[2]=g*T+x*C+p*I+h*it,r[6]=g*_+x*R+p*H+h*X,r[10]=g*w+x*L+p*Y+h*j,r[14]=g*k+x*O+p*W+h*nt,r[3]=y*T+b*C+v*I+E*it,r[7]=y*_+b*R+v*H+E*X,r[11]=y*w+b*L+v*Y+E*j,r[15]=y*k+b*O+v*W+E*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],u=t[6],d=t[10],m=t[14],g=t[3],x=t[7],p=t[11],h=t[15],y=c*m-l*d,b=o*m-l*u,v=o*d-c*u,E=a*m-l*f,T=a*d-c*f,_=a*u-o*f;return e*(x*y-p*b+h*v)-i*(g*y-p*E+h*T)+s*(g*b-x*E+h*_)-r*(g*v-x*T+p*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],f=t[10];return e*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],u=t[9],d=t[10],m=t[11],g=t[12],x=t[13],p=t[14],h=t[15],y=e*o-i*a,b=e*c-s*a,v=e*l-r*a,E=i*c-s*o,T=i*l-r*o,_=s*l-r*c,w=f*x-u*g,k=f*p-d*g,C=f*h-m*g,R=u*p-d*x,L=u*h-m*x,O=d*h-m*p,I=y*O-b*L+v*R+E*C-T*k+_*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/I;return t[0]=(o*O-c*L+l*R)*H,t[1]=(s*L-i*O-r*R)*H,t[2]=(x*_-p*T+h*E)*H,t[3]=(d*T-u*_-m*E)*H,t[4]=(c*C-a*O-l*k)*H,t[5]=(e*O-s*C+r*k)*H,t[6]=(p*v-g*_-h*b)*H,t[7]=(f*_-d*v+m*b)*H,t[8]=(a*L-o*C+l*w)*H,t[9]=(i*C-e*L-r*w)*H,t[10]=(g*T-x*v+h*y)*H,t[11]=(u*v-f*T-m*y)*H,t[12]=(o*k-a*R-c*w)*H,t[13]=(e*R-i*k+s*w)*H,t[14]=(x*b-g*E-p*y)*H,t[15]=(f*E-u*b+d*y)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,u=o+o,d=r*l,m=r*f,g=r*u,x=a*f,p=a*u,h=o*u,y=c*l,b=c*f,v=c*u,E=i.x,T=i.y,_=i.z;return s[0]=(1-(x+h))*E,s[1]=(m+v)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(m-v)*T,s[5]=(1-(d+h))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(g+b)*_,s[9]=(p-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),c=or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wi.copy(this);let l=1/a,f=1/o,u=1/c;return wi.elements[0]*=l,wi.elements[1]*=l,wi.elements[2]*=l,wi.elements[4]*=f,wi.elements[5]*=f,wi.elements[6]*=f,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,e.setFromRotationMatrix(wi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=vi,c=!1){let l=this.elements,f=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),m=(i+s)/(i-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===vi)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===sa)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=vi,c=!1){let l=this.elements,f=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),m=-(i+s)/(i-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===vi)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===sa)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};cc.prototype.isMatrix4=!0;var Ze=cc,or=new N,wi=new Ze,U0=new N(0,0,0),O0=new N(1,1,1),fs=new N,io=new N,hi=new N,rf=new Ze,af=new mn,ni=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return af.setFromEuler(this),this.setFromQuaternion(af,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},B0=0,of=new N,cr=new mn,ji=new Ze,so=new N,Yr=new N,z0=new N,H0=new mn,cf=new N(1,0,0),lf=new N(0,1,0),hf=new N(0,0,1),uf={type:"added"},G0={type:"removed"},lr={type:"childadded",child:null},ql={type:"childremoved",child:null},bi=class n extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Da(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new ni,i=new mn,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new ae}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,e){return cr.setFromAxisAngle(t,e),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(cf,t)}rotateY(t){return this.rotateOnAxis(lf,t)}rotateZ(t){return this.rotateOnAxis(hf,t)}translateOnAxis(t,e){return of.copy(t).applyQuaternion(this.quaternion),this.position.add(of.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cf,t)}translateY(t){return this.translateOnAxis(lf,t)}translateZ(t){return this.translateOnAxis(hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?so.copy(t):so.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Yr,so,this.up):ji.lookAt(so,Yr,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),cr.setFromRotationMatrix(ji),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uf),lr.child=t,this.dispatchEvent(lr),lr.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(G0),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uf),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,H0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};bi.DEFAULT_UP=new N(0,1,0);bi.DEFAULT_MATRIX_AUTO_UPDATE=!0;bi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},V0={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),h=this._getHandJoint(l,x);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=f.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Vn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},ro={h:0,s:0,l:0};function Yl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var we=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=I0(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Yl(a,r,t+1/3),this.g=Yl(a,r,t),this.b=Yl(a,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let i=hd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return be.workingToColorSpace(Gn.copy(this),t),Math.round(xe(Gn.r*255,0,255))*65536+Math.round(xe(Gn.g*255,0,255))*256+Math.round(xe(Gn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Gn.copy(this),e);let i=Gn.r,s=Gn.g,r=Gn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=Rn){be.workingToColorSpace(Gn.copy(this),t);let e=Gn.r,i=Gn.g,s=Gn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(ro);let i=Hl(ds.h,ro.h,e),s=Hl(ds.s,ro.s,e),r=Hl(ds.l,ro.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new we;we.NAMES=hd;var oa=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ei=new N,Qi=new N,$l=new N,ts=new N,hr=new N,ur=new N,ff=new N,Zl=new N,Jl=new N,Kl=new N,jl=new Ye,Ql=new Ye,th=new Ye,xs=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ei.subVectors(t,e),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ei.subVectors(s,e),Qi.subVectors(i,e),$l.subVectors(t,e);let a=Ei.dot(Ei),o=Ei.dot(Qi),c=Ei.dot($l),l=Qi.dot(Qi),f=Qi.dot($l),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-o*f)*d,g=(a*f-o*c)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,ts)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ts.x),c.addScaledVector(a,ts.y),c.addScaledVector(o,ts.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return jl.setScalar(0),Ql.setScalar(0),th.setScalar(0),jl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,i),th.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jl,r.x),a.addScaledVector(Ql,r.y),a.addScaledVector(th,r.z),a}static isFrontFacing(t,e,i,s){return Ei.subVectors(i,e),Qi.subVectors(t,e),Ei.cross(Qi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Ei.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;hr.subVectors(s,i),ur.subVectors(r,i),Zl.subVectors(t,i);let c=hr.dot(Zl),l=ur.dot(Zl);if(c<=0&&l<=0)return e.copy(i);Jl.subVectors(t,s);let f=hr.dot(Jl),u=ur.dot(Jl);if(f>=0&&u<=f)return e.copy(s);let d=c*u-f*l;if(d<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(i).addScaledVector(hr,a);Kl.subVectors(t,r);let m=hr.dot(Kl),g=ur.dot(Kl);if(g>=0&&m<=g)return e.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(ur,o);let p=f*g-m*u;if(p<=0&&u-f>=0&&m-g>=0)return ff.subVectors(r,s),o=(u-f)/(u-f+(m-g)),e.copy(s).addScaledVector(ff,o);let h=1/(p+x+d);return a=x*h,o=d*h,e.copy(i).addScaledVector(hr,a).addScaledVector(ur,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ao.copy(i.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),oo.subVectors(this.max,$r),fr.subVectors(t.a,$r),dr.subVectors(t.b,$r),pr.subVectors(t.c,$r),ps.subVectors(dr,fr),ms.subVectors(pr,dr),zs.subVectors(fr,pr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-zs.z,zs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,zs.z,0,-zs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-zs.y,zs.x,0];return!eh(e,fr,dr,pr,oo)||(e=[1,0,0,0,1,0,0,0,1],!eh(e,fr,dr,pr,oo))?!1:(co.crossVectors(ps,ms),e=[co.x,co.y,co.z],eh(e,fr,dr,pr,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new N,new N,new N,new N,new N,new N,new N,new N],Ti=new N,ao=new Gi,fr=new N,dr=new N,pr=new N,ps=new N,ms=new N,zs=new N,$r=new N,oo=new N,co=new N,Hs=new N;function eh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Hs.fromArray(n,r);let o=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),c=t.dot(Hs),l=e.dot(Hs),f=i.dot(Hs);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var ln=new N,lo=new Lt,W0=0,pn=class extends Hi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sd,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=t!==void 0?Jh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):L0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):D0(t,this.array)}};var ca=class extends pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var la=class extends pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ne=class extends pn{constructor(t,e,i){super(new Float32Array(t),e,i)}},X0=new Gi,Zr=new N,nh=new N,wr=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):X0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(nh)),this.expandByPoint(Zr.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},q0=0,yi=new Ze,ih=new bi,mr=new N,ui=new Gi,Jr=new Gi,An=new N,Un=class n extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Da(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(C0(t)?la:ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,i){return yi.makeTranslation(t,e,i),this.applyMatrix4(yi),this}scale(t,e,i){return yi.makeScale(t,e,i),this.applyMatrix4(yi),this}lookAt(t){return ih.lookAt(t),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(ui.min,Jr.min),ui.expandByPoint(An),An.addVectors(ui.max,Jr.max),ui.expandByPoint(An)):(ui.expandByPoint(Jr.min),ui.expandByPoint(Jr.max))}ui.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)An.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(An));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)An.fromBufferAttribute(o,l),c&&(mr.fromBufferAttribute(t,l),An.add(mr)),s=Math.max(s,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let k=0;k<i.count;k++)o[k]=new N,c[k]=new N;let f=new N,u=new N,d=new N,m=new Lt,g=new Lt,x=new Lt,p=new N,h=new N;function y(k,C,R){l[k]=l[C]=l[R]=1,f.fromBufferAttribute(i,k),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,R),m.fromBufferAttribute(r,k),g.fromBufferAttribute(r,C),x.fromBufferAttribute(r,R),u.sub(f),d.sub(f),g.sub(m),x.sub(m);let L=1/(g.x*x.y-x.x*g.y);isFinite(L)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(L),h.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(L),o[k].add(p),o[C].add(p),o[R].add(p),c[k].add(h),c[C].add(h),c[R].add(h))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let k=0,C=b.length;k<C;++k){let R=b[k],L=R.start,O=R.count;for(let I=L,H=L+O;I<H;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new N,E=new N,T=new N,_=new N;function w(k){T.fromBufferAttribute(s,k),_.copy(T);let C=o[k];v.copy(C),v.sub(T.multiplyScalar(T.dot(C))).normalize(),E.crossVectors(_,C);let L=E.dot(c[k])<0?-1:1;a.setXYZW(k,v.x,v.y,v.z,L)}for(let k=0,C=i.count;k<C;++k)l[k]&&w(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,f=new N,u=new N;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),o.add(f),c.add(f),l.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)An.fromBufferAttribute(t,e),An.normalize(),t.setXYZ(e,An.x,An.y,An.z)}toNonIndexed(){function t(o,c){let l=o.array,f=o.itemSize,u=o.normalized,d=new l.constructor(c.length*f),m=0,g=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*f;for(let h=0;h<f;h++)d[g++]=l[m++]}return new pn(d,f,u)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,u=l.length;f<u;f++){let d=l[f],m=t(d,i);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];f.push(m.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],u=r[l];for(let d=0,m=u.length;d<m;d++)f.push(u[d].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,f=a.length;l<f;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sh=new N,Y0=new N,$0=new ae,fi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=sh.subVectors(i,e).cross(Y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$0.getNormalMatrix(t),s=this.coplanarPoint(sh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Z0=0,Ws=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Da(),this.name="",this.type="Material",this.blending=Ir,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wh,this.blendDst=Es,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new we().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new fi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Lt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ns=new N,rh=new N,ho=new N,uo=new N,ha=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){rh.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),uo.copy(this.origin).sub(rh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ho),o=uo.dot(this.direction),c=-uo.dot(ho),l=uo.lengthSq(),f=Math.abs(1-a*a),u,d,m,g;if(f>0)if(u=a*c-o,d=a*o-c,g=r*f,u>=0)if(d>=-g)if(d<=g){let x=1/f;u*=x,d*=x,m=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rh).addScaledVector(ho,d),m}intersectSphere(t,e){if(t.radius<0)return null;ns.subVectors(t.center,this.origin);let i=ns.dot(this.direction),s=ns.dot(ns)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),f>=0?(r=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,u=t.x-a.x,d=t.y-a.y,m=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,h=i.x-a.x,y=i.y-a.y,b=i.z-a.z,v=Math.abs(c),E=Math.abs(l),T=Math.abs(f),_,w,k,C,R,L,O,I,H,Y,W,it;if(v>=E&&v>=T?(k=c,L=u,H=g,it=h,c>=0?(_=l,w=f,C=d,R=m,O=x,I=p,Y=y,W=b):(_=f,w=l,C=m,R=d,O=p,I=x,Y=b,W=y)):E>=T?(k=l,L=d,H=x,it=y,l>=0?(_=f,w=c,C=m,R=u,O=p,I=g,Y=b,W=h):(_=c,w=f,C=u,R=m,O=g,I=p,Y=h,W=b)):(k=f,L=m,H=p,it=b,f>=0?(_=c,w=l,C=u,R=d,O=g,I=x,Y=h,W=y):(_=l,w=c,C=d,R=u,O=x,I=g,Y=y,W=h)),k===0)return null;let X=_/k,j=w/k,nt=1/k,Et=C-X*L,Kt=R-j*L,$=O-X*H,mt=I-j*H,At=Y-X*it,Pt=W-j*it,vt=At*mt-Pt*$,re=Et*Pt-Kt*At,Xe=$*Kt-mt*Et;if(s){if(vt<0||re<0||Xe<0)return null}else if((vt<0||re<0||Xe<0)&&(vt>0||re>0||Xe>0))return null;let Qt=vt+re+Xe;if(Qt===0)return null;let ye=nt*(vt*L+re*H+Xe*it);return(Qt>0?ye<0:ye>0)?null:this.at(ye/Qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Er=class extends Ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},df=new Ze,Gs=new ha,fo=new wr,pf=new N,po=new N,mo=new N,go=new N,ah=new N,xo=new N,mf=new N,yo=new N,sn=class extends bi{constructor(t=new Un,e=new Er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){xo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],u=r[c];f!==0&&(ah.fromBufferAttribute(u,t),a?xo.addScaledVector(ah,f):xo.addScaledVector(ah.sub(e),f))}e.add(xo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(r),Gs.copy(t.ray).recast(t.near),!(fo.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(fo,pf)===null||Gs.origin.distanceToSquared(pf)>(t.far-t.near)**2))&&(df.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(df),!(i.boundingBox!==null&&Gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],h=a[p.materialIndex],y=Math.max(p.start,m.start),b=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let v=y,E=b;v<E;v+=3){let T=o.getX(v),_=o.getX(v+1),w=o.getX(v+2);s=vo(this,h,t,i,l,f,u,T,_,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=g,h=x;p<h;p+=3){let y=o.getX(p),b=o.getX(p+1),v=o.getX(p+2);s=vo(this,a,t,i,l,f,u,y,b,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],h=a[p.materialIndex],y=Math.max(p.start,m.start),b=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let v=y,E=b;v<E;v+=3){let T=v,_=v+1,w=v+2;s=vo(this,h,t,i,l,f,u,T,_,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,h=x;p<h;p+=3){let y=p,b=p+1,v=p+2;s=vo(this,a,t,i,l,f,u,y,b,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function J0(n,t,e,i,s,r,a,o){let c;if(t.side===Zn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===ws,o),c===null)return null;yo.copy(o),yo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(yo);return l<e.near||l>e.far?null:{distance:l,point:yo.clone(),object:n}}function vo(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,po),n.getVertexPosition(c,mo),n.getVertexPosition(l,go);let f=J0(n,t,e,i,po,mo,go,mf);if(f){let u=new N;xs.getBarycoord(mf,po,mo,go,u),s&&(f.uv=xs.getInterpolatedAttribute(s,o,c,l,u,new Lt)),r&&(f.uv1=xs.getInterpolatedAttribute(r,o,c,l,u,new Lt)),a&&(f.normal=xs.getInterpolatedAttribute(a,o,c,l,u,new N),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new N,materialIndex:0};xs.getNormal(po,mo,go,d.normal),f.face=d,f.barycoord=u}return f}var Tr=class extends $n{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Cn,f=Cn,u,d){super(null,a,o,c,l,f,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class extends pn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Vs=new wr,K0=new Lt(.5,.5),_o=new N,Xs=class{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],u=r[5],d=r[6],m=r[7],g=r[8],x=r[9],p=r[10],h=r[11],y=r[12],b=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-a,m-f,h-g,E-y).normalize(),s[1].setComponents(l+a,m+f,h+g,E+y).normalize(),s[2].setComponents(l+o,m+u,h+x,E+b).normalize(),s[3].setComponents(l-o,m-u,h-x,E-b).normalize(),i)s[4].setComponents(c,d,p,v).normalize(),s[5].setComponents(l-c,m-d,h-p,E-v).normalize();else if(s[4].setComponents(l-c,m-d,h-p,E-v).normalize(),e===vi)s[5].setComponents(l+c,m+d,h+p,E+v).normalize();else if(e===sa)s[5].setComponents(c,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=K0.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(_o.x=s.normal.x>0?t.max.x:t.min.x,_o.y=s.normal.y>0?t.max.y:t.min.y,_o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gf=new Ze,zo=class n{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Xs),i[s].setFromProjectionMatrix(gf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Xs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ua=class extends $n{constructor(t=[],e=Ks,i,s,r,a,o,c,l,f){super(t,e,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_s=class extends $n{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends $n{constructor(t,e,i=Ci,s,r,a,o=Cn,c=Cn,l,f=ss,u=1){if(f!==ss&&f!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fa=class extends rs{constructor(t,e=Ci,i=Ks,s,r,a=Cn,o=Cn,c,l=ss){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},da=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ai=class n extends Un{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],u=[],d=0,m=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(u,2));function g(x,p,h,y,b,v,E,T,_,w,k){let C=v/_,R=E/w,L=v/2,O=E/2,I=T/2,H=_+1,Y=w+1,W=0,it=0,X=new N;for(let j=0;j<Y;j++){let nt=j*R-O;for(let Et=0;Et<H;Et++){let Kt=Et*C-L;X[x]=Kt*y,X[p]=nt*b,X[h]=I,l.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[h]=T>0?1:-1,f.push(X.x,X.y,X.z),u.push(Et/_),u.push(1-j/w),W+=1}}for(let j=0;j<w;j++)for(let nt=0;nt<_;nt++){let Et=d+nt+H*j,Kt=d+nt+H*(j+1),$=d+(nt+1)+H*(j+1),mt=d+(nt+1)+H*j;c.push(Et,Kt,mt),c.push(Kt,$,mt),it+=6}o.addGroup(m,it,k),m+=it,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pa=class n extends Un{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],d=[],m=[],g=0,x=[],p=i/2,h=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(m,2));function y(){let v=new N,E=new N,T=0,_=(e-t)/i;for(let w=0;w<=r;w++){let k=[],C=w/r,R=C*(e-t)+t;for(let L=0;L<=s;L++){let O=L/s,I=O*c+o,H=Math.sin(I),Y=Math.cos(I);E.x=R*H,E.y=-C*i+p,E.z=R*Y,u.push(E.x,E.y,E.z),v.set(H,_,Y).normalize(),d.push(v.x,v.y,v.z),m.push(O,1-C),k.push(g++)}x.push(k)}for(let w=0;w<s;w++)for(let k=0;k<r;k++){let C=x[k][w],R=x[k+1][w],L=x[k+1][w+1],O=x[k][w+1];(t>0||k!==0)&&(f.push(C,R,O),T+=3),(e>0||k!==r-1)&&(f.push(R,L,O),T+=3)}l.addGroup(h,T,0),h+=T}function b(v){let E=g,T=new Lt,_=new N,w=0,k=v===!0?t:e,C=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*C,0),d.push(0,C,0),m.push(.5,.5),g++;let R=g;for(let L=0;L<=s;L++){let I=L/s*c+o,H=Math.cos(I),Y=Math.sin(I);_.x=k*Y,_.y=p*C,_.z=k*H,u.push(_.x,_.y,_.z),d.push(0,C,0),T.x=H*.5+.5,T.y=Y*.5*C+.5,m.push(T.x,T.y),g++}for(let L=0;L<s;L++){let O=E+L,I=R+L;v===!0?f.push(I,I+1,O):f.push(I+1,I,O),w+=3}l.addGroup(h,w,v===!0?1:2),h+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let f=i[s],d=i[s+1]-f,m=(a-f)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Lt:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],a=[],o=new N,c=new Ze;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(xe(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(xe(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ma=class extends Mi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Lt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*f-m*u+this.aX,l=d*u+m*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ho=class extends ma{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,f,u){let d=(a-r)/l-(o-r)/(l+f)+(o-a)/f,m=(o-a)/f-(c-a)/(f+u)+(c-o)/u;d*=f,m*=f,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var xf=new N,yf=new N,oh=new Kh,ch=new Kh,lh=new Kh,qs=class extends Mi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,f;this.closed||o>0?l=s[(o-1)%r]:(yf.subVectors(s[0],s[1]).add(s[0]),l=yf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(xf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=xf),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(f),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),oh.initNonuniformCatmullRom(l.x,u.x,d.x,f.x,g,x,p),ch.initNonuniformCatmullRom(l.y,u.y,d.y,f.y,g,x,p),lh.initNonuniformCatmullRom(l.z,u.z,d.z,f.z,g,x,p)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(l.x,u.x,d.x,f.x,this.tension),ch.initCatmullRom(l.y,u.y,d.y,f.y,this.tension),lh.initCatmullRom(l.z,u.z,d.z,f.z,this.tension));return i.set(oh.calc(c),ch.calc(c),lh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function j0(n,t){let e=1-n;return e*e*t}function Q0(n,t){return 2*(1-n)*n*t}function tm(n,t){return n*n*t}function Qr(n,t,e,i){return j0(n,t)+Q0(n,e)+tm(n,i)}function em(n,t){let e=1-n;return e*e*e*t}function nm(n,t){let e=1-n;return 3*e*e*n*t}function im(n,t){return 3*(1-n)*n*n*t}function sm(n,t){return n*n*n*t}function ta(n,t,e,i,s){return em(n,t)+nm(n,e)+im(n,i)+sm(n,s)}var Go=class extends Mi{constructor(t=new Lt,e=new Lt,i=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Lt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ta(t,s.x,r.x,a.x,o.x),ta(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vo=class extends Mi{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ta(t,s.x,r.x,a.x,o.x),ta(t,s.y,r.y,a.y,o.y),ta(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends Mi{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Mi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Mi{constructor(t=new Lt,e=new Lt,i=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Lt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Mi{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y),Qr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends Mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(vf(o,c.x,l.x,f.x,u.x),vf(o,c.y,l.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},rm=Object.freeze({__proto__:null,ArcCurve:Ho,CatmullRomCurve3:qs,CubicBezierCurve:Go,CubicBezierCurve3:Vo,EllipseCurve:ma,LineCurve:Wo,LineCurve3:Xo,QuadraticBezierCurve:qo,QuadraticBezierCurve3:ga,SplineCurve:Yo});function am(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ud(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=um(n,t,r,e)),n.length>80*e){o=n[0],c=n[1];let f=o,u=c;for(let d=e;d<s;d+=e){let m=n[d],g=n[d+1];m<o&&(o=m),g<c&&(c=g),m>f&&(f=m),g>u&&(u=g)}l=Math.max(f-o,u-c),l=l!==0?32767/l:0}return xa(r,a,e,o,c,l,0),a}function ud(n,t,e,i,s){let r;if(s===Mm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=_f(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=_f(a/i|0,n[a],n[a+1],r);return r&&Ar(r,r.next)&&(va(r),r=r.next),r}function Ys(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ar(e,e.next)||Qe(e.prev,e,e.next)===0)){if(va(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function xa(n,t,e,i,s,r,a){if(!n)return;!a&&r&&gm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?cm(n,i,s,r):om(n)){t.push(c.i,n.i,l.i),va(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=lm(Ys(n),t),xa(n,t,e,i,s,r,2)):a===2&&hm(n,t,e,i,s,r):xa(Ys(n),t,e,i,s,r,1);break}}}function om(n){let t=n.prev,e=n,i=n.next;if(Qe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,f=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),m=Math.max(o,c,l),g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=d&&g.y>=u&&g.y<=m&&Kr(s,o,r,c,a,l,g.x,g.y)&&Qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cm(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Qe(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,f=s.y,u=r.y,d=a.y,m=Math.min(o,c,l),g=Math.min(f,u,d),x=Math.max(o,c,l),p=Math.max(f,u,d),h=ph(m,g,t,e,i),y=ph(x,p,t,e,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=h&&v&&v.z<=y;){if(b.x>=m&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Kr(o,f,c,u,l,d,b.x,b.y)&&Qe(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=m&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Kr(o,f,c,u,l,d,v.x,v.y)&&Qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=h;){if(b.x>=m&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Kr(o,f,c,u,l,d,b.x,b.y)&&Qe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=m&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Kr(o,f,c,u,l,d,v.x,v.y)&&Qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function lm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ar(i,s)&&dd(i,e,e.next,s)&&ya(i,s)&&ya(s,i)&&(t.push(i.i,e.i,s.i),va(e),va(e.next),e=n=s),e=e.next}while(e!==n);return Ys(e)}function hm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vm(a,o)){let c=pd(a,o);a=Ys(a,a.next),c=Ys(c,c.next),xa(a,t,e,i,s,r,0),xa(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function um(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=ud(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(ym(l))}s.sort(fm);for(let r=0;r<s.length;r++)e=dm(s[r],e);return e}function fm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function dm(n,t){let e=pm(n,t);if(!e)return t;let i=pd(e,n);return Ys(i,i.next),Ys(e,e.next)}function pm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ar(n,e))return e;do{if(Ar(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,f=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&fd(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);ya(e,n)&&(u<f||u===f&&(e.x>a.x||e.x===a.x&&mm(a,e)))&&(a=e,f=u)}e=e.next}while(e!==o);return a}function mm(n,t){return Qe(n.prev,n,t.prev)<0&&Qe(t.next,n,n.next)<0}function gm(n,t,e,i){let s=n;do s.z===0&&(s.z=ph(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,xm(s)}function xm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function ph(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ym(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function fd(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Kr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&fd(n,t,e,i,s,r,a,o)}function vm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!_m(n,t)&&(ya(n,t)&&ya(t,n)&&bm(n,t)&&(Qe(n.prev,n,t.prev)||Qe(n,t.prev,t))||Ar(n,t)&&Qe(n.prev,n,n.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ar(n,t){return n.x===t.x&&n.y===t.y}function dd(n,t,e,i){let s=Mo(Qe(n,t,e)),r=Mo(Qe(n,t,i)),a=Mo(Qe(e,i,n)),o=Mo(Qe(e,i,t));return!!(s!==r&&a!==o||s===0&&bo(n,e,t)||r===0&&bo(n,i,t)||a===0&&bo(e,n,i)||o===0&&bo(e,t,i))}function bo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Mo(n){return n>0?1:n<0?-1:0}function _m(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&dd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ya(n,t){return Qe(n.prev,n,n.next)<0?Qe(n,t,n.next)>=0&&Qe(n,n.prev,t)>=0:Qe(n,t,n.prev)<0||Qe(n,n.next,t)<0}function bm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function pd(n,t){let e=mh(n.i,n.x,n.y),i=mh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function _f(n,t,e,i){let s=mh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function va(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var gh=class{static triangulate(t,e,i=2){return am(t,e,i)}},_a=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];bf(t),Mf(i,t);let a=t.length;e.forEach(bf);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Mf(i,e[c]);let o=gh.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function bf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Mf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ba=class n extends Un{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=xe(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],f=1/e,u=new N,d=new Lt,m=new N,g=new N,x=new N,p=0,h=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,h=t[y+1].y-t[y].y,m.x=h*1,m.y=-p,m.z=h*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:p=t[y+1].x-t[y].x,h=t[y+1].y-t[y].y,m.x=h*1,m.y=-p,m.z=h*0,g.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(g)}for(let y=0;y<=e;y++){let b=i+y*f*s,v=Math.sin(b),E=Math.cos(b);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*E,a.push(u.x,u.y,u.z),d.x=y/e,d.y=T/(t.length-1),o.push(d.x,d.y);let _=c[3*T+0]*v,w=c[3*T+1],k=c[3*T+0]*E;l.push(_,w,k)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let v=b+y*t.length,E=v,T=v+t.length,_=v+t.length+1,w=v+1;r.push(E,T,w),r.push(_,w,T)}this.setIndex(r),this.setAttribute("position",new Ne(a,3)),this.setAttribute("uv",new Ne(o,2)),this.setAttribute("normal",new Ne(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var as=class n extends Un{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,u=t/o,d=e/c,m=[],g=[],x=[],p=[];for(let h=0;h<f;h++){let y=h*d-a;for(let b=0;b<l;b++){let v=b*u-r;g.push(v,-y,0),x.push(0,0,1),p.push(b/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let y=0;y<o;y++){let b=y+l*h,v=y+l*(h+1),E=y+1+l*(h+1),T=y+1+l*h;m.push(b,v,T),m.push(v,E,T)}this.setIndex(m),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ma=class n extends Un{constructor(t=new ga(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,l=new Lt,f=new N,u=[],d=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(m,2));function x(){for(let b=0;b<e;b++)p(b);p(r===!1?e:0),y(),h()}function p(b){f=t.getPointAt(b/e,f);let v=a.normals[b],E=a.binormals[b];for(let T=0;T<=s;T++){let _=T/s*Math.PI*2,w=Math.sin(_),k=-Math.cos(_);c.x=k*v.x+w*E.x,c.y=k*v.y+w*E.y,c.z=k*v.z+w*E.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=f.x+i*c.x,o.y=f.y+i*c.y,o.z=f.z+i*c.z,u.push(o.x,o.y,o.z)}}function h(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){let E=(s+1)*(b-1)+(v-1),T=(s+1)*b+(v-1),_=(s+1)*b+v,w=(s+1)*(b-1)+v;g.push(E,T,w),g.push(T,_,w)}}function y(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)l.x=b/e,l.y=v/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new rm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Sf(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Sf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Wn(n){let t={};for(let e=0;e<n.length;e++){let i=Qs(n[e]);for(let s in i)t[s]=i[s]}return t}function Sf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function jh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var md={clone:Qs,merge:Wn},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=Sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new we().setHex(s.value);break;case"v2":this.uniforms[i].value=new Lt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$o=class extends Pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Zo=class extends Ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jo=class extends Ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function So(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var bs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ko=class extends bs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fh:r=t,o=2*e-i;break;case dh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case fh:a=t,c=2*i-e;break;case dh:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,h=-d*p+2*d*x-d*g,y=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-m)*p+(1.5+m)*x+.5*g,v=m*p-m*x;for(let E=0;E!==o;++E)r[E]=h*a[f+E]+y*a[l+E]+b*a[c+E]+v*a[u+E];return r}},jo=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=(i-e)/(s-e),u=1-f;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*f;return r}},Qo=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tc=class extends bs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let g=(i-e)/(s-e),x=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*x+a[c+p]*g;return r}let d=o*2,m=t-1;for(let g=0;g!==o;++g){let x=a[l+g],p=a[c+g],h=m*d+g*2,y=u[h],b=u[h+1],v=t*d+g*2,E=f[v],T=f[v+1],_=Am(i,e,y,E,s);r[g]=gd(_,x,b,T,p)}return r}};function gd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Tm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Am(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=gd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Tm(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var mi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),So(t.settings)&&(i.settings={inTangents:gr(t.settings.inTangents,Array),outTangents:gr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case ko:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break;case hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ne("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return To;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;So(this.settings)&&(wf(this.settings.inTangents,t),wf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;So(this.settings)&&(Ef(this.settings.inTangents,t),Ef(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){se("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){se("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&P0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){se("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===To,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],f=t[o+1];if(l!==f&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,d=u-i,m=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[m+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let m=0;m!==i;++m)e[d+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,So(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Ef(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=ko;var Ms=class extends mi{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=ea;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends mi{constructor(t,e,i,s){super(t,e,i,s)}};ec.prototype.ValueTypeName="color";var nc=class extends mi{constructor(t,e,i,s){super(t,e,i,s)}};nc.prototype.ValueTypeName="number";var ic=class extends bs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let f=l+o;l!==f;l+=4)mn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Sa=class extends mi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends mi{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=ea;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends mi{constructor(t,e,i,s){super(t,e,i,s)}};sc.prototype.ValueTypeName="vector";var rc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xd=new rc,ac=class{constructor(t){this.manager=t!==void 0?t:xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=new N,Eo=new mn,Bi=new N,wa=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wo,Eo,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Eo,Bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(wo,Eo,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Eo,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new N,Tf=new Lt,Af=new Lt,di=class extends wa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fo*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,Tf,Af),e.subVectors(Af,Tf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rr=class extends wa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var $s=class extends Un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var xr=-90,yr=1,Cr=class extends bi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new di(xr,yr,t,e);s.layers=this.layers,this.add(s);let r=new di(xr,yr,t,e);r.layers=this.layers,this.add(r);let a=new di(xr,yr,t,e);a.layers=this.layers,this.add(a);let o=new di(xr,yr,t,e);o.layers=this.layers,this.add(o);let c=new di(xr,yr,t,e);c.layers=this.layers,this.add(c);let l=new di(xr,yr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,d,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},oc=class extends di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Qh="\\[\\]\\.:\\/",Rm=new RegExp("["+Qh+"]","g"),tu="[^"+Qh+"]",Cm="[^"+Qh.replace("\\.","")+"]",Pm=/((?:WC+[\/:])*)/.source.replace("WC",tu),Im=/(WCOD+)?/.source.replace("WCOD",Cm),Lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),Dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),Nm=new RegExp("^"+Pm+Im+Lm+Dm+"$"),km=["material","materials","bones","map"],xh=class{constructor(t,e,i){let s=i||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},qe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rm,"")}static parseTrackName(t){let e=Nm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);km.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;se("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=xh;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bb=new Float32Array(1);var Rf=new Ze,Zs=class{constructor(t,e,i=0,s=1/0){this.ray=new ha(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rf),this}intersectObject(t,e=!0,i=[]){return yh(t,this,i,e),i.sort(Cf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)yh(t[s],this,i,e);return i.sort(Cf),i}};function Cf(n,t){return n.distance-t.distance}function yh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)yh(r[a],t,e,!0)}}var au=class au{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};au.prototype.isMatrix2=!0;var vh=au;function eu(n,t,e,i){let s=Fm(i);switch(e){case Oh:return n*t;case zh:return n*t/s.components*s.byteLength;case mc:return n*t/s.components*s.byteLength;case Ts:return n*t*2/s.components*s.byteLength;case gc:return n*t*2/s.components*s.byteLength;case Bh:return n*t*3/s.components*s.byteLength;case Li:return n*t*4/s.components*s.byteLength;case xc:return n*t*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:case bc:return Math.max(n,16)*Math.max(t,8)/4;case yc:case _c:return Math.max(n,8)*Math.max(t,8)/2;case Mc:case Sc:case Ec:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wc:case Ia:case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Vc:case Wc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xc:case qc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case La:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fm(n){switch(n){case xi:case Nh:return{byteLength:1,components:1};case Nr:case kh:case Ii:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case Ci:case fc:case Pi:return{byteLength:4,components:1};case Fh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Bd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Om(n){let t=new WeakMap;function e(o,c){let l=o.array,f=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,f),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let f=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,f);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];n.bufferSubData(l,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ym=`#ifdef USE_BATCHING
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
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jm=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cg=`#define PI 3.141592653589793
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
} // validated`,lg=`vec3 transformedNormal = objectNormal;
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
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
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
#endif`,Fg=`uniform sampler2D dfgLUT;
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
}`,Ug=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$g=`#if defined( USE_POINTS_UV )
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
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ox=`#ifdef USE_NORMALMAP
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
#endif`,cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sx=`float getShadowMask() {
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
}`,wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform float backgroundBlurriness;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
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
}`,Xx=`#if DEPTH_PACKING == 3200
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
}`,qx=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Qx=`uniform vec3 diffuse;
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
}`,t1=`#define LAMBERT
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
}`,e1=`#define LAMBERT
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
}`,n1=`#define MATCAP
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
}`,i1=`#define MATCAP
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
}`,s1=`#define NORMAL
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
}`,r1=`#define NORMAL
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
}`,a1=`#define PHONG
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
}`,o1=`#define PHONG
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
}`,c1=`#define STANDARD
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
}`,l1=`#define STANDARD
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
}`,h1=`#define TOON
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
}`,u1=`#define TOON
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
}`,f1=`uniform float size;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 color;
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
}`,g1=`uniform float rotation;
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
}`,x1=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Bm,alphahash_pars_fragment:zm,alphamap_fragment:Hm,alphamap_pars_fragment:Gm,alphatest_fragment:Vm,alphatest_pars_fragment:Wm,aomap_fragment:Xm,aomap_pars_fragment:qm,batching_pars_vertex:Ym,batching_vertex:$m,begin_vertex:Zm,beginnormal_vertex:Jm,bsdfs:Km,iridescence_fragment:jm,bumpmap_pars_fragment:Qm,clipping_planes_fragment:tg,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:ag,color_vertex:og,common:cg,defaultnormal_vertex:lg,displacementmap_pars_vertex:hg,displacementmap_vertex:ug,emissivemap_fragment:fg,emissivemap_pars_fragment:dg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:xg,envmap_pars_fragment:yg,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Pg,envmap_vertex:_g,fog_vertex:bg,fog_pars_vertex:Mg,fog_fragment:Sg,fog_pars_fragment:wg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Rg,lights_pars_begin:Cg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Lg,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ng,lights_physical_fragment:kg,lights_physical_pars_fragment:Fg,lights_fragment_begin:Ug,lights_fragment_maps:Og,lights_fragment_end:Bg,lightprobes_pars_fragment:zg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:qg,map_particle_fragment:Yg,map_particle_pars_fragment:$g,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:Jg,morphinstance_vertex:Kg,morphcolor_vertex:jg,morphnormal_vertex:Qg,morphtarget_pars_vertex:tx,morphtarget_vertex:ex,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:sx,normal_pars_vertex:rx,normal_vertex:ax,normalmap_pars_fragment:ox,clearcoat_normal_fragment_begin:cx,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:hx,iridescence_pars_fragment:ux,opaque_fragment:fx,packing:dx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:gx,dithering_pars_fragment:xx,roughnessmap_fragment:yx,roughnessmap_pars_fragment:vx,shadowmap_pars_fragment:_x,shadowmap_pars_vertex:bx,shadowmap_vertex:Mx,shadowmask_pars_fragment:Sx,skinbase_vertex:wx,skinning_pars_vertex:Ex,skinning_vertex:Tx,skinnormal_vertex:Ax,specularmap_fragment:Rx,specularmap_pars_fragment:Cx,tonemapping_fragment:Px,tonemapping_pars_fragment:Ix,transmission_fragment:Lx,transmission_pars_fragment:Dx,uv_pars_fragment:Nx,uv_pars_vertex:kx,uv_vertex:Fx,worldpos_vertex:Ux,background_vert:Ox,background_frag:Bx,backgroundCube_vert:zx,backgroundCube_frag:Hx,cube_vert:Gx,cube_frag:Vx,depth_vert:Wx,depth_frag:Xx,distance_vert:qx,distance_frag:Yx,equirect_vert:$x,equirect_frag:Zx,linedashed_vert:Jx,linedashed_frag:Kx,meshbasic_vert:jx,meshbasic_frag:Qx,meshlambert_vert:t1,meshlambert_frag:e1,meshmatcap_vert:n1,meshmatcap_frag:i1,meshnormal_vert:s1,meshnormal_frag:r1,meshphong_vert:a1,meshphong_frag:o1,meshphysical_vert:c1,meshphysical_frag:l1,meshtoon_vert:h1,meshtoon_frag:u1,points_vert:f1,points_frag:d1,shadow_vert:p1,shadow_frag:m1,sprite_vert:g1,sprite_frag:x1},St={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},qi={basic:{uniforms:Wn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Wn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Wn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Wn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Wn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new we(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Wn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Wn([St.points,St.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Wn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Wn([St.common,St.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Wn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Wn([St.sprite,St.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Wn([St.common,St.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Wn([St.lights,St.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};qi.physical={uniforms:Wn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Zc={r:0,b:0,g:0},y1=new Ze,zd=new ae;zd.set(-1,0,0,0,1,0,0,0,1);function v1(n,t,e,i,s,r){let a=new we(0),o=s===!0?0:1,c,l,f=null,u=0,d=null;function m(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let v=y.backgroundBlurriness>0;b=t.get(b,v)}return b}function g(y){let b=!1,v=m(y);v===null?p(a,o):v&&v.isColor&&(p(v,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,b){let v=m(b);v&&v.isCubeTexture?(l===void 0&&(l=new sn(new Ai(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Qs(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(y1.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(zd),l.material.toneMapped=be.getTransfer(v.colorSpace)!==De,(f!==v||u!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new sn(new as(2,2),new Pn({name:"BackgroundMaterial",uniforms:Qs(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=be.getTransfer(v.colorSpace)!==De,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,b){y.getRGB(Zc,jh(n)),e.buffers.color.setClear(Zc.r,Zc.g,Zc.b,b,r)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:x,dispose:h}}function _1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(R,L,O,I,H){let Y=!1,W=u(R,I,O,L);r!==W&&(r=W,l(r.object)),Y=m(R,I,O,H),Y&&g(R,I,O,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(R,L,O,I),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return n.createVertexArray()}function l(R){return n.bindVertexArray(R)}function f(R){return n.deleteVertexArray(R)}function u(R,L,O,I){let H=I.wireframe===!0,Y=i[L.id];Y===void 0&&(Y={},i[L.id]=Y);let W=R.isInstancedMesh===!0?R.id:0,it=Y[W];it===void 0&&(it={},Y[W]=it);let X=it[O.id];X===void 0&&(X={},it[O.id]=X);let j=X[H];return j===void 0&&(j=d(c()),X[H]=j),j}function d(R){let L=[],O=[],I=[];for(let H=0;H<e;H++)L[H]=0,O[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:I,object:R,attributes:{},index:null}}function m(R,L,O,I){let H=r.attributes,Y=L.attributes,W=0,it=O.getAttributes();for(let X in it)if(it[X].location>=0){let nt=H[X],Et=Y[X];if(Et===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(Et=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(Et=R.instanceColor)),nt===void 0||nt.attribute!==Et||Et&&nt.data!==Et.data)return!0;W++}return r.attributesNum!==W||r.index!==I}function g(R,L,O,I){let H={},Y=L.attributes,W=0,it=O.getAttributes();for(let X in it)if(it[X].location>=0){let nt=Y[X];nt===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(nt=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(nt=R.instanceColor));let Et={};Et.attribute=nt,nt&&nt.data&&(Et.data=nt.data),H[X]=Et,W++}r.attributes=H,r.attributesNum=W,r.index=I}function x(){let R=r.newAttributes;for(let L=0,O=R.length;L<O;L++)R[L]=0}function p(R){h(R,0)}function h(R,L){let O=r.newAttributes,I=r.enabledAttributes,H=r.attributeDivisors;O[R]=1,I[R]===0&&(n.enableVertexAttribArray(R),I[R]=1),H[R]!==L&&(n.vertexAttribDivisor(R,L),H[R]=L)}function y(){let R=r.newAttributes,L=r.enabledAttributes;for(let O=0,I=L.length;O<I;O++)L[O]!==R[O]&&(n.disableVertexAttribArray(O),L[O]=0)}function b(R,L,O,I,H,Y,W){W===!0?n.vertexAttribIPointer(R,L,O,H,Y):n.vertexAttribPointer(R,L,O,I,H,Y)}function v(R,L,O,I){x();let H=I.attributes,Y=O.getAttributes(),W=L.defaultAttributeValues;for(let it in Y){let X=Y[it];if(X.location>=0){let j=H[it];if(j===void 0&&(it==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),it==="instanceColor"&&R.instanceColor&&(j=R.instanceColor)),j!==void 0){let nt=j.normalized,Et=j.itemSize,Kt=t.get(j);if(Kt===void 0)continue;let $=Kt.buffer,mt=Kt.type,At=Kt.bytesPerElement,Pt=mt===n.INT||mt===n.UNSIGNED_INT||j.gpuType===fc;if(j.isInterleavedBufferAttribute){let vt=j.data,re=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Xe=j.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Qt=0;Qt<X.locationSize;Qt++)h(X.location+Qt,vt.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Qt=0;Qt<X.locationSize;Qt++)p(X.location+Qt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Qt=0;Qt<X.locationSize;Qt++)b(X.location+Qt,Et/X.locationSize,mt,nt,re*At,(Xe+Et/X.locationSize*Qt)*At,Pt)}else{if(j.isInstancedBufferAttribute){for(let vt=0;vt<X.locationSize;vt++)h(X.location+vt,j.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let vt=0;vt<X.locationSize;vt++)p(X.location+vt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let vt=0;vt<X.locationSize;vt++)b(X.location+vt,Et/X.locationSize,mt,nt,Et*At,Et/X.locationSize*vt*At,Pt)}}else if(W!==void 0){let nt=W[it];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(X.location,nt);break;case 3:n.vertexAttrib3fv(X.location,nt);break;case 4:n.vertexAttrib4fv(X.location,nt);break;default:n.vertexAttrib1fv(X.location,nt)}}}}y()}function E(){k();for(let R in i){let L=i[R];for(let O in L){let I=L[O];for(let H in I){let Y=I[H];for(let W in Y)f(Y[W].object),delete Y[W];delete I[H]}}delete i[R]}}function T(R){if(i[R.id]===void 0)return;let L=i[R.id];for(let O in L){let I=L[O];for(let H in I){let Y=I[H];for(let W in Y)f(Y[W].object),delete Y[W];delete I[H]}}delete i[R.id]}function _(R){for(let L in i){let O=i[L];for(let I in O){let H=O[I];if(H[R.id]===void 0)continue;let Y=H[R.id];for(let W in Y)f(Y[W].object),delete Y[W];delete H[R.id]}}}function w(R){for(let L in i){let O=i[L],I=R.isInstancedMesh===!0?R.id:0,H=O[I];if(H!==void 0){for(let Y in H){let W=H[Y];for(let it in W)f(W[it].object),delete W[it];delete H[Y]}delete O[I],Object.keys(O).length===0&&delete i[L]}}}function k(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function b1(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),e.update(l,i,f))}function o(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let d=0;for(let m=0;m<f;m++)d+=l[m];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function M1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Li&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==xi&&_!==Pi&&!w&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(ne("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:E,samples:T}}function S1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new fi,o=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=f(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,h=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?f(null):l();else{let y=r?0:i,b=y*4,v=h.clippingState||null;c.value=v,v=f(g,d,b,m);for(let E=0;E!==b;++E)v[E]=e[E];h.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,d,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let h=m+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<h)&&(p=new Float32Array(h));for(let b=0,v=m;b!==x;++b,v+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(p,v),p[v+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Fa=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:Js});r.uniforms.tEquirect.value=e;let a=new sn(s,r),o=e.minFilter;return e.minFilter===ri&&(e.minFilter=hn),new Cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},yd=256,w1=3,E1=20,Hd=256,Gd=16,T1=3,A1=new N,R1=new we,Kc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new sn(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=A1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(R1));let p=new Cr(i,s,f);return p.position.copy(o),p.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=g,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yd,ld(t))}_fromTexture(t,e){t.mapping===Ks||t.mapping===Dr?this._setSize(t.image.length===0?yd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=vd(t,!1,!1),i=Math.log2(t)-w1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ks||t.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_d()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C1(),this._integrationMaterial=P1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-T1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Hd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=I1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function vd(n,t,e){return new Fa(n,{minFilter:ri,generateMipmaps:t,type:Ii,colorSpace:na,depthBuffer:e})}function Ua(n,t,e){return new Pn({name:n,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Zn,blending:Js,depthTest:!1,depthWrite:!1})}function C1(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hd}u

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
	`)}function P1(){return Ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gd}},`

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
	`)}function I1(){return Ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E1}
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
	`)}function _d(){return Ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bd(){return Ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function L1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===lc||m===hc)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new Fa(g.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,g=m===lc||m===hc,x=m===Ks||m===Dr;if(g||x){let p=e.get(d),h=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==h)return i===null&&(i=new Kc(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return g&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new Kc(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function o(d,m){return m===lc?d.mapping=Ks:m===hc&&(d.mapping=Dr),d}function c(d){let m=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&m++;return m===g}function l(d){let m=d.target;m.removeEventListener("dispose",l);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function f(d){let m=d.target;m.removeEventListener("dispose",f);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function D1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&jr("WebGLRenderer: "+i+" extension not supported."),s}}}function N1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(g){let x=g.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,h=0;if(p===void 0)return;let y=x!==null?x.array.length:p.array.length/3-1,b=p.count>=65535?la:ca,v=new b(Math.ceil(y/3)*6,1),E=v.array;if(x!==null){let _=x.array;h=x.version;for(let w=0,k=0;w<y;w+=3){let C=_[w+0],R=_[w+1],L=_[w+2];E[k++]=C,E[k++]=R,E[k++]=R,E[k++]=L,E[k++]=L,E[k++]=C}}else{h=p.version;for(let _=0,w=0;_<y;_+=3){let k=_+0,C=_+1,R=_+2;E[w++]=k,E[w++]=C,E[w++]=C,E[w++]=R,E[w++]=R,E[w++]=k}}v.version=h;let T=r.get(g);T&&t.remove(T),r.set(g,v)}function d(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function m(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:f,getWireframeAttribute:d,dispose:m}}function k1(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*a,m),e.update(d,i,m))}function f(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function F1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:se("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function U1(n,t,e){let i=new WeakMap,s=new Ye;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(o);if(d===void 0||d.count!==u){let k=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;m===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let v=o.attributes.position.count*b,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*E*4*u),_=new aa(T,v,E,u);_.type=Pi,_.needsUpdate=!0;let w=b*4;for(let C=0;C<u;C++){let R=p[C],L=h[C],O=y[C],I=v*E*4*C;for(let H=0;H<R.count;H++){let Y=H*w;m===!0&&(s.fromBufferAttribute(R,H),T[I+Y+0]=s.x,T[I+Y+1]=s.y,T[I+Y+2]=s.z,T[I+Y+3]=0),g===!0&&(s.fromBufferAttribute(L,H),T[I+Y+4]=s.x,T[I+Y+5]=s.y,T[I+Y+6]=s.z,T[I+Y+7]=0),x===!0&&(s.fromBufferAttribute(O,H),T[I+Y+8]=s.x,T[I+Y+9]=s.y,T[I+Y+10]=s.z,T[I+Y+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Lt(v,E)},i.set(o,d),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function O1(n,t,e,i,s){let r=new WeakMap;function a(l){let f=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==f&&(m.update(),r.set(m,f))}return d}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var B1={[Th]:"LINEAR_TONE_MAPPING",[Ah]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[Ch]:"ACES_FILMIC_TONE_MAPPING",[Ih]:"AGX_TONE_MAPPING",[Lh]:"NEUTRAL_TONE_MAPPING",[Ph]:"CUSTOM_TONE_MAPPING"};function z1(n,t,e,i,s,r){let a=new pi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,f=new Un;f.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let u=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new sn(f,u),m=new Rr(-1,1,1,-1,0,1),g=null,x=null,p=!1,h,y=null,b=[],v=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),c!==null&&c.setSize(E,T);for(let _=0;_<b.length;_++){let w=b[_];w.setSize&&w.setSize(E,T)}},this.setEffects=function(E){b=E,v=b.length>0&&b[0].isRenderPass===!0;let T=a.width,_=a.height;b.length>0&&o===null&&(o=new pi(T,_,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),c=new pi(T,_,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(k=>k.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new rs(T,_),r===!0&&(l.format=os,l.type=js)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let k=0;k<b.length;k++){let C=b[k];C.setSize&&C.setSize(T,_),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(E,T){if(p||E.toneMapping===Wi&&b.length===0)return!1;if(y=T,T!==null){let _=T.width,w=T.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return v===!1&&E.setRenderTarget(a),h=E.toneMapping,E.toneMapping=Wi,!0},this.hasRenderPass=function(){return v},this.end=function(E,T){E.toneMapping=h,p=!0;let _=a,w=o;for(let k=0;k<b.length;k++){let C=b[k];C.enabled!==!1&&(C.render(E,w,_,T),C.needsSwap!==!1&&(_=w,w=w===o?c:o))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,u.defines={},be.getTransfer(g)===De&&(u.defines.SRGB_TRANSFER="");let k=B1[x];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(y),E.render(d,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}var Vd=new $n,Wd=new rs(1,1),Xd=new fa(1),qd=new aa,Yd=new Bo,$d=new ua,Md=[],Sd=[],wd=new Float32Array(16),Ed=new Float32Array(9),Td=new Float32Array(4);function Fr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Md[s];if(r===void 0&&(r=new Float32Array(s),Md[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qc(n,t){let e=Sd[t];e===void 0&&(e=new Int32Array(t),Sd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function H1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function G1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function V1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function W1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function X1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;Td.set(i),n.uniformMatrix2fv(this.addr,!1,Td),xn(e,i)}}function q1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;Ed.set(i),n.uniformMatrix3fv(this.addr,!1,Ed),xn(e,i)}}function Y1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;wd.set(i),n.uniformMatrix4fv(this.addr,!1,wd),xn(e,i)}}function $1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function K1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function j1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function tl(n){return n.version===0&&(n.compareFunction=qh,n.needsUpdate=!0),n}function ny(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=tl(Wd):r=Vd,e.setTexture2D(t||r,s)}function iy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yd,s)}function sy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=tl(Xd):r=$d,e.setTextureCube(t||r,s)}function ry(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||qd,s)}function ay(n){switch(n){case 5126:return H1;case 35664:return G1;case 35665:return V1;case 35666:return W1;case 35674:return X1;case 35675:return q1;case 35676:return Y1;case 5124:case 35670:return $1;case 35667:case 35671:return Z1;case 35668:case 35672:return J1;case 35669:case 35673:return K1;case 5125:return j1;case 36294:return Q1;case 36295:return ty;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}function oy(n,t){n.uniform1fv(this.addr,t)}function cy(n,t){let e=Fr(t,this.size,2);n.uniform2fv(this.addr,e)}function ly(n,t){let e=Fr(t,this.size,3);n.uniform3fv(this.addr,e)}function hy(n,t){let e=Fr(t,this.size,4);n.uniform4fv(this.addr,e)}function uy(n,t){let e=Fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function fy(n,t){let e=Fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function dy(n,t){let e=Fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function py(n,t){n.uniform1iv(this.addr,t)}function my(n,t){n.uniform2iv(this.addr,t)}function gy(n,t){n.uniform3iv(this.addr,t)}function xy(n,t){n.uniform4iv(this.addr,t)}function yy(n,t){n.uniform1uiv(this.addr,t)}function vy(n,t){n.uniform2uiv(this.addr,t)}function _y(n,t){n.uniform3uiv(this.addr,t)}function by(n,t){n.uniform4uiv(this.addr,t)}function My(n,t,e){let i=this.cache,s=t.length,r=Qc(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=tl(Wd):a=Vd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Sy(n,t,e){let i=this.cache,s=t.length,r=Qc(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yd,r[a])}function wy(n,t,e){let i=this.cache,s=t.length,r=Qc(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=tl(Xd):a=$d;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ey(n,t,e){let i=this.cache,s=t.length,r=Qc(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qd,r[a])}function Ty(n){switch(n){case 5126:return oy;case 35664:return cy;case 35665:return ly;case 35666:return hy;case 35674:return uy;case 35675:return fy;case 35676:return dy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return yy;case 36294:return vy;case 36295:return _y;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ey}}var lu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ay(e.type)}},hu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ty(e.type)}},uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ou=/(\w+)(\])?(\[|\.)?/g;function Ad(n,t){n.seq.push(t),n.map[t.id]=t}function Ay(n,t,e){let i=n.name,s=i.length;for(ou.lastIndex=0;;){let r=ou.exec(i),a=ou.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ad(e,l===void 0?new lu(o,n,t):new hu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new uu(o),Ad(e,u)),e=u}}}var kr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Ay(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Rd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ry=37297,Cy=0;function Py(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Cd=new ae;function Iy(n){be._getMatrix(Cd,be.workingColorSpace,n);let t=`mat3( ${Cd.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(n)){case ia:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Pd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Py(n.getShaderSource(t),o)}else return r}function Ly(n,t){let e=Iy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dy={[Th]:"Linear",[Ah]:"Reinhard",[Rh]:"Cineon",[Ch]:"ACESFilmic",[Ih]:"AgX",[Lh]:"Neutral",[Ph]:"Custom"};function Ny(n,t){let e=Dy[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jc=new N;function ky(){be.getLuminanceCoefficients(Jc);let n=Jc.x.toFixed(4),t=Jc.y.toFixed(4),e=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function Uy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Oy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ka(n){return n!==""}function Id(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ld(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(n){return n.replace(By,zy)}function zy(n,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fu(e)}var Hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(n){return n.replace(Hy,Gy)}function Gy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Vy={[Ea]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function Wy(n){return Vy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xy={[Dr]:"ENVMAP_MODE_REFRACTION"};function qy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Xy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yy={[Eh]:"ENVMAP_BLENDING_MULTIPLY",[$f]:"ENVMAP_BLENDING_MIX",[Zf]:"ENVMAP_BLENDING_ADD"};function $y(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Yy[n.combine]||"ENVMAP_BLENDING_NONE"}function Zy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Wy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=qy(e),u=$y(e),d=Fy(e),m=Uy(r),g=s.createProgram(),x,p,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ka).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ka).join(`
`),p.length>0&&(p+=`
`)):(x=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),p=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?pe.tonemapping_pars_fragment:"",e.toneMapping!==Wi?Ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Ly("linearToOutputTexel",e.outputColorSpace),ky(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),a=fu(a),a=Id(a,e),a=Ld(a,e),o=fu(o),o=Id(o,e),o=Ld(o,e),a=Dd(a),o=Dd(o),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=h+x+a,b=h+p+o,v=Rd(s,s.VERTEX_SHADER,y),E=Rd(s,s.FRAGMENT_SHADER,b);s.attachShader(g,v),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(C){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(E)||"",I=R.trim(),H=L.trim(),Y=O.trim(),W=!0,it=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,E);else{let X=Pd(s,v,"vertex"),j=Pd(s,E,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+X+`
`+j)}else I!==""?ne("WebGLProgram: Program Info Log:",I):(H===""||Y==="")&&(it=!1);it&&(C.diagnostics={runnable:W,programLog:I,vertexShader:{log:H,prefix:x},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(v),s.deleteShader(E),_=new kr(s,g),w=Oy(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(g,Ry)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=E,this}var Jy=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pu(t),e.set(t,i)),i}},pu=class{constructor(t){this.id=Jy++,this.code=t,this.usedTimes=0}};function Ky(n){return n===Ts||n===Ia||n===La}function jy(n,t,e,i,s,r){let a=new Mr,o=new du,c=new Set,l=[],f=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,w,k,C,R,L){let O=C.fog,I=R.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,W=t.get(_.envMap||H,Y),it=d[_.type],X=i.precision;_.precision!==null&&(X=i.getMaxPrecision(_.precision),X!==_.precision&&ne("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let j=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,nt=j!==void 0?j.length:0,Et=0;I.morphAttributes.position!==void 0&&(Et=1),I.morphAttributes.normal!==void 0&&(Et=2),I.morphAttributes.color!==void 0&&(Et=3);let Kt,$,mt,At;if(it){let Mt=qi[it];Kt=Mt.vertexShader,$=Mt.fragmentShader}else{Kt=_.vertexShader,$=_.fragmentShader;let Mt=o.getVertexShaderStage(_),ke=o.getFragmentShaderStage(_);o.update(_,Mt,ke),mt=Mt.id,At=ke.id}let Pt=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),re=R.isInstancedMesh===!0,Xe=R.isBatchedMesh===!0,Qt=!!_.map,ye=!!_.matcap,Le=!!W,le=Le&&W.isPMREMTexture===!0,fn=!!_.aoMap,Ge=!!_.lightMap,Ft=!!_.bumpMap&&_.wireframe===!1,Vt=!!_.normalMap,Me=!!_.displacementMap,Se=!!_.emissiveMap,Ve=!!_.metalnessMap,On=!!_.roughnessMap,li=_.anisotropy>0,U=_.clearcoat>0,qn=_.diffuseRoughness>0,Oe=_.dispersion>0,$e=_.retroreflectivity>0,_t=_.iridescence>0,dn=_.sheen>0,ee=_.transmission>0,oe=li&&!!_.anisotropyMap,A=U&&!!_.clearcoatMap,M=U&&!!_.clearcoatNormalMap,G=U&&!!_.clearcoatRoughnessMap,ot=qn&&!!_.diffuseRoughnessMap,tt=_t&&!!_.iridescenceMap,ut=_t&&!!_.iridescenceThicknessMap,xt=dn&&!!_.sheenColorMap,J=dn&&!!_.sheenRoughnessMap,K=!!_.specularMap,dt=!!_.specularColorMap,D=!!_.specularIntensityMap,Q=ee&&!!_.transmissionMap,Z=ee&&!!_.thicknessMap,pt=!!_.gradientMap,ht=!!_.alphaMap,ft=_.alphaTest>0,qt=!!_.alphaHash,de=!!_.extensions,ct=Wi;_.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let jt=le?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,fe={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:Kt,fragmentShader:$,defines:_.defines,customVertexShaderID:mt,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Xe,batchingColor:Xe&&R._colorsTexture!==null,instancing:re,instancingColor:re&&R.instanceColor!==null,instancingMorph:re&&R.morphTexture!==null,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Qt,matcap:ye,envMap:Le,envMapMode:Le&&W.mapping,envMapPMREM:le,envMapMaxLod:le?jt.length-1:null,envMapSize:le?jt[0].width:null,aoMap:fn,lightMap:Ge,bumpMap:Ft,normalMap:Vt,displacementMap:Me,emissiveMap:Se,normalMapObjectSpace:Vt&&_.normalMapType===jf,normalMapTangentSpace:Vt&&_.normalMapType===Hh,packedNormalMap:Vt&&_.normalMapType===Hh&&Ky(_.normalMap.format),metalnessMap:Ve,roughnessMap:On,anisotropy:li,anisotropyMap:oe,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:qn,diffuseRoughnessMap:ot,dispersion:Oe,retroreflection:$e,iridescence:_t,iridescenceMap:tt,iridescenceThicknessMap:ut,sheen:dn,sheenColorMap:xt,sheenRoughnessMap:J,specularMap:K,specularColorMap:dt,specularIntensityMap:D,transmission:ee,transmissionMap:Q,thicknessMap:Z,gradientMap:pt,opaque:_.transparent===!1&&_.blending===Ir&&_.alphaToCoverage===!1,alphaMap:ht,alphaTest:ft,alphaHash:qt,combine:_.combine,mapUv:Qt&&m(_.map.channel),aoMapUv:fn&&m(_.aoMap.channel),lightMapUv:Ge&&m(_.lightMap.channel),bumpMapUv:Ft&&m(_.bumpMap.channel),normalMapUv:Vt&&m(_.normalMap.channel),displacementMapUv:Me&&m(_.displacementMap.channel),emissiveMapUv:Se&&m(_.emissiveMap.channel),metalnessMapUv:Ve&&m(_.metalnessMap.channel),roughnessMapUv:On&&m(_.roughnessMap.channel),anisotropyMapUv:oe&&m(_.anisotropyMap.channel),clearcoatMapUv:A&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(_.sheenRoughnessMap.channel),specularMapUv:K&&m(_.specularMap.channel),specularColorMapUv:dt&&m(_.specularColorMap.channel),specularIntensityMapUv:D&&m(_.specularIntensityMap.channel),transmissionMapUv:Q&&m(_.transmissionMap.channel),thicknessMapUv:Z&&m(_.thicknessMap.channel),alphaMapUv:ht&&m(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Vt||li),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(Qt||ht),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Et,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:L.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:Qt&&_.map.isVideoTexture===!0&&be.getTransfer(_.map.colorSpace)===De,decodeVideoTextureEmissive:Se&&_.emissiveMap.isVideoTexture===!0&&be.getTransfer(_.emissiveMap.colorSpace)===De,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===si,flipSided:_.side===Zn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:de&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&_.extensions.multiDraw===!0||Xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let k in _.defines)w.push(k),w.push(_.defines[k]);return _.isRawShaderMaterial===!1&&(p(w,_),h(w,_),w.push(n.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function h(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let w=d[_.type],k;if(w){let C=qi[w];k=md.clone(C.uniforms)}else k=_.uniforms;return k}function b(_,w){let k=f.get(w);return k!==void 0?++k.usedTimes:(k=new Zy(n,w,_,s),l.push(k),f.set(w,k)),k}function v(_){if(--_.usedTimes===0){let w=l.indexOf(_);l[w]=l[l.length-1],l.pop(),f.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:E,programs:l,dispose:T}}function Qy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function tv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function kd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Fd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,g,x,p,h){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:m,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:h},n[t]=y):(y.id=d.id,y.object=d,y.geometry=m,y.material=g,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=p,y.group=h),t++,y}function c(d,m,g,x,p,h,y){y.reversedDepth===!0&&(p=-p);let b=o(d,m,g,x,p,h);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):e.push(b)}function l(d,m,g,x,p,h){let y=o(d,m,g,x,p,h);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function f(d,m){e.length>1&&e.sort(d||tv),i.length>1&&i.sort(m||kd),s.length>1&&s.sort(m||kd)}function u(){for(let d=t,m=n.length;d<m;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:f}}function ev(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Fd,n.set(i,[a])):s>=r.length?(a=new Fd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function nv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new we};break;case"SpotLight":e={position:new N,direction:new N,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new we,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new we,groundColor:new we};break;case"RectAreaLight":e={color:new we,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function iv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var sv=0;function rv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function av(n){let t=new nv,e=iv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let s=new N,r=new Ze,a=new Ze;function o(l){let f=0,u=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let m=0,g=0,x=0,p=0,h=0,y=0,b=0,v=0,E=0,T=0,_=0,w=0,k=0,C=0;l.sort(rv);for(let L=0,O=l.length;L<O;L++){let I=l[L],H=I.color,Y=I.intensity,W=I.distance,it=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ts?it=I.shadow.map.texture:it=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=H.r*Y,u+=H.g*Y,d+=H.b*Y;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],Y);C++}else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,nt=e.get(I);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[g]=nt,i.sunShadowMap[g]=it;let Et=j.getViewportCount();for(let Kt=0;Kt<Et;Kt++)i.sunShadowMatrix[x+Kt]=j.getMatrix(Kt),i.sunShadowCascade[x+Kt]=j._cascadeData[Kt];x+=Et,g++}i.sun[m]=X,m++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,nt=e.get(I);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,i.directionalShadow[p]=nt,i.directionalShadowMap[p]=it,i.directionalShadowMatrix[p]=I.shadow.matrix,E++}i.directional[p]=X,p++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(H).multiplyScalar(Y),X.distance=W,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[y]=X;let j=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,j.updateMatrices(I),I.castShadow&&k++),i.spotLightMatrix[y]=j.matrix,I.castShadow){let nt=e.get(I);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,i.spotShadow[y]=nt,i.spotShadowMap[y]=it,_++}y++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(H).multiplyScalar(Y),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=X,b++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let j=I.shadow,nt=e.get(I);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,nt.shadowCameraNear=j.camera.near,nt.shadowCameraFar=j.camera.far,i.pointShadow[h]=nt,i.pointShadowMap[h]=it,i.pointShadowMatrix[h]=I.shadow.matrix,T++}i.point[h]=X,h++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(Y),X.groundColor.copy(I.groundColor).multiplyScalar(Y),i.hemi[v]=X,v++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==m||R.directionalLength!==p||R.pointLength!==h||R.spotLength!==y||R.rectAreaLength!==b||R.hemiLength!==v||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==T||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==C)&&(i.sun.length=m,i.directional.length=p,i.spot.length=y,i.rectArea.length=b,i.point.length=h,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-k,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=C,R.sunLength=m,R.directionalLength=p,R.pointLength=h,R.spotLength=y,R.rectAreaLength=b,R.hemiLength=v,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=T,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=C,i.version=sv++)}function c(l,f){let u=0,d=0,m=0,g=0,x=0,p=0,h=f.matrixWorldInverse;for(let y=0,b=l.length;y<b;y++){let v=l[y];if(v.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(h),u++}else if(v.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),d++}else if(v.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(h),g++}else if(v.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(h),a.identity(),r.copy(v.matrixWorld),r.premultiply(h),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let E=i.point[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(h),m++}else if(v.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(h),p++}}}return{setup:o,setupView:c,state:i}}function Ud(n){let t=new av(n),e=[],i=[],s=[];function r(u){f.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function ov(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ud(n),t.set(s,[o])):r>=a.length?(o=new Ud(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`,hv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],uv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Od=new Ze,Na=new N,cu=new N;function fv(n,t,e){let i=new Xs,s=new Lt,r=new Lt,a=new Ye,o=new Zo,c=new Jo,l={},f=e.maxTextureSize,u={[ws]:Zn,[Zn]:ws,[si]:si},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:cv,fragmentShader:lv}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Un;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new sn(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ea;let h=this.type;this.render=function(T,_,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Lf&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ea);let k=n.getRenderTarget(),C=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Js),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=h!==this.type;O&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(H=>H.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,H=T.length;I<H;I++){let Y=T[I],W=Y.shadow;if(W===void 0){ne("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let it=W.getFrameExtents();s.multiply(it),r.copy(W.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/it.x),s.x=r.x*it.x,W.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/it.y),s.y=r.y*it.y,W.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=X,W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Pr){if(Y.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new pi(s.x,s.y,{format:Ts,type:Ii,minFilter:hn,magFilter:hn,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new rs(s.x,s.y,Pi),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=ss,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Cn,W.map.depthTexture.magFilter=Cn}else Y.isPointLight?(W.map=new Fa(s.x),W.map.depthTexture=new fa(s.x,Ci)):(W.map=new pi(s.x,s.y),W.map.depthTexture=new rs(s.x,s.y,Ci)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=ss,this.type===Ea?(W.map.depthTexture.compareFunction=X?Xh:Wh,W.map.depthTexture.minFilter=hn,W.map.depthTexture.magFilter=hn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Cn,W.map.depthTexture.magFilter=Cn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let j=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,w);let nt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:w.layers;for(let Et=0;Et<j;Et++){let Kt=W.getCamera(Et);if(Y.isPointLight){let $=W.camera,mt=W.matrix,At=Y.distance||$.far;At!==$.far&&($.far=At,$.updateProjectionMatrix()),Na.setFromMatrixPosition(Y.matrixWorld),$.position.copy(Na),cu.copy($.position),cu.add(hv[Et]),$.up.copy(uv[Et]),$.lookAt(cu),$.updateMatrixWorld(),mt.makeTranslation(-Na.x,-Na.y,-Na.z),Od.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Od,$.coordinateSystem,$.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Et),n.clear();else{Et===0&&(n.setRenderTarget(W.map),n.clear());let $=W.getViewport(Et);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(a)}i=W.getFrustum(Et),v(_,w,Kt,Y,nt,this.type)}W.isPointLightShadow!==!0&&this.type===Pr&&y(W,w),W.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(k,C,R)};function y(T,_){let w=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new pi(s.x,s.y,{format:Ts,type:Ii}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(_,null,w,d,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(_,null,w,m,x,null)}function b(T,_,w,k){let C=null,R=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)C=R;else if(C=w.isPointLight===!0?c:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=C.uuid,O=_.uuid,I=l[L];I===void 0&&(I={},l[L]=I);let H=I[O];H===void 0&&(H=C.clone(),I[O]=H,_.addEventListener("dispose",E)),C=H}if(C.visible=_.visible,C.wireframe=_.wireframe,k===Pr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=n.properties.get(C);L.light=w}return C}function v(T,_,w,k,C,R){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===Pr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let I=t.update(T),H=T.material;if(Array.isArray(H)){let Y=I.groups;for(let W=0,it=Y.length;W<it;W++){let X=Y[W],j=H[X.materialIndex];if(j&&j.visible){let nt=b(T,j,k,R);T.onBeforeShadow(n,T,_,w,I,nt,X),n.renderBufferDirect(w,null,I,nt,T,X),T.onAfterShadow(n,T,_,w,I,nt,X)}}}else if(H.visible){let Y=b(T,H,k,R);T.onBeforeShadow(n,T,_,w,I,Y,null),n.renderBufferDirect(w,null,I,Y,T,null),T.onAfterShadow(n,T,_,w,I,Y,null)}}let O=T.children;for(let I=0,H=O.length;I<H;I++)v(O[I],_,w,k,C,R)}function E(T){T.target.removeEventListener("dispose",E);for(let w in l){let k=l[w],C=T.target.uuid;C in k&&(k[C].dispose(),delete k[C])}}}function dv(n,t){function e(){let D=!1,Q=new Ye,Z=null,pt=new Ye(0,0,0,0);return{setMask:function(ht){Z!==ht&&!D&&(n.colorMask(ht,ht,ht,ht),Z=ht)},setLocked:function(ht){D=ht},setClear:function(ht,ft,qt,de,ct){ct===!0&&(ht*=de,ft*=de,qt*=de),Q.set(ht,ft,qt,de),pt.equals(Q)===!1&&(n.clearColor(ht,ft,qt,de),pt.copy(Q))},reset:function(){D=!1,Z=null,pt.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,Z=null,pt=null,ht=null;return{setReversed:function(ft){if(Q!==ft){let qt=t.get("EXT_clip_control");ft?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),Q=ft;let de=ht;ht=null,this.setClear(de)}},getReversed:function(){return Q},setTest:function(ft){ft?vt(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(ft){Z!==ft&&!D&&(n.depthMask(ft),Z=ft)},setFunc:function(ft){if(Q&&(ft=cd[ft]),pt!==ft){switch(ft){case Ao:n.depthFunc(n.NEVER);break;case Ro:n.depthFunc(n.ALWAYS);break;case Co:n.depthFunc(n.LESS);break;case _i:n.depthFunc(n.LEQUAL);break;case Po:n.depthFunc(n.EQUAL);break;case Io:n.depthFunc(n.GEQUAL);break;case vs:n.depthFunc(n.GREATER);break;case Lo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=ft}},setLocked:function(ft){D=ft},setClear:function(ft){ht!==ft&&(ht=ft,Q&&(ft=1-ft),n.clearDepth(ft))},reset:function(){D=!1,Z=null,pt=null,ht=null,Q=!1}}}function s(){let D=!1,Q=null,Z=null,pt=null,ht=null,ft=null,qt=null,de=null,ct=null;return{setTest:function(jt){D||(jt?vt(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(jt){Q!==jt&&!D&&(n.stencilMask(jt),Q=jt)},setFunc:function(jt,fe,Mt){(Z!==jt||pt!==fe||ht!==Mt)&&(n.stencilFunc(jt,fe,Mt),Z=jt,pt=fe,ht=Mt)},setOp:function(jt,fe,Mt){(ft!==jt||qt!==fe||de!==Mt)&&(n.stencilOp(jt,fe,Mt),ft=jt,qt=fe,de=Mt)},setLocked:function(jt){D=jt},setClear:function(jt){ct!==jt&&(n.clearStencil(jt),ct=jt)},reset:function(){D=!1,Q=null,Z=null,pt=null,ht=null,ft=null,qt=null,de=null,ct=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,f={},u={},d={},m=new WeakMap,g=[],x=null,p=!1,h=null,y=null,b=null,v=null,E=null,T=null,_=null,w=new we(0,0,0),k=0,C=!1,R=null,L=null,O=null,I=null,H=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,it=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=it>=1):X.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=it>=2);let j=null,nt={},Et=n.getParameter(n.SCISSOR_BOX),Kt=n.getParameter(n.VIEWPORT),$=new Ye().fromArray(Et),mt=new Ye().fromArray(Kt);function At(D,Q,Z,pt){let ht=new Uint8Array(4),ft=n.createTexture();n.bindTexture(D,ft),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<Z;qt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,pt,0,n.RGBA,n.UNSIGNED_BYTE,ht):n.texImage2D(Q+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ht);return ft}let Pt={};Pt[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(n.DEPTH_TEST),a.setFunc(_i),Ft(!1),Vt(_h),vt(n.CULL_FACE),fn(Js);function vt(D){f[D]!==!0&&(n.enable(D),f[D]=!0)}function re(D){f[D]!==!1&&(n.disable(D),f[D]=!1)}function Xe(D,Q){return d[D]!==Q?(n.bindFramebuffer(D,Q),d[D]=Q,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Q),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Qt(D,Q){let Z=g,pt=!1;if(D){Z=m.get(Q),Z===void 0&&(Z=[],m.set(Q,Z));let ht=D.textures;if(Z.length!==ht.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,qt=ht.length;ft<qt;ft++)Z[ft]=n.COLOR_ATTACHMENT0+ft;Z.length=ht.length,pt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,pt=!0);pt&&n.drawBuffers(Z)}function ye(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let Le={[Ri]:n.FUNC_ADD,[Df]:n.FUNC_SUBTRACT,[Nf]:n.FUNC_REVERSE_SUBTRACT};Le[kf]=n.MIN,Le[Lr]=n.MAX;let le={[Ff]:n.ZERO,[gi]:n.ONE,[Uf]:n.SRC_COLOR,[wh]:n.SRC_ALPHA,[Vf]:n.SRC_ALPHA_SATURATE,[Hf]:n.DST_COLOR,[Bf]:n.DST_ALPHA,[Of]:n.ONE_MINUS_SRC_COLOR,[Es]:n.ONE_MINUS_SRC_ALPHA,[Gf]:n.ONE_MINUS_DST_COLOR,[zf]:n.ONE_MINUS_DST_ALPHA,[Wf]:n.CONSTANT_COLOR,[Xf]:n.ONE_MINUS_CONSTANT_COLOR,[qf]:n.CONSTANT_ALPHA,[Yf]:n.ONE_MINUS_CONSTANT_ALPHA};function fn(D,Q,Z,pt,ht,ft,qt,de,ct,jt){if(D===Js){p===!0&&(re(n.BLEND),p=!1);return}if(p===!1&&(vt(n.BLEND),p=!0),D!==Vi){if(D!==h||jt!==C){if((y!==Ri||E!==Ri)&&(n.blendEquation(n.FUNC_ADD),y=Ri,E=Ri),jt)switch(D){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bh:n.blendFunc(n.ONE,n.ONE);break;case Mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:se("WebGLState: Invalid blending: ",D);break}else switch(D){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mh:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",D);break}b=null,v=null,T=null,_=null,w.set(0,0,0),k=0,h=D,C=jt}return}ht=ht||Q,ft=ft||Z,qt=qt||pt,(Q!==y||ht!==E)&&(n.blendEquationSeparate(Le[Q],Le[ht]),y=Q,E=ht),(Z!==b||pt!==v||ft!==T||qt!==_)&&(n.blendFuncSeparate(le[Z],le[pt],le[ft],le[qt]),b=Z,v=pt,T=ft,_=qt),(de.equals(w)===!1||ct!==k)&&(n.blendColor(de.r,de.g,de.b,ct),w.copy(de),k=ct),h=D,C=!1}function Ge(D,Q){D.side===si?re(n.CULL_FACE):vt(n.CULL_FACE);let Z=D.side===Zn;Q&&(Z=!Z),Ft(Z),D.blending===Ir&&D.transparent===!1?fn(Js):fn(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let pt=D.stencilWrite;o.setTest(pt),pt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Se(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(D){R!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),R=D)}function Vt(D){D!==Pf?(vt(n.CULL_FACE),D!==L&&(D===_h?n.cullFace(n.BACK):D===If?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),L=D}function Me(D){D!==O&&(W&&n.lineWidth(D),O=D)}function Se(D,Q,Z){D?(vt(n.POLYGON_OFFSET_FILL),(I!==Q||H!==Z)&&(I=Q,H=Z,a.getReversed()&&(Q=-Q,Z=-Z),n.polygonOffset(Q,Z))):re(n.POLYGON_OFFSET_FILL)}function Ve(D){D?vt(n.SCISSOR_TEST):re(n.SCISSOR_TEST)}function On(D){D===void 0&&(D=n.TEXTURE0+Y-1),j!==D&&(n.activeTexture(D),j=D)}function li(D,Q,Z){Z===void 0&&(j===null?Z=n.TEXTURE0+Y-1:Z=j);let pt=nt[Z];pt===void 0&&(pt={type:void 0,texture:void 0},nt[Z]=pt),(pt.type!==D||pt.texture!==Q)&&(j!==Z&&(n.activeTexture(Z),j=Z),n.bindTexture(D,Q||Pt[D]),pt.type=D,pt.texture=Q)}function U(){let D=nt[j];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function qn(){try{n.compressedTexImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function Oe(){try{n.compressedTexImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function $e(){try{n.texSubImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function _t(){try{n.texSubImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function dn(){try{n.compressedTexSubImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function ee(){try{n.compressedTexSubImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function oe(){try{n.texStorage2D(...arguments)}catch(D){se("WebGLState:",D)}}function A(){try{n.texStorage3D(...arguments)}catch(D){se("WebGLState:",D)}}function M(){try{n.texImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function G(){try{n.texImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function ot(D){return u[D]!==void 0?u[D]:n.getParameter(D)}function tt(D,Q){u[D]!==Q&&(n.pixelStorei(D,Q),u[D]=Q)}function ut(D){$.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function xt(D){mt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),mt.copy(D))}function J(D,Q){let Z=l.get(Q);Z===void 0&&(Z=new WeakMap,l.set(Q,Z));let pt=Z.get(D);pt===void 0&&(pt=n.getUniformBlockIndex(Q,D.name),n.uniformBlockBinding(Q,pt,pt),Z.set(D,pt))}function K(D,Q,Z){let ht=l.get(Q).get(D);c[ht]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ht,Z),c[ht]=Z)}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},j=null,nt={},d={},c={},m=new WeakMap,g=[],x=null,p=!1,h=null,y=null,b=null,v=null,E=null,T=null,_=null,w=new we(0,0,0),k=0,C=!1,R=null,L=null,O=null,I=null,H=null,$.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:re,bindFramebuffer:Xe,drawBuffers:Qt,useProgram:ye,setBlending:fn,setMaterial:Ge,setFlipSided:Ft,setCullFace:Vt,setLineWidth:Me,setPolygonOffset:Se,setScissorTest:Ve,activeTexture:On,bindTexture:li,unbindTexture:U,compressedTexImage2D:qn,compressedTexImage3D:Oe,texImage2D:M,texImage3D:G,pixelStorei:tt,getParameter:ot,updateUBOMapping:J,uniformBlockBinding:K,texStorage2D:oe,texStorage3D:A,texSubImage2D:$e,texSubImage3D:_t,compressedTexSubImage2D:dn,compressedTexSubImage3D:ee,scissor:ut,viewport:xt,reset:dt}}function pv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Lt,f=new WeakMap,u=new Set,d,m=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(A,M){return p?new OffscreenCanvas(A,M):ra("canvas")}function y(A,M,G){let ot=1,tt=oe(A);if((tt.width>G||tt.height>G)&&(ot=G/Math.max(tt.width,tt.height)),ot<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ut=Math.floor(ot*tt.width),xt=Math.floor(ot*tt.height);d===void 0&&(d=h(ut,xt));let J=M?h(ut,xt):d;return J.width=ut,J.height=xt,J.getContext("2d").drawImage(A,0,0,ut,xt),ne("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ut+"x"+xt+")."),J}else return"data"in A&&ne("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function b(A){return A.generateMipmaps}function v(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,M,G,ot,tt,ut=!1){if(A!==null){if(n[A]!==void 0)return n[A];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let xt;ot&&(xt=t.get("EXT_texture_norm16"),xt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&xt&&(J=xt.R16_EXT),G===n.SHORT&&xt&&(J=xt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),M===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&xt&&(J=xt.RG16_EXT),G===n.SHORT&&xt&&(J=xt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_SHORT&&xt&&(J=xt.RGB16_EXT),G===n.SHORT&&xt&&(J=xt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),M===n.RGBA){let K=ut?ia:be.getTransfer(tt);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=K===De?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&xt&&(J=xt.RGBA16_EXT),G===n.SHORT&&xt&&(J=xt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(A,M){let G;return A?M===null||M===Ci||M===js?G=n.DEPTH24_STENCIL8:M===Pi?G=n.DEPTH32F_STENCIL8:M===Nr&&(G=n.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ci||M===js?G=n.DEPTH_COMPONENT24:M===Pi?G=n.DEPTH_COMPONENT32F:M===Nr&&(G=n.DEPTH_COMPONENT16),G}function w(A,M){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==Cn&&A.minFilter!==hn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function k(A){let M=new WeakRef(A);i.get(A).__ref=M,g.add(M),x.register(A,M,M)}function C(A){let M=i.get(A).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function R(A){O(A.target)}function L(A){I(A.target)}function O(A){A.removeEventListener("dispose",R),C(A),Y(A),A.isVideoTexture&&f.delete(A),A.isHTMLTexture&&u.delete(A)}function I(A){A.removeEventListener("dispose",L),C(A),it(A)}function H(){for(let A of g){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):O(M))}g.clear(),u.clear()}function Y(A){let M=i.get(A);if(M.__webglInit===void 0)return;let G=A.source,ot=m.get(G);if(ot){let tt=ot[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&W(A),Object.keys(ot).length===0&&m.delete(G)}i.remove(A)}function W(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let G=A.source,ot=m.get(G);delete ot[M.__cacheKey],a.memory.textures--}function it(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&O(G),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(M.__webglFramebuffer[tt]))for(let ut=0;ut<M.__webglFramebuffer[tt].length;ut++)n.deleteFramebuffer(M.__webglFramebuffer[tt][ut]);else n.deleteFramebuffer(M.__webglFramebuffer[tt]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[tt])}else{if(Array.isArray(M.__webglFramebuffer))for(let tt=0;tt<M.__webglFramebuffer.length;tt++)n.deleteFramebuffer(M.__webglFramebuffer[tt]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let tt=0;tt<M.__webglColorRenderbuffer.length;tt++)M.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[tt]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ot=A.textures;for(let tt=0,ut=ot.length;tt<ut;tt++){let xt=i.get(ot[tt]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(ot[tt])}i.remove(A)}let X=0;function j(){X=0}function nt(){return X}function Et(A){X=A}function Kt(){let A=X;return A>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function $(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function mt(A,M){let G=i.get(A);if(A.isVideoTexture&&dn(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let ot=A.image;if(ot===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(G,A,M);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function At(A,M){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Ge(G,A,M);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function Pt(A,M){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Ge(G,A,M);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function vt(A,M){let G=i.get(A);if(A.version>0&&G.__version!==A.version){Ft(G,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let re={[Do]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[No]:n.MIRRORED_REPEAT},Xe={[Cn]:n.NEAREST,[Jf]:n.NEAREST_MIPMAP_NEAREST,[Ta]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[uc]:n.LINEAR_MIPMAP_NEAREST,[ri]:n.LINEAR_MIPMAP_LINEAR},Qt={[Qf]:n.NEVER,[qh]:n.ALWAYS,[td]:n.LESS,[Wh]:n.LEQUAL,[ed]:n.EQUAL,[Xh]:n.GEQUAL,[nd]:n.GREATER,[id]:n.NOTEQUAL};function ye(A,M){if(M.type===Pi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===hn||M.magFilter===uc||M.magFilter===Ta||M.magFilter===ri||M.minFilter===hn||M.minFilter===uc||M.minFilter===Ta||M.minFilter===ri)&&ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,re[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,re[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,re[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Xe[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Xe[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Qt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Cn||M.minFilter!==Ta&&M.minFilter!==ri||M.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Le(A,M){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",R),k(M));let ot=M.source,tt=m.get(ot);tt===void 0&&(tt={},m.set(ot,tt));let ut=$(M);if(ut!==A.__cacheKey){tt[ut]===void 0&&(tt[ut]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[ut].usedTimes++;let xt=tt[A.__cacheKey];xt!==void 0&&(tt[A.__cacheKey].usedTimes--,xt.usedTimes===0&&W(M)),A.__cacheKey=ut,A.__webglTexture=tt[ut].texture}return G}function le(A,M,G){return Math.floor(Math.floor(A/G)/M)}function fn(A,M,G,ot){let ut=A.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,ot,M.data);else{ut.sort((D,Q)=>D.start-Q.start);let xt=0;for(let D=1;D<ut.length;D++){let Q=ut[xt],Z=ut[D],pt=Q.start+Q.count,ht=le(Z.start,M.width,4),ft=le(Q.start,M.width,4);Z.start<=pt+1&&ht===ft&&le(Z.start+Z.count-1,M.width,4)===ht?Q.count=Math.max(Q.count,Z.start+Z.count-Q.start):(++xt,ut[xt]=Z)}ut.length=xt+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let D=0,Q=ut.length;D<Q;D++){let Z=ut[D],pt=Math.floor(Z.start/4),ht=Math.ceil(Z.count/4),ft=pt%M.width,qt=Math.floor(pt/M.width),de=ht,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(n.TEXTURE_2D,0,ft,qt,de,ct,G,ot,M.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function Ge(A,M,G){let ot=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ot=n.TEXTURE_3D);let tt=Le(A,M),ut=M.source;e.bindTexture(ot,A.__webglTexture,n.TEXTURE0+G);let xt=i.get(ut);if(ut.version!==xt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ct=be.getPrimaries(be.workingColorSpace),jt=M.colorSpace===Di?null:be.getPrimaries(M.colorSpace),fe=M.colorSpace===Di||ct===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let K=y(M.image,!1,s.maxTextureSize);K=ee(M,K);let dt=r.convert(M.format,M.colorSpace),D=r.convert(M.type),Q=T(M.internalFormat,dt,D,M.normalized,M.colorSpace,M.isVideoTexture);ye(ot,M);let Z,pt=M.mipmaps,ht=M.isVideoTexture!==!0,ft=xt.__version===void 0||tt===!0,qt=ut.dataReady,de=w(M,K);if(M.isDepthTexture)Q=_(M.format===os,M.type),ft&&(ht?e.texStorage2D(n.TEXTURE_2D,1,Q,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,Q,K.width,K.height,0,dt,D,null));else if(M.isDataTexture)if(pt.length>0){ht&&ft&&e.texStorage2D(n.TEXTURE_2D,de,Q,pt[0].width,pt[0].height);for(let ct=0,jt=pt.length;ct<jt;ct++)Z=pt[ct],ht?qt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Z.width,Z.height,dt,D,Z.data):e.texImage2D(n.TEXTURE_2D,ct,Q,Z.width,Z.height,0,dt,D,Z.data);M.generateMipmaps=!1}else ht?(ft&&e.texStorage2D(n.TEXTURE_2D,de,Q,K.width,K.height),qt&&fn(M,K,dt,D)):e.texImage2D(n.TEXTURE_2D,0,Q,K.width,K.height,0,dt,D,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ht&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,de,Q,pt[0].width,pt[0].height,K.depth);for(let ct=0,jt=pt.length;ct<jt;ct++)if(Z=pt[ct],M.format!==Li)if(dt!==null)if(ht){if(qt)if(M.layerUpdates.size>0){let fe=eu(Z.width,Z.height,M.format,M.type);for(let Mt of M.layerUpdates){let ke=Z.data.subarray(Mt*fe/Z.data.BYTES_PER_ELEMENT,(Mt+1)*fe/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,Mt,Z.width,Z.height,1,dt,ke)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,Z.width,Z.height,K.depth,dt,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,Q,Z.width,Z.height,K.depth,0,Z.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,Z.width,Z.height,K.depth,dt,D,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,Q,Z.width,Z.height,K.depth,0,dt,D,Z.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ht&&ft&&e.texStorage2D(n.TEXTURE_2D,de,Q,pt[0].width,pt[0].height);for(let ct=0,jt=pt.length;ct<jt;ct++)Z=pt[ct],M.format!==Li?dt!==null?ht?qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,Z.width,Z.height,dt,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,Q,Z.width,Z.height,0,Z.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?qt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,Z.width,Z.height,dt,D,Z.data):e.texImage2D(n.TEXTURE_2D,ct,Q,Z.width,Z.height,0,dt,D,Z.data)}else if(M.isDataArrayTexture)if(ht){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,de,Q,K.width,K.height,K.depth),qt)if(M.layerUpdates.size>0){let ct=eu(K.width,K.height,M.format,M.type);for(let jt of M.layerUpdates){let fe=K.data.subarray(jt*ct/K.data.BYTES_PER_ELEMENT,(jt+1)*ct/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,K.width,K.height,1,dt,D,fe)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,dt,D,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,dt,D,K.data);else if(M.isData3DTexture)ht?(ft&&e.texStorage3D(n.TEXTURE_3D,de,Q,K.width,K.height,K.depth),qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,dt,D,K.data)):e.texImage3D(n.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,dt,D,K.data);else if(M.isFramebufferTexture){if(ft)if(ht)e.texStorage2D(n.TEXTURE_2D,de,Q,K.width,K.height);else{let ct=K.width,jt=K.height;for(let fe=0;fe<de;fe++)e.texImage2D(n.TEXTURE_2D,fe,Q,ct,jt,0,dt,D,null),ct>>=1,jt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let ct=n.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),K.parentNode!==ct){ct.appendChild(K),u.add(M),ct.onpaint=jt=>{let fe=jt.changedElements;for(let Mt of u)fe.includes(Mt.image)&&(Mt.needsUpdate=!0)},ct.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let fe=n.RGBA,Mt=n.RGBA,ke=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,fe,Mt,ke,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ht&&ft){let ct=oe(pt[0]);e.texStorage2D(n.TEXTURE_2D,de,Q,ct.width,ct.height)}for(let ct=0,jt=pt.length;ct<jt;ct++)Z=pt[ct],ht?qt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,dt,D,Z):e.texImage2D(n.TEXTURE_2D,ct,Q,dt,D,Z);M.generateMipmaps=!1}else if(ht){if(ft){let ct=oe(K);e.texStorage2D(n.TEXTURE_2D,de,Q,ct.width,ct.height)}qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,D,K)}else e.texImage2D(n.TEXTURE_2D,0,Q,dt,D,K);b(M)&&M.mipmapsAutoUpdate===!0&&v(ot),xt.__version=ut.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ft(A,M,G){if(M.image.length!==6)return;let ot=Le(A,M),tt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+G);let ut=i.get(tt);if(tt.version!==ut.__version||ot===!0){e.activeTexture(n.TEXTURE0+G);let xt=be.getPrimaries(be.workingColorSpace),J=M.colorSpace===Di?null:be.getPrimaries(M.colorSpace),K=M.colorSpace===Di||xt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let dt=M.isCompressedTexture||M.image[0].isCompressedTexture,D=M.image[0]&&M.image[0].isDataTexture,Q=[];for(let Mt=0;Mt<6;Mt++)!dt&&!D?Q[Mt]=y(M.image[Mt],!0,s.maxCubemapSize):Q[Mt]=D?M.image[Mt].image:M.image[Mt],Q[Mt]=ee(M,Q[Mt]);let Z=Q[0],pt=r.convert(M.format,M.colorSpace),ht=r.convert(M.type),ft=T(M.internalFormat,pt,ht,M.normalized,M.colorSpace),qt=M.isVideoTexture!==!0,de=ut.__version===void 0||ot===!0,ct=tt.dataReady,jt=w(M,Z);ye(n.TEXTURE_CUBE_MAP,M);let fe;if(M.isDepthTexture){if(ft=_(M.format===os,M.type),de)if(qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ft,Z.width,Z.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ft,Z.width,Z.height,0,pt,ht,null)}else if(dt){qt&&de&&e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,ft,Z.width,Z.height);for(let Mt=0;Mt<6;Mt++){fe=Q[Mt].mipmaps;for(let ke=0;ke<fe.length;ke++){let En=fe[ke];M.format!==Li?pt!==null?qt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ke,0,0,En.width,En.height,pt,En.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ke,ft,En.width,En.height,0,En.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ke,0,0,En.width,En.height,pt,ht,En.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ke,ft,En.width,En.height,0,pt,ht,En.data)}}}else{if(fe=M.mipmaps,qt&&de){fe.length>0&&jt++;let Mt=oe(Q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,ft,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(D){qt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Q[Mt].width,Q[Mt].height,pt,ht,Q[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ft,Q[Mt].width,Q[Mt].height,0,pt,ht,Q[Mt].data);for(let ke=0;ke<fe.length;ke++){let hs=fe[ke].image[Mt].image;qt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ke+1,0,0,hs.width,hs.height,pt,ht,hs.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ke+1,ft,hs.width,hs.height,0,pt,ht,hs.data)}}else{qt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,pt,ht,Q[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ft,pt,ht,Q[Mt]);for(let ke=0;ke<fe.length;ke++){let En=fe[ke];qt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ke+1,0,0,pt,ht,En.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ke+1,ft,pt,ht,En.image[Mt])}}}b(M)&&M.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ut.__version=tt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Vt(A,M,G,ot,tt,ut){let xt=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=T(G.internalFormat,xt,J,G.normalized,G.colorSpace),dt=i.get(M),D=i.get(G);if(D.__renderTarget=M,!dt.__hasExternalTextures){let Q=Math.max(1,M.width>>ut),Z=Math.max(1,M.height>>ut);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ut,K,Q,Z,M.depth,0,xt,J,null):e.texImage2D(tt,ut,K,Q,Z,0,xt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),_t(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,tt,D.__webglTexture,0,$e(M)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,tt,D.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(A,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let ot=M.depthTexture,tt=ot&&ot.isDepthTexture?ot.type:null,ut=_(M.stencilBuffer,tt),xt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_t(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e(M),ut,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e(M),ut,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ut,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,A)}else{let ot=M.textures;for(let tt=0;tt<ot.length;tt++){let ut=ot[tt],xt=r.convert(ut.format,ut.colorSpace),J=r.convert(ut.type),K=T(ut.internalFormat,xt,J,ut.normalized,ut.colorSpace);_t(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e(M),K,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e(M),K,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,K,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(A,M,G){let ot=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(M.depthTexture);tt.__renderTarget=M;let ut=ot?M.depthTexture.image[0]:M.depthTexture.image;(!tt.__webglTexture||ut.width!==M.width||ut.height!==M.height)&&(ut.width=M.width,ut.height=M.height,M.depthTexture.needsUpdate=!0),ot?vt(M.depthTexture,0):mt(M.depthTexture,0);let xt=tt.__webglTexture,J=$e(M),K=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,dt=M.depthTexture.format===os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ss)_t(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,K,xt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,dt,K,xt,0);else if(M.depthTexture.format===os)_t(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,K,xt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,dt,K,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(A){let M=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let ot=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ot){let tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ot.removeEventListener("dispose",tt)};ot.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=ot}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let ot=0;ot<6;ot++)Se(M.__webglFramebuffer[ot],A,ot);else A.texture.mipmaps.length>0?Se(M.__webglFramebuffer[0],A,0):Se(M.__webglFramebuffer,A,0);else if(G){M.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ot]),M.__webglDepthbuffer[ot]===void 0)M.__webglDepthbuffer[ot]=n.createRenderbuffer(),Me(M.__webglDepthbuffer[ot],A,!1);else{let tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ut)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Me(M.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function On(A,M,G){let ot=i.get(A);M!==void 0&&Vt(ot.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ve(A)}function li(A){let M=A.texture,G=i.get(A),ot=i.get(M);A.addEventListener("dispose",L),k(A);let tt=A.textures,ut=A.isWebGLCubeRenderTarget===!0,xt=tt.length>1;if(xt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=M.version,a.memory.textures++),ut){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<M.mipmaps.length;K++)G.__webglFramebuffer[J][K]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(xt)for(let J=0,K=tt.length;J<K;J++){let dt=i.get(tt[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&_t(A)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let K=tt[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let dt=r.convert(K.format,K.colorSpace),D=r.convert(K.type),Q=T(K.internalFormat,dt,D,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Z=$e(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,Q,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),ye(n.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)Vt(G.__webglFramebuffer[J][K],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else Vt(G.__webglFramebuffer[J],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(M)?v(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let J=0,K=tt.length;J<K;J++){let dt=tt[J],D=i.get(dt),Q=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,D.__webglTexture),ye(Q,dt),Vt(G.__webglFramebuffer,A,dt,n.COLOR_ATTACHMENT0+J,Q,0),b(dt)&&v(Q)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,ot.__webglTexture),ye(J,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)Vt(G.__webglFramebuffer[K],A,M,n.COLOR_ATTACHMENT0,J,K);else Vt(G.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,J,0);b(M)?v(J):M.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ve(A)}function U(A){let M=A.textures;for(let G=0,ot=M.length;G<ot;G++){let tt=M[G];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let ut=E(A),xt=i.get(tt).__webglTexture;e.bindTexture(ut,xt),v(ut),e.unbindTexture()}}}let qn=[];function Oe(A){if(A.samples>0){if(_t(A)===!1){let M=A.textures,G=A.width,ot=A.height,tt=n.COLOR_BUFFER_BIT,ut=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(A),J=M.length>1;if(J)for(let dt=0;dt<M.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let dt=0;dt<M.length;dt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[dt]);let D=i.get(M[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,G,ot,0,0,G,ot,tt,n.NEAREST),c===!0&&(qn.length=0,qn.push(n.COLOR_ATTACHMENT0+dt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&qn.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let dt=0;dt<M.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[dt]);let D=i.get(M[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,D,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function $e(A){return Math.min(s.maxSamples,A.samples)}function _t(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function dn(A){let M=a.render.frame;f.get(A)!==M&&(f.set(A,M),A.update())}function ee(A,M){let G=A.colorSpace,ot=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==na&&G!==Di&&(be.getTransfer(G)===De?(ot!==Li||tt!==xi)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",G)),M}function oe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Kt,this.resetTextureUnits=j,this.getTextureUnits=nt,this.setTextureUnits=Et,this.setTexture2D=mt,this.setTexture2DArray=At,this.setTexture3D=Pt,this.setTextureCube=vt,this.rebindTextures=On,this.setupRenderTarget=li,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=_t,this.dispose=H}function mv(n,t){function e(i,s=Di){let r,a=be.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===dc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nh)return n.BYTE;if(i===kh)return n.SHORT;if(i===Nr)return n.UNSIGNED_SHORT;if(i===fc)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===Ii)return n.HALF_FLOAT;if(i===Oh)return n.ALPHA;if(i===Bh)return n.RGB;if(i===Li)return n.RGBA;if(i===ss)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===zh)return n.RED;if(i===mc)return n.RED_INTEGER;if(i===Ts)return n.RG;if(i===gc)return n.RG_INTEGER;if(i===xc)return n.RGBA_INTEGER;if(i===Aa||i===Ra||i===Ca||i===Pa)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yc||i===vc||i===_c||i===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===Sc||i===wc||i===Ec||i===Tc||i===Ia||i===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mc||i===Sc)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ec)return r.COMPRESSED_R11_EAC;if(i===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ia)return r.COMPRESSED_RG11_EAC;if(i===Ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rc||i===Cc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===kc||i===Fc||i===Uc||i===Oc||i===Bc||i===zc||i===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Vc||i===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gc)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xc||i===qc||i===La||i===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Pn({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new as(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends Hi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,d=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new mu,h={},y=e.getContextAttributes(),b=null,v=null,E=[],T=[],_=new Lt,w=null,k=null,C=new di;C.viewport=new Ye;let R=new di;R.viewport=new Ye;let L=[C,R],O=new oc,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let mt=E[$];return mt===void 0&&(mt=new Sr,E[$]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function($){let mt=E[$];return mt===void 0&&(mt=new Sr,E[$]=mt),mt.getGripSpace()},this.getHand=function($){let mt=E[$];return mt===void 0&&(mt=new Sr,E[$]=mt),mt.getHandSpace()};function Y($){let mt=T.indexOf($.inputSource);if(mt===-1)return;let At=E[mt];At!==void 0&&(At.update($.inputSource,$.frame,l||a),At.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",it);for(let $=0;$<E.length;$++){let mt=T[$];mt!==null&&(T[$]=null,E[$].disconnect(mt))}I=null,H=null,p.reset();for(let $ in h)delete h[$];if(t.setRenderTarget(b),m=null,d=null,u=null,s=null,v=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),k!==null){let $=k.camera;$.fov=k.fov,$.zoom=k.zoom,$.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",it),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Pt=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?os:ss,Pt=y.stencil?js:Ci);let re={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(re),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new pi(d.textureWidth,d.textureHeight,{format:Li,type:xi,depthTexture:new rs(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new pi(m.framebufferWidth,m.framebufferHeight,{format:Li,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function it($){for(let mt=0;mt<$.removed.length;mt++){let At=$.removed[mt],Pt=T.indexOf(At);Pt>=0&&(T[Pt]=null,E[Pt].disconnect(At))}for(let mt=0;mt<$.added.length;mt++){let At=$.added[mt],Pt=T.indexOf(At);if(Pt===-1){for(let re=0;re<E.length;re++)if(re>=T.length){T.push(At),Pt=re;break}else if(T[re]===null){T[re]=At,Pt=re;break}if(Pt===-1)break}let vt=E[Pt];vt&&vt.connect(At)}}function X($,mt){mt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(mt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let mt=$.near,At=$.far;p.texture!==null&&(p.depthNear>0&&(mt=p.depthNear),p.depthFar>0&&(At=p.depthFar)),O.near=R.near=C.near=mt,O.far=R.far=C.far=At,(I!==O.near||H!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,H=O.far),O.layers.mask=$.layers.mask|6,C.layers.mask=O.layers.mask&-5,R.layers.mask=O.layers.mask&-3;let Pt=$.parent,vt=O.cameras;X(O,Pt);for(let re=0;re<vt.length;re++)X(vt[re],Pt);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),k===null&&$.isPerspectiveCamera&&(k={camera:$,fov:$.fov,zoom:$.zoom}),j($,O,Pt)};function j($,mt,At){At===null?$.matrix.copy(mt.matrixWorld):($.matrix.copy(At.matrixWorld),$.matrix.invert(),$.matrix.multiply(mt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(mt.projectionMatrix),$.projectionMatrixInverse.copy(mt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Fo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function($){return h[$]};let nt=null;function Et($,mt){if(f=mt.getViewerPose(l||a),g=mt,f!==null){let At=f.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let Pt=!1;At.length!==O.cameras.length&&(O.cameras.length=0,Pt=!0);for(let Qt=0;Qt<At.length;Qt++){let ye=At[Qt],Le=null;if(m!==null)Le=m.getViewport(ye);else{let fn=u.getViewSubImage(d,ye);Le=fn.viewport,Qt===0&&(t.setRenderTargetTextures(v,fn.colorTexture,fn.depthStencilTexture),t.setRenderTarget(v))}let le=L[Qt];le===void 0&&(le=new di,le.layers.enable(Qt),le.viewport=new Ye,L[Qt]=le),le.matrix.fromArray(ye.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(ye.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Le.x,Le.y,Le.width,Le.height),Qt===0&&(O.matrix.copy(le.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Pt===!0&&O.cameras.push(le)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Qt=u.getDepthInformation(At[0]);Qt&&Qt.isValid&&Qt.texture&&p.init(Qt,s.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Qt=0;Qt<At.length;Qt++){let ye=At[Qt].camera;if(ye){let Le=h[ye];Le||(Le=new da,h[ye]=Le);let le=u.getCameraImage(ye);Le.sourceTexture=le}}}}for(let At=0;At<E.length;At++){let Pt=T[At],vt=E[At];Pt!==null&&vt!==void 0&&vt.update(Pt,mt,l||a)}nt&&nt($,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),g=null}let Kt=new Bd;Kt.setAnimationLoop(Et),this.setAnimationLoop=function($){nt=$},this.dispose=function(){}}},yv=new Ze,Zd=new ae;Zd.set(-1,0,0,0,1,0,0,0,1);function vv(n,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,jh(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,y,b,v){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(p,h):h.isMeshLambertMaterial?(r(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(p,h),u(p,h)):h.isMeshPhongMaterial?(r(p,h),f(p,h),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(p,h),d(p,h),h.isMeshPhysicalMaterial&&m(p,h,v)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),x(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,y,b):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Zn&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Zn&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let y=t.get(h),b=y.envMap,v=y.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zd),p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,y,b){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*y,p.scale.value=b*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function f(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function u(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,y){p.ior.value=h.ior,h.diffuseRoughness>0&&(p.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Zn&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.retroreflectivity>0&&(p.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function x(p,h){let y=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _v(n,t,e,i){let s={},r={};function a(y,b){let v=b.program;i.uniformBlockBinding(y,v,s[y.id])}function o(y,b){let v=s[y.id];v===void 0&&(g(y),v=c(y),s[y.id]=v,y.addEventListener("dispose",p));let E=b.program;i.updateUBOMapping(y,E);let T=t.render.frame;r[y.id]!==T&&(l(y),r[y.id]=T)}function c(y){let b=n.createBuffer(),v=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,v,E),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(y){let b=s[y.id],v=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,_=v.length;T<_;T++){let w=v[T];if(Array.isArray(w))for(let k=0,C=w.length;k<C;k++)f(w[k],T,k,E);else f(w,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,b,v,E){if(d(y,b,v,E)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let k=0;k<_.length;k++){let C=_[k],R=x(C,!0);u(C,y.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function u(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function d(y,b,v,E){let T=y.value,_=b+"_"+v;if(Array.isArray(T)){E[_]===void 0&&(E[_]=[]);let w=E[_],k=!1;for(let C=0;C<T.length;C++)m(T[C],w,C)===!0&&(k=!0);return k}return m(T,E,_)}function m(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let E=b[v];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function g(y){let b=y.uniforms,v=0,E=16;for(let _=0,w=b.length;_<w;_++){let k=Array.isArray(b[_])?b[_]:[b[_]];for(let C=0,R=k.length;C<R;C++){let L=k[C],O=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(b[_])||Array.isArray(L.value),H=v;for(let W=0,it=O.length;W<it;W++){let X=O[W],j=x(X,I),nt=v%E,Et=nt%j.boundary,Kt=nt+Et;v+=Et,Kt!==0&&E-Kt<j.storage&&(v+=E-Kt),W===0&&(H=v),v+=j.storage}let Y=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new Y((v-H)/Float32Array.BYTES_PER_ELEMENT),L.__offset=H}}let T=v%E;return T>0&&(v+=E-T),y.__size=v,y.__cache={},this}function x(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let b=y.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function h(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:h}}var bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function Mv(){return Xi===null&&(Xi=new Tr(bv,16,16,Ts,Ii),Xi.name="DFG_LUT",Xi.minFilter=hn,Xi.magFilter=hn,Xi.wrapS=zi,Xi.wrapT=zi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var jc=class{constructor(t={}){let{canvas:e=rd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=xi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=m,p=new Set([xc,gc,mc]),h=new Set([xi,Ci,Nr,js,dc,pc]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,T=null,_=[],w=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,R=!1,L=null,O=null,I=null,H=null;this._outputColorSpace=Rn;let Y=0,W=0,it=null,X=-1,j=null,nt=new Ye,Et=new Ye,Kt=null,$=new we(0),mt=0,At=e.width,Pt=e.height,vt=1,re=null,Xe=null,Qt=new Ye(0,0,At,Pt),ye=new Ye(0,0,At,Pt),Le=!1,le=new Xs,fn=new zo,Ge=!1,Ft=!1,Vt=new Ze,Me=new N,Se=new Ye,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},On=!1;function li(){return it===null?vt:1}let U=i;function qn(S,F){return e.getContext(S,F)}let Oe,$e,_t,dn,ee,oe,A,M,G,ot,tt,ut,xt,J,K,dt,D,Q,Z,pt,ht,ft,qt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),U===null){let F="webgl2";if(U=qn(F,S),U===null)throw qn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(S){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),se("WebGLRenderer: "+S.message),S}function de(){Oe=new D1(U),Oe.init(),ht=new mv(U,Oe),$e=new M1(U,Oe,t,ht),_t=new dv(U,Oe),$e.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),O=U.createFramebuffer(),I=U.createFramebuffer(),H=U.createFramebuffer(),dn=new F1(U),ee=new Qy,oe=new pv(U,Oe,_t,ee,$e,ht,dn),A=new L1(C),M=new Om(U),ft=new _1(U,M),G=new N1(U,M,dn,ft),ot=new O1(U,G,M,ft,dn),Q=new U1(U,$e,oe),K=new S1(ee),tt=new jy(C,A,Oe,$e,ft,K),ut=new vv(C,ee),xt=new ev,J=new ov(Oe),D=new v1(C,A,_t,ot,g,c),dt=new fv(C,ot,$e),qt=new _v(U,dn,$e,_t),Z=new b1(U,Oe,dn),pt=new k1(U,Oe,dn),dn.programs=tt.programs,C.capabilities=$e,C.extensions=Oe,C.properties=ee,C.renderLists=xt,C.shadowMap=dt,C.state=_t,C.info=dn}x!==xi&&(k=new z1(x,e.width,e.height,o,s,r));let ct=new gu(C,U);this.xr=ct,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=Oe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Oe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(S){S!==void 0&&(vt=S,this.setSize(At,Pt,!1))},this.getSize=function(S){return S.set(At,Pt)},this.setSize=function(S,F,q=!0){if(ct.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}At=S,Pt=F,e.width=Math.floor(S*vt),e.height=Math.floor(F*vt),q===!0&&(e.style.width=S+"px",e.style.height=F+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(At*vt,Pt*vt).floor()},this.setDrawingBufferSize=function(S,F,q){At=S,Pt=F,vt=q,e.width=Math.floor(S*q),e.height=Math.floor(F*q),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(x===xi){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(nt)},this.getViewport=function(S){return S.copy(Qt)},this.setViewport=function(S,F,q,z){S.isVector4?Qt.set(S.x,S.y,S.z,S.w):Qt.set(S,F,q,z),_t.viewport(nt.copy(Qt).multiplyScalar(li()).round())},this.getScissor=function(S){return S.copy(ye)},this.setScissor=function(S,F,q,z){S.isVector4?ye.set(S.x,S.y,S.z,S.w):ye.set(S,F,q,z),_t.scissor(Et.copy(ye).multiplyScalar(li()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(S){_t.setScissorTest(Le=S)},this.setOpaqueSort=function(S){re=S},this.setTransparentSort=function(S){Xe=S},this.getClearColor=function(S){return S.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,q=!0){let z=0;if(S){let V=!1;if(it!==null){let yt=it.texture.format;V=p.has(yt)}if(V){let yt=it.texture.type,Ut=h.has(yt),gt=D.getClearColor(),Tt=D.getClearAlpha(),Gt=gt.r,he=gt.g,ve=gt.b;Ut?(y[0]=Gt,y[1]=he,y[2]=ve,y[3]=Tt,U.clearBufferuiv(U.COLOR,0,y)):(b[0]=Gt,b[1]=he,b[2]=ve,b[3]=Tt,U.clearBufferiv(U.COLOR,0,b))}else z|=U.COLOR_BUFFER_BIT}F&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),L=S},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),D.dispose(),xt.dispose(),J.dispose(),oe.dispose(),ee.dispose(),A.dispose(),ot.dispose(),G.dispose(),ft.dispose(),qt.dispose(),tt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Vu),ct.removeEventListener("sessionend",Wu),Us.stop()};function jt(S){S.preventDefault(),Zh("WebGLRenderer: Context Lost."),R=!0}function fe(){Zh("WebGLRenderer: Context Restored."),R=!1;let S=dn.autoReset,F=dt.enabled,q=dt.autoUpdate,z=dt.needsUpdate,V=dt.type;de(),dn.autoReset=S,dt.enabled=F,dt.autoUpdate=q,dt.needsUpdate=z,dt.type=V}function Mt(S){se("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ke(S){let F=S.target;F.removeEventListener("dispose",ke),En(F)}function En(S){hs(S),ee.remove(S)}function hs(S){let F=ee.get(S).programs;F!==void 0&&(F.forEach(function(q){tt.releaseProgram(q)}),S.isShaderMaterial&&tt.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,q,z,V,yt){F===null&&(F=Ve);let Ut=V.isMesh&&V.matrixWorld.determinantAffine()<0,gt=w0(S,F,q,z,V);_t.setMaterial(z,Ut);let Tt=q.index,Gt=1;if(z.wireframe===!0){if(Tt=G.getWireframeAttribute(q),Tt===void 0)return;Gt=2}let he=q.drawRange,ve=q.attributes.position,Bt=he.start*Gt,_e=(he.start+he.count)*Gt;yt!==null&&(Bt=Math.max(Bt,yt.start*Gt),_e=Math.min(_e,(yt.start+yt.count)*Gt)),Tt!==null?(Bt=Math.max(Bt,0),_e=Math.min(_e,Tt.count)):ve!=null&&(Bt=Math.max(Bt,0),_e=Math.min(_e,ve.count));let cn=_e-Bt;if(cn<0||cn===1/0)return;ft.setup(V,z,gt,q,Tt);let We,Be=Z;if(Tt!==null&&(We=M.get(Tt),Be=pt,Be.setIndex(We)),V.isMesh)z.wireframe===!0?(_t.setLineWidth(z.wireframeLinewidth*li()),Be.setMode(U.LINES)):Be.setMode(U.TRIANGLES);else if(V.isLine){let Bn=z.linewidth;Bn===void 0&&(Bn=1),_t.setLineWidth(Bn*li()),V.isLineSegments?Be.setMode(U.LINES):V.isLineLoop?Be.setMode(U.LINE_LOOP):Be.setMode(U.LINE_STRIP)}else V.isPoints?Be.setMode(U.POINTS):V.isSprite&&Be.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))Be.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Bn=V._multiDrawStarts,zt=V._multiDrawCounts,Yn=V._multiDrawCount,Pe=Tt?M.get(Tt).bytesPerElement:1,Os=ee.get(z).currentProgram.getUniforms();for(let zn=0;zn<Yn;zn++)Os.setValue(U,"_gl_DrawID",zn),Be.render(Bn[zn]/Pe,zt[zn])}else if(V.isInstancedMesh)Be.renderInstances(Bt,cn,V.count);else if(q.isInstancedBufferGeometry){let Bn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,zt=Math.min(q.instanceCount,Bn);Be.renderInstances(Bt,cn,zt)}else Be.render(Bt,cn)};function Gu(S,F,q,z){L!==null&&S.isNodeMaterial&&L.setObject(z,S),Ge===!0&&K.setState(S,q,!1),S.transparent===!0&&S.side===si&&S.forceSinglePass===!1?(S.side=Zn,S.needsUpdate=!0,qr(S,F,z),S.side=ws,S.needsUpdate=!0,qr(S,F,z),S.side=si):qr(S,F,z)}this.compile=function(S,F,q=null){q===null&&(q=S),L!==null&&L.renderStart(S,F,q),T=J.get(q),T.init(F),w.push(T),q.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),S!==q&&S.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),Ft=this.localClippingEnabled,Ge=K.init(this.clippingPlanes,Ft),Ge===!0&&K.setGlobalState(this.clippingPlanes,F),L!==null&&dt.render(T.state.shadowsArray,q,F);let z=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let yt=V.material;if(yt)if(Array.isArray(yt))for(let Ut=0;Ut<yt.length;Ut++){let gt=yt[Ut];Gu(gt,q,F,V),z.add(gt)}else Gu(yt,q,F,V),z.add(yt)}),T=w.pop(),L!==null&&L.renderEnd(),z},this.compileAsync=function(S,F,q=null){let z=this.compile(S,F,q);return new Promise(V=>{function yt(){if(z.forEach(function(Ut){let Tt=ee.get(Ut).currentProgram;(Tt===void 0||Tt.isReady())&&z.delete(Ut)}),z.size===0){V(S);return}setTimeout(yt,10)}Oe.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Ol=null;function M0(S){Ol&&Ol(S)}function Vu(){Us.stop()}function Wu(){Us.start()}let Us=new Bd;Us.setAnimationLoop(M0),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(S){Ol=S,ct.setAnimationLoop(S),S===null?Us.stop():Us.start()},ct.addEventListener("sessionstart",Vu),ct.addEventListener("sessionend",Wu),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(S,F);let q=ct.enabled===!0&&ct.isPresenting===!0,z=k!==null&&(it===null||q)&&k.begin(C,it);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,F,it),T=J.get(S,w.length),T.init(F),T.state.textureUnits=oe.getTextureUnits(),w.push(T),Vt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?fn.setFromArrayCamera(F):le.setFromProjectionMatrix(Vt,vi,F.reversedDepth),Ft=this.localClippingEnabled,Ge=K.init(this.clippingPlanes,Ft),E=xt.get(S,_.length),E.init(),_.push(E),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ut=C.xr.getDepthSensingMesh();Ut!==null&&Bl(Ut,F,-1/0,C.sortObjects)}Bl(S,F,0,C.sortObjects),E.finish(),L!==null&&L.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(re,Xe),On=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,On&&D.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&K.beginShadows();let V=T.state.shadowsArray;if(dt.render(V,S,F),Ge===!0&&K.endShadows(),(z&&k.hasRenderPass())===!1){let Ut=E.opaque,gt=E.transmissive;if(T.setupLights(),F.isArrayCamera){let Tt=F.cameras;if(gt.length>0)for(let Gt=0,he=Tt.length;Gt<he;Gt++){let ve=Tt[Gt];qu(Ut,gt,S,ve)}On&&D.render(S);for(let Gt=0,he=Tt.length;Gt<he;Gt++){let ve=Tt[Gt];Xu(E,S,ve,ve.viewport)}}else gt.length>0&&qu(Ut,gt,S,F),On&&D.render(S),Xu(E,S,F)}it!==null&&W===0&&(oe.updateMultisampleRenderTarget(it),oe.updateRenderTargetMipmap(it)),z&&k.end(C),S.isScene===!0&&S.onAfterRender(C,S,F),ft.resetDefaultState(),X=-1,j=null,w.pop(),w.length>0?(T=w[w.length-1],oe.setTextureUnits(T.state.textureUnits),Ge===!0&&K.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,L!==null&&L.renderEnd()};function Bl(S,F,q,z){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Ut=F.isArrayCamera?fn:le;if(!S.frustumCulled||S.intersectsFrustum(Ut)){z&&Se.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Vt);let gt=ot.update(S),Tt=S.material;Tt.visible&&E.push(S,gt,Tt,q,Se.z,null,F)}}else if(S.isMesh||S.isLine||S.isPoints){let Ut=F.isArrayCamera?fn:le;if(!S.frustumCulled||S.intersectsFrustum(Ut)){let gt=ot.update(S),Tt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Se.copy(S.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Se.copy(gt.boundingSphere.center)),Se.applyMatrix4(S.matrixWorld).applyMatrix4(Vt)),Array.isArray(Tt)){let Gt=gt.groups;for(let he=0,ve=Gt.length;he<ve;he++){let Bt=Gt[he],_e=Tt[Bt.materialIndex];_e&&_e.visible&&E.push(S,gt,_e,q,Se.z,Bt,F)}}else Tt.visible&&E.push(S,gt,Tt,q,Se.z,null,F)}}}let yt=S.children;for(let Ut=0,gt=yt.length;Ut<gt;Ut++)Bl(yt[Ut],F,q,z)}function Xu(S,F,q,z){let{opaque:V,transmissive:yt,transparent:Ut}=S;T.setupLightsView(q),Ge===!0&&K.setGlobalState(C.clippingPlanes,q),z&&_t.viewport(nt.copy(z)),V.length>0&&eo(V,F,q),yt.length>0&&eo(yt,F,q),Ut.length>0&&eo(Ut,F,q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function qu(S,F,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Bt=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new pi(1,1,{generateMipmaps:!0,type:Bt?Ii:xi,minFilter:ri,samples:Math.max(4,$e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let yt=T.state.transmissionRenderTarget[z.id],Ut=z.viewport||nt;yt.setSize(Ut.z*C.transmissionResolutionScale,Ut.w*C.transmissionResolutionScale);let gt=C.getRenderTarget(),Tt=C.getActiveCubeFace(),Gt=C.getActiveMipmapLevel();C.setRenderTarget(yt),C.getClearColor($),mt=C.getClearAlpha(),mt<1&&C.setClearColor(16777215,.5),C.clear(),On&&D.render(q);let he=C.toneMapping;C.toneMapping=Wi;let ve=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),Ge===!0&&K.setGlobalState(C.clippingPlanes,z),eo(S,q,z),oe.updateMultisampleRenderTarget(yt),oe.updateRenderTargetMipmap(yt),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let _e=0,cn=F.length;_e<cn;_e++){let We=F[_e],{object:Be,geometry:Bn,material:zt,group:Yn}=We;if(zt.side===si&&Be.layers.test(z.layers)){let Pe=zt.side;zt.side=Zn,zt.needsUpdate=!0,Yu(Be,q,z,Bn,zt,Yn),zt.side=Pe,zt.needsUpdate=!0,Bt=!0}}Bt===!0&&(oe.updateMultisampleRenderTarget(yt),oe.updateRenderTargetMipmap(yt))}C.setRenderTarget(gt,Tt,Gt),C.setClearColor($,mt),ve!==void 0&&(z.viewport=ve),C.toneMapping=he}function eo(S,F,q){let z=F.isScene===!0?F.overrideMaterial:null;for(let V=0,yt=S.length;V<yt;V++){let Ut=S[V],{object:gt,geometry:Tt,group:Gt}=Ut,he=Ut.material;he.allowOverride===!0&&z!==null&&(he=z),gt.layers.test(q.layers)&&Yu(gt,F,q,Tt,he,Gt)}}function Yu(S,F,q,z,V,yt){L!==null&&V.isNodeMaterial&&L.setObject(S,V),S.onBeforeRender(C,F,q,z,V,yt),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(C,F,q,z,S,yt),V.transparent===!0&&V.side===si&&V.forceSinglePass===!1?(V.side=Zn,V.needsUpdate=!0,C.renderBufferDirect(q,F,z,V,S,yt),V.side=ws,V.needsUpdate=!0,C.renderBufferDirect(q,F,z,V,S,yt),V.side=si):C.renderBufferDirect(q,F,z,V,S,yt),S.onAfterRender(C,F,q,z,V,yt)}function $u(S){let F=0;for(let q of S)q.texture!==null&&F++;return F}function qr(S,F,q){F.isScene!==!0&&(F=Ve);let z=ee.get(S),V=T.state.lights,yt=T.state.shadowsArray,Ut=V.state.version,gt=tt.getParameters(S,V.state,yt,F,q,T.state.lightProbeGridArray),Tt=tt.getProgramCacheKey(gt),Gt=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,z.fog=F.fog;let he=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=A.get(S.envMap||z.environment,he),z.envMapRotation=z.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Gt===void 0&&(S.addEventListener("dispose",ke),Gt=new Map,z.programs=Gt,z.programVariants=new Map);let ve=Gt.get(Tt);if(ve!==void 0){if(z.currentProgram===ve&&z.lightsStateVersion===Ut)return Ju(S,gt),ve}else gt.uniforms=tt.getUniforms(S),L!==null&&S.isNodeMaterial&&L.build(S,q,gt),S.onBeforeCompile(gt,C),ve=tt.acquireProgram(gt,Tt),Gt.set(Tt,ve),z.uniforms=gt.uniforms;let Bt=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Bt.clippingPlanes=K.uniform),Ju(S,gt),z.needsLights=T0(S),z.lightsStateVersion=Ut,z.needsLights&&(Bt.ambientLightColor.value=V.state.ambient,Bt.lightProbe.value=V.state.probe,Bt.sunLights.value=V.state.sun,Bt.sunLightShadows.value=V.state.sunShadow,Bt.directionalLights.value=V.state.directional,Bt.directionalLightShadows.value=V.state.directionalShadow,Bt.spotLights.value=V.state.spot,Bt.spotLightShadows.value=V.state.spotShadow,Bt.rectAreaLights.value=V.state.rectArea,Bt.ltc_1.value=V.state.rectAreaLTC1,Bt.ltc_2.value=V.state.rectAreaLTC2,Bt.pointLights.value=V.state.point,Bt.pointLightShadows.value=V.state.pointShadow,Bt.hemisphereLights.value=V.state.hemi,Bt.sunShadowMatrix.value=V.state.sunShadowMatrix,Bt.sunShadowCascade.value=V.state.sunShadowCascade,Bt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Bt.spotLightMatrix.value=V.state.spotLightMatrix,Bt.spotLightMap.value=V.state.spotLightMap,Bt.pointShadowMatrix.value=V.state.pointShadowMatrix),z.numLightProbeGrids=$u(T.state.lightProbeGridArray),z.currentProgram=ve,z.uniformsList=null,ve}function S0(S,F,q,z,V){let yt=ee.get(S),Ut=yt.currentProgram.id+","+z+","+V,gt=yt.programVariants.get(Ut);return gt===void 0?(gt=qr(S,F,q),yt.programVariants.set(Ut,gt)):(yt.currentProgram=gt,yt.uniformsList=null,yt.outputColorSpace=z,yt.toneMapping=V),gt}function Zu(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=kr.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Ju(S,F){let q=ee.get(S);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function w0(S,F,q,z,V){F.isScene!==!0&&(F=Ve),oe.resetTextureUnits();let yt=F.fog,Ut=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?F.environment:null,gt=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:be.workingColorSpace,Tt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Gt=A.get(z.envMap||Ut,Tt),he=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ve=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Bt=!!q.morphAttributes.position,_e=!!q.morphAttributes.normal,cn=!!q.morphAttributes.color,We=Wi;z.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(We=C.toneMapping);let Be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Bn=Be!==void 0?Be.length:0,zt=ee.get(z),Yn=T.state.lights;if(Ge===!0&&(Ft===!0||S!==j)){let je=S===j&&z.id===X;K.setState(z,S,je)}let Pe=!1,Os=!1;z.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Yn.state.version||V.isBatchedMesh&&zt.batching===!1||!V.isBatchedMesh&&zt.batching===!0||V.isBatchedMesh&&zt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&zt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&zt.instancing===!1||!V.isInstancedMesh&&zt.instancing===!0||V.isSkinnedMesh&&zt.skinning===!1||!V.isSkinnedMesh&&zt.skinning===!0||V.isInstancedMesh&&zt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&zt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&zt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&zt.instancingMorph===!1&&V.morphTexture!==null||zt.envMap!==Gt||z.fog===!0&&zt.fog!==yt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==K.numPlanes||zt.numIntersection!==K.numIntersection)||zt.vertexAlphas!==he||zt.vertexTangents!==ve||zt.morphTargets!==Bt||zt.morphNormals!==_e||zt.morphColors!==cn||zt.morphTargetsCount!==Bn||zt.numLightProbeGrids!==$u(T.state.lightProbeGridArray)?Pe=!0:(zt.outputColorSpace!==gt||zt.toneMapping!==We)&&(Os=!0):(Pe=!0,zt.__version=z.version);let zn=zt.currentProgram;(Pe===!0||Os===!0)&&(zn=Os===!0?S0(z,F,V,gt,We):qr(z,F,V),L&&z.isNodeMaterial&&L.onUpdateProgram(z,zn,zt));let no=!1,us=!1,Bs=!1,Te=zn.getUniforms(),Fn=zt.uniforms;if(_t.useProgram(zn.program)&&(no=!0,us=!0,Bs=!0),z.id!==X&&(X=z.id,us=!0),no||j!==S){_t.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Te.setValue(U,"projectionMatrix",S.projectionMatrix),Te.setValue(U,"viewMatrix",S.matrixWorldInverse);let Tn=Te.map.cameraPosition;Tn!==void 0&&Tn.setValue(U,Me.setFromMatrixPosition(S.matrixWorld)),$e.logarithmicDepthBuffer&&Te.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Te.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),j!==S&&(j=S,us=!0,Bs=!0)}if(zt.needsLights&&(Yn.state.sunShadowMap.length>0&&Te.setValue(U,"sunShadowMap",Yn.state.sunShadowMap,oe),Yn.state.directionalShadowMap.length>0&&Te.setValue(U,"directionalShadowMap",Yn.state.directionalShadowMap,oe),Yn.state.spotShadowMap.length>0&&Te.setValue(U,"spotShadowMap",Yn.state.spotShadowMap,oe),Yn.state.pointShadowMap.length>0&&Te.setValue(U,"pointShadowMap",Yn.state.pointShadowMap,oe)),V.isSkinnedMesh){Te.setOptional(U,V,"bindMatrix"),Te.setOptional(U,V,"bindMatrixInverse");let je=V.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Te.setValue(U,"boneTexture",je.boneTexture,oe))}V.isBatchedMesh&&(Te.setOptional(U,V,"batchingTexture"),Te.setValue(U,"batchingTexture",V._matricesTexture,oe),Te.setOptional(U,V,"batchingIdTexture"),Te.setValue(U,"batchingIdTexture",V._indirectTexture,oe),Te.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Te.setValue(U,"batchingColorTexture",V._colorsTexture,oe));let Si=q.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&Q.update(V,q,zn),(us||zt.receiveShadow!==V.receiveShadow)&&(zt.receiveShadow=V.receiveShadow,Te.setValue(U,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&F.environment!==null&&(Fn.envMapIntensity.value=F.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=Mv()),us){if(Te.setValue(U,"toneMappingExposure",C.toneMappingExposure),zt.needsLights&&E0(Fn,Bs),yt&&z.fog===!0&&ut.refreshFogUniforms(Fn,yt),ut.refreshMaterialUniforms(Fn,z,vt,Pt,T.state.transmissionRenderTarget[S.id]),zt.needsLights&&zt.numLightProbeGrids>0){let je=v,Tn=0;for(let Ki of T.state.lightProbeGridArray)Ki.texture!==null&&(je.textures[Tn]=Ki.texture,je.min[Tn]=Ki.boundingBox.min,je.max[Tn]=Ki.boundingBox.max,je.resolution[Tn]=Ki.resolution,Tn++);for(let Ki in je)je[Ki].length=Tn;Fn.probesSH.value=je.textures,Fn.probesMin.value=je.min,Fn.probesMax.value=je.max,Fn.probesResolution.value=je.resolution}kr.upload(U,Zu(zt),Fn,oe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(kr.upload(U,Zu(zt),Fn,oe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Te.setValue(U,"center",V.center),Te.setValue(U,"modelViewMatrix",V.modelViewMatrix),Te.setValue(U,"normalMatrix",V.normalMatrix),Te.setValue(U,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let je=z.uniformsGroups;for(let Tn=0,Ki=je.length;Tn<Ki;Tn++){let ju=je[Tn];qt.update(ju,zn),qt.bind(ju,zn)}}return zn}function E0(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.sunLights.needsUpdate=F,S.sunLightShadows.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function T0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(S,F,q){let z=ee.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),ee.get(S.texture).__webglTexture=F,ee.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let q=ee.get(S);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,q=0){it=S,Y=F,W=q;let z=null,V=!1,yt=!1;if(S){let gt=ee.get(S);if(gt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(U.FRAMEBUFFER,gt.__webglFramebuffer),nt.copy(S.viewport),Et.copy(S.scissor),Kt=S.scissorTest,_t.viewport(nt),_t.scissor(Et),_t.setScissorTest(Kt),X=-1;return}else if(gt.__webglFramebuffer===void 0)oe.setupRenderTarget(S);else if(gt.__hasExternalTextures)oe.rebindTextures(S,ee.get(S.texture).__webglTexture,ee.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let he=S.depthTexture;if(gt.__boundDepthTexture!==he){if(he!==null&&ee.has(he)&&(S.width!==he.image.width||S.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(S)}}let Tt=S.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(yt=!0);let Gt=ee.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?z=Gt[F][q]:z=Gt[F],V=!0):S.samples>0&&oe.useMultisampledRTT(S)===!1?z=ee.get(S).__webglMultisampledFramebuffer:Array.isArray(Gt)?z=Gt[q]:z=Gt,nt.copy(S.viewport),Et.copy(S.scissor),Kt=S.scissorTest}else nt.copy(Qt).multiplyScalar(vt).floor(),Et.copy(ye).multiplyScalar(vt).floor(),Kt=Le;if(q!==0&&(z=O),_t.bindFramebuffer(U.FRAMEBUFFER,z)&&_t.drawBuffers(S,z),_t.viewport(nt),_t.scissor(Et),_t.setScissorTest(Kt),V){let gt=ee.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,gt.__webglTexture,q)}else if(yt){let gt=F;for(let Tt=0;Tt<S.textures.length;Tt++){let Gt=ee.get(S.textures[Tt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Tt,Gt.__webglTexture,q,gt)}}else if(S!==null&&q!==0){let gt=ee.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,q)}X=-1};function Ku(S){let F=ee.get(S);return(F.__readFormat!==S.format||F.__readType!==S.type)&&(F.__readFormat=S.format,F.__readType=S.type,F.__formatReadable=$e.textureFormatReadable(S.format),F.__typeReadable=$e.textureTypeReadable(S.type)),F}this.readRenderTargetPixels=function(S,F,q,z,V,yt,Ut,gt=0){if(!(S&&S.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ut!==void 0&&(Tt=Tt[Ut],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){_t.bindFramebuffer(U.FRAMEBUFFER,Tt);try{let Gt=S.textures[gt],he=Gt.format,ve=Gt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let Bt=Ku(Gt);if(Bt.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-z&&q>=0&&q<=S.height-V&&U.readPixels(F,q,z,V,ht.convert(he),ht.convert(ve),yt)}finally{let Gt=it!==null?ee.get(it).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(S,F,q,z,V,yt,Ut,gt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ut!==void 0&&(Tt=Tt[Ut],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(F>=0&&F<=S.width-z&&q>=0&&q<=S.height-V){_t.bindFramebuffer(U.FRAMEBUFFER,Tt);let Gt=S.textures[gt],he=Gt.format,ve=Gt.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let Bt=Ku(Gt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.bufferData(U.PIXEL_PACK_BUFFER,yt.byteLength,U.STREAM_READ),U.readPixels(F,q,z,V,ht.convert(he),ht.convert(ve),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let cn=it!==null?ee.get(it).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,cn);let We=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await od(U,We,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,yt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(_e),U.deleteSync(We),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,q=0){let z=Math.pow(2,-q),V=Math.floor(S.image.width*z),yt=Math.floor(S.image.height*z),Ut=F!==null?F.x:0,gt=F!==null?F.y:0;oe.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Ut,gt,V,yt),_t.unbindTexture()},this.copyTextureToTexture=function(S,F,q=null,z=null,V=0,yt=0){let Ut,gt,Tt,Gt,he,ve,Bt,_e,cn,We=S.isCompressedTexture?S.mipmaps[yt]:S.image;if(q!==null)Ut=q.max.x-q.min.x,gt=q.max.y-q.min.y,Tt=q.isBox3?q.max.z-q.min.z:1,Gt=q.min.x,he=q.min.y,ve=q.isBox3?q.min.z:0;else{let Te=Math.pow(2,-V);Ut=Math.floor(We.width*Te),gt=Math.floor(We.height*Te),S.isDataArrayTexture?Tt=We.depth:S.isData3DTexture?Tt=Math.floor(We.depth*Te):Tt=1,Gt=0,he=0,ve=0}z!==null?(Bt=z.x,_e=z.y,cn=z.z):(Bt=0,_e=0,cn=0);let Be=ht.convert(F.format),Bn=ht.convert(F.type),zt;F.isData3DTexture?(oe.setTexture3D(F,0),zt=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(oe.setTexture2DArray(F,0),zt=U.TEXTURE_2D_ARRAY):(oe.setTexture2D(F,0),zt=U.TEXTURE_2D),_t.activeTexture(U.TEXTURE0),_t.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),_t.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),_t.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let Yn=_t.getParameter(U.UNPACK_ROW_LENGTH),Pe=_t.getParameter(U.UNPACK_IMAGE_HEIGHT),Os=_t.getParameter(U.UNPACK_SKIP_PIXELS),zn=_t.getParameter(U.UNPACK_SKIP_ROWS),no=_t.getParameter(U.UNPACK_SKIP_IMAGES);_t.pixelStorei(U.UNPACK_ROW_LENGTH,We.width),_t.pixelStorei(U.UNPACK_IMAGE_HEIGHT,We.height),_t.pixelStorei(U.UNPACK_SKIP_PIXELS,Gt),_t.pixelStorei(U.UNPACK_SKIP_ROWS,he),_t.pixelStorei(U.UNPACK_SKIP_IMAGES,ve);let us=S.isDataArrayTexture||S.isData3DTexture,Bs=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let Te=ee.get(S),Fn=ee.get(F),Si=ee.get(Te.__renderTarget),je=ee.get(Fn.__renderTarget);_t.bindFramebuffer(U.READ_FRAMEBUFFER,Si.__webglFramebuffer),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let Tn=0;Tn<Tt;Tn++)us&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ee.get(S).__webglTexture,V,ve+Tn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ee.get(F).__webglTexture,yt,cn+Tn)),U.blitFramebuffer(Gt,he,Gt+Ut,he+gt,Bt,_e,Bt+Ut,_e+gt,U.DEPTH_BUFFER_BIT,U.NEAREST);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||ee.has(S)){let Te=ee.get(S),Fn=ee.get(F);_t.bindFramebuffer(U.READ_FRAMEBUFFER,I),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let Si=0;Si<Tt;Si++)us?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.__webglTexture,V,ve+Si):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Te.__webglTexture,V),Bs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fn.__webglTexture,yt,cn+Si):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fn.__webglTexture,yt),V!==0?U.blitFramebuffer(Gt,he,Gt+Ut,he+gt,Bt,_e,Bt+Ut,_e+gt,U.COLOR_BUFFER_BIT,U.NEAREST):Bs?U.copyTexSubImage3D(zt,yt,Bt,_e,cn+Si,Gt,he,Ut,gt):U.copyTexSubImage2D(zt,yt,Bt,_e,Gt,he,Ut,gt);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Bs?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(zt,yt,Bt,_e,cn,Ut,gt,Tt,Be,Bn,We.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(zt,yt,Bt,_e,cn,Ut,gt,Tt,Be,We.data):U.texSubImage3D(zt,yt,Bt,_e,cn,Ut,gt,Tt,Be,Bn,We):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,yt,Bt,_e,Ut,gt,Be,Bn,We.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,yt,Bt,_e,We.width,We.height,Be,We.data):U.texSubImage2D(U.TEXTURE_2D,yt,Bt,_e,Ut,gt,Be,Bn,We);_t.pixelStorei(U.UNPACK_ROW_LENGTH,Yn),_t.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pe),_t.pixelStorei(U.UNPACK_SKIP_PIXELS,Os),_t.pixelStorei(U.UNPACK_SKIP_ROWS,zn),_t.pixelStorei(U.UNPACK_SKIP_IMAGES,no),yt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(zt),_t.unbindTexture()},this.initRenderTarget=function(S){ee.get(S).__webglFramebuffer===void 0&&oe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?oe.setTextureCube(S,0):S.isData3DTexture?oe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?oe.setTexture2DArray(S,0):oe.setTexture2D(S,0),_t.unbindTexture()},this.resetState=function(){Y=0,W=0,it=null,_t.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var xu=Math.PI/180,el=class{constructor(t,e){this.canvas=t,this.globals=e,this.renderer=new jc({canvas:t,antialias:!0,alpha:!0,premultipliedAlpha:!0,stencil:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=Rn,this.scene=new oa,this.camera=new Rr(-1,1,1,-1,-3e3,3e3),this.rig={yaw:-52,pitch:16,roll:0,scale:3,target:new N,ox:0,oy:0},this.size={w:1,h:1,pr:1},this.quality=1,this.raycaster=new Zs,this.maxAniso=this.renderer.capabilities.getMaxAnisotropy()}resize(){let t=Math.max(1,this.canvas.clientWidth||window.innerWidth),e=Math.max(1,this.canvas.clientHeight||window.innerHeight),i=window.devicePixelRatio||1,s=Math.min(2,Math.max(1,i))*this.quality;this.size={w:t,h:e,pr:s},this.renderer.setPixelRatio(s),this.renderer.setSize(t,e,!1),this.globals.uRes.value.set(t*s,e*s),this.globals.uPR.value=s}dir(t=this.rig.yaw,e=this.rig.pitch,i=new N){let s=t*xu,r=e*xu;return i.set(Math.sin(s)*Math.cos(r),Math.sin(r),Math.cos(s)*Math.cos(r))}applyCamera(){let{w:t,h:e}=this.size,i=this.rig,s=Math.max(1e-4,i.scale),r=t/2/s,a=e/2/s,o=i.ox/s,c=i.oy/s,l=this.camera;l.left=-r-o,l.right=r-o,l.top=a+c,l.bottom=-a+c;let f=this.dir();l.position.copy(i.target).addScaledVector(f,1e3),l.up.set(0,1,0),l.lookAt(i.target),i.roll&&l.rotateZ(i.roll*xu),l.updateProjectionMatrix(),l.updateMatrixWorld()}project(t,e={x:0,y:0,z:0}){let i=this._p||(this._p=new N);return i.copy(t).project(this.camera),e.x=(i.x*.5+.5)*this.size.w,e.y=(-i.y*.5+.5)*this.size.h,e.z=i.z,e}pick(t,e,i){let s=this.canvas.getBoundingClientRect(),r=new Lt((t-s.left)/s.width*2-1,-((e-s.top)/s.height)*2+1);this.raycaster.setFromCamera(r,this.camera);let a=this.raycaster.intersectObjects(i,!1);return a.length?a[0]:null}render(){this.applyCamera(),this.renderer.render(this.scene,this.camera)}};function Kd(){return{uRes:{value:new Lt(1,1)},uPR:{value:1},uTime:{value:0},uLight:{value:new N(-.38,.52,.76).normalize()},uHiddenOpacity:{value:.12},uLineOpacity:{value:1},uFillGain:{value:1}}}var yu=`
varying vec3 vWN; varying vec3 vVN; varying vec2 vUv; varying vec3 vWP;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWP = wp.xyz;
  vWN = normalize(mat3(modelMatrix) * normal);
  vVN = normalize(normalMatrix * normal);
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,Sv=`
uniform vec3 uLight; uniform float uPR; uniform float uFillGain; uniform float uTime;
uniform float uHover; uniform float uFade; uniform float uSelect;
uniform vec4 uTone;   // x lit alpha, y shadow alpha, z fresnel, w darkness
uniform vec3 uTint;
uniform float uHatch; uniform float uSpec;
uniform sampler2D uMap; uniform float uMapAmt; uniform float uMapLift;
varying vec3 vWN; varying vec3 vVN; varying vec2 vUv; varying vec3 vWP;
void main(){
  vec3 N = normalize(vWN); vec3 VN = normalize(vVN);
  if (!gl_FrontFacing) { N = -N; VN = -VN; }
  float lam = dot(N, uLight) * 0.5 + 0.5;
  float t = smoothstep(0.18, 0.92, lam);
  vec3 lightC = uTint;
  vec3 darkC = vec3(0.004, 0.035, 0.085);
  vec3 col = mix(darkC, lightC, t);
  float a = mix(uTone.y, uTone.x, t);
  // darker materials (epoxy, rubber, polariser)
  col = mix(col, darkC * 1.4 + lightC * 0.06 * t, uTone.w);
  a = mix(a, max(a, 0.62 + 0.1 * t), uTone.w);
  float fres = pow(1.0 - clamp(abs(VN.z), 0.0, 1.0), 2.2);
  col += vec3(0.62, 0.8, 1.0) * fres * uTone.z;
  a += fres * uTone.z * 0.55;
  // specular streak for metal / glass
  if (uSpec > 0.0) {
    vec3 H = normalize(uLight + vec3(0.0, 0.0, 1.0));
    float sp = pow(max(dot(normalize(VN), normalize(vec3(-0.35, 0.45, 0.82))), 0.0), 40.0);
    col += vec3(0.85, 0.93, 1.0) * sp * uSpec; a += sp * uSpec * 0.5;
  }
  // engraved hatch in the shade
  if (uHatch > 0.0) {
    float s = (gl_FragCoord.x + gl_FragCoord.y) / (3.6 * uPR);
    float l = abs(fract(s) - 0.5);
    float h = (1.0 - smoothstep(0.1, 0.24, l)) * (1.0 - t) * uHatch;
    col = mix(col, vec3(0.55, 0.72, 0.95), h * 0.55);
    a = max(a, h * 0.22);
  }
  a *= uFillGain;
  col += vec3(0.32, 0.45, 0.62) * uHover * 0.22;
  a += uHover * 0.05;
  vec3 pm = col * a;
  if (uMapAmt > 0.0) {
    vec4 tx = texture2D(uMap, vUv);
    float ta = tx.a * uMapAmt;
    vec3 tc = tx.rgb + uHover * 0.08;
    pm = tc * ta + pm * (1.0 - ta * (1.0 - uMapLift));
    a = ta + a * (1.0 - ta);
  }
  pm *= uFade; a *= uFade;
  gl_FragColor = vec4(pm, a);
}`,Jd={shell:{tone:[.13,.4,.3,0],tint:[.66,.8,.98],hatch:.55,spec:0},shellLight:{tone:[.1,.3,.26,0],tint:[.7,.83,1],hatch:.4,spec:0},rubber:{tone:[.2,.55,.22,.55],tint:[.5,.64,.86],hatch:.25,spec:0},button:{tone:[.18,.48,.34,.25],tint:[.66,.8,.98],hatch:.4,spec:.25},pcb:{tone:[.12,.36,.18,0],tint:[.5,.68,.92],hatch:.15,spec:0},chip:{tone:[.24,.6,.2,.8],tint:[.5,.62,.85],hatch:0,spec:.12},metal:{tone:[.18,.42,.55,.05],tint:[.78,.88,1],hatch:.3,spec:.7},glass:{tone:[.035,.07,.42,0],tint:[.7,.86,1],hatch:0,spec:.7},film:{tone:[.05,.12,.28,0],tint:[.55,.7,.95],hatch:0,spec:.2},label:{tone:[.12,.38,.25,0],tint:[.66,.8,.98],hatch:.35,spec:0},wire:{tone:[.25,.5,.35,.3],tint:[.7,.84,1],hatch:0,spec:.2}},jd=new Tr(new Uint8Array([0,0,0,0]),1,1);jd.needsUpdate=!0;function Qd(n,t,e,i={}){let s=Jd[n]||Jd.shell,r=i.tone||s.tone,a=i.tint||s.tint,o=n==="glass"||n==="film"||i.glass,c=new Pn({vertexShader:yu,fragmentShader:Sv,uniforms:{uLight:t.uLight,uPR:t.uPR,uFillGain:t.uFillGain,uTime:t.uTime,uHover:e.uHover,uFade:e.uFade,uSelect:e.uSelect,uTone:{value:new Ye(...r)},uTint:{value:new N(...a)},uHatch:{value:i.hatch!=null?i.hatch:s.hatch},uSpec:{value:i.spec!=null?i.spec:s.spec},uMap:{value:i.map||jd},uMapAmt:{value:i.map?i.mapAmt!=null?i.mapAmt:1:0},uMapLift:{value:i.mapLift!=null?i.mapLift:0}},transparent:!0,depthWrite:!1,depthTest:!0,depthFunc:_i,side:si,blending:Vi,blendEquation:Ri,blendSrc:gi,blendDst:Es,blendSrcAlpha:gi,blendDstAlpha:Es});return c.userData.glass=o,c}function tp(){return new Er({colorWrite:!1,depthWrite:!0,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:1.2,polygonOffsetUnits:2,side:si})}var wv=`
uniform sampler2D uMap; uniform float uPower; uniform float uFade; uniform float uTime; uniform vec2 uGrid;
uniform float uBoot; uniform float uGlare;
varying vec2 vUv; varying vec3 vVN;
void main(){
  vec2 uv = vUv;
  vec2 px = uv * uGrid;
  vec2 fw = fwidth(px);
  // sharp-bilinear: square pixels at any magnification, edges blended over one screen pixel
  vec2 texel = px - 0.5;
  vec2 fl = floor(texel), fr = fract(texel);
  vec2 aa = clamp((fr - 0.5) / max(fw, vec2(1e-4)) + 0.5, 0.0, 1.0);
  vec2 suv = (fl + aa + 0.5) / uGrid;
  vec3 c = max(fw.x, fw.y) < 1.0 ? texture2D(uMap, suv).rgb : texture2D(uMap, uv).rgb;
  float size = 1.0 / max(fw.x, fw.y);
  vec2 f = abs(fract(px) - 0.5);
  float gridAmt = clamp((size - 2.6) / 4.0, 0.0, 1.0) * 0.2;
  float g = smoothstep(0.5 - 0.09 - fw.x, 0.5 - 0.02, max(f.x, f.y));
  c *= 1.0 - g * gridAmt;
  // LCD off: dark grey-green glass with a hint of the panel structure
  vec3 off = vec3(0.035, 0.05, 0.06);
  c = mix(off, c, uPower);
  // subtle vignette & glare from the lens
  vec2 q = uv - 0.5;
  c *= 1.0 - dot(q, q) * 0.18;
  float glare = smoothstep(0.0, 0.5, 0.5 - abs((uv.x + (1.0 - uv.y)) * 0.7 - 0.42)) * 0.035 * uGlare;
  c += glare;
  gl_FragColor = vec4(c * uFade, uFade);
}`,ep=1;function Oa(n){return n.stencilWrite=!0,n.stencilRef=ep,n.stencilFunc=Vh,n.stencilWriteMask=0,n.stencilFuncMask=255,n.stencilFail=ys,n.stencilZFail=ys,n.stencilZPass=ys,n}function Ev(n){return n.stencilWrite=!0,n.stencilRef=ep,n.stencilFunc=$c,n.stencilWriteMask=255,n.stencilZPass=Gh,n}function np(n,t,e){return Ev(new Pn({vertexShader:yu,fragmentShader:wv,uniforms:{uMap:{value:e},uPower:{value:1},uFade:t.uFade,uTime:n.uTime,uGrid:{value:new Lt(160,144)},uBoot:{value:0},uGlare:{value:1}},transparent:!0,depthWrite:!0,depthTest:!0,blending:Vi,blendEquation:Ri,blendSrc:gi,blendDst:Es}))}var Tv=`
uniform sampler2D uMap; uniform float uFade; uniform float uAmt; uniform vec2 uGrid; uniform float uHover;
varying vec2 vUv;
void main(){
  vec3 c = texture2D(uMap, vUv).rgb;
  float l = dot(c, vec3(0.3, 0.55, 0.15));
  vec2 px = vUv * uGrid;
  vec2 fw = fwidth(px);
  vec2 f = abs(fract(px) - 0.5);
  float g = smoothstep(0.5 - fw.x * 1.2, 0.5, max(f.x, f.y)) * clamp(1.2 - max(fw.x, fw.y), 0.0, 1.0);
  float a = (0.05 + l * 0.42 + g * 0.06) * uAmt * (1.0 + uHover * 0.5);
  vec3 col = mix(vec3(0.55, 0.72, 0.95), vec3(0.92, 0.97, 1.0), l);
  a *= uFade;
  gl_FragColor = vec4(col * a, a);
}`;function ip(n,t,e){return Oa(new Pn({vertexShader:yu,fragmentShader:Tv,uniforms:{uMap:{value:e},uFade:t.uFade,uHover:t.uHover,uAmt:{value:1},uGrid:{value:new Lt(160,144)}},transparent:!0,depthWrite:!1,depthTest:!0,side:si,blending:Vi,blendEquation:Ri,blendSrc:gi,blendDst:Es}))}var sp=Math.PI/180;function ie(n,t,e,i,s,r,a){let o=a||Math.max(4,Math.ceil(Math.abs(r-s)/12)),c=[];for(let l=0;l<=o;l++){let f=(s+(r-s)*l/o)*sp;c.push(n+Math.cos(f)*e,t+Math.sin(f)*i)}return c}var nl={};function lt(n,t,...e){nl[n]={w:t,s:e}}lt("A",6.2,[0,0,3.1,10,6.2,0],[1.1,3.4,5.1,3.4]);lt("B",6,[0,0,0,10,3.4,10,...ie(3.4,7.55,2.45,2.45,90,-90),0,5.1],[3.4,5.1,...ie(3.55,2.55,2.55,2.55,90,-90),0,0]);lt("C",6,[...ie(3.05,6.9,3.05,3.1,32,180),...ie(3.05,3.1,3.05,3.1,180,328)]);lt("D",6,[0,0,0,10,2.7,10,...ie(2.7,6.7,3.3,3.3,90,0),...ie(2.7,3.3,3.3,3.3,0,-90),0,0]);lt("E",5.4,[5.4,10,0,10,0,0,5.4,0],[0,5.2,4.3,5.2]);lt("F",5.2,[5.2,10,0,10,0,0],[0,5.2,4.2,5.2]);lt("G",6.1,[...ie(3.05,6.9,3.05,3.1,34,180),...ie(3.05,3.1,3.05,3.1,180,360),6.1,4.7,3.5,4.7]);lt("H",6,[0,0,0,10],[6,0,6,10],[0,5.2,6,5.2]);lt("I",0,[0,0,0,10]);lt("J",5,[5,10,...ie(2.5,3,2.5,3,0,-175)]);lt("K",6,[0,0,0,10],[6,10,0,3.7],[2.15,5.85,6,0]);lt("L",5.2,[0,10,0,0,5.2,0]);lt("M",7.2,[0,0,0,10,3.6,2.8,7.2,10,7.2,0]);lt("N",6,[0,0,0,10,6,0,6,10]);lt("O",6.4,[...ie(3.2,6.8,3.2,3.2,0,180),...ie(3.2,3.2,3.2,3.2,180,360),6.4,6.8]);lt("P",6,[0,0,0,10,3.4,10,...ie(3.4,7.4,2.6,2.6,90,-90),0,4.8]);lt("Q",6.4,[...ie(3.2,6.8,3.2,3.2,0,180),...ie(3.2,3.2,3.2,3.2,180,360),6.4,6.8],[3.9,2.3,6.7,-.7]);lt("R",6,[0,0,0,10,3.4,10,...ie(3.4,7.4,2.6,2.6,90,-90),0,4.8],[3.3,4.8,6,0]);lt("S",6,[...ie(3,7.5,2.85,2.5,22,270),...ie(3,2.5,3,2.5,90,-158)]);lt("T",6,[0,10,6,10],[3,10,3,0]);lt("U",6,[0,10,...ie(3,3.2,3,3.2,180,360),6,10]);lt("V",6.2,[0,10,3.1,0,6.2,10]);lt("W",8.4,[0,10,2.1,0,4.2,7.4,6.3,0,8.4,10]);lt("X",6,[0,10,6,0],[0,0,6,10]);lt("Y",6,[0,10,3,5,6,10],[3,5,3,0]);lt("Z",6,[0,10,6,10,0,0,6,0]);lt("0",5.6,[...ie(2.8,7.1,2.8,2.9,0,180),...ie(2.8,2.9,2.8,2.9,180,360),5.6,7.1]);lt("1",3.4,[.4,7.8,3.2,10,3.2,0]);lt("2",5.6,[...ie(2.8,7.2,2.8,2.8,162,-28),0,0,5.6,0]);lt("3",5.6,[.3,10,5.3,10,2.25,6,...ie(2.8,3,2.8,3,98,-158)]);lt("4",6,[4.4,0,4.4,10,0,3,6,3]);lt("5",5.6,[5.1,10,.6,10,.25,5.7,...ie(2.8,3.1,2.8,3.1,128,-158)]);lt("6",5.6,[...ie(2.9,7,2.55,3,66,180),.1,3,...ie(2.85,3,2.75,3,180,540)]);lt("7",5.6,[0,10,5.6,10,1.9,0]);lt("8",5.6,[...ie(2.8,7.5,2.5,2.5,-90,270)],[...ie(2.8,2.55,2.8,2.55,90,450)]);lt("9",5.6,[...ie(2.75,7,2.75,3,0,360),5.5,3,...ie(2.7,3,2.7,3,0,-114)]);lt(" ",3.2);lt(".",.9,[.45,.15,.45,.5]);lt(",",1.2,[.7,.6,.15,-1.6]);lt(":",.9,[.45,.15,.45,.5],[.45,6.1,.45,6.45]);lt(";",1.2,[.7,.6,.15,-1.6],[.7,6.1,.7,6.45]);lt("-",4,[.3,4.6,3.7,4.6]);lt("_",6,[0,-1.2,6,-1.2]);lt("+",5.4,[0,4.8,5.4,4.8],[2.7,2.1,2.7,7.5]);lt("=",5.4,[0,6.2,5.4,6.2],[0,3.4,5.4,3.4]);lt("/",4.6,[0,-.6,4.6,10.6]);lt("\\",4.6,[0,10.6,4.6,-.6]);lt("(",2.6,[...ie(3.3,5,3.1,6.4,118,242)]);lt(")",2.6,[...ie(-.7,5,3.1,6.4,62,-62)]);lt("[",2.4,[2.4,11,0,11,0,-1,2.4,-1]);lt("]",2.4,[0,11,2.4,11,2.4,-1,0,-1]);lt("<",5,[5,8.2,0,5,5,1.8]);lt(">",5,[0,8.2,5,5,0,1.8]);lt("'",.6,[.3,10,.3,7.4]);lt('"',2.2,[.3,10,.3,7.4],[1.9,10,1.9,7.4]);lt("!",.9,[.45,10,.45,3.2],[.45,.15,.45,.5]);lt("?",5.4,[...ie(2.7,7.4,2.7,2.6,165,-50),2.7,3.6,2.7,2.8],[2.7,.15,2.7,.5]);lt("\xB0",2.6,[...ie(1.3,8.7,1.3,1.3,0,360)]);lt("\xD8",6.4,[...ie(3.2,6.8,3.2,3.2,0,180),...ie(3.2,3.2,3.2,3.2,180,360),6.4,6.8],[-.6,-.8,7,10.8]);lt("\xB1",5.4,[0,5.8,5.4,5.8],[2.7,3.2,2.7,8.4],[0,1.2,5.4,1.2]);lt("\xD7",5,[.6,1.8,4.4,6.6],[.6,6.6,4.4,1.8]);lt("%",7,[...ie(1.6,8.1,1.6,1.9,0,360)],[...ie(5.4,1.9,1.6,1.9,0,360)],[.3,0,6.7,10]);lt("#",6.4,[1.6,0,2.6,10],[3.8,0,4.8,10],[0,3.4,6.4,3.4],[0,6.6,6.4,6.6]);lt("*",5,[2.5,9.6,2.5,4.4],[.3,8.3,4.7,5.7],[.3,5.7,4.7,8.3]);lt("\xB7",.9,[.45,4.6,.45,4.95]);lt("~",6,[...ie(1.5,4.6,1.5,1.1,180,0),...ie(4.5,4.6,1.5,1.1,180,360)]);lt("&",6.6,[6.6,0,...ie(2.3,7.8,1.9,2.2,-50,210),...ie(2.6,2.6,2.6,2.6,150,340),6.4,4.4]);lt("@",9,[6.1,6.4,5.8,3.4,...ie(4.4,4.9,1.8,2,-30,330),6.1,6.4],[6.2,3.2,...ie(4.6,5,4.4,5.2,-20,300)]);lt("\u25B6",5,[0,9,5,5,0,1,0,9]);lt("\u25C0",5,[5,9,0,5,5,1,5,9]);lt("\u25B2",6,[0,1,3,9,6,1,0,1]);lt("\u25BC",6,[0,9,3,1,6,9,0,9]);lt("\u2191",4.4,[2.2,0,2.2,10],[0,7.6,2.2,10,4.4,7.6]);lt("\u2193",4.4,[2.2,10,2.2,0],[0,2.4,2.2,0,4.4,2.4]);lt("\u2192",8,[0,5,8,5],[5.6,7.2,8,5,5.6,2.8]);lt("\u2190",8,[8,5,0,5],[2.4,7.2,0,5,2.4,2.8]);lt("\u2212",5.4,[0,4.8,5.4,4.8]);lt("\u2013",5,[0,4.6,5,4.6]);lt("\u2014",8,[0,4.6,8,4.6]);lt("\xA9",8.4,[...ie(4.2,5,4.2,4.6,0,360)],[...ie(4.3,5,2,2.2,40,320)]);lt("\xAE",8.4,[...ie(4.2,5,4.2,4.6,0,360)],[3,2.4,3,7.6,4.7,7.6,...ie(4.7,6.45,1.15,1.15,90,-90),3,5.3],[4.6,5.3,5.8,2.4]);lt("\u2300",6.4,[...ie(3.2,5,3.2,3.2,0,360)],[-.6,-.4,7,10.4]);lt("\u30A2",8,[.4,9.2,7.6,9.2,6.8,7.7,5.2,6.4],[3.9,7.1,3.7,3.9,2.7,1.6,1,0]);lt("\u30B1",8,[2.8,10,.4,5.6],[1.7,7.7,7.7,7.7],[5.3,7.7,4.9,3.8,3.6,1.6,1.8,0]);lt("\u30C4",8,[.8,8,1.7,5.9],[3.2,8.4,4.1,6.3],[7.6,8.6,6.8,4.8,5,2.1,2,0]);lt("\u30C3",6,[.8,5.8,1.4,4.4],[2.6,6.1,3.2,4.7],[5.6,6.2,5,3.4,3.7,1.4,1.4,0]);lt("\u30C8",6.6,[2.4,10,2.4,0],[2.4,6.3,6.4,4.4]);lt("\u30C9",8.4,[2.4,10,2.4,0],[2.4,6.3,6.4,4.4],[6.7,10.6,7.3,9.2],[8,10.4,8.6,9]);lt("\u30DB",8,[.4,7.4,7.6,7.4],[4,10,4,.5,3,.2],[2.2,5.1,.5,2.2],[5.8,5.1,7.5,2.2]);lt("\u30DD",9.2,[.4,7.4,7.6,7.4],[4,10,4,.5,3,.2],[2.2,5.1,.5,2.2],[5.8,5.1,7.5,2.2],[...ie(8.4,9.8,.9,.9,0,360)]);lt("\u30FC",8,[.4,5,7.6,5]);var Av=nl["?"],vu=2;function rp(n){return nl[n]||nl[n.toUpperCase()]||Av}function Ba(n,t,e=0){let i=0,s=t/10;for(let r=0;r<n.length;r++){let a=rp(n[r]);i+=(a.w+vu+e)*s}return Math.max(0,i-(vu+e)*s)}function ap(n,t,e,i,s){let r=i.size||10,a=r/10,o=i.tracking||0,c=Math.tan((i.slant||0)*sp),l=i.yUp?1:-1,f=t,u=Ba(n,r,o);i.align==="center"?f-=u/2:i.align==="right"&&(f-=u);for(let d=0;d<n.length;d++){let m=rp(n[d]);for(let g of m.s){let x=new Array(g.length);for(let p=0;p<g.length;p+=2){let h=g[p],y=g[p+1];x[p]=f+(h+y*c)*a,x[p+1]=e+y*a*l}s(x)}f+=(m.w+vu+o)*a}return u}function As(n,t,e,i,s,r={}){n.save(),n.lineCap="round",n.lineJoin="round",n.lineWidth=r.weight!=null?r.weight:s*.1,r.color&&(n.strokeStyle=r.color),n.beginPath();let a=ap(t,e,i,{...r,size:s},o=>{n.moveTo(o[0],o[1]),o.length===4&&o[0]===o[2]&&o[1]===o[3]&&n.lineTo(o[0]+.01,o[1]);for(let c=2;c<o.length;c+=2)n.lineTo(o[c],o[c+1])});return n.stroke(),n.restore(),a}function il(n,t,e,i,s={}){let r="";return ap(n,t,e,{...s,size:i},a=>{r+="M"+a[0].toFixed(2)+" "+a[1].toFixed(2);for(let o=2;o<a.length;o+=2)r+="L"+a[o].toFixed(2)+" "+a[o+1].toFixed(2)}),r}function Mu(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var _u=null;function Rv(){if(_u)return _u;let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=t.createImageData(256,256),i=Mu(7);for(let s=0;s<e.data.length;s+=4){let r=i(),a=r>.5;e.data[s]=a?210:0,e.data[s+1]=a?228:8,e.data[s+2]=a?255:24,e.data[s+3]=Math.round(Math.abs(r-.5)*2*16)}return t.putImageData(e,0,0),_u=n,n}var bu=null;function Cv(){if(bu)return bu;let n=document.createElement("canvas");n.width=48,n.height=32;let t=n.getContext("2d"),e=t.createImageData(48,32),i=Mu(11);for(let s=0;s<e.data.length;s+=4){let r=i();e.data[s]=120,e.data[s+1]=170,e.data[s+2]=230,e.data[s+3]=Math.round(r*22)}return t.putImageData(e,0,0),bu=n,n}function Su(n){return n<640?10:18}function op(n,t,e,i,s={}){let r=Math.min(2,i||1);n.width=Math.round(t*r),n.height=Math.round(e*r),n.style.width=t+"px",n.style.height=e+"px";let a=n.getContext("2d");a.setTransform(r,0,0,r,0,0);let o=a.createLinearGradient(0,0,t,e);o.addColorStop(0,"#0d3b68"),o.addColorStop(.55,"#0a3360"),o.addColorStop(1,"#072a4f"),a.fillStyle=o,a.fillRect(0,0,t,e);let c=a.createRadialGradient(t*.56,e*.44,0,t*.56,e*.44,Math.max(t,e)*.75);c.addColorStop(0,"rgba(40,96,160,0.28)"),c.addColorStop(.6,"rgba(20,60,110,0.08)"),c.addColorStop(1,"rgba(2,14,32,0.42)"),a.fillStyle=c,a.fillRect(0,0,t,e),a.save(),a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.globalCompositeOperation="soft-light",a.globalAlpha=.9,a.drawImage(Cv(),0,0,t,e),a.restore();let l=Mu(3);a.save(),a.lineCap="round";let f=Math.round(t*e/2600);for(let b=0;b<f;b++){let v=l()*t,E=l()*e,T=6+l()*26,_=l()*Math.PI*2,w=(l()-.5)*12;a.strokeStyle=l()>.35?`rgba(190,220,255,${.018+l()*.03})`:`rgba(0,10,30,${.04+l()*.05})`,a.lineWidth=.35+l()*.5,a.beginPath(),a.moveTo(v,E),a.quadraticCurveTo(v+Math.cos(_)*T/2-Math.sin(_)*w,E+Math.sin(_)*T/2+Math.cos(_)*w,v+Math.cos(_)*T,E+Math.sin(_)*T),a.stroke()}for(let b=0;b<f*.6;b++){let v=l()*t,E=l()*e;a.fillStyle=l()>.5?`rgba(210,232,255,${.03+l()*.05})`:`rgba(0,8,24,${.06+l()*.08})`,a.fillRect(v,E,.6+l()*1.1,.6+l()*1.1)}a.restore(),a.save(),a.globalAlpha=.9;let u=a.createPattern(Rv(),"repeat");a.fillStyle=u,a.setTransform(1,0,0,1,0,0),a.fillRect(0,0,n.width,n.height),a.restore(),a.setTransform(r,0,0,r,0,0);let d=Su(t),m=t<640?10:12;a.save(),a.beginPath(),a.rect(d,d,t-d*2,e-d*2),a.clip();let g=.5/r;for(let b=0,v=d;v<=t-d;v+=m,b++)a.strokeStyle=b%5===0?"rgba(150,196,245,0.115)":"rgba(140,190,240,0.05)",a.lineWidth=b%5===0?1/r*1:1/r,a.beginPath(),a.moveTo(Math.round(v*r)/r+g,d),a.lineTo(Math.round(v*r)/r+g,e-d),a.stroke();for(let b=0,v=d;v<=e-d;v+=m,b++)a.strokeStyle=b%5===0?"rgba(150,196,245,0.115)":"rgba(140,190,240,0.05)",a.lineWidth=1/r,a.beginPath(),a.moveTo(d,Math.round(v*r)/r+g),a.lineTo(t-d,Math.round(v*r)/r+g),a.stroke();a.restore(),a.save(),a.strokeStyle="rgba(236,245,255,0.88)",a.lineWidth=1,a.strokeRect(d+.5,d+.5,t-d*2-1,e-d*2-1),a.strokeStyle="rgba(236,245,255,0.6)";let x=t<640?4:8,p=e<560?4:6;a.lineWidth=1,a.beginPath();for(let b=1;b<x;b++){let v=Math.round(d+(t-d*2)*b/x)+.5;a.moveTo(v,d),a.lineTo(v,d+5),a.moveTo(v,e-d),a.lineTo(v,e-d-5)}for(let b=1;b<p;b++){let v=Math.round(d+(e-d*2)*b/p)+.5;a.moveTo(d,v),a.lineTo(d+5,v),a.moveTo(t-d,v),a.lineTo(t-d-5,v)}if(a.stroke(),d>=14){a.strokeStyle="rgba(220,236,255,0.42)";for(let v=0;v<x;v++){let E=d+(t-d*2)*(v+.5)/x;As(a,String(x-v),E,d-5,6.5,{align:"center",weight:.8}),As(a,String(x-v),E,e-5.5,6.5,{align:"center",weight:.8})}let b="ABCDEFGH";for(let v=0;v<p;v++){let E=d+(e-d*2)*(v+.5)/p+3.2;As(a,b[v],d/2,E,6.5,{align:"center",weight:.8}),As(a,b[v],t-d/2,E,6.5,{align:"center",weight:.8})}}a.strokeStyle="rgba(236,245,255,0.7)",a.beginPath();let h=Math.round(t/2)+.5,y=Math.round(e/2)+.5;return a.moveTo(h,d),a.lineTo(h,d+10),a.moveTo(h,e-d),a.lineTo(h,e-d-10),a.moveTo(d,y),a.lineTo(d+10,y),a.moveTo(t-d,y),a.lineTo(t-d-10,y),a.stroke(),a.restore(),{inset:d}}var cp=Math.PI/180;function Pv(n,t){let e=n*cp,i=t*cp,s=new N(Math.sin(e)*Math.cos(i),Math.sin(i),Math.cos(e)*Math.cos(i)),r=new N(Math.cos(e),0,-Math.sin(e)),a=new N().crossVectors(s,r);return{r,u:a,d:s}}function wu(n,t,e,i,s,r=1/0){let{r:a,u:o}=Pv(t,e),c=1/0,l=-1/0,f=1/0,u=-1/0;for(let g of n){let x=g.dot(a),p=g.dot(o);x<c&&(c=x),x>l&&(l=x),p<f&&(f=p),p>u&&(u=p)}let d=Math.min(i.w/Math.max(.001,l-c),i.h/Math.max(.001,u-f),r),m=a.clone().multiplyScalar((c+l)/2).addScaledVector(o,(f+u)/2);return{scale:d,target:m,ox:i.x+i.w/2-s.w/2,oy:i.y+i.h/2-s.h/2,extent:{w:(l-c)*d,h:(u-f)*d}}}var lp=8;function hp(n){lp=n}var In=class{constructor(t,e,i,s,r,a={}){this.x0=t,this.y0=e,this.w=i,this.h=s;let o=a.maxSize||4096,c=r;i*c>o&&(c=o/i),s*c>o&&(c=o/s),this.s=c,this.canvas=document.createElement("canvas"),this.canvas.width=Math.max(4,Math.round(i*c)),this.canvas.height=Math.max(4,Math.round(s*c)),this.ctx=this.canvas.getContext("2d"),this.ctx.lineCap="round",this.ctx.lineJoin="round"}get uvRect(){return[this.x0,this.y0,this.w,this.h]}X(t){return(t-this.x0)*this.s}Y(t){return(this.y0+this.h-t)*this.s}mm(t){return t*this.s}style(t,e,i){let s=this.ctx;return t&&(s.strokeStyle=t),e!=null&&(s.lineWidth=e*this.s),i&&(s.fillStyle=i),this}path(t,e=!1){let i=this.ctx;return i.beginPath(),t.forEach((s,r)=>{let a=this.X(s.x!=null?s.x:s[0]),o=this.Y(s.y!=null?s.y:s[1]);r===0?i.moveTo(a,o):i.lineTo(a,o)}),e&&i.closePath(),this}stroke(t,e=!1,i,s){return this.style(i,s),this.path(t,e),this.ctx.stroke(),this}fill(t,e){return this.style(null,null,e),this.path(t,!0),this.ctx.fill(),this}line(t,e,i,s,r,a){return this.stroke([[t,e],[i,s]],!1,r,a)}rect(t,e,i,s,r,a){return this.stroke([[t,e],[t+i,e],[t+i,e+s],[t,e+s]],!0,r,a)}fillRect(t,e,i,s,r){return this.ctx.fillStyle=r,this.ctx.fillRect(this.X(t),this.Y(e+s),i*this.s,s*this.s),this}circle(t,e,i,s,r){return this.style(s,r),this.ctx.beginPath(),this.ctx.arc(this.X(t),this.Y(e),i*this.s,0,Math.PI*2),this.ctx.stroke(),this}disc(t,e,i,s){return this.ctx.fillStyle=s,this.ctx.beginPath(),this.ctx.arc(this.X(t),this.Y(e),i*this.s,0,Math.PI*2),this.ctx.fill(),this}ring(t,e,i,s,r){let a=this.ctx;return a.fillStyle=r,a.beginPath(),a.arc(this.X(t),this.Y(e),s*this.s,0,Math.PI*2),a.arc(this.X(t),this.Y(e),i*this.s,0,Math.PI*2,!0),a.fill("evenodd"),this}arc(t,e,i,s,r,a,o){return this.style(a,o),this.ctx.beginPath(),this.ctx.arc(this.X(t),this.Y(e),i*this.s,-s*Math.PI/180,-r*Math.PI/180,!0),this.ctx.stroke(),this}text(t,e,i,s,r,a={}){let o=this.ctx;return o.save(),o.strokeStyle=r,a.rot?(o.translate(this.X(e),this.Y(i)),o.rotate(-a.rot*Math.PI/180),As(o,t,0,0,s*this.s,{...a,weight:(a.weight||s*.11)*this.s})):As(o,t,this.X(e),this.Y(i),s*this.s,{...a,weight:(a.weight||s*.11)*this.s}),o.restore(),Ba(t,s,a.tracking||0)}dash(t,e,i,s,r,a,o=1,c=.8){return this.ctx.save(),this.ctx.setLineDash([o*this.s,c*this.s]),this.line(t,e,i,s,r,a),this.ctx.restore(),this}hatch(t,e,i,s,r){let a=this.ctx;a.save(),this.path(t,!0),a.clip();let o=1/0,c=1/0,l=-1/0,f=-1/0;for(let h of t){let y=h.x!=null?h.x:h[0],b=h.y!=null?h.y:h[1];o=Math.min(o,y),l=Math.max(l,y),c=Math.min(c,b),f=Math.max(f,b)}let u=(o+l)/2,d=(c+f)/2,m=Math.hypot(l-o,f-c)/2+1,g=i*Math.PI/180,x=Math.cos(g),p=Math.sin(g);this.style(s,r),a.beginPath();for(let h=-m;h<=m;h+=e){let y=u-p*h,b=d+x*h;a.moveTo(this.X(y-x*m),this.Y(b-p*m)),a.lineTo(this.X(y+x*m),this.Y(b+p*m))}return a.stroke(),a.restore(),this}clear(){return this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height),this}texture(){if(this._tex)return this._tex.needsUpdate=!0,this._tex;let t=new _s(this.canvas);return t.colorSpace=Di,t.anisotropy=lp,t.generateMipmaps=!0,t.minFilter=ri,t.magFilter=hn,this._tex=t,t}},Dt={white:"rgba(240,247,255,0.95)",print:"rgba(232,242,255,0.82)",soft:"rgba(210,228,250,0.55)",faint:"rgba(200,222,250,0.32)",ghost:"rgba(190,215,248,0.18)",copper:"rgba(150,196,240,0.5)",copperHi:"rgba(175,212,248,0.6)",pad:"rgba(214,234,255,0.78)",mask:"rgba(120,170,225,0.10)",dark:"rgba(2,14,32,0.55)",darker:"rgba(1,8,20,0.78)"};var P={W:80,H:136,R:[5,5,12,12],front:{zFace:12.5,zPlate:10.7,wall:1.8,fillet:3.4,tongue:1.4,zWallTop:9.1},rear:{zBack:-12,zPlate:-10.2,wall:1.8,fillet:1.6,rabbet:1.5},lens:{w:70,h:63,cx:0,cy:30.5,r:4.2,t:1},pocket:{w:70.4,h:63.4,r:4.4,cx:0,cy:30.5,z:11.5},win:{w:61,h:55.2,r:1.4,cx:0,cy:31.2},act:{w:57.6,h:51.84,cx:0,cy:31.2},dpad:{cx:-20,cy:-30,span:25,arm:8.4,well:15.4,zFloor:11.7},btnA:{cx:26.6,cy:-24.6,r:5.3},btnB:{cx:12.8,cy:-32.2,r:5.3},abFloor:12,sel:{cx:-7.5,cy:-47.5},start:{cx:6.5,cy:-47.5},pill:{len:10.2,wid:3.6,ang:25},spk:{cx:22,cy:-51,r:8.2,hole:.78,pitch:2.5},led:{cx:-32,cy:46},wheel:{cx:-34.3,cy:-4,z:5,r:7.2,t:3},jack:{cy:-52,z:5,r:2.9},sw:{cx:-21,z:5},ext:{cx:19.5,z:5},bosses:[[-34.6,62.6],[34.6,62.6],[-34.8,-4],[34.8,-4],[-34,-38],[34,-38]],pins:[[-35.6,30],[35.6,30],[-35.2,-52],[35.2,-52]],pcb:{z0:.5,z1:2.1},lcd:{z0:5.2,cy:32},bay:{w:62,h:53,cx:0,cy:34.5,r:4,wall:1.6,zOut:-21,zRim:-4},bat:{L:50.5,D:14.5,ys:[18.9,34.5,50.1],z:-11.75},cover:{w:58.4,h:49.4,r:3,z0:-21,z1:-19.4},cart:{w:50,h:60,t:7,cy:-57.5,z0:-9,z1:-2}},KS=Math.PI/180;var sl=class{constructor(){this.a=[],this.b=[],this.n1=[],this.n2=[],this.k=[]}get count(){return this.k.length}addMesh(t,e={}){let i=e.minAngle!=null?e.minAngle:1.5,s=e.weight!=null?e.weight:1,r=t.attributes.position,a=t.index,o=r.count,c=2e3,l=new Map,f=new Int32Array(o),u=[];for(let p=0;p<o;p++){let h=r.getX(p),y=r.getY(p),b=r.getZ(p),v=Math.round(h*c)+","+Math.round(y*c)+","+Math.round(b*c),E=l.get(v);E===void 0&&(E=u.length/3,l.set(v,E),u.push(h,y,b)),f[p]=E}let d=a?a.count/3:o/3,m=u.length/3,g=new Map,x=[];for(let p=0;p<d;p++){let h=a?a.getX(p*3):p*3,y=a?a.getX(p*3+1):p*3+1,b=a?a.getX(p*3+2):p*3+2,v=f[h],E=f[y],T=f[b];if(v===E||E===T||v===T)continue;let _=u[v*3],w=u[v*3+1],k=u[v*3+2],C=u[E*3]-_,R=u[E*3+1]-w,L=u[E*3+2]-k,O=u[T*3]-_,I=u[T*3+1]-w,H=u[T*3+2]-k,Y=R*H-L*I,W=L*O-C*H,it=C*I-R*O,X=Math.hypot(Y,W,it);if(X<1e-10)continue;Y/=X,W/=X,it/=X;let j=x.length/3;x.push(Y,W,it);let nt=[v,E,E,T,T,v];for(let Et=0;Et<6;Et+=2){let Kt=nt[Et],$=nt[Et+1],mt=Kt<$?Kt:$,At=Kt<$?$:Kt,Pt=mt*m+At,vt=g.get(Pt);vt?vt.length<4&&vt.push(j):g.set(Pt,[mt,At,j])}}for(let p of g.values()){let h=p[0],y=p[1],b=p[2],v=x[b*3],E=x[b*3+1],T=x[b*3+2],_=0,w=0,k=0,C=180;if(p.length>=4){let R=p[3];_=x[R*3],w=x[R*3+1],k=x[R*3+2];let L=Math.max(-1,Math.min(1,v*_+E*w+T*k));if(C=Math.acos(L)*180/Math.PI,C<i)continue}else if(e.skipBoundary)continue;this.a.push(u[h*3],u[h*3+1],u[h*3+2]),this.b.push(u[y*3],u[y*3+1],u[y*3+2]),this.n1.push(v,E,T),this.n2.push(_,w,k),this.k.push(p.length>=4?C*s:200*s)}}addPolyline(t,e=!1,i=1){let s=t.length,r=e?s:s-1;for(let a=0;a<r;a++){let o=t[a],c=t[(a+1)%s];this.a.push(o.x,o.y,o.z),this.b.push(c.x,c.y,c.z),this.n1.push(0,0,0),this.n2.push(0,0,0),this.k.push(300+100*i)}}build(){let t=new $s,e=new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]);return t.setAttribute("position",new pn(e,3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("iA",new ii(new Float32Array(this.a),3)),t.setAttribute("iB",new ii(new Float32Array(this.b),3)),t.setAttribute("iN1",new ii(new Float32Array(this.n1),3)),t.setAttribute("iN2",new ii(new Float32Array(this.n2),3)),t.setAttribute("iK",new ii(new Float32Array(this.k),1)),t.instanceCount=this.k.length,t}},Iv=`
attribute vec3 iA; attribute vec3 iB; attribute vec3 iN1; attribute vec3 iN2; attribute float iK;
uniform vec2 uRes; uniform float uPR;
uniform float uWSil; uniform float uWCrease; uniform float uWTan; uniform float uWWire;
uniform float uBias; uniform float uHover; uniform float uHidden;
varying float vSide; varying float vHalf; varying float vAlpha; varying float vU;
void main(){
  vec4 a = modelViewMatrix * vec4(iA, 1.0);
  vec4 b = modelViewMatrix * vec4(iB, 1.0);
  float hasN2 = step(1e-4, dot(iN2, iN2));
  float hasN1 = step(1e-4, dot(iN1, iN1));
  vec3 n1 = normalMatrix * iN1;
  vec3 n2 = normalMatrix * iN2;
  // Orthographic camera: the view direction is -Z in view space everywhere.
  float f1 = n1.z; float f2 = n2.z;
  float wire = step(250.0, iK);
  float k = min(iK, 199.0);
  float boundary = step(190.0, k) * (1.0 - wire);
  float sil = hasN2 * step(f1 * f2, 0.0) * step(1e-5, abs(f1) + abs(f2));
  float crease = smoothstep(26.0, 38.0, k) * hasN2;
  float tang = smoothstep(9.0, 16.0, k) * (1.0 - crease) * hasN2;
  // Creases between two back-facing faces are hidden by the solid anyway.
  float front = max(step(0.0, f1), step(0.0, f2) * hasN2);
  float vis = mix(front, 1.0, uHidden);
  crease *= vis; tang *= vis;
  float hov = 1.0 + uHover * 0.45;
  float w = 0.0; float al = 0.0;
  if (wire > 0.5) { float wt = (iK - 300.0) / 100.0; w = uWWire * clamp(wt, 0.55, 2.5); al = 0.9 * clamp(0.45 + wt * 0.55, 0.0, 1.0); }
  else {
    if (boundary > 0.5) { w = uWCrease; al = 1.0; }
    if (sil > 0.5 && uWSil > w) { w = uWSil; al = 1.0; }
    if (crease > 0.0 && uWCrease * crease > w) { w = uWCrease; al = max(al, crease); }
    if (tang > 0.0 && w == 0.0) { w = uWTan; al = 0.42 * tang; }
  }
  if (uHidden > 0.5) { w = min(w, uWTan * 1.2); }
  w *= hov * uPR;
  if (w <= 0.001 || al <= 0.001) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vAlpha = 0.0; return; }
  a.z += uBias; b.z += uBias;
  vec4 ca = projectionMatrix * a; vec4 cb = projectionMatrix * b;
  vec2 sa = ca.xy / ca.w * 0.5 * uRes; vec2 sb = cb.xy / cb.w * 0.5 * uRes;
  vec2 d = sb - sa; float len = length(d);
  vec2 dir = len > 1e-4 ? d / len : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);
  float half_ = w * 0.5 + 1.0;
  vec4 c = position.x < 0.5 ? ca : cb;
  vec2 off = nrm * position.y * half_ + dir * (position.x < 0.5 ? -1.0 : 1.0) * (w * 0.5);
  c.xy += off / uRes * 2.0 * c.w;
  gl_Position = c;
  vSide = position.y * half_; vHalf = w * 0.5; vAlpha = al;
  vU = (position.x < 0.5 ? 0.0 : len) + (position.x < 0.5 ? -1.0 : 1.0) * w * 0.5;
}`,Lv=`
uniform vec3 uColor; uniform float uOpacity; uniform float uFade; uniform float uHover; uniform float uHidden; uniform float uPR;
varying float vSide; varying float vHalf; varying float vAlpha; varying float vU;
void main(){
  float d = abs(vSide);
  float a = vAlpha * (1.0 - smoothstep(vHalf - 0.55, vHalf + 0.55, d));
  if (uHidden > 0.5) { a *= step(0.45, fract(vU / (6.0 * uPR))); }
  a *= uOpacity * uFade;
  if (a < 0.002) discard;
  vec3 col = mix(uColor, vec3(1.0), uHover * 0.6);
  gl_FragColor = vec4(col * a, a);
}`;function Eu(n,t,e={}){let i=!!e.hidden,s=new Pn({vertexShader:Iv,fragmentShader:Lv,uniforms:{uRes:n.uRes,uPR:n.uPR,uWSil:{value:e.wSil!=null?e.wSil:1.55},uWCrease:{value:e.wCrease!=null?e.wCrease:1},uWTan:{value:e.wTan!=null?e.wTan:.7},uWWire:{value:e.wWire!=null?e.wWire:.9},uBias:{value:e.bias!=null?e.bias:.18},uColor:{value:new we(e.color||15398143)},uOpacity:i?n.uHiddenOpacity:e.opacity!=null?{value:e.opacity}:n.uLineOpacity,uFade:t.uFade,uHover:t.uHover,uHidden:{value:i?1:0}},transparent:!0,depthWrite:!1,depthTest:!0,depthFunc:i?vs:_i,blending:Vi,blendEquation:Lr,blendSrc:gi,blendDst:gi});return i&&Oa(s),s}var Yt=(n,t)=>new Lt(n,t),st=(n,t,e)=>new N(n,t,e),Rs=Math.PI/180;function up(n){let t=[];for(let s of n){let r=t[t.length-1];(!r||Math.abs(r.x-s.x)>1e-6||Math.abs(r.y-s.y)>1e-6)&&t.push(s)}let e=t[0],i=t[t.length-1];return t.length>2&&Math.abs(e.x-i.x)<1e-6&&Math.abs(e.y-i.y)<1e-6&&t.pop(),t}function fp(n){let t=0;for(let e=0,i=n.length;e<i;e++){let s=n[e],r=n[(e+1)%i];t+=s.x*r.y-r.x*s.y}return t/2}function cs(n){return fp(n)<0?n.slice().reverse():n}function me(n,t,e,i=0,s=0,r=1){let a=Array.isArray(e)?e:[e,e,e,e],o=n/2,c=t/2,l=[],f=(u,d,m,g)=>{if(m<=1e-6){l.push(Yt(u,d));return}let x=Math.max(2,Math.min(24,Math.round((m*1.6+3)*r)));for(let p=0;p<=x;p++){let h=g+Math.PI/2*(p/x);l.push(Yt(u+Math.cos(h)*m,d+Math.sin(h)*m))}};return f(i+o-a[2],s-c+a[2],a[2],-Math.PI/2),f(i+o-a[1],s+c-a[1],a[1],0),f(i-o+a[0],s+c-a[0],a[0],Math.PI/2),f(i-o+a[3],s-c+a[3],a[3],Math.PI),up(l)}function Ln(n,t,e,i){let s=i||Math.max(10,Math.min(64,Math.round(e*7+8))),r=[];for(let a=0;a<s;a++){let o=a/s*Math.PI*2;r.push(Yt(n+Math.cos(o)*e,t+Math.sin(o)*e))}return r}function al(n,t=0,e=0,i=0,s=1,r=1){let a=Math.cos(i*Rs),o=Math.sin(i*Rs),c=n.map(l=>Yt(l.x*s*a-l.y*r*o+t,l.x*s*o+l.y*r*a+e));return s*r<0?c.reverse():c}function tr(n,t,e,i,s=0){return al(me(e,i,i/2-1e-4,0,0),n,t,s)}function Dv(n,t,e=1){let i=n.length,s=[];for(let r=0;r<i;r++){let a=n[r],o=n[(r-1+i)%i],c=n[(r+1)%i],l=Array.isArray(t)?t[r]:t;if(!l||l<=0){s.push(a.clone());continue}let f=Yt(o.x-a.x,o.y-a.y),u=Yt(c.x-a.x,c.y-a.y),d=f.length(),m=u.length();f.divideScalar(d),u.divideScalar(m);let g=Math.max(-1,Math.min(1,f.dot(u))),x=Math.acos(g);if(x<.001||Math.PI-x<.001){s.push(a.clone());continue}let p=l/Math.tan(x/2);p=Math.min(p,d*.49,m*.49);let h=p*Math.tan(x/2),y=Yt(a.x+f.x*p,a.y+f.y*p),b=Yt(a.x+u.x*p,a.y+u.y*p),v=Yt(f.x+u.x,f.y+u.y).normalize(),E=Yt(a.x+v.x*(h/Math.sin(x/2)),a.y+v.y*(h/Math.sin(x/2))),T=Math.atan2(y.y-E.y,y.x-E.x),w=Math.atan2(b.y-E.y,b.x-E.x)-T;for(;w>Math.PI;)w-=Math.PI*2;for(;w<-Math.PI;)w+=Math.PI*2;let k=Math.max(2,Math.round(Math.abs(w)/(Math.PI/2)*(h*1.6+3)*e));for(let C=0;C<=k;C++){let R=T+w*(C/k);s.push(Yt(E.x+Math.cos(R)*h,E.y+Math.sin(R)*h))}}return up(s)}function ol(n,t,e,i){let s=n/2,r=t/2,a=[[r,-s],[r,-r],[s,-r],[s,r],[r,r],[r,s],[-r,s],[-r,r],[-s,r],[-s,-r],[-r,-r],[-r,-s]].map(([c,l])=>Yt(c,l));return Dv(a,[e,i,e,e,i,e,e,i,e,e,i,e])}function dp(n,t,e,i,s,r=.4){let a=[];for(let o=0;o<s;o++){let c=o/s*Math.PI*2,l=Math.PI*2/s,f=[[0,i],[l*(.5-r/2)*.7,e],[l*(.5+r/2)*.7+l*.15,e],[l*.85,i]];for(let[u,d]of f)a.push(Yt(n+Math.cos(c+u)*d,t+Math.sin(c+u)*d))}return a}function pp(n,t=!0){let e=n.length,i=t?e:e-1,s=[];for(let c=0;c<i;c++){let l=n[c],f=n[(c+1)%e],u=f.x-l.x,d=f.y-l.y,m=Math.hypot(u,d)||1;s.push(Yt(d/m,-u/m))}let r=[],a=[],o=[];for(let c=0;c<e;c++){let l=t?s[(c-1+i)%i]:s[Math.max(0,c-1)],f=t?s[c%i]:s[Math.min(i-1,c)],u=Yt(l.x+f.x,l.y+f.y),d=u.length();d<1e-6&&(u.copy(f),d=1),u.divideScalar(d);let m=Math.max(.25,u.dot(f));r.push(u),a.push(1/m),o.push(l.dot(f)>Math.cos(36*Rs))}return{segN:s,vN:r,vM:a,vS:o}}function yn(n,t){let{vN:e,vM:i}=pp(n,!0);return n.map((s,r)=>Yt(s.x+e[r].x*t*i[r],s.y+e[r].y*t*i[r]))}var Tu={o:st(0,0,0),U:st(1,0,0),V:st(0,1,0),N:st(0,0,1)};function Yi(n,t,e){let i=new N().crossVectors(t,e).normalize();return{o:n,U:t.clone().normalize(),V:e.clone().normalize(),N:i}}function rl(n,t,e,i,s){return s.set(n.o.x+n.U.x*t+n.V.x*e+n.N.x*i,n.o.y+n.U.y*t+n.V.y*e+n.N.y*i,n.o.z+n.U.z*t+n.V.z*e+n.N.z*i),s}var Ur=class{constructor(){this.p=[],this.n=[],this.uv=[]}tri(t,e,i,s,r,a,o,c,l){this.p.push(t.x,t.y,t.z,e.x,e.y,e.z,i.x,i.y,i.z),this.n.push(s.x,s.y,s.z,r.x,r.y,r.z,a.x,a.y,a.z),this.uv.push(o?o[0]:0,o?o[1]:0,c?c[0]:0,c?c[1]:0,l?l[0]:0,l?l[1]:0)}build(){let t=new Un;return t.setAttribute("position",new Ne(this.p,3)),t.setAttribute("normal",new Ne(this.n,3)),t.setAttribute("uv",new Ne(this.uv,2)),t}};function rn(n,t,e={}){let i=e.frame||Tu,s=e.closed!==!1,r=n.length,a=s?r:r-1,{segN:o,vN:c,vM:l,vS:f}=pp(n,s),u=t.length,d=[];for(let R=0;R<u-1;R++){let L=t[R+1][0]-t[R][0],O=t[R+1][1]-t[R][1],I=Math.hypot(L,O)||1;d.push([O/I,-L/I])}let m=[];for(let R=0;R<u;R++){if(R===0||R===u-1){m.push(!1);continue}let L=d[R-1],O=d[R];m.push(L[0]*O[0]+L[1]*O[1]>Math.cos(36*Rs))}let g=[0];for(let R=0;R<a;R++){let L=n[R],O=n[(R+1)%r];g.push(g[R]+Math.hypot(O.x-L.x,O.y-L.y))}let x=g[a]||1,p=new Ur,h=(R,L,O)=>{let I=n[R%r],H=t[L][0]*l[R%r];return rl(i,I.x+c[R%r].x*H,I.y+c[R%r].y*H,t[L][1],O)},y=(R,L,O,I,H)=>{let Y=f[R%r]?c[R%r]:o[L],W;if(m[O]){let nt=d[O-1],Et=d[O],Kt=nt[0]+Et[0],$=nt[1]+Et[1],mt=Math.hypot(Kt,$)||1;W=[Kt/mt,$/mt]}else W=d[I];let it=Y.x*W[0],X=Y.y*W[0],j=W[1];return H.set(i.U.x*it+i.V.x*X+i.N.x*j,i.U.y*it+i.V.y*X+i.N.y*j,i.U.z*it+i.V.z*X+i.N.z*j).normalize(),H},b=st(0,0,0),v=st(0,0,0),E=st(0,0,0),T=st(0,0,0),_=st(0,0,0),w=st(0,0,0),k=st(0,0,0),C=st(0,0,0);for(let R=0;R<a;R++)for(let L=0;L<u-1;L++){if(e.skip&&e.skip(R,L))continue;h(R,L,b),h(R+1,L,v),h(R+1,L+1,E),h(R,L+1,T),y(R,R,L,L,_),y(R+1,R,L,L,w),y(R+1,R,L+1,L,k),y(R,R,L+1,L,C);let O=g[R]/x,I=g[R+1]/x,H=L/(u-1),Y=(L+1)/(u-1);p.tri(b,v,E,_,w,k,[O,H],[I,H],[I,Y]),p.tri(b,E,T,_,k,C,[O,H],[I,Y],[O,Y])}return p.build()}function ze(n,t=[],e=0,i=1,s={}){let r=s.frame||Tu,a=cs(n),o=t.map(h=>fp(h)>0?h.slice().reverse():h),c=_a.triangulateShape(a,o),l=a.concat(...o),f=new Ur,u=r.N.clone().multiplyScalar(i),d=s.uvRect,m=h=>d?[(h.x-d[0])/d[2],(h.y-d[1])/d[3]]:[0,0],g=st(0,0,0),x=st(0,0,0),p=st(0,0,0);for(let h of c){let y=h[0],b=h[1],v=h[2],E=l[y],T=l[b],_=l[v];if((T.x-E.x)*(_.y-E.y)-(T.y-E.y)*(_.x-E.x)>0!=i>0){let k=b;b=v,v=k}rl(r,l[y].x,l[y].y,e,g),rl(r,l[b].x,l[b].y,e,x),rl(r,l[v].x,l[v].y,e,p),f.tri(g,x,p,u,u,u,m(l[y]),m(l[b]),m(l[v]))}return f.build()}function Fe(n,t,e,i,s={}){let r=s.frame||Tu,a=s.chamferTop!=null?s.chamferTop:s.chamfer||0,o=s.chamferBottom!=null?s.chamferBottom:s.chamfer||0,c=s.holeChamfer||0,l=cs(n),f=t.map(h=>cs(h)),u=[],d=a?yn(l,-a):l,m=o?yn(l,-o):l,g=c?f.map(h=>yn(h,c)):f,x=c&&s.holeChamferBottom?f.map(h=>yn(h,c)):f;u.push(ze(d,g,i,1,{frame:r,uvRect:s.uvRect})),s.noBottom||u.push(ze(m,x,e,-1,{frame:r,uvRect:s.uvRectBottom||s.uvRect}));let p=[];o&&p.push([-o,e]),p.push([0,e+o]),p.push([0,i-a]),a&&p.push([-a,i]),o||(p[0]=[0,e]),a||(p[p.length-1]=[0,i]),u.push(rn(l,p,{frame:r}));for(let h of f){let y=[];c&&y.push([c,i]),y.push([0,i-c]),c&&s.holeChamferBottom?(y.push([0,e+c]),y.push([c,e])):y.push([0,e]),c||(y[0]=[0,i]),u.push(rn(h,y,{frame:r}))}return ls(u)}function $t(n,t,e,i,s=0,r=0,a={}){let o=a.r||0,c=o?me(n,t,o,s,r,a.density||.6):[Yt(s+n/2,r-t/2),Yt(s+n/2,r+t/2),Yt(s-n/2,r+t/2),Yt(s-n/2,r-t/2)],l=a.rot?al(c.map(f=>Yt(f.x-s,f.y-r)),s,r,a.rot):c;return Fe(l,a.holes||[],e,i,{chamferTop:a.chamfer||a.chamferTop||0,chamferBottom:a.chamferBottom||0,uvRect:a.uvRect,frame:a.frame,noBottom:a.noBottom})}function Dn(n,t=40,e=0,i=Math.PI*2){let s=new ba(n.map(([r,a])=>Yt(Math.max(r,0),a)),t,e,i);return s.rotateX(Math.PI/2),s}function za(n,t,e,i=32,s=!1){let r=new pa(n,n,e-t,i,1,s);return r.rotateX(Math.PI/2),r.translate(0,0,(t+e)/2),r}function cl(n,t,e=6,i,s=!1){let r=new qs(n,s,"centripetal");return new Ma(r,i||Math.max(8,n.length*6),t,e,s)}function ll(n,t,e,i,s=28,r=0){let a=[],o=Math.round(i*s);for(let c=0;c<=o;c++){let l=c/o,f=r+l*i*Math.PI*2;a.push(st(Math.cos(f)*n,Math.sin(f)*n,t+(e-t)*l))}return a}function mp(n,t,e,i=st(1,0,0)){let s=new qs(n,!1,"centripetal"),r=64,a=new Ur,o=[];for(let m=0;m<=r;m++){let g=m/r,x=s.getPointAt(g),p=s.getTangentAt(g),h=i.clone().normalize(),y=new N().crossVectors(p,h).normalize();o.push({p:x,side:h,nrm:y,t:g})}let c=[[-1,-1],[1,-1],[1,1],[-1,1]],l=(m,g)=>m.p.clone().addScaledVector(m.side,c[g][0]*t/2).addScaledVector(m.nrm,c[g][1]*e/2),f=(m,g)=>g===0?m.nrm.clone().negate():g===1?m.side.clone():g===2?m.nrm.clone():m.side.clone().negate();for(let m=0;m<r;m++){let g=o[m],x=o[m+1];for(let p=0;p<4;p++){let h=(p+1)%4,y=l(g,p),b=l(x,p),v=l(x,h),E=l(g,h),T=f(g,p),_=f(x,p),w=g.t,k=x.t,C=p===2?[0,1]:[0,0];a.tri(y,E,v,T,T,_,[w,(c[p][0]+1)/2],[w,(c[h][0]+1)/2],[k,(c[h][0]+1)/2]),a.tri(y,v,b,T,_,_,[w,(c[p][0]+1)/2],[k,(c[h][0]+1)/2],[k,(c[p][0]+1)/2])}}let u=a.build(),d=[];for(let[m,g]of[[o[0],-1],[o[r],1]]){let x=[0,1,2,3].map(b=>l(m,b)),p=s.getTangentAt(m.t).multiplyScalar(g),h=new Ur,y=g>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let b=0;b<6;b+=3)h.tri(x[y[b]],x[y[b+1]],x[y[b+2]],p,p,p);d.push(h.build())}return ls([u,...d])}function ls(n){let t=n.filter(Boolean).map(c=>{let l=c.index?c.toNonIndexed():c;return l.attributes.normal||l.computeVertexNormals(),l.attributes.uv||l.setAttribute("uv",new Ne(new Float32Array(l.attributes.position.count*2),2)),l}),e=0;for(let c of t)e+=c.attributes.position.count;let i=new Float32Array(e*3),s=new Float32Array(e*3),r=new Float32Array(e*2),a=0;for(let c of t)i.set(c.attributes.position.array,a*3),s.set(c.attributes.normal.array,a*3),r.set(c.attributes.uv.array,a*2),a+=c.attributes.position.count;let o=new Un;return o.setAttribute("position",new pn(i,3)),o.setAttribute("normal",new pn(s,3)),o.setAttribute("uv",new pn(r,2)),o}function Au(n,t=0,e=0,i=0,s=0,r=0,a=0){return s&&n.rotateX(s*Rs),r&&n.rotateY(r*Rs),a&&n.rotateZ(a*Rs),(t||e||i)&&n.translate(t,e,i),n}function er(n,t,e,i,s,r=6){let a=[];for(let o=0;o<=r;o++){let c=(i+(s-i)*(o/r))*Rs;a.push([n+Math.cos(c)*e,t+Math.sin(c)*e])}return a}var Nv=tp(),Ru=class n{constructor(t,e,i){this.part=t,this.name=e,this.group=i||new Vn,this.group.name=e,this.items=[],this.edges=new sl,this.children=[],this.meshes=[],this.rest={p:new N,r:new ni}}add(t,e="shell",i={}){return t?(this.items.push({geo:t,kind:e,opts:i}),i.noEdges||this.edges.addMesh(t,i.edges||{}),this):this}decal(t,e,i={}){return this.add(t,i.kind||"label",{...i,map:e,noEdges:!0,noDepth:!0,decal:!0,tone:i.tone||[0,0,0,0],hatch:0})}line(t,e=!1,i=1){return this.edges.addPolyline(t,e,i),this}node(t){let e=new n(this.part,t);return this.group.add(e.group),this.children.push(e),this.part.nodes[t]=e,e}at(t,e,i){return this.group.position.set(t,e,i),this.rest.p.set(t,e,i),this}build(t){let e=this.part,i=new Map;for(let s of this.items){let r=s.kind+"|"+(s.opts.map?s.opts.map.uuid:"-")+"|"+(s.opts.matKey||"")+"|"+(s.opts.noDepth?1:0)+(s.opts.decal?"d":"");i.has(r)||i.set(r,{kind:s.kind,opts:s.opts,geos:[]}),i.get(r).geos.push(s.geo)}for(let s of i.values()){let r=ls(s.geos);r.computeBoundingSphere(),r.computeBoundingBox();let a=Qd(s.kind,t,e.u,s.opts),o=a.userData.glass,c=new sn(r,a);if(c.renderOrder=s.opts.order!=null?s.opts.order:s.opts.decal?3:o?4:2,c.userData.part=e,c.userData.node=this,this.group.add(c),this.meshes.push(c),s.opts.noPick||e.pickables.push(c),!o&&!s.opts.noDepth){let l=new sn(r,Nv);l.renderOrder=0,l.raycast=()=>{},this.group.add(l),e.depthMeshes.push(l)}}if(this.edges.count){let s=this.edges.build(),r=new sn(s,e.lineMat);r.frustumCulled=!1,r.renderOrder=6,r.raycast=()=>{};let a=new sn(s,e.hiddenMat);a.frustumCulled=!1,a.renderOrder=7,a.raycast=()=>{},this.group.add(r,a),this.lineMeshes=[r,a]}this.edges=null,this.items=null;for(let s of this.children)s.build(t)}},oi=class{constructor(t,e={}){this.id=t,this.info=e,this.root=new Vn,this.root.name="part:"+t,this.lift=new Vn,this.root.add(this.lift),this.u={uHover:{value:0},uFade:{value:1},uSelect:{value:0}},this.nodes={},this.pickables=[],this.depthMeshes=[],this.solid=!0,this.main=new Ru(this,"main",new Vn),this.lift.add(this.main.group),this.nodes.main=this.main,this.anchors={},this.state={hover:0,hoverT:0,fade:1,fadeT:1}}anchor(t,e,i,s,r="main"){return this.anchors[t]={p:new N(e,i,s),node:r},this}worldAnchor(t,e=new N){let i=this.anchors[t];if(!i)return null;let s=this.nodes[i.node]||this.main;return s.group.updateWorldMatrix(!0,!1),e.copy(i.p).applyMatrix4(s.group.matrixWorld)}setSolid(t){if(t!==this.solid){this.solid=t;for(let e of this.depthMeshes)e.visible=t}}build(t,e={}){return this.lineMat=Eu(t,this.u,e),this.hiddenMat=Eu(t,this.u,{...e,hidden:!0}),this.main.build(t),this}};var Ae=P.front;function gp(n,t,e,i,s){let r=n.length;for(let a=0;a<r;a++){let o=n[a],c=n[(a+1)%r];if(Math.abs(o.x-t)<.001&&Math.abs(o.y-e)<.001&&Math.abs(c.x-i)<.001&&Math.abs(c.y-s)<.001)return a}throw new Error("segment not found")}var Or=(n,t,e,i)=>[Yt(e,t),Yt(e,i),Yt(n,i),Yt(n,t)];function hl(n,t,e,i){let s=i?yn(n,i):n,r=i?[[i,t],[0,t-i],[0,e]]:[[0,t],[0,e]];return[s,rn(n,r)]}var kv=(()=>{let n=[],{cx:t,cy:e,r:i,pitch:s}=P.spk;for(let r=-5;r<=5;r++)for(let a=-5;a<=5;a++){let o=a*s+(r%2?s/2:0),c=r*s*.866;Math.hypot(o,c)<=i-1.1&&n.push([t+o,e+c])}return n})();function Fv(){let n=new In(-40,-68,80,136,12),t=Dt.print;n.text("POCKET ARCADE",-34.4,-10.3,2.5,Dt.white,{tracking:1.1,weight:.32}),n.text("PA-1",34.4,-10.3,2.5,Dt.white,{align:"right",tracking:.8,weight:.32}),n.line(-34.4,-12.4,34.4,-12.4,Dt.soft,.16),n.line(-34.4,-13,10,-13,Dt.faint,.1),n.text("\u30DD\u30B1\u30C3\u30C8\u30A2\u30FC\u30B1\u30FC\u30C9",34.4,-15.4,1.05,Dt.soft,{align:"right",weight:.11});let e=[Math.sin(28.84*Math.PI/180),-Math.cos(28.84*Math.PI/180)];n.text("A",P.btnA.cx+e[0]*9.4-1.2,P.btnA.cy+e[1]*9.4-1.2,2.2,t,{weight:.26}),n.text("B",P.btnB.cx+e[0]*9.4-1.2,P.btnB.cy+e[1]*9.4-1.2,2.2,t,{weight:.26});let i=P.pill.ang*Math.PI/180;for(let[r,a]of[[P.sel,"SELECT"],[P.start,"START"]]){let o=Math.sin(i)*4.9,c=-Math.cos(i)*4.9;n.text(a,r.cx+o,r.cy+c-.6,1.35,t,{align:"center",rot:P.pill.ang,tracking:.35,weight:.17})}n.circle(P.spk.cx,P.spk.cy,P.spk.r+.6,Dt.ghost,.1);let s=P.dpad;for(let r=0;r<4;r++){let a=r*Math.PI/2,o=Math.cos(a),c=Math.sin(a),l=s.well+1.2,f=[s.cx+o*(l+1.4),s.cy+c*(l+1.4)],u=[s.cx+o*l-c*.9,s.cy+c*l+o*.9],d=[s.cx+o*l+c*.9,s.cy+c*l-o*.9];r===0||r===3||n.stroke([u,f,d],!0,Dt.faint,.12)}return n.text("3\xD7AA  4.5V \u2393",-34.4,-63,1,Dt.faint,{weight:.1}),n}function Uv(){let n=P.lens,t=new In(n.cx-n.w/2,n.cy-n.h/2,n.w,n.h,16),e=t.ctx,i=P.act;e.fillStyle="rgba(1,9,22,0.80)",e.beginPath(),e.rect(0,0,t.canvas.width,t.canvas.height);let s=t.X(i.cx-i.w/2-.45),r=t.Y(i.cy+i.h/2+.45);e.rect(s,r,(i.w+.9)*t.s,(i.h+.9)*t.s),e.moveTo(t.X(P.led.cx+1.25),t.Y(P.led.cy)),e.arc(t.X(P.led.cx),t.Y(P.led.cy),1.25*t.s,0,Math.PI*2),e.fill("evenodd"),t.rect(i.cx-i.w/2-.9,i.cy-i.h/2-.9,i.w+1.8,i.h+1.8,"rgba(225,240,255,0.55)",.12),t.rect(i.cx-i.w/2-2.3,i.cy-i.h/2-2.3,i.w+4.6,i.h+4.6,"rgba(200,225,255,0.22)",.08);let a=i.cy-i.h/2-3.85,c=t.text("COLOR DOT MATRIX   160 \xD7 144",0,a,1.15,"rgba(225,240,255,0.78)",{align:"center",tracking:.42,weight:.13});return t.line(-i.w/2-.9,a+.55,-c/2-1.6,a+.55,"rgba(225,240,255,0.45)",.1),t.line(c/2+1.6,a+.55,i.w/2+.9,a+.55,"rgba(225,240,255,0.45)",.1),t.circle(P.led.cx,P.led.cy,1.7,"rgba(225,240,255,0.5)",.08),t.text("PWR",P.led.cx-.6,P.led.cy-4.2,.85,"rgba(225,240,255,0.72)",{align:"center",tracking:.12,weight:.11}),t.rect(P.led.cx-1.4,P.led.cy+3,2.6,1.2,"rgba(225,240,255,0.55)",.09),t.fillRect(P.led.cx+1.2,P.led.cy+3.35,.35,.5,"rgba(225,240,255,0.55)"),t}function Ov(){let n=new In(0,-56,9.1,119,14),t=P.wheel,e=P.jack;return n.text("VOL",7.4,t.cy+6.4,1.3,Dt.print,{rot:90,weight:.15,tracking:.3}),n.stroke([[7.9,t.cy+10.8],[7,t.cy+15.6],[8.8,t.cy+15.6]],!0,Dt.soft,.1),n.text("PHONES",7.4,e.cy+4.4,1.15,Dt.print,{rot:90,weight:.14,tracking:.3}),n.text("DC 4.5V",7.4,24,1,Dt.faint,{rot:90,weight:.11,tracking:.3}),n}function Bv(){let n=new In(-35,-9.1,70,9.1,14);return n.text("OFF",P.sw.cx-8.4,-8.1,1.1,Dt.print,{align:"center",weight:.13,tracking:.2}),n.text("ON",P.sw.cx+8,-8.1,1.1,Dt.print,{align:"center",weight:.13,tracking:.2}),n.stroke([[P.sw.cx-5.5,-7.6],[P.sw.cx+5.5,-7.6]],!1,Dt.soft,.08),n.stroke([[P.sw.cx+4.6,-7.1],[P.sw.cx+5.5,-7.6],[P.sw.cx+4.6,-8.1]],!1,Dt.soft,.08),n.text("EXT.",P.ext.cx,-8.3,1.05,Dt.print,{align:"center",weight:.13,tracking:.25}),n}function xp(n,t){let e=new oi("front",{no:6,name:"Front enclosure",pn:"PA1-06"}),i=e.main,s=me(P.W,P.H,P.R),r=gp(s,-40,63,-40,-56),a=gp(s,35,68,-35,68),o=[[-1.8,Ae.zPlate],[-1.8,-Ae.tongue],[-.9,-Ae.tongue],[-.9,0],[0,0],[0,Ae.zWallTop],...er(-Ae.fillet,Ae.zWallTop,Ae.fillet,0,90,7).slice(1)];i.add(rn(s,o,{skip:(Ft,Vt)=>(Ft===r||Ft===a)&&(Vt===0||Vt===4)}),"shell");let c=Yi(st(-40,0,0),st(0,1,0),st(0,0,1)),l=me(11.4,3.5,.7,P.wheel.cy,P.wheel.z),f=Ln(P.jack.cy,P.jack.z,P.jack.r,28),u=[l,f],d=u.map(Ft=>yn(Ft,.3));i.add(ze(Or(-56,0,63,Ae.zWallTop),d,0,-1,{frame:c}),"shell"),i.add(ze(Or(-56,-Ae.tongue,63,Ae.zPlate),u,1.8,1,{frame:c}),"shell");for(let Ft of u)i.add(rn(Ft,[[0,1.8],[0,.3],[.3,0]],{frame:c}),"shell");let m=Yi(st(0,68,0),st(1,0,0),st(0,0,1)),g=me(12.4,2.7,.6,P.sw.cx,P.sw.z),x=me(12,4.6,.9,P.ext.cx,P.ext.z),p=[g,x];i.add(ze(Or(-35,0,35,Ae.zWallTop),p.map(Ft=>yn(Ft,.3)),0,-1,{frame:m}),"shell"),i.add(ze(Or(-35,-Ae.tongue,35,Ae.zPlate),p,1.8,1,{frame:m}),"shell");for(let Ft of p)i.add(rn(Ft,[[0,1.8],[0,.3],[.3,0]],{frame:m}),"shell");let h=Fv(),y=h.texture(),b={uvRect:h.uvRect},v=[],E=Ae.zFace,T=me(P.pocket.w,P.pocket.h,P.pocket.r,P.pocket.cx,P.pocket.cy),_=me(P.win.w,P.win.h,P.win.r,P.win.cx,P.win.cy),w=Ln(P.led.cx,P.led.cy,1.1,20);{let[Ft,Vt]=hl(T,E,P.pocket.z,.3);v.push(Ft),i.add(Vt,"shell"),i.add(ze(T,[yn(_,.2),w],P.pocket.z,1,b),"shell",{map:y,matKey:"face"}),i.add(rn(_,[[.2,P.pocket.z],[0,P.pocket.z-.2],[0,Ae.zPlate]]),"shell"),i.add(rn(w,[[0,P.pocket.z],[0,Ae.zPlate]]),"shell")}let k=P.dpad,C=Ln(k.cx,k.cy,k.well,72),R=al(ol(25.9,9.3,1.6,.8),k.cx,k.cy);{let[Ft,Vt]=hl(C,E,k.zFloor,.35);v.push(Ft),i.add(Vt,"shell");let Me=yn(R,.25);i.add(ze(C,[Me],k.zFloor,1,b),"shell",{map:y,matKey:"face"}),i.add(rn(R,[[.25,k.zFloor],[0,k.zFloor-.25],[0,Ae.zPlate]]),"shell")}let L=P.btnA,O=P.btnB,I=Math.atan2(L.cy-O.cy,L.cx-O.cx)*180/Math.PI,H=Math.hypot(L.cx-O.cx,L.cy-O.cy),Y=tr((L.cx+O.cx)/2,(L.cy+O.cy)/2,H+14.6,14.6,I),W=Ln(L.cx,L.cy,5.85,48),it=Ln(O.cx,O.cy,5.85,48);{let[Ft,Vt]=hl(Y,E,P.abFloor,.35);v.push(Ft),i.add(Vt,"shell"),i.add(ze(Y,[yn(W,.2),yn(it,.2)],P.abFloor,1,b),"shell",{map:y,matKey:"face"});for(let Me of[W,it])i.add(rn(Me,[[.2,P.abFloor],[0,P.abFloor-.2],[0,Ae.zPlate]]),"shell")}let X=[P.sel,P.start].map(Ft=>tr(Ft.cx,Ft.cy,P.pill.len+.8,P.pill.wid+.8,P.pill.ang));for(let Ft of X){let[Vt,Me]=hl(Ft,E,Ae.zPlate,.3);v.push(Vt),i.add(Me,"shell")}let j=kv.map(([Ft,Vt])=>Ln(Ft,Vt,P.spk.hole,12));for(let Ft of j)v.push(yn(Ft,.12)),i.add(rn(Ft,[[.12,E],[0,E-.12],[0,Ae.zPlate]]),"shell");i.add(ze(yn(s,-Ae.fillet),v,E,1,b),"shell",{map:y,matKey:"face"}),i.add(ze(yn(s,-Ae.wall),[_,w,R,W,it,...X,...j],Ae.zPlate,-1),"shell");for(let[Ft,Vt]of P.bosses){let Me=Dn([[0,Ae.zPlate],[.95,Ae.zPlate],[.95,P.pcb.z1],[2.8,P.pcb.z1],[2.8,Ae.zPlate]],28);Me.translate(Ft,Vt,0),i.add(Me,"shell")}let nt=(Ft,Vt,Me,Se)=>$t(Math.abs(Me-Ft)||1,Math.abs(Se-Vt)||1,8.1,Ae.zPlate,(Ft+Me)/2,(Vt+Se)/2);i.add(nt(-33.4,61.6,-27,61.6),"shell"),i.add(nt(27,61.6,33.4,61.6),"shell"),i.add(nt(-33.4,2.6,-33.4,10),"shell"),i.add(nt(33.4,2.6,33.4,10),"shell");{let Ft=P.spk,Vt=Dn([[0,7.4],[3.2,7.4],[3.2,8.2],[8.6,9.6],[9.5,9.6],[9.5,7],[9.9,7],[9.9,Ae.zPlate]],40);Vt.translate(Ft.cx,Ft.cy,0),i.add(Vt,"metal")}let Et=Ov(),Kt=Yi(st(-40.03,0,0),st(0,0,1),st(0,1,0));i.decal(ze(Or(0,-56,Ae.zWallTop,63),[],0,1,{frame:Kt,uvRect:Et.uvRect}),Et.texture());let $=Bv(),mt=Yi(st(0,68.03,0),st(1,0,0),st(0,0,-1));i.decal(ze(Or(-35,-Ae.zWallTop,35,0),[],0,1,{frame:mt,uvRect:$.uvRect}),$.texture());let At=i.node("lens"),Pt=P.lens;At.add(Fe(me(Pt.w,Pt.h,Pt.r,Pt.cx,Pt.cy),[],P.pocket.z,P.pocket.z+Pt.t,{chamferTop:.35}),"glass");let vt=Uv();At.decal(ze(me(Pt.w-.7,Pt.h-.7,Pt.r-.35,Pt.cx,Pt.cy),[],P.pocket.z+Pt.t+.02,1,{uvRect:vt.uvRect}),vt.texture(),{kind:"film",order:5});let re=i.node("led");re.add(Dn([[0,10],[1,10],[1,10.9],...er(0,10.9,1,0,90,5).slice(1)],20),"glass"),re.at(P.led.cx,P.led.cy,0);let Xe=P.act,Qt=new as(Xe.w,Xe.h);Qt.translate(Xe.cx,Xe.cy,7.65),e.screenGeo=Qt;let ye=i.node("dpad");ye.add(Fe(ol(25,8.4,1.3,.6),[],11,15.4,{chamferTop:.75}),"button"),ye.add(Fe(ol(27.4,11,1.8,1.1),[],9.6,10.6,{chamferTop:.2}),"button"),ye.add(za(1.5,8.8,9.6,20),"button");{let Vt=(Se,Ve)=>{let qn=-Ve,Oe=Se;return[st(Se*10.5,Ve*10.5,15.42),st(Se*9+qn*1.35,Ve*9+Oe*1.35,15.42),st(Se*9-qn*1.35,Ve*9-Oe*1.35,15.42)]};for(let[Se,Ve]of[[1,0],[-1,0],[0,1],[0,-1]])ye.line(Vt(Se,Ve),!0,.6);let Me=[];for(let Se=0;Se<=40;Se++){let Ve=Se/40*Math.PI*2;Me.push(st(Math.cos(Ve)*2.6,Math.sin(Ve)*2.6,15.42))}ye.line(Me,!1,.55)}ye.at(k.cx,k.cy,0);let Le=(Ft,Vt)=>{let Me=i.node(Ft);return Me.add(Dn([[0,9.6],[6.5,9.6],[6.5,10.6],[Vt.r,10.6],[Vt.r,13.5],...er(Vt.r-.55,13.5,.55,0,70,4).slice(1),[3.4,14.6],[1.6,14.95],[0,15.05]],44),"button"),Me.at(Vt.cx,Vt.cy,0),Me};Le("btnA",L),Le("btnB",O);for(let[Ft,Vt]of[["btnSel",P.sel],["btnStart",P.start]]){let Me=i.node(Ft);Me.add(Fe(tr(0,0,P.pill.len,P.pill.wid,P.pill.ang),[],10.3,13.6,{chamferTop:.9}),"rubber"),Me.add(Fe(tr(0,0,P.pill.len+2.4,P.pill.wid+2.2,P.pill.ang),[],9.6,10.3),"rubber"),Me.at(Vt.cx,Vt.cy,0)}let le=i.node("membrane"),fn=me(65.2,36.5,5,1.6,-34.25);le.add(Fe(fn,[],P.pcb.z1,2.85,{chamferTop:.3}),"rubber");let Ge=(Ft,Vt,Me,Se,Ve)=>{let On=Dn([[Me,2.85],[Se+.5,Ve-.8],[Se,Ve],[0,Ve]],28);return On.translate(Ft,Vt,0),On};for(let[Ft,Vt]of[[8.6,0],[-8.6,0],[0,8.6],[0,-8.6]])le.add(Ge(k.cx+Ft,k.cy+Vt,2.8,1.7,9.55),"rubber");le.add(Ge(k.cx,k.cy,2.2,1.2,8.75),"rubber"),le.add(Ge(L.cx,L.cy,5,3,9.55),"rubber"),le.add(Ge(O.cx,O.cy,5,3,9.55),"rubber"),le.add(Ge(P.sel.cx,P.sel.cy,2.6,1.5,9.55),"rubber"),le.add(Ge(P.start.cx,P.start.cy,2.6,1.5,9.55),"rubber"),e.anchor("balloon",-26,64,Ae.zFace),e.anchor("screen",0,44,9),e.anchor("dpad",-6,6,15.4,"dpad"),e.anchor("btnA",2,3,15,"btnA"),e.anchor("btnB",-2,3,15,"btnB"),e.anchor("sel",0,0,13.6,"btnSel"),e.anchor("start",0,0,13.6,"btnStart"),e.anchor("speaker",P.spk.cx+4,P.spk.cy-3,Ae.zFace),e.anchor("lens",-30,58,Ae.zFace+.5),e.anchor("wheelSlot",-40,P.wheel.cy,P.wheel.z),e.anchor("jack",-40,P.jack.cy,P.jack.z),e.anchor("switch",P.sw.cx,68,P.sw.z),e.anchor("ext",P.ext.cx,68,P.ext.z),e.anchor("tongue",40,-20,-1.4),e.anchor("led",P.led.cx,P.led.cy,12.6);for(let Ft=0;Ft<P.bosses.length;Ft++)e.anchor("boss"+Ft,P.bosses[Ft][0],P.bosses[Ft][1],P.pcb.z1);return e.anchor("lcdSeat",0,31.2,8.1),e.anchor("center",0,0,6),e}var Ie=P.rear,yp=(n,t,e,i)=>[Yt(e,t),Yt(e,i),Yt(n,i),Yt(n,t)];function zv(){let n=new In(-40,-68,80,136,9),t=Dt.soft,e=-14,i=-40;n.circle(e,i,3.4,t,.12),n.circle(e,i,2.6,Dt.faint,.08);for(let a=0;a<12;a++){let o=a/12*Math.PI*2;n.line(e+Math.cos(o)*2.6,i+Math.sin(o)*2.6,e+Math.cos(o)*3.4,i+Math.sin(o)*3.4,Dt.faint,.08)}n.stroke([[e,i-1.8],[e,i+1.8],[e-.6,i+1.1],[e+.6,i+1.1],[e,i+1.8]],!1,t,.12),n.text("98",e,i-.45,.85,t,{align:"center",weight:.1});let s=12,r=-40;n.stroke([[s-2.6,r-1.5],[s+2.6,r-1.5],[s,r+2.9]],!0,t,.12),n.text("9",s,r-.9,1.4,t,{align:"center",weight:.13}),n.text(">ABS<",s,r-3.6,1,t,{align:"center",weight:.11}),n.text("PA1-03  REAR HSG",0,-48.5,1.2,t,{align:"center",tracking:.3,weight:.13}),n.text("CAV. 2",0,-51,1,Dt.faint,{align:"center",tracking:.3,weight:.11}),n.text("MADE IN JAPAN",0,-58,.95,Dt.faint,{align:"center",tracking:.35,weight:.1});for(let[a,o]of[[-20,-62],[20,-62],[-20,-32],[20,-32],[0,-36],[-31,-10],[31,-10],[-31,-24],[31,-24],[0,-62]])n.circle(a,o,1.5,Dt.faint,.08),n.circle(a,o,1.2,Dt.ghost,.06);return n.circle(0,-27,.6,Dt.faint,.1),n.stroke([[0,-64.6],[0,-60.6]],!1,Dt.faint,.1),n.stroke([[-.8,-61.6],[0,-60.6],[.8,-61.6]],!1,Dt.faint,.1),n}function Hv(){let n=new In(-40,-68,80,136,10),t=-24,e=-64,i=48,s=26;n.fillRect(t,e,i,s,"rgba(160,200,245,0.08)"),n.rect(t,e,i,s,Dt.print,.14),n.rect(t+.8,e+.8,i-1.6,s-1.6,Dt.faint,.08),n.text("POCKET ARCADE",t+2.2,e+s-4.2,2,Dt.white,{tracking:.6,weight:.24}),n.text("MODEL No. PA-1",t+2.2,e+s-7.4,1.25,Dt.print,{tracking:.35,weight:.14}),n.text("4.5V \u2393  3 \xD7 AA (LR6)  0.6W",t+2.2,e+s-10,1.15,Dt.print,{tracking:.25,weight:.13}),n.text("SERIAL No.",t+2.2,e+8,1,Dt.soft,{tracking:.3,weight:.11}),n.text("PA1 - 0042713",t+2.2,e+5.6,1.6,Dt.white,{tracking:.5,weight:.18});let r=t+25,a=[2,1,1,3,1,2,2,1,3,1,1,2,1,1,2,3,1,2,1,1,3,2,1,2,1,1,2,1,3,1,1,2];for(let o=0;o<a.length;o++){let c=a[o]*.22;o%2===0&&n.fillRect(r,e+3.2,c,6.2,"rgba(232,242,255,0.8)"),r+=c+.18}return n.text("MADE IN JAPAN  \xA9 1998",t+2.2,e+2,.9,Dt.soft,{tracking:.25,weight:.1}),n.text("\u25B2 OPEN",0,4.4,1.3,Dt.soft,{align:"center",tracking:.4,weight:.14}),n}function vp(n){let t=new oi("rear",{no:3,name:"Rear enclosure",pn:"PA1-03"}),e=t.main,i=me(P.W,P.H,P.R),s=i.length,r=[...er(-Ie.fillet,Ie.zBack+Ie.fillet,Ie.fillet,270,360,6),[0,0],[-.9,0],[-.9,-Ie.rabbet],[-1.8,-Ie.rabbet],[-1.8,Ie.zPlate]],a=6,o=r.length-2;e.add(rn(i,r,{skip:(C,R)=>C===s-1&&(R===a||R===o)}),"shell");let c=Yi(st(0,-68,0),st(-1,0,0),st(0,0,1)),l=me(51,7.6,.8,0,-5.5);e.add(ze(yp(-28,Ie.zBack+Ie.fillet,28,0),[yn(l,.3)],0,-1,{frame:c}),"shell"),e.add(ze(yp(-28,Ie.zPlate,28,-Ie.rabbet),[l],1.8,1,{frame:c}),"shell"),e.add(rn(l,[[0,1.8],[0,.3],[.3,0]],{frame:c}),"shell");let f=me(P.bay.w,P.bay.h,P.bay.r,P.bay.cx,P.bay.cy),u=P.bosses.map(([C,R])=>Ln(C,R,2.4,28)),d=Hv();e.add(ze(yn(i,-Ie.fillet),[f,...u],Ie.zBack,-1,{uvRect:[40,-68,-80,136]}),"shell",{map:d.texture(),matKey:"back"});let m=zv();e.add(ze(yn(i,-Ie.wall),[f,...u],Ie.zPlate,1,{uvRect:m.uvRect}),"shell",{map:m.texture(),matKey:"inner"});let g=P.bay;e.add(rn(f,[...er(-g.wall,g.zOut+g.wall,g.wall,270,360,5),[0,Ie.zBack]]),"shell"),e.add(rn(f,[[0,Ie.zPlate],[0,g.zRim],[-g.wall,g.zRim],[-g.wall,g.zOut]]),"shell");let x=me(g.w-g.wall*2,g.h-g.wall*2,g.r-g.wall,g.cx,g.cy);e.add(Fe(x,[me(g.w-7,g.h-7,2,g.cx,g.cy)],-19.4,-18.6),"shell");let p=Yi(st(-29.4,0,0),st(0,1,0),st(0,0,1)),h=P.bat.z;for(let C of P.bat.ys){let R=[];for(let L=0;L<=18;L++){let O=L/18*Math.PI;R.push(Yt(C+Math.cos(O)*8.8,h+Math.sin(O)*8.8))}for(let L=18;L>=0;L--){let O=L/18*Math.PI;R.push(Yt(C+Math.cos(O)*7.6,h+Math.sin(O)*7.6))}e.add(Fe(cs(R),[],0,58.8,{frame:p}),"shell",{edges:{minAngle:3}})}for(let C=0;C<2;C++){let R=P.bat.ys[C],L=P.bat.ys[C+1],O=(R+L)/2,I=Math.sqrt(8.8*8.8-((L-R)/2)**2);e.line([st(-29.4,O,h+I),st(29.4,O,h+I)],!1,.8)}let y=e.node("contacts"),b=[1,-1,1];P.bat.ys.forEach((C,R)=>{let L=-b[R],O=ll(3,0,4,4.5,26).map(H=>st(L*(29.3-H.z),C+H.y,h+H.x));y.add(cl(O,.32,5,140),"metal",{edges:{minAngle:6}}),y.add($t(.5,8,-16.5,-7,L*29,C),"metal"),y.add($t(.5,7,-15.2,-8.3,-L*29,C),"metal");let I=Dn([[0,.9],[1,.6],[1.6,0]],16);I.rotateY(-L*Math.PI/2*-1),I.translate(-L*28.75,C,h),y.add(I,"metal")}),y.add($t(.4,P.bat.ys[1]-P.bat.ys[0]+4,-16.3,-14.5,-29.15,(P.bat.ys[0]+P.bat.ys[1])/2),"metal"),y.add($t(.4,P.bat.ys[2]-P.bat.ys[1]+4,-16.3,-14.5,29.15,(P.bat.ys[1]+P.bat.ys[2])/2),"metal");let v=e.node("harness"),E=[st(29.2,14.5,-9.6),st(31.6,11.6,-8.6),st(33.6,10.6,-6),st(34,10.8,-2),st(33.9,11.4,1.6),st(33.8,12.4,3.2)],T=[st(-29.2,54.6,-9.6),st(-30.6,58.6,-4.2),st(-24,59.8,-3.3),st(0,59.8,-3.2),st(26,59.8,-3.3),st(33.2,57.6,-5.4),st(34.2,44,-6.2),st(34.3,26,-6),st(34.8,13,-3.6),st(34.8,11.2,.6),st(34.6,12.4,3.2)];v.add(cl(E,.6,6,60),"wire",{edges:{minAngle:8}}),v.add(cl(T,.6,6,120),"wire",{edges:{minAngle:8}});let _=v.node("plug");_.add($t(5.6,3.6,2.2,5.6,0,0,{chamfer:.25}),"chip"),_.add($t(1.6,.8,5.6,5.9,0,.9),"chip"),_.at(34.2,14,0);let w=(C,R,L,O,I=-5,H=1)=>{let Y=Math.abs(L-C)||H,W=Math.abs(O-R)||H;return $t(Y,W,Ie.zPlate,I,(C+L)/2,(R+O)/2,{chamferTop:.15})};e.add(w(-36.6,-14,36.6,-14),"shell"),e.add(w(-36.6,2.2,-31.6,2.2),"shell"),e.add(w(31.6,2.2,36.6,2.2),"shell"),e.add(w(-24,2.2,24,2.2,-6.2),"shell");for(let C of[-13,0,13])e.add(w(C,-21,C,7.6,-5.6),"shell");for(let C of[-26,26])e.add(w(C,-21,C,-15),"shell");let k=Yi(st(0,-66.2,0),st(0,0,1),st(1,0,0));for(let C of[1,-1]){let R=[[Ie.zPlate,25.4],[Ie.zPlate,26.6],[-1.1,26.6],[-1.1,24],[-1.9,24],[-1.9,25.4]].map(([L,O])=>Yt(L,O*C));e.add(Fe(cs(R),[],0,38.2,{frame:k}),"shell")}e.add($t(10,1,Ie.zPlate,-7.6,0,-66.2+3.2,{chamferTop:.2}),"shell"),e.add($t(1.4,1.6,-7.6,-6.6,0,-66.2+3.2),"shell");for(let[C,R]of P.bosses){let L=Dn([[3.4,Ie.zPlate],[3.4,P.pcb.z0],[1.1,P.pcb.z0],[1.1,-9],[2.4,-9],[2.4,Ie.zBack]],28);L.translate(C,R,0),e.add(L,"shell");let O=Math.sign(C);for(let[I,H]of[[-O,0],[0,R>0?-1:1]]){let it=[Yt(0,Ie.zPlate),Yt(3.4,Ie.zPlate),Yt(0,-2.5)],X=I?st(I,0,0):st(0,H,0),j=st(0,0,1),nt=new N().crossVectors(X,j),Et=st(C+I*3.3,R+H*3.3,0).addScaledVector(nt,-.9/2);e.add(Fe(cs(it),[],0,.9,{frame:Yi(Et,X,j)}),"shell")}}for(let[C,R]of P.pins){let L=Dn([[1.6,Ie.zPlate],[1.6,-Ie.rabbet],[.75,-Ie.rabbet],[.75,.9],[.45,1.3],[0,1.3]],20);L.translate(C,R,0),e.add(L,"shell")}for(let[C,R]of[[-27,-60],[27,-60],[-33,0],[33,0]]){let L=Dn([[0,-12.9],[1.7,-12.9],[2.2,-12.4],[2.2,Ie.zBack]],20);L.translate(C,R,0),e.add(L,"rubber")}t.anchor("balloon",-24,66,0),t.anchor("bay",0,34.5,-3),t.anchor("cradle",-18,P.bat.ys[2],-3.2),t.anchor("rails",26,-45,-1.1),t.anchor("boss",P.bosses[3][0],P.bosses[3][1],P.pcb.z0),t.anchor("ribs",0,-14,-5),t.anchor("pins",P.pins[0][0],P.pins[0][1],1.3),t.anchor("slot",0,-68,-5.5),t.anchor("harness",0,59.8,-3.2),t.anchor("plug",0,0,5.6,"plug"),t.anchor("spring",-29.3+2,P.bat.ys[0],P.bat.z+3,"contacts"),t.anchor("wheelDate",-14,-40,Ie.zPlate),t.anchor("center",0,0,-6);for(let C=0;C<P.bosses.length;C++)t.anchor("bossTop"+C,P.bosses[C][0],P.bosses[C][1],P.pcb.z0),t.anchor("bossBack"+C,P.bosses[C][0],P.bosses[C][1],Ie.zBack);return P.bat.ys.forEach((C,R)=>t.anchor("cell"+R,-12+R*12,C,P.bat.z-7.6)),t.anchor("coverHook",0,P.bay.cy+P.bay.h/2-2,P.bay.zOut),t.anchor("coverLatch",0,P.bay.cy-P.bay.h/2+2,P.bay.zOut),t}var Cs=P.pcb.z0,rt=P.pcb.z1;function _p(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Gv(){let n=[],t=(i,s,r,a,o,c)=>{for(let l=0;l<=c;l++){let f=(a+(o-a)*l/c)*Math.PI/180;n.push(Yt(i+Math.cos(f)*r,s+Math.sin(f)*r))}};n.push(Yt(-28.5,-65.2)),n.push(Yt(-6,-65.2),Yt(-6,-62.6),Yt(6,-62.6),Yt(6,-65.2)),t(28.5,-56.2,9,270,360,14),n.push(Yt(37.5,-22),Yt(35.2,-19.7),Yt(35.2,-9.3),Yt(37.5,-7)),n.push(Yt(37.5,8.5),Yt(35.3,8.5),Yt(35.3,15),Yt(37.5,15)),t(34.6,62.6,3.2,-24.9,-234.3,22),t(-34.6,62.6,3.2,54.3,-155.1,22),n.push(Yt(-37.5,34),Yt(-35.6,32.1),Yt(-35.6,25.9),Yt(-37.5,24)),t(-28.5,-56.2,9,180,270,14);let e=[];for(let i of n){let s=e[e.length-1];(!s||s.distanceTo(i)>1e-4)&&e.push(i)}return e[0].distanceTo(e[e.length-1])<1e-4&&e.pop(),e}var jn={mount:[[-34.8,-4],[34.8,-4],[-34,-38],[34,-38]],tool:[[-30,-60],[30,57]],speaker:{cx:22,cy:-51,r:10.2}},It={x:-6,y:33,w:14,h:14},Is={x:19,y:44,w:8.4,h:18},Ls={x:19,y:20,w:8.4,h:18},Nn={x:1,y:-57.5,w:5,h:4},Ni={x:-26,y:22.5,w:2.9,h:1.6},Jn={x:-26,y:14,w:6,h:6},Kn={x:-26.5,y:29,w:4.3,h:2.6},on={x:-17,y:-8,w:11.4,h:4.6},tn={x:0,y:-6.5,w:24,h:4.6},vn={x:34.2,y:18.5,w:6,h:4.6},Je={x:19.5,y:63.4,w:11,h:4.4},Qn={x:-34.4,y:-52,w:5.6,h:12},_n={x:-21,y:63.2,w:10,h:4},ki={x:P.wheel.cx,y:P.wheel.cy,w:7,h:7},Ha=[{id:"C1",x:30.5,y:-8.5,r:2.5,h:5.4,v:"100\xB5"},{id:"C2",x:-17,y:-58.2,r:3.15,h:5.4,v:"220\xB5"},{id:"C3",x:9,y:-60,r:2.5,h:5,v:"47\xB5"},{id:"C6",x:33.6,y:2.2,r:2,h:4.6,v:"22\xB5"}],Ps={y:-13,x0:-23.25,n:32,pitch:1.5},Ds={dpad:[[8.6,0],[-8.6,0],[0,8.6],[0,-8.6]].map(([n,t])=>[P.dpad.cx+n,P.dpad.cy+t]),ab:[[P.btnA.cx,P.btnA.cy],[P.btnB.cx,P.btnB.cy]],ss:[[P.sel.cx,P.sel.cy],[P.start.cx,P.start.cy]]};function Vv(){let n=_p(42),t=[],e=1,i=7,s=(r,a,o,c)=>t.push({x:r,y:a,rot:o,kind:c,id:c==="R"?"R"+e++:"C"+i++,w:c==="R"?2:1.6,h:c==="R"?1.25:.8});for(let[r,a,o]of[[-14.4,38],[-14.4,28],[2.2,41.6],[-1.5,24.2],[-10,24.2],[2.4,26],[-14.6,33],[-6,42]])s(r,a,o||0,"C");s(-6,41.8,0,"C");for(let[r,a]of[[-16.8,42],[-16.8,40],[-16.8,26],[-16.8,24]])s(r,a,90,"R");for(let[r,a]of[[25.6,52],[25.6,36],[25.6,28],[25.6,12],[12.4,54],[12.4,10]])s(r,a,90,"C");for(let[r,a]of[[27.8,44],[27.8,20]])s(r,a,90,"R");for(let[r,a]of[[-30.6,18],[-30.6,22.5],[-21.6,18],[-21.6,26.5],[-30.4,29],[-21.8,13]])s(r,a,90,n()>.5?"R":"C");for(let[r,a]of[[-14,-2.8],[-10.5,-2.8],[10.5,-2.8],[14,-2.8],[-24.6,-8],[-9.4,-8],[-17,-4.4],[-17,-11.6]])s(r,a,0,n()>.4?"R":"C");for(let[r,a]of[[-4.6,-56],[-4.6,-59],[6.2,-55],[4.2,-62.2],[-2,-62.2]])s(r,a,90,n()>.5?"R":"C");for(let[r,a]of[[-6.5,-26],[-6.5,-29],[-6.5,-32],[-6.5,-35],[3.4,-20],[6.6,-20],[-12,-56],[17.8,-40]])s(r,a,90,"R");for(let[r,a]of[[28.4,-2],[24.8,-2],[-30,4.4],[-25.6,4.4],[-33.6,46],[-33.6,49],[-30,56.4],[5,56.6],[8.6,56.6],[30,31]])s(r,a,0,n()>.5?"R":"C");return t}var Wv=(n,t)=>n>-32&&n<35&&t>-53.5&&t<-15,Cu=Vv().filter(n=>!Wv(n.x,n.y)&&!(n.x===-12&&n.y===-56));function ul(n,t,e,i,s="h"){let r=e-n,a=i-t;if(s==="h"){if(Math.abs(r)>=Math.abs(a)){let l=(Math.abs(r)-Math.abs(a))/2*Math.sign(r);return[[n,t],[n+l,t],[e-l,i],[e,i]]}let c=(Math.abs(a)-Math.abs(r))/2*Math.sign(a);return[[n,t],[n,t+c],[e,i-c],[e,i]]}if(Math.abs(a)>=Math.abs(r)){let c=(Math.abs(a)-Math.abs(r))*Math.sign(a);return[[n,t],[n,t+c],[e,i]]}let o=(Math.abs(r)-Math.abs(a))*Math.sign(r);return[[n,t],[n+o,t],[e,i]]}function Xv(n){let t=new In(-37.6,-65.4,75.2,130.8,14),e=t.ctx,i=_p(7),s=Dt.copper,r=Dt.copperHi,a=Dt.pad,o=Dt.white,c=(x,p,h=.36)=>{t.ring(x,p,h*.48,h,Dt.copperHi),t.disc(x,p,h*.45,"rgba(1,10,26,0.7)")},l=(x,p=.16,h=s)=>t.stroke(x,!1,h,p);e.save(),t.path(n,!0),e.clip(),t.fillRect(-38,-66,76,132,"rgba(110,160,220,0.07)");let f=[[-37,-64],[-31.5,-64],[-31.5,-44],[-37,-44]];t.hatch([[-37.5,-44],[-37.5,-64],[-27,-65],[-12,-65],[-12,-62],[-30,-62]],.9,45,"rgba(150,196,240,0.16)",.1),t.hatch([[-12,-62],[-12,-65],[-6.2,-65],[-6.2,-62.8]],.9,-45,"rgba(150,196,240,0.16)",.1),t.hatch([[24,54],[31,54],[31,34],[24,34]],.9,45,"rgba(150,196,240,0.12)",.1),t.hatch([[-37.4,60],[-31,60],[-31,36],[-37.4,36]],.9,-45,"rgba(150,196,240,0.13)",.1),l([[34.2,16.2],[34.2,11.5],[30.5,7.8],[-22,7.8],[-26,11]],.9,r),l([[-22.6,22.5],[-17,22.5],[-14.2,25.3],[-14.2,36.5]],.6,s),l([[-26,30.4],[-26,44],[-20,50],[8,50],[12,54],[15.8,54]],.6,s),l([[-26,17],[-26,8.5]],.8,r),l([[30.5,7.8],[30.5,-2],[31,-5.9]],.7,s),l([[-22,7.8],[-26,3.8],[-33,3.8],[-35.5,1.3],[-35.5,-40]],.7,s),l([[-35.5,-40],[-35.5,-46]],.7,s);let u=[];for(let x=0;x<4;x++)for(let p=0;p<20;p++){let h=-6.175+p*.65,y,b,v,E;x===0?(y=It.x-It.w/2-1,b=It.y+h,v=1.6,E=.36):x===1?(y=It.x+h,b=It.y-It.h/2-1,v=.36,E=1.6):x===2?(y=It.x+It.w/2+1,b=It.y-h,v=1.6,E=.36):(y=It.x-h,b=It.y+It.h/2+1,v=.36,E=1.6),u.push({s:x,i:p,x:y,y:b}),t.fillRect(y-v/2,b-E/2,v,E,a)}for(let x of u.filter(p=>p.s===2)){let p=x.i,h=p<10?Is:Ls,y=p<10?p:p-10,b=h.y+(y-4.5)*1.27*1.25,v=x.x+.8,E=ul(v,x.y,h.x-h.w/2-1.5,b);l(E,.15)}for(let x of u.filter(p=>p.s===1)){let p=x.i,h=tn.x-7.25+p*.76;l([[x.x,x.y-.8],[x.x,21.5-Math.abs(p-9.5)*.25],...ul(x.x,21.5-Math.abs(p-9.5)*.25,h,6,"v").slice(1),[h,-4.2]],.14)}for(let x of u.filter(p=>p.s===0)){let p=-19.6-x.i%3*1.1,h=x.y+(x.i%2?.4:-.4);l([[x.x-.8,x.y],[p+.4,x.y],[p,h]],.13),c(p,h,.3)}for(let x of u.filter(p=>p.s===3)){let p=x.i,h=p<10?_n.x-4+p*.8:Je.x-4.5+(p-10)*1,y=p<10?_n.y-2.6:Je.y-2.8,b=ul(x.x,x.y+.8,h,y,"v");l(b,.14)}for(let x of[Is,Ls])for(let p=-1;p<=1;p+=2)for(let h=0;h<14;h++){let y=x.y-8.255+h*1.27,b=x.x+p*(x.w/2+1);if(t.fillRect(b-.8,y-.3,1.6,.6,a),p===1){let v=b+2.6+h%2*1.1;l([[b+.8,y],[v,y]],.15),c(v,y,.3)}}for(let x=0;x<9;x++)l([[15.8+x*.36-1.4,29.4],[15.8+x*.36-1.4,34.6]],.13);for(let x=0;x<Ps.n;x++){let p=Ps.x0+x*Ps.pitch;c(p,Ps.y,.34);let h,y;x<10?(h=-23+x*.8,y=2):x<22?(h=12.4+(x-10)*.55,y=10.4):(h=24+(x-22)*.6,y=6.2);let b=ul(p,Ps.y+.36,h,y,"v");l(b,.13)}let d=(x,p,h,y,b)=>{e.save(),e.translate(t.X(x),t.Y(p)),e.rotate(-b*Math.PI/180);let v=t.s;e.strokeStyle=a,e.lineWidth=.22*v,e.strokeRect(-h/2*v,-y/2*v,h*v,y*v),e.beginPath();let E=Math.max(3,Math.round(h/.7));for(let T=0;T<E;T++){let _=(-h/2+.45+T*(h-.9)/(E-1))*v,w=T%2===0;e.moveTo(_,(w?-y/2:y/2)*v),e.lineTo(_,(w?y/2-.5:-y/2+.5)*v)}e.stroke(),e.restore()};Ds.dpad.forEach(([x,p],h)=>{d(x,p,5.6,5.6,h<2?90:0);let y=x+(h===1?4:-4.1),b=p+(h===2?2.6:-3.6);l([[x,p],[y,b]],.16),c(y,b,.32)});let m=(x,p,h)=>{t.circle(x,p,h,a,.22);for(let y=0;y<4;y++)t.arc(x,p,h-.7-y*.8,y*40,y*40+300,a,.2);t.line(x-h,p,x+h,p,"rgba(1,10,26,0.6)",.25)};Ds.ab.forEach(([x,p])=>{m(x,p,4.4),l([[x-3.1,p-3.1],[x-5.2,p-5.2],[x-9.8,p-5.2]],.16)}),Ds.ss.forEach(([x,p])=>{d(x,p,8.2,3.2,P.pill.ang),l([[x,p-1.6],[x,p-5.6]],.16),c(x,p-5.8,.3)}),l([[-6.5,-24],[-6.5,-37],[-9,-39.5],[-9,-42]],.16),l([[3.5,-57],[8.5,-57],[11.6,-54],[11.6,-48.5]],.3,s),l([[3.5,-58],[9.2,-58],[12.8,-54.4],[12.8,-49.6]],.3,s),l([[-1.5,-57],[-7.4,-57],[-11.6,-52.8],[-29.6,-52.8],[-31.6,-50.8]],.24,s),l([[-1.5,-58],[-7.8,-58],[-11.6,-54.2],[-29,-54.2],[-31.6,-51.6]],.24,s);for(let[x,p,h]of[[11.6,-47.6,"SP+"],[12.8,-49.6+0,""]])t.disc(x,p,.85,a),h&&t.text(h,x-3.6,p+.9,.9,o,{weight:.1});l([[-30.8,-1],[-27,-1],[-23,3],[-6,3],[-3,6],[-3,18]],.16),l([[-30.8,-7],[-26,-7],[-24.4,-5.4]],.16);for(let x=0;x<6;x++)t.fillRect(Je.x-4.5+x*1.8-.35,Je.y-3.4,.7,1.4,a);for(let x=0;x<3;x++)t.fillRect(_n.x-3+x*3-.5,_n.y-3,1,1.6,a);for(let x=0;x<20;x++)t.fillRect(tn.x-7.25+x*.76-.18,tn.y+1.6,.36,1.4,a);t.fillRect(tn.x-12.4,tn.y-1.2,1.6,2.4,a),t.fillRect(tn.x+10.8,tn.y-1.2,1.6,2.4,a);for(let x=0;x<70;x++){let p=-36+i()*72,h=-63+i()*126;Math.hypot(p-22,h+51)<11.5||p>It.x-9&&p<It.x+9&&h>It.y-9&&h<It.y+9||h<-15&&h>-46&&Math.abs(p)<34||c(p,h,.3)}for(let x of Cu){e.save(),e.translate(t.X(x.x),t.Y(x.y)),e.rotate(-x.rot*Math.PI/180),e.fillStyle=a;let p=t.s,h=x.w,y=x.h;e.fillRect((-h/2-.25)*p,-y/2*p,h*.38*p,y*p),e.fillRect((h/2-h*.38+.25)*p,-y/2*p,h*.38*p,y*p),e.restore()}for(let[x,p]of jn.mount)t.ring(x,p,1.3,2.6,Dt.copperHi),t.circle(x,p,3.4,Dt.faint,.1);for(let[x,p]of jn.tool)t.circle(x,p,1.4,Dt.faint,.1);t.circle(jn.speaker.cx,jn.speaker.cy,jn.speaker.r+.6,Dt.soft,.12),e.restore();let g=(x,p,h,y,b=1.15,v=0)=>{t.rect(x.x-x.w/2-.5,x.y-x.h/2-.5,x.w+1,x.h+1,Dt.print,.13),p&&t.text(p,h,y,b,o,{weight:.13,rot:v})};g(It,"U1",It.x-9.4,It.y+9.4,1.3),t.disc(It.x-It.w/2-1.4,It.y+It.h/2+1.4,.4,o),g(Is,"U2",Is.x-1,Is.y+10.4),g(Ls,"U3",Ls.x-1,Ls.y-11.8),g(Nn,"U4",Nn.x-1.2,Nn.y+3,1),g(Ni,"U5",Ni.x+2.2,Ni.y-.5,1),g(Jn,"L1",Jn.x+3.8,Jn.y-.6,1.1),g(Kn,"D1",Kn.x+3,Kn.y-.6,1),g(on,"X1",on.x-1.2,on.y+3.2,1.1),g(tn,"J1  LCD",tn.x-4.2,tn.y-4,1.05),g(vn,"J2",vn.x-1.1,vn.y+3.1,1),t.text("BAT",vn.x-8.6,vn.y-.5,.9,o,{weight:.1}),g(Je,"J3  EXT",Je.x-5.4,Je.y-4.1,1),g(Qn,"J4",Qn.x+3.4,Qn.y+4.6,1),t.text("PHONES",Qn.x+3.4,Qn.y+2.4,.8,o,{weight:.09}),g(_n,"SW1",_n.x-9,_n.y-.4,1),g(ki,"VR1",ki.x+4.6,ki.y+4.2,1);for(let x of Ha)t.circle(x.x,x.y,x.r+.45,Dt.print,.13),t.text("+",x.x-x.r-1.4,x.y+x.r-.2,.9,o,{weight:.12}),t.text(x.id,x.x+x.r+.7,x.y-.5,1,o,{weight:.11});for(let x of Cu){if(i()>.6)continue;let p=x.rot?[1.6,-.4]:[-1,1.1];t.text(x.id,x.x+p[0]-(x.rot?0:.6),x.y+p[1],.62,Dt.soft,{weight:.075})}Ds.dpad.forEach(([x,p],h)=>t.text(["RIGHT","LEFT","UP","DOWN"][h],x,p+(h===3?-4.4:3.6),.7,Dt.soft,{align:"center",weight:.08})),t.text("A",P.btnA.cx+5.2,P.btnA.cy+3.2,1.1,o,{weight:.12}),t.text("B",P.btnB.cx-6.4,P.btnB.cy+3.2,1.1,o,{weight:.12}),t.text("SEL",P.sel.cx-1.6,P.sel.cy-4.6,.8,Dt.soft,{weight:.09}),t.text("STA",P.start.cx-1.4,P.start.cy-4.6,.8,Dt.soft,{weight:.09}),t.text("CART BUS",Ps.x0+18,Ps.y-2,.85,Dt.soft,{weight:.09,tracking:.3}),t.text("PA-1 MAIN BOARD",-27.2,-64.2+0,1.35,o,{weight:.15,tracking:.35}),t.text("REV.C",-27.2,-62.1,1,o,{weight:.12,tracking:.3}),t.text("9807",26,-61.6,.9,Dt.soft,{weight:.1}),t.text("94V-0",25.6,-63.8,.9,Dt.soft,{weight:.1}),t.text("\xA9 1998 POCKET ARCADE",13.4,-39.6,.7,Dt.soft,{weight:.08,tracking:.2});for(let[x,p]of[[-35.4,56],[33.2,-60.6],[35.6,40]])t.disc(x,p,.5,Dt.pad),t.circle(x,p,1.1,Dt.faint,.09);for(let x=1;x<=6;x++){let[p,h]=[[-31,-18],[-3,-10.6],[9,-16],[27.6,-31.6],[-12.4,58.6],[30,25]][x-1];t.circle(p,h,.55,Dt.pad,.25),t.text("TP"+x,p+.9,h-.35,.65,Dt.soft,{weight:.075})}return t}function qv(){let n=new In(0,0,64,40,28),t="rgba(214,232,255,0.8)",e="rgba(200,222,250,0.5)";return n.text("PA-CPU1",7,34.8,1.5,t,{align:"center",weight:.15,tracking:.3}),n.text("8-BIT  SOC",7,32.4,1,e,{align:"center",weight:.1,tracking:.3}),n.text("9748 E",7,30.2,1,e,{align:"center",weight:.1,tracking:.3}),n.circle(2,38,.6,e,.12),n.text("\xA9 1998",7,27.6,.8,e,{align:"center",weight:.08}),n.text("PA-SR64K  70",21.6,25.4,1.05,t,{rot:90,weight:.11,tracking:.25}),n.text("9751",23.4,29,.9,e,{rot:90,weight:.09}),n.text("PA-VR64K  70",31.6,25.4,1.05,t,{rot:90,weight:.11,tracking:.25}),n.text("9751",33.4,29,.9,e,{rot:90,weight:.09}),n.text("8.000M",41.7,31.8,1.2,t,{align:"center",weight:.12,tracking:.2}),n.text("AMP2",38.5,25.6,.9,t,{align:"center",weight:.1}),n.circle(47,25,2.2,e,.1),n.text("100",47,24.6,1,t,{align:"center",weight:.1}),n}function bp(n){let t=new oi("pcb",{no:4,name:"Main circuit board",pn:"PA1-04"}),e=t.main,i=cs(Gv()),s=[...jn.mount.map(([h,y])=>Ln(h,y,1.3,20)),...jn.tool.map(([h,y])=>Ln(h,y,.8,14)),Ln(jn.speaker.cx,jn.speaker.cy,jn.speaker.r,64)],r=Xv(i);e.add(ze(i,s,rt,1,{uvRect:r.uvRect}),"pcb",{map:r.texture(),matKey:"top"}),e.add(ze(i,s,Cs,-1),"pcb"),e.add(rn(i,[[0,Cs],[0,rt]]),"pcb");for(let h of s)e.add(rn(h,[[0,rt],[0,Cs]]),"pcb");let o=qv().texture(),c=(h,y,b,v,E,T,_)=>e.decal(ze(me(b,v,.01,h,y),[],E+.01,1,{uvRect:[h-b/2-T,y-v/2-_,64,40]}),o),l=[],f=(h,y,b,v,E,T)=>{let _=new Ai(y-h,v-b,T-E);return _.translate((h+y)/2,(b+v)/2,(E+T)/2),_};e.add($t(It.w,It.h,rt+.15,rt+1.55,It.x,It.y,{chamfer:.35}),"chip"),c(It.x,It.y,It.w-1.2,It.h-1.2,rt+1.55,.6,26.6);for(let h=0;h<4;h++)for(let y=0;y<20;y++){let b=-6.175+y*.65,v=It.w/2,E=rt+.75,T=rt+.95;h===0&&(l.push(f(It.x-v-.75,It.x-v,It.y+b-.12,It.y+b+.12,E,T)),l.push(f(It.x-v-1.65,It.x-v-.75,It.y+b-.12,It.y+b+.12,rt,rt+.18))),h===1&&(l.push(f(It.x+b-.12,It.x+b+.12,It.y-v-.75,It.y-v,E,T)),l.push(f(It.x+b-.12,It.x+b+.12,It.y-v-1.65,It.y-v-.75,rt,rt+.18))),h===2&&(l.push(f(It.x+v,It.x+v+.75,It.y+b-.12,It.y+b+.12,E,T)),l.push(f(It.x+v+.75,It.x+v+1.65,It.y+b-.12,It.y+b+.12,rt,rt+.18))),h===3&&(l.push(f(It.x+b-.12,It.x+b+.12,It.y+v,It.y+v+.75,E,T)),l.push(f(It.x+b-.12,It.x+b+.12,It.y+v+.75,It.y+v+1.65,rt,rt+.18)))}for(let[h,y,b]of[[Is,16,22],[Ls,26,22]]){e.add($t(h.w,h.h,rt+.15,rt+2.3,h.x,h.y,{chamfer:.4}),"chip"),c(h.x,h.y,h.w-.8,h.h-1,rt+2.3,y-(h.x-h.w/2+.4)+(h.x-h.w/2+.4)-0-0+0,b);for(let v=-1;v<=1;v+=2)for(let E=0;E<14;E++){let T=h.y-8.255+E*1.27,_=h.x+v*h.w/2,w=h.x+v*(h.w/2+.8),k=h.x+v*(h.w/2+1.6);l.push(f(Math.min(_,w),Math.max(_,w),T-.21,T+.21,rt+1,rt+1.22)),l.push(f(Math.min(w,k),Math.max(w,k),T-.21,T+.21,rt,rt+.2))}}e.add($t(Nn.w,Nn.h,rt+.12,rt+1.6,Nn.x,Nn.y,{chamfer:.3}),"chip"),c(Nn.x,Nn.y,Nn.w-.6,Nn.h-.6,rt+1.6,36.3-(Nn.x-(Nn.w-.6)/2)+(Nn.x-(Nn.w-.6)/2),24.3);for(let h=0;h<4;h++)for(let y of[-1,1]){let b=Nn.x-1.905+h*1.27;l.push(f(b-.2,b+.2,Nn.y+y*2,Nn.y+y*3,rt,rt+.9))}e.add($t(Ni.w,Ni.h,rt+.1,rt+1.1,Ni.x,Ni.y,{chamfer:.2}),"chip");for(let h=0;h<3;h++)for(let y of[-1,1])l.push(f(Ni.x-.95+h*.95-.2,Ni.x-.95+h*.95+.2,Ni.y+y*.8,Ni.y+y*1.4,rt,rt+.5));e.add($t(Jn.w,Jn.h,rt,rt+2.9,Jn.x,Jn.y,{chamfer:.5,r:.6}),"chip"),e.add(za(2.2,rt+2.9,rt+3,32),"metal"),Au(e.items[e.items.length-1].geo,Jn.x,Jn.y,0),c(Jn.x,Jn.y,5.2,5.2,rt+3,44.4-(Jn.x-2.6)+(Jn.x-2.6),22.4),e.add($t(Kn.w,Kn.h,rt+.1,rt+2.1,Kn.x,Kn.y,{chamfer:.3}),"chip"),e.line([st(Kn.x+1.3,Kn.y-1.3,rt+2.12),st(Kn.x+1.3,Kn.y+1.3,rt+2.12)],!1,.7);for(let h of[-1,1])l.push(f(Kn.x+h*2.15-.4,Kn.x+h*2.15+.4,Kn.y-.7,Kn.y+.7,rt,rt+.25));e.add($t(on.w+1,on.h+.6,rt,rt+.5,on.x,on.y,{r:1.2}),"chip"),e.add(Fe(tr(on.x,on.y,on.w,on.h,0),[],rt+.5,rt+3.4,{chamferTop:.6}),"metal"),c(on.x,on.y,on.w-2,on.h-1.6,rt+3.4,36.7-(on.x-(on.w-2)/2)+(on.x-(on.w-2)/2),30.5);for(let h of Ha){let y=Dn([[0,rt+h.h],[h.r-.35,rt+h.h],[h.r,rt+h.h-.4],[h.r,rt+.9],[h.r-.25,rt+.75],[h.r,rt+.6],[h.r,rt+.2],[h.r+.5,rt+.2],[h.r+.5,rt]],36);y.translate(h.x,h.y,0),e.add(y,"metal");let b=rt+h.h+.01,v=h.r*.55;e.line([st(h.x-v,h.y,b),st(h.x+v,h.y,b)],!1,.5),e.line([st(h.x,h.y-v,b),st(h.x,h.y+v,b)],!1,.5);let E=[];for(let _=0;_<=36;_++){let w=_/36*Math.PI*2;E.push(st(h.x+Math.cos(w)*h.r*.82,h.y+Math.sin(w)*h.r*.82,b))}e.line(E,!1,.45);let T=[];for(let _=0;_<=10;_++){let w=(200+_*6)*Math.PI/180;T.push(st(h.x+Math.cos(w)*(h.r+.01),h.y+Math.sin(w)*(h.r+.01),rt+1.2+_%2*0))}}let u=[],d=[],m=[];for(let h of Cu){let y=h.kind==="R"?.5:.75,b=new Ai(h.w*.62,h.h,y);b.translate(0,0,rt+y/2);let v=new Ai(h.w*.2,h.h+.02,y+.04);v.translate(-h.w*.41,0,rt+y/2+0);let E=new Ai(h.w*.2,h.h+.02,y+.04);E.translate(h.w*.41,0,rt+y/2+0);for(let T of[b,v,E])T.rotateZ(h.rot*Math.PI/180),T.translate(h.x,h.y,0);(h.kind==="R"?u:d).push(b),m.push(v,E)}e.add(ls(u),"chip"),e.add(ls(d),"button"),e.add(ls(m),"metal"),e.add(ls(l),"metal",{edges:{minAngle:30}}),e.add($t(tn.w,tn.h,rt,rt+1.8,tn.x,tn.y,{chamfer:.2}),"chip"),e.add($t(tn.w-3,1.1,rt+1.8,rt+2.2,tn.x,tn.y-1.6,{chamfer:.15}),"button"),e.add($t(tn.w-4,.6,rt+.6,rt+1.8,tn.x,tn.y+tn.h/2+.3),"chip"),e.add($t(vn.w,vn.h,rt,rt+3,vn.x,vn.y,{chamfer:.2}),"chip"),e.add($t(vn.w-1.6,.8,rt+.6,rt+2.6,vn.x,vn.y-vn.h/2-.3),"chip"),e.add($t(Je.w,Je.h,rt+.3,rt+4.9,Je.x,Je.y,{chamfer:.25}),"chip"),e.add($t(Je.w-2.4,1.6,rt+1.3,rt+3.9,Je.x,Je.y+Je.h/2+.6,{holes:[me(Je.w-3.6,1.4,.3,Je.x,Je.y+Je.h/2+.6)]}),"metal");for(let h=0;h<6;h++)e.add($t(.5,1,rt+2.2,rt+3,Je.x-4.5+h*1.8,Je.y+Je.h/2+.7),"metal");e.add($t(Qn.w,Qn.h,rt,rt+5,Qn.x,Qn.y,{chamfer:.3}),"chip");{let h=Dn([[1.75,0],[1.75,1.6],[2.7,1.6],[2.7,0]],28);h.rotateY(-Math.PI/2),h.translate(Qn.x-Qn.w/2,Qn.y,P.jack.z),e.add(h,"metal")}e.add($t(_n.w,_n.h,rt,rt+3.5,_n.x,_n.y,{chamfer:.2}),"metal"),e.add($t(_n.w-2,.5,rt+2.5,rt+3.4,_n.x,_n.y+_n.h/2+.25),"metal");let g=e.node("switch");g.add($t(2.6,3.6,P.sw.z-.9,P.sw.z+.9,0,0,{chamfer:.3}),"button");for(let h=-1;h<=1;h++)g.line([st(-1.3,1.8,P.sw.z-.9+.9+h*.5),st(1.3,1.8,P.sw.z+h*.5)],!1,.5);g.at(_n.x+2,_n.y+3,0),e.add($t(ki.w,ki.h,rt,rt+1.3,ki.x,ki.y,{chamfer:.3}),"metal"),e.add(za(1.2,rt+1.3,P.wheel.z-P.wheel.t/2,16),"metal"),Au(e.items[e.items.length-1].geo,ki.x,ki.y,0);let x=e.node("wheel");{let h=P.wheel;x.add(Fe(dp(0,0,h.r,h.r-.45,44,.45),[Ln(0,0,1.2,16)],h.z-h.t/2,h.z+h.t/2,{chamfer:.15}),"button",{edges:{minAngle:30}}),x.add(Fe(Ln(0,0,h.r-1.6,48),[Ln(0,0,1.2,16)],h.z+h.t/2,h.z+h.t/2+.3),"button");for(let y=0;y<6;y++){let b=y/6*Math.PI*2;x.line([st(Math.cos(b)*2.2,Math.sin(b)*2.2,h.z+h.t/2+.32),st(Math.cos(b)*(h.r-2.2),Math.sin(b)*(h.r-2.2),h.z+h.t/2+.32)],!1,.45)}x.at(ki.x,ki.y,0)}let p=e.node("cartConn");p.add($t(54,5.5,-8.5,Cs,0,-24.75,{chamfer:.3}),"chip"),p.add($t(51.6,1.6,-7.4,-3.2,0,-27.5+.6,{holes:[]}),"metal");for(let h=0;h<32;h++)p.line([st(-23.25+h*1.5,-27.6,-6.6),st(-23.25+h*1.5,-24,-6.6)],!1,.45);e.add($t(9,6,Cs-1.2,Cs,-16,40,{chamfer:.2}),"chip"),e.add($t(6,6,Cs-1,Cs,2,-44,{chamfer:.2}),"chip"),t.anchor("balloon",-20,66,rt),t.anchor("cpu",It.x+4,It.y+4,rt+1.55),t.anchor("sram",Is.x,Is.y+4,rt+2.3),t.anchor("vram",Ls.x,Ls.y-4,rt+2.3),t.anchor("xtal",on.x+3,on.y,rt+3.4),t.anchor("cap",Ha[1].x,Ha[1].y,rt+Ha[1].h),t.anchor("j1",tn.x+6,tn.y,rt+1.8),t.anchor("j2",vn.x,vn.y-vn.h/2,rt+1.6),t.anchor("j3",Je.x,Je.y,rt+4.9),t.anchor("jack",Qn.x-Qn.w/2,Qn.y,P.jack.z),t.anchor("sw",_n.x,_n.y,rt+3.5),t.anchor("wheel",P.wheel.cx-3,P.wheel.cy+3,P.wheel.z+1.8,"main"),t.anchor("pads",Ds.dpad[2][0],Ds.dpad[2][1],rt),t.anchor("abpads",Ds.ab[0][0],Ds.ab[0][1],rt),t.anchor("spkcut",jn.speaker.cx-7,jn.speaker.cy+7,rt),t.anchor("cartconn",0,-27.5,-6,"cartConn"),t.anchor("vias",0,Ps.y,rt),t.anchor("l1",Jn.x,Jn.y,rt+3),t.anchor("center",0,0,rt);for(let h=0;h<jn.mount.length;h++)t.anchor("hole"+h,jn.mount[h][0],jn.mount[h][1],rt);return t.anchor("notchL",-34.6,62.6,rt),t.anchor("notchR",34.6,62.6,rt),t.anchor("j2plug",vn.x,vn.y-vn.h/2-2.2,(rt+5.6)/2+.6),t}var Va=Math.PI/180;function Yv(){let n=new In(-31.5,-.8,63,61.6,14),t=P.act,e=t.cx-t.w/2,i=t.cy-t.h/2;n.stroke(me(60.6,55.6,1.2,0,32.6),!0,"rgba(210,230,255,0.42)",.5),n.fillRect(-4,60,8,.6,"rgba(210,230,255,0.4)");for(let s=0;s<=40;s++){let r=e+s/40*t.w,a=-9+s/40*18;n.stroke([[r,i],[r,i-.8],[a,3.2],[a,1.4]],!1,"rgba(200,225,255,0.22)",.1)}for(let s=0;s<=18;s++){let r=i+s/18*t.h;for(let a of[-1,1]){let o=a*(t.w/2+.6+s%3*.25),c=a*(10+s*.12);n.stroke([[a*t.w/2,r],[o,r],[a*29.4,Math.max(5,r-2)],[a*29.4,5],[c,2.6],[c,1.4]],!1,"rgba(200,225,255,0.14)",.09)}}for(let s=0;s<=20;s++)n.line(e+s*t.w/20,i,e+s*t.w/20,i+t.h,"rgba(200,225,255,0.12)",.06);for(let s=0;s<=18;s++)n.line(e,i+s*t.h/18,e+t.w,i+s*t.h/18,"rgba(200,225,255,0.12)",.06);n.rect(e,i,t.w,t.h,"rgba(220,236,255,0.4)",.12),n.text("PA-LCD 160144-C   9746",-27,.3,.9,Dt.soft,{weight:.1,tracking:.25});for(let s=0;s<64;s++)n.fillRect(-15.75+s*.5,-.6,.25,1.2,"rgba(220,236,255,0.5)");return n}function Sp(n,t){let e=new oi("lcd",{no:5,name:"LCD module",pn:"PA1-05"}),i=e.main,s=31.6,r={refl:i.node("reflector"),polB:i.node("polRear"),glassB:i.node("glassRear"),glassT:i.node("glassFront"),polF:i.node("polFront"),bezel:i.node("bezel"),foam:i.node("foam")};r.refl.add(Fe(me(62,55,1,0,s+.2),[],5.2,5.45),"metal",{edges:{minAngle:20}});for(let g=0;g<6;g++)r.refl.line([st(-28,s-22+g*9,5.19),st(28,s-22+g*9,5.19)],!1,.3);r.polB.add(Fe(me(60.6,54.2,.4,0,s),[],5.45,5.6),"film");let a=Yv();r.glassB.add(Fe(me(62.4,61.4,.3,0,29.9),[],5.6,6.7,{uvRect:a.uvRect}),"glass"),r.glassB.decal(ze(me(62.2,61.2,.3,0,29.9),[],6.71,1,{uvRect:a.uvRect}),a.texture(),{kind:"film",order:3}),r.glassB.add($t(20,1.5,6.7,7.15,0,1,{chamfer:.1}),"chip"),r.glassB.add($t(6,1,6.7,7,-17,1),"chip"),r.glassB.add($t(6,1,6.7,7,17,1),"chip"),r.glassT.add(Fe(me(62.4,56.2,.3,0,32.5),[],6.7,7.5,{chamferTop:.1}),"glass"),r.polF.add(Fe(me(60.2,54,.4,0,31.4),[],7.5,7.62),"film",{tone:[.07,.16,.3,.1]});let o=new as(P.act.w,P.act.h);o.translate(P.act.cx,P.act.cy,7.64);let c=new sn(o,ip(t,e.u,n));c.renderOrder=5,c.raycast=()=>{},r.polF.group.add(c),e.echo=c;let l=me(65.8,58.6,1.2,0,s),f=me(59.4,53.4,.8,0,31.2);r.bezel.add(Fe(l,[f],8.6,8.9,{holeChamfer:.15}),"metal");let u=l.length;r.bezel.add(rn(l,[[-.3,8.6],[-.3,5],[0,5],[0,8.6]],{skip:g=>g===u-1}),"metal");for(let g of[-1,1])r.bezel.add($t(5,.3,4.2,5,g*24,s-29.15),"metal"),r.bezel.add($t(.3,5,4.2,5,g*32.75,s+18),"metal"),r.bezel.add($t(.3,5,4.2,5,g*32.75,s-18),"metal");for(let[g,x]of[[-30.4,58.4],[30.4,58.4],[-30.4,4.8],[30.4,4.8]]){let p=[];for(let h=0;h<=24;h++){let y=h/24*Math.PI*2;p.push(st(g+Math.cos(y)*.8,x+Math.sin(y)*.8,8.92))}r.bezel.line(p,!1,.5)}r.foam.add(Fe(me(64.6,58,1.4,0,s),[me(60.8,54.8,1,0,31.2)],8.9,10.6,{chamfer:.2}),"rubber",{tone:[.12,.3,.2,.3]});let d=i.node("flex"),m=[st(0,1.2,6.78),st(0,-.4,6.75),st(0,-1.8,6.4),st(0,-2.9,5.6),st(0,-3.6,4.6),st(0,-4.4,4.08),st(0,-5.6,3.98),st(0,-7.6,3.98)];d.add(mp(m,15,.12,st(1,0,0)),"film",{tone:[.16,.3,.3,.3],edges:{minAngle:40}});for(let g=0;g<9;g++){let x=-6.4+g*1.6;d.line(m.map((p,h)=>st(x*(h<2?1:.92),p.y,p.z+.075)),!1,.4)}return e.layers=[{node:r.refl,dz:-14},{node:r.polB,dz:-9},{node:r.glassB,dz:-3.5},{node:r.glassT,dz:3},{node:r.polF,dz:8},{node:r.bezel,dz:14},{node:r.foam,dz:20},{node:d,dz:-3.5}],e.anchor("balloon",-24,60.6,8.9,"bezel"),e.anchor("bezel",31,50,8.9,"bezel"),e.anchor("polF",-22,48,7.62,"polFront"),e.anchor("glassT",31,22,7.2,"glassFront"),e.anchor("glassB",28,-.4,6.2,"glassRear"),e.anchor("driver",6,1,7.15,"glassRear"),e.anchor("polB",-30,12,5.6,"polRear"),e.anchor("refl",-26,8,5.3,"reflector"),e.anchor("foam",0,59.5,10.6,"foam"),e.anchor("flex",5,-3.6,4.6,"flex"),e.anchor("center",0,s,7),e.anchor("cornerTL",-32.9,60.9,8.9,"bezel"),e.anchor("cornerTR",32.9,60.9,8.9,"bezel"),e.anchor("cornerBL",-32.9,2.3,8.9,"bezel"),e.anchor("cornerBR",32.9,2.3,8.9,"bezel"),e.anchor("flexEnd",0,-6.5,3.98,"flex"),e}var Ns={r:7.27,z0:7,z1:43,arc:150};function $v(){let n=Ns.z1-Ns.z0,t=Ns.r*Ns.arc*Va,e=new In(0,0,n,t,16),i="rgba(232,242,255,0.82)",s="rgba(220,235,255,0.5)",r=t/2;e.text("LR6",1.5,r+1.4,3,i,{weight:.34,tracking:.6}),e.text("AA  1.5V",11.2,r+1.4,2,i,{weight:.24,tracking:.5}),e.text("ALKALINE  \xB7  PA ENERGY",11.2,r-1.6,1,s,{weight:.12,tracking:.35}),e.line(0,r-3.6,n,r-3.6,s,.12),e.line(0,r+5,n,r+5,s,.12),e.line(0,r+5.5,n,r+5.5,"rgba(220,235,255,0.25)",.08);for(let a=0;a<3;a++){let o=30.2+a*1.8;e.stroke([[o,r-.8],[o+1.3,r+.4],[o,r+1.6]],!1,s,.16)}return e.text("+",n-2,r-.6,1.7,i,{weight:.2}),e}function Zv(n,t,e,i,s,r=24){let a=(i-s/2)*Va,o=(i+s/2)*Va,c=[],l=[],f=[],u=(m,g)=>[Math.cos(m)*n,Math.sin(m)*n,g];for(let m=0;m<r;m++){let g=a+(o-a)*m/r,x=a+(o-a)*(m+1)/r,p=1-m/r,h=1-(m+1)/r,y=[[g,t,0,p],[x,t,0,h],[x,e,1,h],[g,t,0,p],[x,e,1,h],[g,e,1,p]];for(let[b,v,E,T]of y)c.push(...u(b,v)),l.push(Math.cos(b),Math.sin(b),0),f.push(E,T)}let d=new Un;return d.setAttribute("position",new Ne(c,3)),d.setAttribute("normal",new Ne(l,3)),d.setAttribute("uv",new Ne(f,2)),d}function wp(){let n=new oi("batteries",{no:2,name:"AA cells",pn:"LR6 \xD7 3"}),e=$v().texture(),i=[[0,0],[4.6,0],[5.4,.12],[6.5,.45],[7.12,.9],[7.25,1.4],[7.25,46.7],[7.02,47.2],[7.25,47.7],[7.25,48.5],[6.9,49.15],[6,49.4],[3.1,49.4],[2.75,49.55],[2.75,50.25],[2.45,50.5],[0,50.5]],s=[1,-1,1];return P.bat.ys.forEach((r,a)=>{let o=n.main.node("cell"+a);o.add(Dn(i,48),"metal",{edges:{minAngle:8}});let c=s[a];o.decal(Zv(Ns.r,Ns.z0,Ns.z1,c>0?135:45,Ns.arc),e,{kind:"label"});for(let l of[3.2,46.2]){let f=[];for(let u=0;u<=48;u++){let d=u/48*Math.PI*2;f.push(st(Math.cos(d)*7.26,Math.sin(d)*7.26,l))}o.line(f,!1,.5)}o.group.rotation.set(0,c*Math.PI/2,0),o.at(-c*24.25,r,P.bat.z),o.rest.r.copy(o.group.rotation),n.anchor("cell"+a+"Neg",0,0,0,"cell"+a),n.anchor("cell"+a+"Pos",0,0,50.5,"cell"+a),n.anchor("cell"+a+"Top",0,7.25,30,"cell"+a)}),n.anchor("balloon",0,7.25,12,"cell2"),n.anchor("center",0,P.bat.ys[1],P.bat.z),n}function Jv(){let n=P.cover,t=P.bay.cy,e=new In(-n.w/2,t-n.h/2,n.w,n.h,12),i="rgba(225,238,255,0.62)";return e.text("OPEN",0,t-9.9,1.5,i,{align:"center",tracking:.9,weight:.2}),e.stroke([[0,t-13.4],[0,t-11]],!1,i,.2),e.stroke([[-1.1,t-12.3],[0,t-13.5],[1.1,t-12.3]],!1,i,.2),[t+10.5,t+3.5,t-3.5].forEach((r,a)=>{e.stroke(me(22,4.2,2.1,0,r),!0,"rgba(220,235,255,0.42)",.13);let o=a===1?1:-1;e.fillRect(o*11-(o<0?1.1:0),r-.9,1.1,1.8,"rgba(220,235,255,0.42)"),e.text("+",o*14.4-.7,r-.75,1.5,i,{weight:.16}),e.text("\u2013",-o*14.4-.6,r-.75,1.5,i,{weight:.16})}),e.text("1.5V \xD7 3  AA / LR6",0,t+16.4,1.15,"rgba(220,235,255,0.5)",{align:"center",tracking:.35,weight:.13}),e}function Ep(){let n=new oi("cover",{no:1,name:"Battery cover",pn:"PA1-01"}),t=n.main,e=P.cover,i=P.bay.cy,s=me(e.w,e.h,e.r,0,i),r=Jv();t.add(Fe(s,[],e.z0,e.z1,{chamferBottom:.5,uvRectBottom:[e.w/2,i-e.h/2,-e.w,e.h]}),"shellLight",{map:r.texture()});for(let a=0;a<6;a++)t.add($t(24-a*0,.7,e.z0-.45,e.z0,0,i-e.h/2+3.2+a*1.5,{chamferBottom:.15}),"shellLight");t.add($t(12,1.6,e.z1,e.z1+2.6,0,i-e.h/2+1.4,{chamferTop:.2}),"shellLight"),t.add($t(12,1.4,e.z1+1.8,e.z1+2.6,0,i-e.h/2+.1),"shellLight");for(let a of[-1,1])t.add($t(8,3.4,e.z1-.6,e.z1+.2,a*17,i+e.h/2+.9,{chamferTop:.2}),"shellLight");t.add($t(e.w-8,.8,e.z1,e.z1+1,0,i),"shellLight");for(let a of[-1,1])t.add($t(.8,e.h-10,e.z1,e.z1+1,a*12,i),"shellLight");return n.anchor("balloon",-22,i+20,e.z0),n.anchor("latch",0,i-e.h/2+1.4,e.z1+2.6),n.anchor("hinge",17,i+e.h/2+.9,e.z1),n.anchor("grip",8,i-e.h/2+5,e.z0-.45),n.anchor("center",0,i,e.z0),n.anchor("cornerTL",-e.w/2,i+e.h/2,e.z1),n.anchor("cornerBR",e.w/2,i-e.h/2,e.z1),n}function Tp(){let n=new oi("screws",{no:7,name:"Screws",pn:"M2 \xD7 14 \xD7 6"}),t=[[0,-1.5],[1.25,-1.5],[1.75,-1.3],[2,-.85],[2,0],[.95,0],[.95,13.4],[.55,14],[0,14]];return P.bosses.forEach(([e,i],s)=>{let r=n.main.node("screw"+s);r.add(Dn(t,28),"metal",{edges:{minAngle:10}});for(let a of[0,90]){let o=Math.cos(a*Va),c=Math.sin(a*Va);r.line([st(-o*.95,-c*.95,-1.52),st(o*.95,c*.95,-1.52)],!1,.6)}r.line(ll(1,1.2,13.2,26,18),!1,.6),r.at(e,i,-9),n.anchor("s"+s,0,0,-1.5,"screw"+s),n.anchor("t"+s,0,0,14,"screw"+s),n.anchor("m"+s,.97,0,7.5,"screw"+s)}),n.anchor("balloon",0,0,-1.5,"screw0"),n.anchor("center",0,0,-9),n}var Ga={w:50,h:48,top:-27.5,z0:-9,zm:-5.6,z1:-2};Ga.cy=Ga.top-Ga.h/2;function Mp(n,t,e){let i=Ga;n.clear();let s=-19,r=i.cy-12.5,a=38,o=29;n.fillRect(s,r,a,o,"rgba(170,205,245,0.07)"),n.rect(s,r,a,o,"rgba(232,242,255,0.75)",.16),n.fillRect(s,r+o-4.6,a,4.6,"rgba(200,225,252,0.14)"),n.line(s,r+o-4.6,s+a,r+o-4.6,"rgba(232,242,255,0.6)",.12),n.text("POCKET ARCADE",s+1.6,r+o-3.2,1.6,"rgba(240,247,255,0.9)",{tracking:.55,weight:.2}),n.text(String(e+1).padStart(2,"0"),s+a-1.6,r+o-3.2,1.6,"rgba(240,247,255,0.9)",{align:"right",weight:.2});let c=t.icon||[],l=c.length||1,f=Math.min(1.25,13/l),u=s+2.2,d=r+o-7.4;for(let h=0;h<c.length;h++)for(let y=0;y<c[h].length;y++)c[h][y]!=="."&&c[h][y]!==" "&&n.fillRect(u+y*f,d-(h+1)*f,f*.86,f*.86,"rgba(232,242,255,0.78)");let g=t.title.toUpperCase().split(" "),x=r+o-9.4,p=s+18;for(let h of g)n.text(h,p,x,2.5,"rgba(240,247,255,0.95)",{weight:.32,tracking:.35}),x-=3.8;return n.text((t.genre||"").toUpperCase(),p,x-.4,1,"rgba(220,235,255,0.6)",{weight:.11,tracking:.3}),n.line(s+1.6,r+4.2,s+a-1.6,r+4.2,"rgba(220,235,255,0.35)",.1),n.text("PA1-G"+String(e+1).padStart(2,"0")+"   1 PLAYER",s+1.6,r+1.7,1.05,"rgba(220,235,255,0.6)",{weight:.12,tracking:.3}),n.text("\xA9 1998",s+a-1.6,r+1.7,1.05,"rgba(220,235,255,0.6)",{align:"right",weight:.12}),n.text("\u25B2  INSERT THIS END",0,i.top-3.6,1.1,"rgba(220,235,255,0.5)",{align:"center",tracking:.4,weight:.13}),n}function Ap(n,t){let e=new oi("cart",{no:8,name:"Game cartridge",pn:"PA1-G"}),i=Ga,s=e.main,r=me(i.w,i.h,[1.6,1.6,3.2,3.2],0,i.cy),a=s.node("shellBack"),o=s.node("shellFront"),c=new In(-i.w/2,i.top-i.h,i.w,i.h,12);Mp(c,n,t),e.label=c,e.labelTex=c.texture();let l=me(44,6,[0,0,1,1],0,i.top-2.2);a.add(Fe(r,[],i.z0,i.zm,{chamferBottom:.5,uvRectBottom:[i.w/2,i.top-i.h,-i.w,i.h]}),"shellLight",{map:e.labelTex,matKey:"label"}),a.line(me(40.6,31,1,0,i.cy+2).map(g=>st(g.x,g.y,i.z0-.02)),!0,.6);for(let g=0;g<5;g++)a.add($t(30,.7,i.z0-.4,i.z0,0,i.top-i.h+1.6+g*1.3,{chamferBottom:.12}),"shellLight");o.add(Fe(r,[],i.zm,i.z1,{chamferTop:.5}),"shellLight",{edges:{minAngle:20}}),o.add(ze(l,[],i.z1+.01,1),"chip",{noEdges:!0,noPick:!0,tone:[.3,.6,.2,.9]}),o.line(l.map(g=>st(g.x,g.y,i.z1+.02)),!0,.8);for(let g of[-1,1])o.add($t(1,20,i.z1,i.z1+.5,g*21,i.cy-4),"shellLight");let f=r.map(g=>st(g.x,g.y,i.zm));s.line(f,!0,.6);let u=s.node("rom"),d=-6.2;u.add(Fe(me(46.8,40,.6,0,i.top-20.4),[Ln(0,i.top-34,1.1,14)],d,d+.8),"pcb");for(let g=0;g<31;g++){let x=-22.5+g*1.5;u.add($t(.9,3.6,d+.8,d+.84,x,i.top-2.2),"metal",{noEdges:!0}),u.line([st(x-.45,i.top-4,d+.85),st(x-.45,i.top-.4,d+.85),st(x+.45,i.top-.4,d+.85),st(x+.45,i.top-4,d+.85)],!0,.35)}u.add($t(17.6,11.6,d+.8,d+2.6,-8,i.top-16,{chamfer:.3}),"chip"),u.add($t(8,8.4,d+.8,d+2.2,13,i.top-14,{chamfer:.25}),"chip");for(let g=0;g<16;g++)for(let x of[-1,1])u.add($t(.4,1.2,d+.8,d+1.4,-8-7.5+g*1,i.top-16+x*6.3),"metal",{noEdges:!0});let m=Dn([[0,d+.8],[7.9,d+.8],[8,d+.9],[8,d+2.3],[7.7,d+2.5],[0,d+2.5]],40);return m.translate(9,i.top-30.4,0),u.add(m,"metal"),u.add($t(3,14,d+2.5,d+2.7,9,i.top-30.4),"metal"),e.anchor("balloon",-18,i.top-6,i.z1),e.anchor("label",12,i.cy,i.z0),e.anchor("contacts",10,i.top-1.2,d+.84,"rom"),e.anchor("rom",-4,i.top-14,d+2.6,"rom"),e.anchor("cell",12,i.top-28,d+2.5,"rom"),e.anchor("grip",6,i.top-i.h+3,i.z0-.4),e.anchor("center",0,i.cy,(i.z0+i.z1)/2),e.anchor("top",0,i.top,(i.z0+i.z1)/2),e.anchor("railL",-25,i.top-10,i.z1),e.anchor("railR",25,i.top-10,i.z1),e.setGame=(g,x)=>{Mp(c,g,x),e.labelTex.needsUpdate=!0},e.layers=[{node:a,dz:-12},{node:u,dz:2},{node:o,dz:14}],e}var Kv=`
attribute vec3 iA; attribute vec3 iB; attribute float iT; attribute float iO;
uniform vec2 uRes; uniform float uPR; uniform float uW;
varying float vSide; varying float vU; varying float vT; varying float vO; varying float vLen;
void main(){
  vec4 a = modelViewMatrix * vec4(iA, 1.0);
  vec4 b = modelViewMatrix * vec4(iB, 1.0);
  a.z += 0.25; b.z += 0.25;
  vec4 ca = projectionMatrix * a; vec4 cb = projectionMatrix * b;
  vec2 sa = ca.xy / ca.w * 0.5 * uRes; vec2 sb = cb.xy / cb.w * 0.5 * uRes;
  vec2 d = sb - sa; float len = length(d);
  vec2 dir = len > 1e-4 ? d / len : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);
  float w = uW * uPR * (iT > 0.5 ? 0.8 : 1.0);
  float half_ = w * 0.5 + 1.0;
  vec4 c = position.x < 0.5 ? ca : cb;
  c.xy += (nrm * position.y * half_) / uRes * 2.0 * c.w;
  gl_Position = c;
  vSide = position.y * half_; vU = position.x * len; vT = iT; vO = iO; vLen = len;
}`,jv=`
uniform float uPR; uniform float uOpacity; uniform float uHidden; uniform float uW;
varying float vSide; varying float vU; varying float vT; varying float vO; varying float vLen;
void main(){
  float a;
  float w = uW * uPR;
  if (vT < 0.5) {
    // round dots every 5 px
    float per = 5.0 * uPR;
    float u = mod(vU, per) - per * 0.5;
    float r = length(vec2(u, vSide));
    a = 1.0 - smoothstep(w * 0.5 - 0.5, w * 0.5 + 0.6, r);
  } else {
    // centre line: long dash, gap, short dash, gap (24, 4, 4, 4 px)
    float per = 36.0 * uPR;
    float u = mod(vU, per) / uPR;
    float on = step(u, 24.0) + step(28.0, u) * step(u, 32.0);
    a = on * (1.0 - smoothstep(w * 0.4 - 0.5, w * 0.4 + 0.6, abs(vSide)));
  }
  // fade the ends a little so leaders do not stab into the parts
  float e = min(vU, vLen - vU) / (10.0 * uPR);
  a *= clamp(e, 0.0, 1.0);
  a *= uOpacity * vO * (uHidden > 0.5 ? 0.28 : 1.0);
  if (a < 0.003) discard;
  vec3 col = vec3(0.9, 0.95, 1.0);
  gl_FragColor = vec4(col * a, a);
}`,fl=class{constructor(t,e=160){this.max=e,this.items=[];let i=new $s;i.setAttribute("position",new pn(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3)),i.setIndex([0,1,2,0,2,3]),this.aA=new ii(new Float32Array(e*3),3),this.aB=new ii(new Float32Array(e*3),3),this.aT=new ii(new Float32Array(e),1),this.aO=new ii(new Float32Array(e),1);for(let r of[this.aA,this.aB,this.aT,this.aO])r.setUsage(Yh);i.setAttribute("iA",this.aA),i.setAttribute("iB",this.aB),i.setAttribute("iT",this.aT),i.setAttribute("iO",this.aO),i.instanceCount=0,this.geo=i,this.opacity={value:1};let s=r=>new Pn({vertexShader:Kv,fragmentShader:jv,uniforms:{uRes:t.uRes,uPR:t.uPR,uW:{value:1.7},uOpacity:this.opacity,uHidden:{value:r?1:0}},transparent:!0,depthWrite:!1,depthTest:!0,depthFunc:r?vs:_i,blending:Vi,blendEquation:Lr,blendSrc:gi,blendDst:gi});this.vis=new sn(i,s(!1)),this.hid=new sn(i,Oa(s(!0)));for(let r of[this.vis,this.hid])r.frustumCulled=!1,r.raycast=()=>{};this.vis.renderOrder=8,this.hid.renderOrder=9,this.group=new Vn,this.group.add(this.vis,this.hid),this._a=new N,this._b=new N}add(t,e,i=0,s=1,r=""){return this.items.push({a:t,b:e,type:i,opacity:s,tag:r,k:1}),this}update(){let t=0;for(let e of this.items){if(t>=this.max)break;let i=e.opacity*e.k;i<=.002||(e.a(this._a),e.b(this._b),!(this._a.distanceToSquared(this._b)<.5)&&(this.aA.setXYZ(t,this._a.x,this._a.y,this._a.z),this.aB.setXYZ(t,this._b.x,this._b.y,this._b.z),this.aT.setX(t,e.type),this.aO.setX(t,i),t++))}this.geo.instanceCount=t;for(let e of[this.aA,this.aB,this.aT,this.aO])e.needsUpdate=!0}};var dl=Math.PI/180,Ui=n=>Math.max(0,Math.min(1,n)),bn=n=>(n=Ui(n),n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2),Qv=n=>1-Math.pow(1-Ui(n),3);var Fi=["cover","batteries","screws","rear","pcb","lcd","front","cart"],Pu={cover:{text:"Snap-fit door over the cell bay. Two hinge tabs hook under the housing; a cantilever latch with a 0.8 mm hook holds it shut.",specs:[["Material","ABS, 1.6 mm wall"],["Latch travel","1.2 mm"],["Finish","MT-11010 texture"]],notes:[["latch","Cantilever latch"],["hinge","Hinge tab, \xD72"],["grip","Grip ribs, 1.5 mm pitch"]]},batteries:{text:"Three alkaline AA cells in series. The middle cell is reversed so the straps stay short and the springs sit on alternate sides.",specs:[["Supply","4.5 V nominal"],["Run time","\u2248 14 h"],["Cell","LR6, \xD814.5 \xD7 50.5"]],notes:[["cell0Top","Cell 1, + to the right"],["cell1Top","Cell 2, reversed"],["cell2Top","Cell 3"]]},screws:{text:"Six pan-head screws close the housings from the back, through the board at four points.",specs:[["Size","M2 \xD7 14, Phillips #0"],["Torque","0.18 N\xB7m"],["Thread","Self-tapping, plastics"]],notes:[["s1","Pan head, Phillips #0"],["m4","Self-tapping thread"],["t2","14 mm under the head"]]},rear:{text:"Back housing with the cell bay, cradle ribs, screw bosses and the rails that guide the cartridge in from the bottom edge.",specs:[["Material","ABS, 1.8 mm wall"],["Draft","1\xB0 on all walls"],["Bosses","6 \xD7 \xD86.8, gusseted"]],notes:[["cradle","Cell cradles"],["rails","Cartridge rail, L-section"],["boss","Screw boss"],["plug","Battery lead to J2"],["slot","Cartridge slot"],["spring","Contact spring"]]},pcb:{text:"Two-layer FR-4 main board. The 80-pin processor drives two 64 kbit static RAMs; the cartridge connector sits on the underside.",specs:[["Board","1.6 mm FR-4, 2 layers"],["Clock","8.000 MHz"],["Memory","2 \xD7 64 kbit SRAM"]],notes:[["cpu","U1 processor, QFP-80"],["sram","U2 work RAM"],["vram","U3 video RAM"],["xtal","X1 8 MHz crystal"],["j1","J1 display connector"],["wheel","VR1 volume wheel"],["pads","Key contacts"],["spkcut","Speaker clearance"]]},lcd:{text:"Passive colour dot-matrix display. Two glass plates hold the liquid crystal between polarisers; the driver is bonded to the lower glass.",specs:[["Resolution","160 \xD7 144 dots"],["Dot pitch","0.36 mm"],["Active area","57.6 \xD7 51.8 mm"]],notes:[["bezel","Steel bezel"],["polF","Front polariser"],["glassT","Colour filter glass"],["glassB","Lower glass, driver ledge"],["driver","Chip-on-glass driver"],["flex","Flex to J1"],["foam","Dust gasket"]]},front:{text:"Front housing with the display lens, cross key, two action keys and two menu keys over a silicone key mat.",specs:[["Material","ABS, 1.8 mm wall"],["Lens","PMMA 1.0 mm, printed"],["Key travel","0.9 mm"]],notes:[["lens","Display lens"],["dpad","Cross key"],["btnA","A key"],["btnB","B key"],["start","Menu keys"],["speaker","Speaker grille"],["wheelSlot","Volume window"],["switch","Power switch"]]},cart:{text:"A mask ROM and a battery-backed save RAM sit on a small board; 31 edge contacts meet the connector under the main board.",specs:[["Capacity","1 Mbit ROM, 64 kbit save"],["Contacts","31, 1.5 mm pitch"],["Save cell","CR1616, 3 V"]],notes:[["label","Label recess"],["contacts","Edge contacts"],["rom","Mask ROM"],["cell","Save cell"],["grip","Grip ribs"]]}},pl=class pl{constructor(t,e,i,s){this.globals=t,this.group=new Vn,this.parts={};let r=this.parts;r.front=xp(e,t),r.rear=vp(t),r.pcb=bp(t),r.lcd=Sp(e,t),r.batteries=wp(t),r.cover=Ep(t),r.screws=Tp(t),r.cart=Ap(i,s);for(let a of Fi){let o=r[a];o.build(t),this.group.add(o.root),o.box=new Gi,o.main.group.updateWorldMatrix(!0,!0),o.box.setFromObject(o.main.group),o.center=o.box.getCenter(new N)}this.screenMat=np(t,r.front.u,e),this.screen=new sn(r.front.screenGeo,this.screenMat),this.screen.renderOrder=1,this.screen.userData.part=r.front,r.front.main.group.add(this.screen),r.front.pickables.push(this.screen),this.pickables=Fi.flatMap(a=>r[a].pickables),this.poses={},this.t=0,this.explode={},this.view={};for(let a of Fi)this.explode[a]=0,this.view[a]=0;this.buttonState={},this._q=new mn,this._v=new N,this.construct=new fl(t),this.group.add(this.construct.group),this.buildConstruction(),this.setLayout("landscape")}setLayout(t){this.layout=t;let e={},i=(s,r,a,o=0,c=0)=>({p:new N(s,r,a),q:new mn().setFromEuler(new ni(c*dl,o*dl,0))});t==="portrait"?(e.cover=i(0,84,-128),e.batteries=i(0,84,-86),e.screws=i(0,84,-46),e.rear=i(0,84,0),e.pcb=i(0,-84,-62),e.lcd=i(0,-84,-12),e.front=i(0,-84,44),e.cart=i(0,-118,-150,180)):(e.cover=i(0,0,-168),e.batteries=i(0,0,-114),e.screws=i(0,0,-58),e.rear=i(0,0,0),e.pcb=i(0,0,62),e.lcd=i(0,0,118),e.front=i(0,0,180),e.cart=i(0,-40,-60,180)),this.poses.exploded=e,this.apply()}compositionPoints(t=this.t){let e=[],i=this.t;this.t=t,this.apply();for(let s of Fi){let r=this.parts[s];r.root.updateWorldMatrix(!0,!0);let a=r.box;for(let o=0;o<8;o++){let c=new N(o&1?a.max.x:a.min.x,o&2?a.max.y:a.min.y,o&4?a.max.z:a.min.z);c.applyMatrix4(r.root.matrixWorld),e.push(c)}}return this.t=i,this.apply(),e}apply(){let t=this.poses.exploded,e=this.t;for(let l of Fi){let f=this.parts[l],u=t[l],[d,m]=pl.WINDOWS[l],g=m>d?Ui((e-d)/(m-d)):e,x=f.root;if(l==="cart"){let p=bn(Ui(g/.62)),h=Qv(Ui((g-.62)/.38)),y=new N(0,-34,0);x.position.lerpVectors(u.p,y,p).lerp(new N(0,0,0),h),x.quaternion.copy(u.q).slerp(new mn,p);let b=f.center,v=b.clone().applyQuaternion(x.quaternion).sub(b);x.position.sub(v)}else if(l==="screws"){let p=bn(g);x.position.lerpVectors(u.p,new N,Math.min(1,p*1.08)),x.quaternion.copy(u.q).slerp(new mn,p);for(let h=0;h<6;h++){let y=f.nodes["screw"+h];y.group.rotation.z=-(1-p)*Math.PI*2*5}}else{let p=bn(g);x.position.lerpVectors(u.p,new N,p),x.quaternion.copy(u.q).slerp(new mn,p)}if(l==="batteries"){let p=(1-bn(g))*4.2;for(let h=0;h<3;h++){let y=f.nodes["cell"+h];y.group.position.copy(y.rest.p),y.group.position.y+=(h-1)*p,y.group.position.z+=(h-1)*p*0}}if(f.layers){let p=bn(this.explode[l]);for(let h of f.layers)h.node.group.position.copy(h.node.rest.p),h.node.group.position.z+=h.dz*p*(l==="lcd"?1.4:1)}}let i=bn(this.explode.front),s=this.parts.front.nodes;s.lens.group.position.z=16*i,s.led.group.position.z=s.led.rest.p.z+16*i;for(let l of["dpad","btnA","btnB","btnSel","btnStart"]){let f=s[l],u=this.buttonState[l]||0;if(f.group.position.copy(f.rest.p),f.group.position.z+=9*i-u*.9,l==="dpad"){let d=this.buttonState.dpadDir||{x:0,y:0};f.group.rotation.set(-d.y*4*dl,d.x*4*dl,0)}}s.membrane.group.position.z=-7*i,this.screen.position.z=0;let r=bn(this.explode.rear);this.parts.rear.nodes.plug.group.position.z=this.parts.rear.nodes.plug.rest.p.z+r*6;let a=bn(this.explode.pcb);this.parts.pcb.nodes.wheel.group.position.z=a*7,this.parts.pcb.nodes.switch.group.position.z=a*7,this.parts.pcb.nodes.cartConn.group.position.z=-a*8;let o=bn(this.explode.screws);for(let l=0;l<6;l++){let f=this.parts.screws.nodes["screw"+l],u=(l-2.5)*8,d=l%2?-4:4;f.group.position.set(f.rest.p.x+(u-f.rest.p.x)*o,f.rest.p.y+(d-f.rest.p.y)*o,-9-o*6)}let c=bn(this.explode.batteries);if(c>0)for(let l=0;l<3;l++)this.parts.batteries.nodes["cell"+l].group.position.y+=(l-1)*c*9}setAssembly(t){this.t=t,this.apply()}buildConstruction(){let t=this.parts,e=this.construct,i=(o,c)=>l=>t[o].worldAnchor(c,l),s=(o,c,l,f)=>u=>(u.set(c,l,f),u.applyMatrix4(t[o].root.matrixWorld));e.add(s("cover",0,34.5,-33),s("front",0,0,30),1,.55,"axis");for(let o=0;o<6;o++){let[c,l]=P.bosses[o];e.add(i("screws","t"+o),s("rear",c,l,-12),0,.9,"boss"),e.add(s("rear",c,l,P.pcb.z0),s("pcb",c,l,P.pcb.z0),0,.9,"boss"),e.add(s("pcb",c,l,P.pcb.z1),s("front",c,l,P.pcb.z1),0,.9,"boss")}let r=P.cover,a=P.bay.cy;for(let[o,c]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let l=o*(r.w/2-3),f=a+c*(r.h/2-3);e.add(s("cover",l,f,r.z1),s("rear",l,f,-19.4),0,.8,"cover")}for(let o=0;o<3;o++)e.add(c=>(c.set(0,0,25.25),c.applyMatrix4(t.batteries.nodes["cell"+o].group.matrixWorld)),s("rear",0,P.bat.ys[o],P.bat.z),0,.85,"cells");for(let[o,c]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let l=o*32.9,f=c>0?60.9:2.3;e.add(s("lcd",l,f,8.9),s("front",l,f,8.9),0,.85,"lcd")}e.add(i("lcd","flexEnd"),s("pcb",0,-6.5,3.9),0,.85,"lcd"),e.add(i("rear","plug"),s("pcb",34.2,18.5,5.1),0,.85,"harness"),e.add(o=>(o.set(0,-27.5,-5.5),o.applyMatrix4(t.cart.root.matrixWorld)),s("rear",0,-68,-5.5),0,.9,"cart"),e.add(o=>(o.set(-25,-27.5,-5.5),o.applyMatrix4(t.cart.root.matrixWorld)),s("rear",-25,-68,-5.5),0,.7,"cart"),e.add(o=>(o.set(25,-27.5,-5.5),o.applyMatrix4(t.cart.root.matrixWorld)),s("rear",25,-68,-5.5),0,.7,"cart")}updateConstruction(t){this.group.updateMatrixWorld(!0);let e=Ui(1-this.t*1.6)*t;for(let i of this.construct.items)i.k=e*(i.tag==="axis",1);this.construct.update()}pick(t,e,i){let s=t.pick(e,i,this.pickables.filter(r=>r.userData.part.u.uFade.value>.3));return s?s.object.userData.part:null}setPress(t,e){this.buttonState[t]=e}};Qu(pl,"WINDOWS",{batteries:[0,.2],cover:[.12,.3],pcb:[.2,.4],lcd:[.3,.5],cart:[.38,.62],front:[.5,.74],screws:[.66,.86],rear:[0,0]});var Wa=pl;var Rp={A:"01110100011000111111100011000110001",B:"11110100011000111110100011000111110",C:"01110100011000010000100001000101110",D:"11110100011000110001100011000111110",E:"11111100001000011110100001000011111",F:"11111100001000011110100001000010000",G:"01110100011000010111100011000101111",H:"10001100011000111111100011000110001",I:"01110001000010000100001000010001110",J:"00111000100001000010000101001001100",K:"10001100101010011000101001001010001",L:"10000100001000010000100001000011111",M:"10001110111010110101100011000110001",N:"10001100011100110101100111000110001",O:"01110100011000110001100011000101110",P:"11110100011000111110100001000010000",Q:"01110100011000110001101011001001101",R:"11110100011000111110101001001010001",S:"01111100001000001110000010000111110",T:"11111001000010000100001000010000100",U:"10001100011000110001100011000101110",V:"10001100011000110001100010101000100",W:"10001100011000110101101011010101010",X:"10001100010101000100010101000110001",Y:"10001100011000101010001000010000100",Z:"11111000010001000100010001000011111",0:"01110100011001110101110011000101110",1:"00100011000010000100001000010001110",2:"01110100010000100010001000100011111",3:"11111000100010000010000011000101110",4:"00010001100101010010111110001000010",5:"11111100001111000001000011000101110",6:"00110010001000011110100011000101110",7:"11111000010001000100010000100001000",8:"01110100011000101110100011000101110",9:"01110100011000101111000010001001100",".":"00000000000000000000000000110001100",",":"00000000000000000000011000010001000","!":"00100001000010000100001000000000100","?":"01110100010000100010001000000000100",":":"00000011000110000000011000110000000","-":"00000000000000011111000000000000000","+":"00000001000010011111001000010000000","/":"00001000100001000100010000100010000","'":"00100001000100000000000000000000000",$:"00100011111010001110001011111000100","%":"11000110010001000100010001001100011",">":"01000001000001000001000100010001000","<":"00010001000100010000010000010000010","=":"00000000001111100000111110000000000","#":"01010010101111101010111110101001010","*":"00000001001010101110101010010000000","(":"00010001000100001000010000010000010",")":"01000001000001000010000100010001000","\u2665":"00000010101111111111011100010000000","\u25B6":"01000011000111001111011100110001000","\xD7":"00000100010101000100010101000100000",'"':"01010010100000000000000000000000000",_:"00000000000000000000000000000011111","\xB7":"00000000000000000100000000000000000"},Cp=new Map;function Pp(n){let t=Cp.get(n);if(t)return t;let e=Object.keys(Rp);t=document.createElement("canvas"),t.width=e.length*6,t.height=7;let i=t.getContext("2d");i.fillStyle=n;let s={};return e.forEach((r,a)=>{s[r]=a;let o=Rp[r];for(let c=0;c<35;c++)o[c]==="1"&&i.fillRect(a*6+c%5,c/5|0,1,1)}),t.index=s,Cp.set(n,t),t}function t_(n,t=1){return Math.max(0,n.length*6-1)*t}var Ip=new Map;function at(n,t,e){let i=e||n.join("|")+JSON.stringify(t),s=Ip.get(i);if(s)return s;let r=n.length,a=Math.max(...n.map(c=>c.length)),o=c=>{let l=document.createElement("canvas");l.width=a,l.height=r;let f=l.getContext("2d");for(let u=0;u<r;u++)for(let d=0;d<n[u].length;d++){let m=n[u][d],g=t[m];g&&(f.fillStyle=g,f.fillRect(c?a-1-d:d,u,1,1))}return l};return s={w:a,h:r,c:o(!1),f:o(!0)},Ip.set(i,s),s}var Iu=class{constructor(t){this.canvas=t,this.x=t.getContext("2d",{alpha:!1}),this.x.imageSmoothingEnabled=!1,this.ox=0,this.oy=0}clear(t){this.x.fillStyle=t,this.x.fillRect(0,0,160,144)}rect(t,e,i,s,r){this.x.fillStyle=r,this.x.fillRect(Math.round(t-this.ox),Math.round(e-this.oy),Math.round(i),Math.round(s))}frame(t,e,i,s,r){this.rect(t,e,i,1,r),this.rect(t,e+s-1,i,1,r),this.rect(t,e,1,s,r),this.rect(t+i-1,e,1,s,r)}px(t,e,i){this.x.fillStyle=i,this.x.fillRect(Math.round(t-this.ox),Math.round(e-this.oy),1,1)}line(t,e,i,s,r){t=Math.round(t),e=Math.round(e),i=Math.round(i),s=Math.round(s);let a=Math.abs(i-t),o=-Math.abs(s-e),c=t<i?1:-1,l=e<s?1:-1,f=a+o;this.x.fillStyle=r;for(let u=0;u<400&&(this.x.fillRect(t-this.ox,e-this.oy,1,1),!(t===i&&e===s));u++){let d=2*f;d>=o&&(f+=o,t+=c),d<=a&&(f+=a,e+=l)}}circle(t,e,i,s,r=!0){if(t=Math.round(t),e=Math.round(e),this.x.fillStyle=s,r)for(let a=-i;a<=i;a++){let o=Math.floor(Math.sqrt(i*i-a*a+i*.8));this.x.fillRect(t-o-this.ox,e+a-this.oy,o*2+1,1)}else{let a=i,o=0,c=1-i;for(;a>=o;){for(let[l,f]of[[a,o],[o,a],[-o,a],[-a,o],[-a,-o],[-o,-a],[o,-a],[a,-o]])this.x.fillRect(t+l-this.ox,e+f-this.oy,1,1);o++,c<0?c+=2*o+1:(a--,c+=2*(o-a)+1)}}}spr(t,e,i,s=!1){this.x.drawImage(s?t.f:t.c,Math.round(e-this.ox),Math.round(i-this.oy))}sprS(t,e,i,s,r=!1){this.x.drawImage(r?t.f:t.c,Math.round(e-this.ox),Math.round(i-this.oy),t.w*s,t.h*s)}text(t,e,i,s,r={}){let a=r.scale||1,o=Pp(s);t=String(t).toUpperCase();let c=Math.round(e),l=t_(t,a);r.align==="center"?c=Math.round(e-l/2):r.align==="right"&&(c=Math.round(e-l));let f=Math.round(i);if(r.shadow){let u=Pp(r.shadow);for(let d=0;d<t.length;d++){let m=u.index[t[d]];m!==void 0&&this.x.drawImage(u,m*6,0,5,7,c+d*6*a+a,f+a,5*a,7*a)}}for(let u=0;u<t.length;u++){let d=o.index[t[u]];d!==void 0&&this.x.drawImage(o,d*6,0,5,7,c+u*6*a,f,5*a,7*a)}return l}dither(t,e,i,s,r,a){let o=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];this.x.fillStyle=r;let c=a*16;for(let l=0;l<s;l++)for(let f=0;f<i;f++){let u=t+f,d=e+l;o[(d&3)*4+(u&3)]<c&&this.x.fillRect(u-this.ox,d-this.oy,1,1)}}};function e_(n=1){let t=n>>>0||1,e=()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296);return e.int=(i,s)=>i+Math.floor(e()*(s-i+1)),e.pick=i=>i[Math.floor(e()*i.length)],e.range=(i,s)=>i+e()*(s-i),e}var ge=(n,t,e)=>n<t?t:n>e?e:n;var an=class{constructor(){this.list=[]}burst(t,e,i,s,r={}){for(let a=0;a<i;a++){let o=Math.random()*Math.PI*2,c=(r.speed||1.2)*(.3+Math.random());this.list.push({x:t,y:e,vx:Math.cos(o)*c+(r.vx||0),vy:Math.sin(o)*c+(r.vy||0),life:(r.life||24)*(.6+Math.random()*.6),col:s[a%s.length],g:r.g||0})}}update(){for(let t of this.list)t.x+=t.vx,t.y+=t.vy,t.vy+=t.g,t.vx*=.97,t.life--;this.list=this.list.filter(t=>t.life>0)}draw(t){for(let e of this.list)t.px(e.x,e.y,e.col)}},Lp="pocket-arcade-v1:hi";function n_(){try{return JSON.parse(localStorage.getItem(Lp)||"{}")}catch{return{}}}function i_(n){try{localStorage.setItem(Lp,JSON.stringify(n))}catch{}}var Br=()=>({u:0,d:0,l:0,r:0,a:0,b:0,st:0,se:0}),zr=class{constructor(t,e={}){this.canvas=t,this.g=new Iu(t),this.sys=e,this.hi=n_(),this.def=null,this.mode="attract",this.phase="title",this.t=0,this.prev=Br(),this.paused=!1,this.dirty=!0,this.power=1}hiFor(t){return this.hi[t]||0}load(t,e="attract"){this.def=t,this.mode=e,this.paused=!1,this.newGame("title")}newGame(t){let e=this.def,i={score:0,t:0,rng:e_(Math.random()*1e9|0),over:!1,demo:t!=="play"&&t!=="ready"},s=this.api(i);e.init(i,s),this.s=i,this.phase=t,this.pt=0,this.newHi=!1}api(t){let e=this;return{sfx:i=>{(!t.demo||e.mode==="play")&&e.sys.sfx&&e.sys.sfx(i,e.def.id)},over:()=>{t.over=!0},get demo(){return t.demo},hi:()=>e.hiFor(e.def.id)}}play(){this.mode="play",this.paused=!1,this.newGame("ready")}attract(){this.mode="attract",this.paused=!1,this.newGame("title")}step(t){let e=this.def;if(!e)return;let i={};for(let o in t)i[o]=t[o]&&!this.prev[o];this.prev={...t};let s={...t,p:i};if(this.paused){this.dirty=!0;return}this.t++,this.pt++;let r=this.s,a=this.api(r);if(this.mode==="attract")if(this.phase==="title")this.pt>150&&this.newGame("demo");else{let o=e.demo?e.demo(r,a):Br();o.p={};for(let c in o)c!=="p"&&(o.p[c]=o[c]&&!(this._dprev||{})[c]);this._dprev={...o},r.t++,e.update(r,o,a),(r.over||this.pt>960)&&this.newGame("title")}else if(this.phase==="title")(i.st||i.a)&&this.newGame("ready");else if(this.phase==="ready")this.pt>70&&(this.phase="play");else if(this.phase==="play"){if(r.t++,e.update(r,s,a),r.over){this.phase="over",this.pt=0;let o=e.id;r.score>(this.hi[o]||0)&&(this.hi[o]=r.score,i_(this.hi),this.newHi=!0),this.sys.onScore&&this.sys.onScore(o,r.score),this.sys.sfx&&this.sys.sfx("over",o)}}else this.phase==="over"&&(r.t++,e.after&&e.after(r,a),this.pt>50&&(i.st||i.a)&&(this.newGame("ready"),this.sys.sfx&&this.sys.sfx("start",e.id)));this.dirty=!0}draw(){let t=this.def,e=this.g,i=this.s;if(!t)return;e.ox=0,e.oy=0,t.draw(i,e),e.ox=0,e.oy=0;let s=t.ink||"#ffffff",r=t.shade||"#000000";this.phase==="title"?(e.dither(0,0,160,144,r,.5),this.drawTitle()):this.phase==="demo"?!this.noTag&&this.t>>5&1&&e.text("DEMO",157,134,s,{align:"right",shadow:r}):this.phase==="ready"?(e.rect(0,60,160,22,r),e.text(this.pt<45?"READY":"GO!",160/2,64,s,{align:"center",scale:2})):this.phase==="over"&&(e.dither(0,0,160,144,r,Math.min(.5,this.pt/40)),e.rect(0,46,160,52,r),e.text(t.overText||"GAME OVER",160/2,52,s,{align:"center",scale:2}),e.text("SCORE "+i.score,160/2,72,s,{align:"center"}),e.text(this.newHi?"NEW HIGH SCORE!":"HI "+this.hiFor(t.id),160/2,82,t.accent||s,{align:"center"}),this.pt>50&&this.t>>4&1&&e.text("PRESS START",160/2,104,s,{align:"center",shadow:r})),this.paused&&(e.dither(0,0,160,144,r,.6),e.rect(0,62,160,18,r),e.text("PAUSED",160/2,64,s,{align:"center",scale:2})),this.power<1&&(e.x.globalAlpha=1-this.power,e.clear("#000"),e.x.globalAlpha=1),this.dirty=!1}drawTitle(){let t=this.def,e=this.g,i=t.ink||"#ffffff",s=t.shade||"#000000";t.drawTitle&&t.drawTitle(e,this.t);let r=t.title.toUpperCase().split(" "),a=34-(r.length-1)*9;for(let o of r)e.text(o,160/2,a,i,{align:"center",scale:2,shadow:s}),a+=18;t.tag&&e.text(t.tag,160/2,a+2,t.accent||i,{align:"center",shadow:s}),this.t>>4&1&&e.text(this.mode==="play"?"PRESS START":"POCKET ARCADE",160/2,104,i,{align:"center",shadow:s}),e.text("HI "+this.hiFor(t.id),160/2,124,t.accent||i,{align:"center",shadow:s})}};var Rt={bg:"#04050b",star1:"#ffffff",star2:"#7fb4ff",star3:"#ffd98a",y:"#ffd23f",yd:"#d99a14",o:"#ff8a2a",r:"#ff3b5c",b:"#5ad1ff",m:"#ff4fa3",md:"#a4247a",w:"#ffffff",rock:"#9b7b62",rockD:"#5e4636",rockL:"#c9a888",c:"#3fe0ff",cd:"#1593b8",pl:"#3fb8a5",plD:"#1e6f66",pl2:"#9a6cf0",pl2D:"#56349e",hud:"#e9f1ff"},s_=at([".....yy.....","...yyyyyd...","..yyyybbyd..","ddyyyyyyyyyy","..yyyyyyyd..","...yyyyyd...",".....yy....."],{y:Rt.y,d:Rt.yd,b:Rt.b}),r_=[at(["..mmmm..",".mwmmwm.","mmmmmmmm","d.mddm.d","..d..d.."],{m:Rt.m,w:Rt.w,d:Rt.md}),at(["..mmmm..",".mwmmwm.","mmmmmmmm",".dmddmd.",".d....d."],{m:Rt.m,w:Rt.w,d:Rt.md})],a_=at([".ccccc.","cddcddc","ccccccc","cddcddc",".ccccc."],{c:Rt.c,d:Rt.cd}),o_=at(["...r...",".r.r.r.","..rrr..","rrrwrrr","..rrr..",".r.r.r.","...r..."],{r:Rt.r,w:Rt.w}),Dp=at(["..w..",".www.","wwbww",".www.","..w.."],{w:Rt.y,b:Rt.o}),c_=at(["..yy.","yyyyy","..yy."],{y:Rt.y}),Np={id:"star-courier",title:"Star Courier",genre:"Space adventure",tag:"DELIVER THE PARCELS",ink:"#ffffff",shade:"#04050b",accent:Rt.y,icon:["....##....","...####...","..##..##..","##########","..######..","...#..#..."],colors:[Rt.y,Rt.b,Rt.m,Rt.c],controls:{a:"Fire",b:"Dash",dpad:"Fly"},init(n){n.ship={x:24,y:72,inv:90,cd:0,dash:0,dcd:0},n.lives=3,n.sector=1,n.dist=0,n.parcels=0,n.power=0,n.shots=[],n.foes=[],n.rocks=[],n.bullets=[],n.items=[],n.fx=new an,n.rings=[],n.stars=[];for(let t=0;t<46;t++)n.stars.push({x:n.rng()*160,y:10+n.rng()*134,z:1+t%3});n.planet={x:120,y:44,r:22,kind:0},n.spawn=40,n.wave=0,n.shake=0},update(n,t,e){let i=n.ship,s=i.dash>0?2.6:1.45;t.l&&(i.x-=s),t.r&&(i.x+=s),t.u&&(i.y-=s),t.d&&(i.y+=s),i.x=ge(i.x,2,144),i.y=ge(i.y,12,134),i.cd>0&&i.cd--,i.inv>0&&i.inv--,i.dash>0&&i.dash--,i.dcd>0&&i.dcd--,t.a&&i.cd===0&&(i.cd=n.power>0?6:8,n.shots.push({x:i.x+11,y:i.y+3,vy:0}),n.power>0&&(n.shots.push({x:i.x+8,y:i.y+1,vy:-.5}),n.shots.push({x:i.x+8,y:i.y+5,vy:.5})),e.sfx("shoot")),t.p.b&&i.dcd===0&&(i.dash=18,i.dcd=80,i.inv=Math.max(i.inv,20),e.sfx("dash"),n.fx.burst(i.x,i.y+3,8,[Rt.o,Rt.y],{speed:1,vx:-1.5})),n.power>0&&n.power--,n.dist++,n.dist%2100===0&&(n.sector++,e.sfx("power"),n.rings.push({x:160/2,y:144/2,r:2,col:Rt.y}));let r=n.sector;for(let f of n.stars)f.x-=f.z*.35*(i.dash>0?2.2:1),f.x<0&&(f.x+=160,f.y=10+n.rng()*134);if(n.planet.x-=.06,n.planet.x<-40&&(n.planet.x=200,n.planet.y=30+n.rng()*70,n.planet.kind^=1,n.planet.r=14+n.rng()*14),--n.spawn<=0){let f=n.rng();if(f<.42){let u=n.rng()<.5?7:4;n.rocks.push({x:170,y:18+n.rng()*114,r:u,vx:-(.5+n.rng()*.5+r*.08),vy:(n.rng()-.5)*.4,a:n.rng()*6})}else if(f<.72){let u=24+n.rng()*94,d=3+Math.min(3,r);for(let m=0;m<d;m++)n.foes.push({x:168+m*14,y0:u,y:u,ph:m*.6,hp:1,t:0,kind:"drone"})}else f<.86?n.items.push({x:166,y:18+n.rng()*110,t:0,kind:"parcel"}):f<.95||r<2?n.foes.push({x:166,y:20+n.rng()*108,hp:2,t:0,kind:"mine",vy:(n.rng()-.5)*.3}):n.items.push({x:166,y:20+n.rng()*108,t:0,kind:"star"});n.spawn=Math.max(18,62-r*6)+n.rng()*30|0}for(let f of n.shots)f.x+=4,f.y+=f.vy;n.shots=n.shots.filter(f=>f.x<164&&!f.dead);for(let f of n.rocks)f.x+=f.vx,f.y+=f.vy,f.a+=.03,(f.y<14||f.y>140)&&(f.vy*=-1);for(let f of n.foes)if(f.t++,f.kind==="drone"){if(f.x-=.9+r*.1,f.y=f.y0+Math.sin(f.t*.06+f.ph)*14,r>=2&&f.t%(130-Math.min(60,r*10))===40&&f.x<150&&f.x>i.x+20){let u=i.x-f.x,d=i.y-f.y,m=Math.hypot(u,d)||1;n.bullets.push({x:f.x,y:f.y+2,vx:u/m*1.1,vy:d/m*1.1})}}else f.x-=.45,f.y+=f.vy;for(let f of n.bullets)f.x+=f.vx,f.y+=f.vy;for(let f of n.items)f.x-=.7,f.t++;let a=(f,u,d,m)=>(f.x-u)**2+(f.y-d)**2<m*m;for(let f of n.shots){for(let u of n.rocks)if(!u.dead&&a(f,u.x,u.y,u.r+1)){if(f.dead=!0,u.dead=!0,n.score+=u.r>5?20:u.r>3?50:100,n.fx.burst(u.x,u.y,u.r*2,[Rt.rockL,Rt.rock,Rt.rockD],{speed:.9}),u.r>2)for(let d=-1;d<=1;d+=2)n.rocks.push({x:u.x,y:u.y,r:u.r>5?4:2,vx:u.vx*1.1,vy:d*.6,a:0});e.sfx("rock");break}if(!f.dead){for(let u of n.foes)if(!u.dead&&a(f,u.x+4,u.y+3,5)){if(f.dead=!0,--u.hp<=0&&(u.dead=!0,n.score+=u.kind==="mine"?120:150,n.fx.burst(u.x+4,u.y+3,14,u.kind==="mine"?[Rt.r,Rt.o,Rt.y]:[Rt.m,Rt.w,Rt.md],{speed:1.3}),n.rings.push({x:u.x+4,y:u.y+3,r:1,col:u.kind==="mine"?Rt.o:Rt.m}),e.sfx("explode"),u.kind==="mine"))for(let d of n.foes)d!==u&&Math.hypot(d.x-u.x,d.y-u.y)<22&&(d.dead=!0,n.score+=150);break}}}let o=i.x+6,c=i.y+3,l=()=>{i.inv>0||(n.lives--,i.inv=130,n.shake=14,n.fx.burst(o,c,26,[Rt.y,Rt.o,Rt.r,Rt.w],{speed:1.6}),n.rings.push({x:o,y:c,r:2,col:Rt.y}),e.sfx("hit"),n.lives<=0&&(e.over(),i.dead=!0))};for(let f of n.rocks)!f.dead&&Math.hypot(f.x-o,f.y-c)<f.r+3&&(f.dead=!0,l());for(let f of n.foes)!f.dead&&Math.hypot(f.x+4-o,f.y+3-c)<6&&(f.dead=!0,l());for(let f of n.bullets)Math.hypot(f.x-o,f.y-c)<4&&(f.dead=!0,l());for(let f of n.items)Math.hypot(f.x+3-o,f.y+3-c)<8&&(f.dead=!0,f.kind==="parcel"?(n.parcels++,n.score+=250*Math.min(4,1+Math.floor(n.parcels/5)),n.fx.burst(f.x+3,f.y+3,10,[Rt.c,Rt.w],{speed:.8}),e.sfx("pickup")):(n.power=600,e.sfx("power"),n.rings.push({x:o,y:c,r:2,col:Rt.y})));n.rocks=n.rocks.filter(f=>!f.dead&&f.x>-12),n.foes=n.foes.filter(f=>!f.dead&&f.x>-12),n.bullets=n.bullets.filter(f=>!f.dead&&f.x>-4&&f.x<164&&f.y>8&&f.y<148),n.items=n.items.filter(f=>!f.dead&&f.x>-10),n.fx.update();for(let f of n.rings)f.r+=1.6;n.rings=n.rings.filter(f=>f.r<30),n.shake>0&&n.shake--,n.dist%60===0&&(n.score+=5)},draw(n,t){t.clear(Rt.bg),t.ox=n.shake?(n.shake&2)-1:0;let e=n.planet,i=e.kind?Rt.pl2:Rt.pl,s=e.kind?Rt.pl2D:Rt.plD;t.circle(e.x,e.y,e.r|0,s),t.circle(e.x-2,e.y-2,e.r-3|0,i),t.dither(Math.round(e.x-e.r),Math.round(e.y-e.r),Math.round(e.r*2),Math.round(e.r*2),Rt.bg,0),e.kind?(t.rect(e.x-e.r-8,e.y,e.r*2+16,1,Rt.pl2D),t.rect(e.x-e.r-4,e.y-1,e.r*2+8,1,Rt.pl2)):(t.rect(e.x-e.r+4,e.y+4,e.r*1.4,1,s),t.rect(e.x-e.r+7,e.y-6,e.r,1,s));for(let a of n.stars)t.px(a.x,a.y,a.z===3?Rt.star1:a.z===2?Rt.star2:Rt.star3);for(let a of n.items){let o=Math.sin(a.t*.12)*1.5;a.kind==="parcel"?t.spr(a_,a.x,a.y+o):t.spr(Dp,a.x,a.y+o)}for(let a of n.rocks)t.circle(a.x,a.y,a.r,Rt.rockD),t.circle(a.x-1,a.y-1,Math.max(1,a.r-1),Rt.rock),a.r>3&&(t.px(a.x+Math.cos(a.a)*a.r*.5,a.y+Math.sin(a.a)*a.r*.5,Rt.rockD),t.px(a.x-2,a.y-a.r+2,Rt.rockL),t.px(a.x+Math.cos(a.a+2)*2,a.y+Math.sin(a.a+2)*2,Rt.rockD));for(let a of n.foes)a.kind==="drone"?t.spr(r_[a.t>>3&1],a.x,a.y):t.spr(o_,a.x,a.y);for(let a of n.bullets)t.rect(a.x-1,a.y-1,3,3,Rt.md),t.px(a.x,a.y,Rt.m);for(let a of n.shots)t.rect(a.x,a.y,5,1,Rt.y),t.px(a.x+4,a.y,Rt.w);let r=n.ship;if(!r.dead&&!(r.inv>0&&r.inv>>2&1)){let a=n.t>>1&1;t.rect(r.x-3-a-(r.dash>0?4:0),r.y+3,3+a+(r.dash>0?4:0),1,Rt.o),t.px(r.x-1,r.y+2,Rt.r),t.px(r.x-1,r.y+4,Rt.r),t.spr(s_,r.x,r.y)}for(let a of n.rings)t.circle(a.x,a.y,a.r|0,a.col,!1);n.fx.draw(t),t.ox=0,t.rect(0,0,160,9,Rt.bg),t.text(String(n.score).padStart(6,"0"),2,1,Rt.hud),t.text("S"+n.sector,160/2,1,Rt.y,{align:"center"});for(let a=0;a<n.lives;a++)t.spr(c_,152-a*7,3);n.power>0&&(n.power>120||n.t>>2&1)&&t.spr(Dp,160/2+14,1)},demo(n){let t=n.ship,e=72,i=30,s=t.x+6,r=t.y+3,a=n.items.find(u=>u.x>s-4);a&&(e=a.y,i=Math.min(80,a.x-20));let o=n.foes.find(u=>u.x>s);!a&&o&&(e=o.y+2);let c=null,l=1e9;for(let u of n.rocks){let d=Math.hypot(u.x-s,u.y-r);u.x>s-6&&d<l&&(l=d,c=u)}for(let u of n.bullets){let d=Math.hypot(u.x-s,u.y-r);d<l&&(l=d,c=u)}let f={u:0,d:0,l:0,r:0,a:0,b:0,st:0,se:0};return c&&l<26&&(e=c.y>r?c.y-22:c.y+22),r<e-2?f.d=1:r>e+2&&(f.u=1),s<i-3?f.r=1:s>i+3&&(f.l=1),f.a=(n.t>>3)%3!==0?1:0,f}};var ce={snow:"#f3f7ff",snow2:"#dbe6f7",shade:"#b9c9e6",track:"#c9d6ee",red:"#ec3b52",redD:"#a51f35",yel:"#ffd23f",skin:"#ffcfa3",blue:"#2f6bff",blueD:"#1b3fa8",tree:"#1f9a5c",treeD:"#11663a",trunk:"#8a5a33",rock:"#7d8798",rockD:"#4f5868",ink:"#1b2238",ice:"#a8e3ff",flagR:"#ff4053",flagB:"#2f6bff",wood:"#a8713e",hud:"#1b2238",white:"#ffffff"},nr=n=>at(n,{r:ce.red,d:ce.redD,y:ce.yel,s:ce.skin,k:ce.ink,b:ce.blue}),l_=[nr(["...ss....","..yyy....","..rrr....",".drrrd...","..rrr....","..b.b....","kkkkkkkkk"]),nr(["...ss...","..yyy...","..rrrd..",".drrr...","..rrr...","..b.b.k.",".kkkkk..","kk......"]),nr(["...ss..","..yyy..",".drrrd.","..rrr..","..rrr..","..b.b..","..k.kk.",".k.k..."]),nr(["..ss...",".yyy...","drrrd..",".rrr...",".rrr...",".b.b...",".k.k...",".k.k..."])],h_=nr([".......","..ss...",".yyyr..","drrrrd.",".b.b...",".k.k...",".k.k..."]),u_=nr(["..ss...",".yyy...","drrrd..",".rrr...","b...b..","k...k..","......."]),f_=nr(["..........","..k.....k.","...k...k..",".ss.rrrb..",".yyyrrdb..","....k..k.."]),d_=at(["....g....","...ggg...","..ggGgg..","...ggg...","..gGggg..",".ggggGgg.","..ggggg..",".gggGgggg","ggggggggg","....t....","....t...."],{g:ce.tree,G:ce.treeD,t:ce.trunk}),p_=at(["..rrr..",".rRrrr.","rrrrRrr","RrrrrrR",".RRRRR."],{r:ce.rock,R:ce.rockD}),m_=at(["..wwww..",".wwwwww.","ssssssss"],{w:ce.white,s:ce.shade}),g_=at(["oooooooooooo","wWwwWwwwWwwo","oooooooooooo"],{o:"#6b4325",w:ce.wood,W:"#c48a52"}),kp=n=>at(["pff..","pfff.","pff..","p....","p....","p....","p...."],{p:ce.ink,f:n}),x_=[kp(ce.flagR),kp(ce.flagB)],Fp={id:"powder-run",title:"Powder Run",genre:"Downhill slalom",tag:"BEAT THE CLOCK",ink:"#1b2238",shade:"#f3f7ff",accent:ce.red,icon:["....##....","...####...","....##....","..######..","...#..#...","##########"],colors:[ce.red,ce.blue,ce.tree],controls:{dpad:"Steer",a:"Tuck",b:"Jump"},init(n){n.x=76,n.head=0,n.v=.6,n.z=0,n.vz=0,n.crash=0,n.turnT=0,n.dist=0,n.time=2700,n.gates=0,n.missed=0,n.combo=0,n.objs=[],n.tracks=[],n.fx=new an,n.nextGate=80,n.nextObj=40,n.gateSide=0,n.msg=null;for(let t=60;t<184;t+=18)this.spawnRow(n,t,!0)},spawnRow(n,t,e){let i=n.dist/600,s=e?1:1+(n.rng()<.4+i*.08?1:0)+(n.rng()<i*.05?1:0);for(let r=0;r<s;r++){let a=n.rng(),o=a<.5?"tree":a<.68?"rock":a<.82?"mogul":a<.9&&i>1?"log":a<.96?"ice":"tree",c=6+n.rng()*142;n.objs.push({kind:o,x:c,y:t,w:o==="log"?12:o==="tree"?9:o==="ice"?16:7})}},update(n,t,e){let i=n.dist/600;if(n.crash>0)n.crash--,n.v=0,n.crash===0&&(n.head=0,n.v=.4);else{t.p.l||t.p.r?(n.head=ge(n.head+(t.p.r?1:-1),-3,3),n.turnT=10):t.l||t.r?--n.turnT<=0&&(n.head=ge(n.head+(t.r?1:-1),-3,3),n.turnT=7):n.turnT=0;let l=t.a&&Math.abs(n.head)<=1&&n.z===0,f=[.25,.9,1.7,2.3][3-Math.abs(n.head)]*(l?1.35:1)*(1+Math.min(.5,i*.06));n.v+=(f-n.v)*(n.v<f?.025:.06),n.tuck=l,t.p.b&&n.z===0&&(n.vz=2.1,e.sfx("jump")),(n.z>0||n.vz>0)&&(n.z+=n.vz,n.vz-=.16,n.z<=0&&(n.z=0,n.vz=0,e.sfx("land"),n.fx.burst(n.x+3,46,6,[ce.white,ce.snow2],{speed:.7})))}let s=[-1,-.82,-.45,0,.45,.82,1][n.head+3],r=[.12,.58,.9,1,.9,.58,.12][n.head+3];n.x=ge(n.x+s*n.v*1.05+(n.slide||0),2,150),n.slide&&(n.slide*=.95);let a=r*n.v*1.6;n.dist+=a,n.time--,n.time<=0&&(n.time=0,e.over());for(let l of n.objs)l.y-=a;for(let l of n.tracks)l.y-=a;if(n.z===0&&n.crash===0&&n.tracks.push({x:n.x+2,y:46,x2:n.x+5}),n.tracks=n.tracks.filter(l=>l.y>-2),n.tracks.length>160&&n.tracks.shift(),n.objs=n.objs.filter(l=>l.y>-20),n.nextObj-=a,n.nextObj<=0&&(this.spawnRow(n,156,!1),n.nextObj=Math.max(9,20-i*1.2)+n.rng()*10),n.nextGate-=a,n.nextGate<=0){let l=Math.max(20,40-i*2.2),f=ge(n.gateSide?48+n.rng()*36:76+n.rng()*36,16+l/2,144-l/2);n.gateSide^=1,n.objs=n.objs.filter(u=>!(u.y>138&&u.y<174&&Math.abs(u.x-f)<l)),n.objs.push({kind:"gate",x:f-l/2,x2:f+l/2,y:158,col:n.gates%2,w:0,done:!1}),n.nextGate=72+n.rng()*30-Math.min(20,i*2)}let o=n.x+1,c=6;for(let l of n.objs){if(l.kind==="gate"){!l.done&&l.y<44&&(l.done=!0,n.x+3>l.x&&n.x+3<l.x2?(n.gates++,n.combo++,n.time+=150,n.bonus=(n.bonus||0)+50*Math.min(5,n.combo),e.sfx("gate"),n.msg={t:40,text:"+2.5S"}):(n.missed++,n.combo=0,n.time=Math.max(0,n.time-120),e.sfx("miss"),n.msg={t:40,text:"MISSED -2S"}));continue}let f=l.y,u=f+(l.kind==="tree"?6:0);if(!(f+(l.kind==="tree"?11:4)<41||u>47)&&!(o+c<l.x||o>l.x+l.w)){if(l.kind==="ice"){n.z===0&&(n.slide=s*.6+(n.slide||0)*.5);continue}if(l.kind==="mogul"){n.z===0&&!l.hit&&(l.hit=!0,n.vz=1.2,n.v*=.9);continue}n.crash>0||(l.kind==="rock"||l.kind==="log")&&n.z>2||l.kind==="tree"&&n.z>6||(n.crash=70,n.combo=0,n.z=0,n.vz=0,n.time=Math.max(0,n.time-60),e.sfx("crash"),n.fx.burst(n.x+4,44,16,[ce.white,ce.snow2,ce.red],{speed:1.2}),l.hit=!0,n.x+=l.x+l.w/2>n.x+4?-6:6)}}n.fx.update(),n.msg&&--n.msg.t<=0&&(n.msg=null),n.score=Math.floor(n.dist/8)+(n.bonus||0)},draw(n,t){t.clear(ce.snow);let e=Math.floor(n.dist)%24;for(let o=-e;o<144;o+=24)t.rect(10,o+6,18,1,ce.snow2),t.rect(92,o+17,26,1,ce.snow2),t.rect(130,o+2,12,1,ce.snow2),t.rect(54,o+12,9,1,ce.snow2);for(let o of n.tracks)t.px(o.x,o.y,ce.track),t.px(o.x2,o.y,ce.track);let i=n.objs.slice().sort((o,c)=>o.y-c.y),s=()=>{let o=n.head,c=39-Math.round(n.z);if(n.z>0&&t.rect(n.x+1,46,7,1,ce.shade),n.crash>0)t.spr(f_,n.x-1,42);else if(n.z>0)t.spr(u_,n.x,c);else if(n.tuck)t.spr(h_,n.x,c+1);else{let l=l_[3-Math.abs(o)];t.spr(l,(o>0&&Math.abs(o)<3,n.x),c,o>0)}},r=!1;for(let o of i)if(!r&&o.y>40&&(s(),r=!0),o.kind==="tree")t.rect(o.x+1,o.y+10,8,1,ce.shade),t.spr(d_,o.x,o.y);else if(o.kind==="rock")t.spr(p_,o.x,o.y);else if(o.kind==="mogul")t.spr(m_,o.x-1,o.y);else if(o.kind==="log")t.spr(g_,o.x,o.y);else if(o.kind==="ice")t.rect(o.x,o.y,o.w,4,ce.ice),t.rect(o.x+2,o.y+1,5,1,ce.white);else if(o.kind==="gate"){let c=x_[o.col];if(t.spr(c,o.x-1,o.y-6),t.spr(c,o.x2-1,o.y-6),!o.done)for(let l=o.x+3;l<o.x2-2;l+=4)t.px(l,o.y,ce.snow2)}r||s(),n.fx.draw(t),t.rect(0,0,160,10,ce.ink);let a=Math.ceil(n.time/60);t.text("TIME",3,2,"#8fa6d6"),t.text(String(a).padStart(2,"0"),30,2,a<=10&&n.t>>3&1?ce.flagR:ce.white),t.text(Math.floor(n.dist/8)+"M",160/2+6,2,ce.white,{align:"center"}),t.text("G"+n.gates,157,2,ce.yel,{align:"right"}),n.msg&&t.text(n.msg.text,160/2,56,n.msg.text[0]==="+"?ce.blueD:ce.redD,{align:"center"})},demo(n){let t={u:0,d:0,l:0,r:0,a:0,b:0,st:0,se:0},e=n.objs.find(r=>r.kind==="gate"&&!r.done&&r.y>44),i=e?(e.x+e.x2)/2-3:76;for(let r of n.objs)r.kind==="gate"||r.kind==="mogul"||r.kind==="ice"||r.y>44&&r.y<80&&Math.abs(r.x+r.w/2-(n.x+4))<9&&(i=r.x+r.w/2>n.x+4?r.x-12:r.x+r.w+6);let s=ge(Math.round((i-n.x)/10),-2,2);return s<n.head?t.l=(n.t&7)===0?1:0:s>n.head&&(t.r=(n.t&7)===0?1:0),t.a=Math.abs(n.head)<=1?1:0,t}};var Re={out:"#2a7f4f",g1:"#3fae5f",g2:"#37a056",line:"#f4fbf4",net:"#e9f2ea",netD:"#9fb5a4",post:"#5a4a3a",skin:"#ffcfa3",hair:"#5a3418",p:"#ffffff",pS:"#2f6bff",c:"#ff4a5c",cS:"#2b2b44",ball:"#e6ff3f",ballD:"#9ab51f",shadow:"#226e43",ink:"#0e2418",yel:"#ffe14a",hud:"#ffffff"},He={x0:42,x1:118,y0:14,y1:134,net:74},ml=.11,Bp=(n,t)=>[at(["..hh....",".hssh...","..ss....",".wwww.r.","swwwwsr.","..ww..r.","..bb....",".b..b...",".s..s..."],{h:Re.hair,s:Re.skin,w:n,b:t,r:"#c9c9c9"}),at(["..hh....",".hssh...","..ss....",".wwwwrrr","swwwws..","..ww....","..bb....",".b..b...",".s..s..."],{h:Re.hair,s:Re.skin,w:n,b:t,r:"#c9c9c9"}),at(["..hh....",".hssh...","..ss....",".wwww...","swwwws..","..ww....","..bb....",".b..b...","s....s.."],{h:Re.hair,s:Re.skin,w:n,b:t})],y_=Bp(Re.p,Re.pS),v_=Bp(Re.c,Re.cS),Hr=["MILO","RIKA","BRUNO","AYA","THE WALL"],Up=["0","15","30","40"];function Op(n,t){let e={...n};for(let i=0;i<400;i++)if(e.x+=e.vx,e.y+=e.vy,e.z+=e.vz,e.vz-=ml,e.z<0&&(e.z=0,e.vz=-e.vz*.62,e.vx*=.92,e.vy*=.92,e.b=(e.b||0)+1),t(e,i))return{...e,t:i};return{...e,t:400}}var zp={id:"rally-ace",title:"Rally Ace",genre:"Racket sport",tag:"CLIMB THE LADDER",ink:"#ffffff",shade:"#123a24",accent:Re.ball,icon:["..####....",".#....#...",".#....#...","..####....",".....#..#.","......#..."],colors:[Re.ball,Re.c,Re.g1],controls:{dpad:"Move",a:"Swing",b:"Lob"},init(n){n.p={x:80,y:124,swing:0,face:1},n.c={x:80,y:22,swing:0,face:1,react:0},n.level=0,n.pts=[0,0],n.games=[0,0],n.server=0,n.ball=null,n.state="serve",n.wait=50,n.lastHit=-1,n.fx=new an,n.call=null,n.rally=0},newPoint(n,t,e,i){n.state="point",n.wait=80,n.call=e,n.pts[t]++,t===0?(n.score+=100+n.rally*10,i.sfx("point")):i.sfx("lose");let[s,r]=n.pts;if((s>=4||r>=4)&&Math.abs(s-r)>=2){let a=s>r?0:1;n.games[a]++,n.pts=[0,0],n.server^=1,a===0&&(n.score+=500),n.call=a===0?"GAME!":"GAME "+Hr[n.level%Hr.length],n.games[a]>=3&&(a===0?(n.score+=2e3,n.level++,n.games=[0,0],n.call="MATCH! NEXT: "+Hr[n.level%Hr.length],n.wait=140):(n.lostMatch=!0,n.wait=100))}},scoreText(n){let[t,e]=n.pts;return t>=3&&e>=3?t===e?"DEUCE":t>e?"AD IN":"AD OUT":Up[Math.min(3,t)]+"-"+Up[Math.min(3,e)]},hit(n,t,e,i,s){let r=n.ball,a=t===0,o=a?1:Math.min(1,.55+n.level*.1),c=80+e*26+(r.x-(a?n.p.x:n.c.x))*1.2;!a&&n.rng()>o&&(c+=(n.rng()<.5?-1:1)*(30+n.rng()*10)),c=ge(c,He.x0-10,He.x1+10);let l=a?He.y0+12+n.rng()*22:He.y1-12-n.rng()*22,f=c-r.x,u=l-r.y,d=Math.hypot(f,u),m=i?1.45:2.25+(a?0:n.level*.08)+Math.min(.5,n.rally*.03),g=d/m;r.vx=f/g,r.vy=u/g,r.vz=(.5*ml*g*g-r.z)/g+(i?.4:0),i&&(r.vx*=.92,r.vy*=.92),r.b=0,n.lastHit=t,n.rally++,s.sfx("hitball"),n.fx.burst(r.x,r.y-r.z,5,[Re.ball,"#ffffff"],{speed:.8})},update(n,t,e){let i=n.p,s=n.c;i.swing>0&&i.swing--,s.swing>0&&s.swing--;let r=1.35;if(n.state!=="point"&&(t.l&&(i.x-=r,i.face=-1),t.r&&(i.x+=r,i.face=1),t.u&&(i.y-=r),t.d&&(i.y+=r)),i.x=ge(i.x,18,142),i.y=ge(i.y,He.net+8,138),n.state==="serve"){let a=n.server===0?i:s;a.x=a===i?ge(i.x,56,104):80+Math.sin(n.t*.03)*16,a.y=a===i?He.y1+4:He.y0-4,n.server===1&&i.y<He.y1-30&&(i.y=He.y1-30),n.ball={x:a.x+3,y:a.y-2,z:8+Math.abs(Math.sin(n.t*.12))*6,vx:0,vy:0,vz:0,b:0},--n.wait<=0&&(n.server===0&&(t.p.a||t.p.b)&&(i.swing=10,n.rally=0,n.state="rally",this.hit(n,0,(t.r?1:0)-(t.l?1:0),t.p.b,e)),n.server===1&&n.wait<-40&&(s.swing=10,n.rally=0,n.state="rally",this.hit(n,1,n.rng()*2-1,!1,e)))}else if(n.state==="rally"){let a=n.ball,o=a.y;if(a.x+=a.vx,a.y+=a.vy,a.z+=a.vz,a.vz-=ml,(o-He.net)*(a.y-He.net)<=0&&a.z<5){a.vy=-a.vy*.15,a.vx*=.3,a.y=He.net+(o>He.net?1:-1),e.sfx("miss"),this.newPoint(n,n.lastHit===0?1:0,"NET",e);return}if(a.z<=0){a.z=0,a.vz=-a.vz*.62,a.vx*=.92,a.vy*=.92,a.b++,e.sfx("bounce");let m=a.y>He.net?0:1,g=a.x>=He.x0&&a.x<=He.x1&&a.y>=He.y0&&a.y<=He.y1;if(a.b===1){if(!g||m===n.lastHit){this.newPoint(n,n.lastHit===0?1:0,"OUT",e);return}}else if(a.b>=2){this.newPoint(n,m===0?1:0,m===0?"MISSED":"WINNER!",e);return}}if(a.y<-10||a.y>154||a.x<-10||a.x>170){let m=a.y>He.net?0:1;a.b===0?this.newPoint(n,n.lastHit===0?1:0,"OUT",e):this.newPoint(n,m===0?1:0,"MISSED",e);return}let c=m=>{let g=m;return Math.abs(a.x-(g.x+3))<11&&Math.abs(a.y-(g.y+4))<9&&a.z<18};(t.p.a||t.p.b)&&i.swing===0&&(i.swing=12),i.swing>4&&n.lastHit!==0&&a.vy>0&&c(i)&&this.hit(n,0,(t.r?1:0)-(t.l?1:0),t.b,e);let l=n.level,f=.95+l*.12,u=80,d=26;if(n.lastHit===0&&a.vy<0){let m=Op(a,g=>g.y<s.y+4||g.b>=1&&g.z<12&&g.y<60);u=m.x-3,d=ge(m.y-4,8,He.net-12)}if(s.react>0?s.react--:(Math.abs(s.x-u)>1&&(s.x+=Math.sign(u-s.x)*Math.min(f,Math.abs(s.x-u))),Math.abs(s.y-d)>1&&(s.y+=Math.sign(d-s.y)*Math.min(f*.8,Math.abs(s.y-d)))),s.x=ge(s.x,18,142),s.y=ge(s.y,2,He.net-12),n.lastHit!==1&&a.vy<0&&c(s)&&(a.b===1||a.z>6||n.rng()<.3)){s.swing=12,s.react=Math.max(0,14-l*3);let m=n.rng()<.12,g=i.x<80?.6+n.rng()*.6:-.6-n.rng()*.6;this.hit(n,1,g,m,e)}}else if(n.state==="point"){let a=n.ball;if(a&&(a.x+=a.vx*.5,a.y+=a.vy*.5,a.z=Math.max(0,a.z+a.vz),a.vz-=ml,a.z===0&&(a.vz=Math.abs(a.vz)*.5)),--n.wait<=0){if(n.lostMatch){e.over(),n.wait=9999;return}n.state="serve",n.wait=40,n.call=null,n.rally=0,i.x=80,i.y=124,s.x=80,s.y=22}}n.fx.update()},draw(n,t){t.clear(Re.out);for(let c=He.y0-10;c<He.y1+10;c+=10)t.rect(He.x0-18,c,He.x1-He.x0+36,5,(c/10|0)&1?Re.g1:Re.g2);let e=Re.line,i=He;t.frame(i.x0,i.y0,i.x1-i.x0+1,i.y1-i.y0+1,e),t.rect(i.x0-12,i.y0,1,i.y1-i.y0+1,e),t.rect(i.x1+12,i.y0,1,i.y1-i.y0+1,e),t.rect(i.x0-12,i.y0,i.x1-i.x0+25,1,e),t.rect(i.x0-12,i.y1,i.x1-i.x0+25,1,e),t.rect(i.x0,i.net-30,i.x1-i.x0,1,e),t.rect(i.x0,i.net+30,i.x1-i.x0,1,e),t.rect(80,i.net-30,1,60,e),t.rect(79,i.y0,3,2,e),t.rect(79,i.y1-1,3,2,e);let s=[{q:n.c,spr:v_,top:!0},{q:n.p,spr:y_,top:!1}],r=n.ball,a=()=>{r&&(t.rect(r.x-1,r.y,3,1,Re.shadow),t.rect(r.x-1,r.y-r.z-1,2,2,Re.ball),t.px(r.x,r.y-r.z-1,"#ffffff"))},o=c=>{let l=c.q.swing>6?1:c.q.swing>0?0:(n.t>>3&1)*2*(n.state==="rally"?1:0);t.rect(c.q.x+1,c.q.y+8,6,1,Re.shadow),t.spr(c.spr[l===2?2:l],c.q.x,c.q.y,c.q.x>80==!c.top)};o(s[0]),r&&r.y<=i.net&&a(),t.rect(i.x0-16,i.net-1,i.x1-i.x0+33,3,Re.netD);for(let c=i.x0-16;c<i.x1+17;c+=2)t.px(c,i.net-1,Re.net);t.rect(i.x0-16,i.net-2,i.x1-i.x0+33,1,Re.net),t.rect(i.x0-17,i.net-4,2,6,Re.post),t.rect(i.x1+16,i.net-4,2,6,Re.post),r&&r.y>i.net&&a(),o(s[1]),n.fx.draw(t),t.rect(0,0,160,10,Re.ink),t.text("YOU "+n.games[0],3,2,Re.hud),t.text(n.games[1]+" "+Hr[n.level%Hr.length],157,2,"#ff8a96",{align:"right"}),t.text(this.scoreText(n),160/2,2,Re.yel,{align:"center"}),n.state==="serve"&&n.server===0&&n.t>>4&1&&t.text("A: SERVE",160/2,133,Re.hud,{align:"center"}),n.call&&(t.rect(0,64,160,11,Re.ink),t.text(n.call,160/2,66,Re.yel,{align:"center"}))},demo(n){let t={u:0,d:0,l:0,r:0,a:0,b:0,st:0,se:0},e=n.p,i=n.ball;if(n.state==="serve")return t.a=n.t%50===0?1:0,t;if(n.state!=="rally"||!i)return t;let s=77,r=122;if(n.lastHit===1&&i.vy>0){let a=Op(i,o=>o.y>e.y+2||o.b>=1&&o.z<12&&o.y>92);s=a.x-4,r=ge(a.y-5,84,136)}return e.x<s-1?t.r=1:e.x>s+1&&(t.l=1),e.y<r-1?t.d=1:e.y>r+1&&(t.u=1),Math.abs(i.x-(e.x+3))<9&&Math.abs(i.y-(e.y+4))<8&&i.vy>0&&n.lastHit===1&&(t.a=1,t.r=n.c.x<80?1:0,t.l=n.c.x>=80?1:0),t}};var kt=8,bt={sky:"#8fd8ff",sky2:"#b6e8ff",hillF:"#8fd9a6",hillN:"#5fbf7a",cloud:"#ffffff",grass:"#62d14f",grassD:"#3a9a3a",dirt:"#c17a3c",dirtD:"#9a5a2a",wood:"#d1925a",woodD:"#8f5a2c",fox:"#ff8a3d",foxD:"#d4602a",cream:"#ffe7c2",ink:"#2b1b12",berry:"#ff3d6e",leaf:"#2f9e44",gold:"#ffd23f",goldD:"#c98e12",beetle:"#7b4cff",beetleD:"#4a2aa8",bee:"#ffd23f",hog:"#8a5a3c",spring:"#ff5f8f",pole:"#f4f4f4",flag:"#ff4f6d",hud:"#ffffff",water:"#3fa7ff"},__=[at([".o....o.",".oo..oo.",".oooooo.","oeoooeoo","oocccooo",".occcoo.","..o..o..","..k..k.."],{o:bt.fox,c:bt.cream,e:bt.ink,k:bt.foxD}),at([".o....o.",".oo..oo.",".oooooo.","oeoooeoo","oocccooo",".occcoo.",".o....o.",".k....k."],{o:bt.fox,c:bt.cream,e:bt.ink,k:bt.foxD}),at([".o....o.",".oo..oo.",".oooooo.","oeoooeoo","oocccooo","ooccco.o","k.o..o..","...k.k.."],{o:bt.fox,c:bt.cream,e:bt.ink,k:bt.foxD})],b_=at([".cc","ooo","oo."],{o:bt.fox,c:bt.cream}),M_=[at(["..bbbb..",".bBbbBb.","bbbbbbbb","bBbbbbBb",".k.k.k.."],{b:bt.beetle,B:bt.beetleD,k:bt.ink}),at(["..bbbb..",".bBbbBb.","bbbbbbbb","bBbbbbBb","..k.k.k."],{b:bt.beetle,B:bt.beetleD,k:bt.ink})],S_=[at([".ww.ww.","..www..","yykyyky","ykyykyy",".yyyyy."],{w:"#ffffff",y:bt.bee,k:bt.ink}),at([".......",".wwwww.","yykyyky","ykyykyy",".yyyyy."],{w:"#ffffff",y:bt.bee,k:bt.ink})],w_=[at([".s.s.s..","s.s.s.s.","hhhhhhhs","hhhhhhek",".k..k..."],{s:"#5a3a24",h:bt.hog,e:"#ffcfa3",k:bt.ink}),at([".s.s.s..","s.s.s.s.","hhhhhhhs","hhhhhhek","..k..k.."],{s:"#5a3a24",h:bt.hog,e:"#ffcfa3",k:bt.ink})],Hp=at(["..g..",".rrr.","rrwrr","rrrrr",".rrr."],{g:bt.leaf,r:bt.berry,w:"#ffffff"}),E_=at(["..k..",".ddd.","ddddd",".ggg.",".gwg.","..g.."],{k:bt.ink,d:bt.goldD,g:bt.gold,w:"#ffffff"}),T_=[at(["pppppppp",".k.kk.k.","kkkkkkkk"],{p:bt.spring,k:bt.ink}),at(["pppppppp","kkkkkkkk"],{p:bt.spring,k:bt.ink})],A_=[at([".w.","wyw",".w.",".g."],{w:"#ffffff",y:bt.gold,g:bt.leaf}),at([".p.","pyp",".p.",".g."],{p:"#ff7ab8",y:bt.gold,g:bt.leaf})];function R_(n,t){let s=[],r=[],a=(m,g,x)=>{s[m]&&(s[m][g]=x)},o=m=>{let g=new Array(18).fill(0);for(let x=m;x<18;x++)g[x]=1;return g},c=0,l=15,f=(m,g=l)=>{for(let x=0;x<m;x++)s.push(o(g)),c++};f(10);let u=12+t*2;for(let m=0;m<u;m++){let g=n.rng(),x=Math.min(1,t/5);if(g<.16){let p=2+Math.floor(n.rng()*(2+x*2));for(let h=0;h<p;h++)s.push(new Array(18).fill(0)),c++;for(let h=0;h<p+2;h++)r.push({k:"berry",x:(c-p-1+h)*kt+2,y:(l-3-Math.sin(h/(p+1)*Math.PI)*2)*kt});f(4)}else if(g<.3){let h=c;f(8);let y=l-3-Math.floor(n.rng()*2);for(let b=2;b<6;b++)a(h+b,y,2);r.push({k:"acorn",x:(h+3)*kt+2,y:(y-2)*kt}),n.rng()<.5+x*.3&&r.push({k:"beetle",x:(h+6)*kt,y:(l-1)*kt,dir:-1})}else if(g<.42){l=ge(l+(n.rng()<.5?-2:2),9,15),f(5);for(let h=0;h<3;h++)r.push({k:"berry",x:(c-4+h)*kt+2,y:(l-2)*kt})}else if(g<.54){let p=c;f(9),r.push({k:n.rng()<.3+x*.3?"hog":"beetle",x:(p+5)*kt,y:(l-1)*kt,dir:-1}),n.rng()<.4+x*.4&&r.push({k:"bee",x:(p+3)*kt,y:(l-5)*kt,home:(l-5)*kt});for(let h=0;h<2;h++)r.push({k:"flower",x:(p+1+h*6)*kt+2,y:(l-1)*kt+4})}else if(g<.66){let p=c;f(10),r.push({k:"spring",x:(p+2)*kt,y:(l-1)*kt+5});let h=Math.max(4,l-7);for(let y=4;y<9;y++)a(p+y,h,2);for(let y=5;y<8;y++)r.push({k:"berry",x:(p+y)*kt+2,y:(h-1)*kt});r.push({k:"acorn",x:(p+8)*kt+2,y:(h-2)*kt})}else if(g<.78){let p=7+Math.floor(x*3),h=c;for(let y=0;y<p;y++)s.push(new Array(18).fill(0)),c++;for(let y=1;y<p-1;y+=3)a(h+y,l-2-y%2,3),a(h+y+1,l-2-y%2,3),r.push({k:"berry",x:(h+y)*kt+5,y:(l-4-y%2)*kt});x>.3&&r.push({k:"bee",x:(h+p/2)*kt,y:(l-6)*kt,home:(l-6)*kt}),f(3)}else if(g<.9){let p=c;f(8);for(let h=0;h<4;h++)for(let y=0;y<=h;y++)a(p+2+h,l-1-y,1);r.push({k:"acorn",x:(p+5)*kt+2,y:(l-7)*kt})}else{let p=c;f(7);for(let h=0;h<5;h++)r.push({k:"berry",x:(p+1+h)*kt+2,y:(l-2)*kt});r.push({k:"flower",x:(p+3)*kt,y:(l-1)*kt+4})}}l=15,f(14,15);let d=(c-8)*kt;return{cols:s,ents:r,w:c,rows:18,flagX:d,startY:13*kt}}var Gp={id:"pips-meadow",title:"Pip's Meadow",genre:"Animal platformer",tag:"HOP TO THE FLAG",ink:"#ffffff",shade:"#2b6a3a",accent:bt.gold,icon:[".#....#...",".##..##...",".######...","#.###.#.##","########..",".##..##..."],colors:[bt.fox,bt.berry,bt.grass],controls:{dpad:"Walk",a:"Jump",b:"Run"},init(n){n.levelNo=1,n.lives=3,n.fx=new an,n.berries=0,this.load(n)},load(n){n.L=R_(n,n.levelNo),n.ents=n.L.ents.map(t=>({...t,vx:t.dir?-.35-n.levelNo*.03:0,t:0,alive:!0})),n.pip={x:16,y:n.L.startY,vx:0,vy:0,on:!1,coyote:0,buf:0,face:1,inv:60,dead:0},n.cam=0,n.clear=0},solid(n,t,e,i,s){let r=Math.floor(t/kt),a=Math.floor(e/kt);if(r<0)return!0;let o=n.L.cols[r];if(!o||a<0||a>=n.L.rows)return!1;let c=o[a];return c===1||c===2?!0:c===3?i&&s<=a*kt+.01:!1},update(n,t,e){let i=n.pip;if(n.clear>0){n.clear++,i.vx=.8,i.x+=i.vx,i.y<n.L.startY&&(i.y+=1.5),n.clear===2&&(n.score+=1e3+Math.max(0,600-Math.floor(n.t/10)),e.sfx("power")),n.clear>110&&(n.levelNo++,this.load(n));return}if(i.dead>0){if(i.dead++,i.y+=i.vy,i.vy+=.2,i.dead>80){if(n.lives<=0){e.over(),i.dead=1;return}let x=n.L;n.ents.forEach(p=>{p.k!=="berry"&&p.k!=="acorn"&&(p.alive=p.alive)}),i.x=Math.max(16,Math.floor((i.respawn||16)/kt)*kt),i.y=0,i.vx=0,i.vy=0,i.dead=0,i.inv=90;for(let p=0;p<x.rows*kt;p+=2)if(this.solid(n,i.x+4,p+8,!0,p+7)){i.y=p;break}}return}let r=t.b?1.9:1.25,a=i.on?.14:.09;t.l?(i.vx=Math.max(-r,i.vx-a),i.face=-1):t.r?(i.vx=Math.min(r,i.vx+a),i.face=1):i.vx*=i.on?.78:.95,Math.abs(i.vx)<.03&&(i.vx=0),i.coyote=i.on?6:i.coyote-1,i.buf=t.p.a?6:i.buf-1,i.buf>0&&i.coyote>0&&(i.vy=-3.7,i.buf=0,i.coyote=0,i.on=!1,e.sfx("jump")),!t.a&&i.vy<-1.2&&(i.vy*=.6),i.vy=Math.min(3.4,i.vy+.22),i.x+=i.vx;let o=i.x+1,c=i.x+6,l=i.y+1,f=i.y+7.9;i.vx>0&&(this.solid(n,c,l)||this.solid(n,c,f))&&(i.x=Math.floor(c/kt)*kt-7,i.vx=0),i.vx<0&&(this.solid(n,o,l)||this.solid(n,o,f))&&(i.x=Math.floor(o/kt)*kt+kt-1,i.vx=0),i.x<n.cam&&(i.x=n.cam,i.vx=0);let u=i.y+8;i.y+=i.vy,i.on=!1;let d=i.x+1.5,m=i.x+5.5;i.vy>=0&&(this.solid(n,d,i.y+8,!0,u)||this.solid(n,m,i.y+8,!0,u))?(i.y=Math.floor((i.y+8)/kt)*kt-8,i.vy=0,i.on=!0,i.respawn=i.x):i.vy<0&&(this.solid(n,d,i.y+1)||this.solid(n,m,i.y+1))&&(i.y=Math.floor((i.y+1)/kt)*kt+kt-1,i.vy=.5),i.inv>0&&i.inv--;let g=()=>{i.inv>0||(n.lives--,i.dead=1,i.vy=-3,e.sfx("hit"),n.fx.burst(i.x+4,i.y+4,12,[bt.fox,bt.cream],{speed:1.2}))};i.y>n.L.rows*kt+8&&(n.lives--,i.dead=40,i.vy=0,e.sfx("fall"));for(let x of n.ents){if(!x.alive)continue;if(x.t++,x.k==="beetle"||x.k==="hog"){x.x+=x.vx;let b=x.vx>0?x.x+8:x.x-1;(!this.solid(n,b,x.y+9,!0,x.y+8)||this.solid(n,b,x.y+4))&&(x.vx=-x.vx)}else x.k==="bee"&&(x.x+=Math.sin(x.t*.02)*.5,x.y=x.home+Math.sin(x.t*.07)*10);let p=x.k==="berry"||x.k==="acorn"?5:8,h=x.k==="spring"?3:x.k==="berry"?5:x.k==="acorn"?6:5;i.x+6>x.x&&i.x+1<x.x+p&&i.y+8>x.y&&i.y+1<x.y+h&&(x.k==="berry"?(x.alive=!1,n.score+=10,n.berries++,e.sfx("coin"),n.fx.burst(x.x+2,x.y+2,4,[bt.berry,"#fff"],{speed:.6}),n.berries%50===0&&(n.lives++,e.sfx("power"))):x.k==="acorn"?(x.alive=!1,n.score+=100,e.sfx("pickup"),n.fx.burst(x.x+2,x.y+3,8,[bt.gold,"#fff"],{speed:.9})):x.k==="spring"?i.vy>0&&(i.vy=-5.6,x.t=-8,e.sfx("spring")):x.k==="flower"||(i.vy>.4&&i.y+6<x.y+3&&x.k!=="hog"?(x.alive=!1,i.vy=t.a?-4:-2.6,n.score+=100,e.sfx("stomp"),n.fx.burst(x.x+4,x.y+2,8,[x.k==="bee"?bt.bee:bt.beetle,"#fff"],{speed:1})):g()))}i.x>=n.L.flagX-4&&(n.clear=1,e.sfx("chest")),n.cam=ge(Math.max(n.cam,i.x-60),0,n.L.w*kt-160),n.fx.update()},draw(n,t){t.clear(bt.sky),t.rect(0,86,160,30,bt.sky2);let e=n.cam;for(let o=0;o<5;o++){let c=((o*70-e*.15)%350+350)%350-40;t.rect(c,22+o%3*9,22,4,bt.cloud),t.rect(c+4,19+o%3*9,12,3,bt.cloud)}for(let o=-1;o<6;o++){let c=Math.round(o*60-e*.3%60);t.circle(c+30,112,34,bt.hillF)}for(let o=-1;o<6;o++){let c=Math.round(o*46-e*.55%46);t.circle(c+20,122,24,bt.hillN)}let i=Math.floor(e/kt),s=i+Math.ceil(160/kt)+1;for(let o=i;o<=s;o++){let c=n.L.cols[o];if(c)for(let l=0;l<n.L.rows;l++){let f=c[l];if(!f)continue;let u=o*kt-e,d=l*kt;if(f===1){let m=!c[l-1];t.rect(u,d,kt,kt,bt.dirt),t.px(u+(o*7+l*3)%6+1,d+3+o%3,bt.dirtD),t.px(u+(o*5+l)%5+2,d+6,bt.dirtD),m&&(t.rect(u,d,kt,3,bt.grass),t.rect(u,d+3,kt,1,bt.grassD),t.px(u+o%4,d-1,bt.grass),t.px(u+4+o%3,d-1,bt.grass))}else f===2?(t.rect(u,d,kt,4,bt.wood),t.rect(u,d+4,kt,1,bt.woodD),t.px(u+3,d+1,bt.woodD),(!n.L.cols[o-1]||n.L.cols[o-1][l]!==2)&&t.rect(u,d,1,5,bt.woodD)):f===3&&(t.rect(u,d+1,kt,3,bt.cloud),t.rect(u+1,d,kt-2,1,bt.cloud),t.rect(u,d+4,kt,1,"#cfe9ff"))}}let r=n.L.flagX-e;if(r>-10&&r<170){t.rect(r,40,1,80,bt.pole),t.circle(r,39,1,bt.gold);let o=n.t>>3&1;t.rect(r+1,42,10,6+o,bt.flag),t.rect(r+3,44,3,2,"#ffffff")}for(let o of n.ents){if(!o.alive)continue;let c=o.x-e;if(c<-10||c>170)continue;let l=o.t>>3&1;o.k==="berry"?t.spr(Hp,c,o.y+(n.t+o.x>>4&1)):o.k==="acorn"?t.spr(E_,c,o.y+(n.t>>4&1)):o.k==="beetle"?t.spr(M_[l],c,o.y+3,o.vx>0):o.k==="hog"?t.spr(w_[l],c,o.y+3,o.vx>0):o.k==="bee"?t.spr(S_[o.t>>2&1],c,o.y,Math.cos(o.t*.02)>0):o.k==="spring"?t.spr(T_[o.t<0?1:0],c,o.y-(o.t<0?-1:0)):o.k==="flower"&&t.spr(A_[o.x>>3&1],c,o.y)}let a=n.pip;if(!(a.inv>0&&a.inv>>2&1)||a.dead){let o=a.on?Math.abs(a.vx)>.2?n.t>>3&1:0:2,c=a.x-e;t.spr(b_,a.face>0?c-2:c+7,a.y+4,a.face<0),t.spr(__[o],c,a.y,a.face<0)}n.fx.list.forEach(o=>t.px(o.x-e,o.y,o.col)),t.text(String(n.score).padStart(6,"0"),3,2,bt.hud,{shadow:"#2b6a3a"}),t.spr(Hp,62,2),t.text("\xD7"+n.berries,69,2,bt.hud,{shadow:"#2b6a3a"}),t.text("W"+n.levelNo,112,2,bt.gold,{shadow:"#2b6a3a"});for(let o=0;o<Math.min(5,n.lives);o++)t.rect(154-o*6,3,4,4,bt.fox);n.clear>0&&(t.rect(0,56,160,16,"#2b6a3a"),t.text("MEADOW CLEAR!",160/2,61,bt.gold,{align:"center"}))},demo(n){let t={u:0,d:0,l:0,r:1,a:0,b:0,st:0,se:0},e=n.pip,i=e.x+14,s=!this.solid(n,i,e.y+10,!0,e.y+8)&&!this.solid(n,i+8,e.y+10,!0,e.y+8),r=this.solid(n,e.x+10,e.y+4),a=n.ents.some(o=>o.alive&&(o.k==="beetle"||o.k==="hog"||o.k==="bee")&&o.x-e.x>0&&o.x-e.x<22&&Math.abs(o.y-e.y)<20);return e.on&&(s||r||a)&&(t.a=1),!e.on&&e.vy<0&&(t.a=1),t.b=n.t%200<120?1:0,t}};var Ot={sky:"#2a1d3d",sky2:"#3b2752",rock:"#6b4a3a",rockL:"#8a6248",rockD:"#4a3128",seam:"#57392d",soil:"#7a5440",gold:"#ffd23f",goldD:"#c98e12",goldL:"#fff2a8",gem:"#3fe0ff",gemD:"#1593b8",ruby:"#ff3b6e",rubyD:"#a81c45",stone:"#a3a3b8",stoneD:"#6c6c84",bone:"#f2e6c8",boneD:"#bba982",mole:"#9a6a4a",moleD:"#5e3a26",nose:"#ff8fb1",rope:"#e8d6b0",hook:"#d9e2f0",hookD:"#8794a8",cart:"#c0563a",cartD:"#7a2e1c",wood:"#a8713e",lamp:"#ffb43f",hud:"#fff7e0",ink:"#1a1024",tnt:"#e8433a",fuse:"#ffd23f",bag:"#d9b27a",bagD:"#9a7444"},C_=at(["....hhhh....","...hHHHHh...","..wwwwwwww..","cccccccccccc","cCCCCCCCCCCc","cccccccccccc",".kk......kk.",".kk......kk."],{h:Ot.hookD,H:Ot.hook,w:Ot.wood,c:Ot.cart,C:Ot.cartD,k:Ot.ink}),P_=at(["..yy..",".yyyy.",".ssss.",".sksk.","..ss..",".bbbb.","bbbbbb"],{y:Ot.lamp,s:"#ffcfa3",k:Ot.ink,b:"#3a6bd1"}),I_=[at(["..h..",".hhh.","h.h.h","h...h",".h.h."],{h:Ot.hook}),at(["..h..",".hhh.",".hhh.","h.h.h",".hhh."],{h:Ot.hook})],gl={nug:{w:6,h:5,wt:2,val:60,spr:at([".ggg..","gGggg.","gggLgg","ggggGg",".gggg."],{g:Ot.gold,G:Ot.goldD,L:Ot.goldL})},gold:{w:12,h:10,wt:6,val:250,spr:at(["...gggg.....","..gggggggg..",".gggLggggGg.","gggLLgggggGg","gggggggggggg","ggGgggggLggg","gggggggggggG",".ggggGggggg.","..gggggggg..","....gggg...."],{g:Ot.gold,G:Ot.goldD,L:Ot.goldL})},gem:{w:6,h:6,wt:1,val:400,spr:at([".cccc.","cWcccc","cccccD","DcccDD",".DccD.","..DD.."],{c:Ot.gem,D:Ot.gemD,W:"#ffffff"})},ruby:{w:6,h:6,wt:1,val:600,spr:at([".rrrr.","rWrrrr","rrrrrD","DrrrDD",".DrrD.","..DD.."],{r:Ot.ruby,D:Ot.rubyD,W:"#ffffff"})},stone:{w:10,h:8,wt:7,val:12,spr:at(["..ssssss..",".sSssssss.","ssssssSsss","sssSssssss","ssssssssSs","sSssssssss",".ssssSsss.","..ssssss.."],{s:Ot.stone,S:Ot.stoneD})},pebble:{w:6,h:5,wt:3,val:5,spr:at([".ssss.","sSssss","ssssSs","ssssss",".ssss."],{s:Ot.stone,S:Ot.stoneD})},bone:{w:11,h:5,wt:3,val:150,spr:at(["bb.......bb","bBbbbbbbbBb",".bbbbbbbbb.","bBbbbbbbbBb","bb.......bb"],{b:Ot.bone,B:Ot.boneD})},bag:{w:7,h:7,wt:2,val:-1,spr:at(["..kk...",".bbbb..","bbbbbb.","bb?bbbb","bbbbbbb","bBbbbBb",".bbbbb."],{k:Ot.ink,b:Ot.bag,B:Ot.bagD,"?":Ot.ink})},mole:{w:9,h:6,wt:2,val:30,spr:at(["..mmmm...",".mmmmmmk.","mmmmmmmmn","mMmmmmmm.",".mmmmmm..",".k.k..k.."],{m:Ot.mole,M:Ot.moleD,k:Ot.ink,n:Ot.nose})},tnt:{w:7,h:8,wt:2,val:0,spr:at(["...f...","..f....","ttttttt","tWWWWWt","tWtWtWt","tWWWWWt","ttttttt","ttttttt"],{t:Ot.tnt,W:"#ffffff",f:Ot.fuse})}},$i={x:80,y:22},Vp={id:"lode-hook",title:"Lode Hook",genre:"Fast retrieval",tag:"MAKE THE QUOTA",ink:"#fff7e0",shade:"#2a1d3d",accent:Ot.gold,icon:["...##.....","...##.....","....#.....","...###....","..#.#.#...","..#...#..."],colors:[Ot.gold,Ot.gem,Ot.ruby],controls:{a:"Drop hook",b:"Blast load",dpad:"\u2014"},init(n){n.level=1,n.money=0,n.tnt=2,n.fx=new an,n.pops=[],this.setup(n)},setup(n){let t=n.level;n.quota=650+(t-1)*550+(t-1)*(t-1)*120,n.time=3600,n.ang=0,n.dir=1,n.len=10,n.state="swing",n.held=null,n.flash=0,n.clear=0,n.items=[];let e=13+Math.min(8,t*2),i=400,s=["nug","nug","gold","stone","stone","pebble","gem","bone","bag","nug","pebble","mole","tnt","gold","ruby"];for(let r=0,a=0;r<e&&a<i;a++){let o=s[Math.floor(n.rng()*s.length)];o==="ruby"&&t<2&&(o="gem"),o==="mole"&&t<2&&(o="nug");let c=gl[o],l=6+n.rng()*(148-c.w),f=44+n.rng()*(92-c.h);n.items.some(u=>l<u.x+u.w+3&&l+c.w+3>u.x&&f<u.y+u.h+3&&f+c.h+3>u.y)||(n.items.push({kind:o,x:l,y:f,w:c.w,h:c.h,vx:o==="mole"?n.rng()<.5?-.4:.4:0,alive:!0}),r++)}},tip(n){return{x:$i.x+Math.sin(n.ang)*n.len,y:$i.y+Math.cos(n.ang)*n.len}},explode(n,t,e,i){i.sfx("boom"),n.shake=12,n.fx.burst(t,e,28,[Ot.tnt,Ot.fuse,"#ffffff",Ot.lamp],{speed:2,life:30});for(let s of n.items){if(!s.alive)continue;let r=s.x+s.w/2-t,a=s.y+s.h/2-e;r*r+a*a<484&&(s.alive=!1,n.fx.burst(s.x+s.w/2,s.y+s.h/2,6,[Ot.stone,Ot.rock],{speed:1}),s.kind==="tnt"&&this.explode(n,s.x+3,s.y+4,i))}},update(n,t,e){if(n.shake&&n.shake--,n.clear){n.clear++,n.clear===2&&(e.sfx("cash"),n.score+=Math.floor(n.time/60)*10),n.clear>120&&(n.level++,n.tnt++,this.setup(n));return}if(n.time--,n.time<=0){if(n.time=0,n.money>=n.quota){n.clear=1;return}e.over();return}n.money>=n.quota&&!n.met&&(n.met=!0,e.sfx("power"),n.pops.push({x:80,y:40,t:50,text:"QUOTA MET!"}));for(let i of n.items)i.alive&&i.kind==="mole"&&i!==n.held&&(i.x+=i.vx,(i.x<4||i.x>156-i.w)&&(i.vx=-i.vx));if(n.state==="swing")n.ang+=n.dir*.028*(1+Math.min(.5,n.level*.05)),Math.abs(n.ang)>1.3&&(n.ang=Math.sign(n.ang)*1.3,n.dir=-n.dir),t.p.a&&(n.state="out",e.sfx("claw"));else if(n.state==="out"){n.len+=3.2;let i=this.tip(n);(i.x<0||i.x>160||i.y>144)&&(n.state="in");for(let s of n.items)if(s.alive&&i.x>s.x-1&&i.x<s.x+s.w+1&&i.y>s.y-1&&i.y<s.y+s.h+1){if(s.kind==="tnt"){s.alive=!1,this.explode(n,s.x+3,s.y+4,e),n.state="in";break}n.held=s,n.state="in",e.sfx("grab");break}}else if(n.state==="in"){let s=3.6/(1+(n.held?gl[n.held.kind].wt:0)*.42)*(1+(n.level>3?.1:0));if(n.len-=s,(n.t&7)===0&&e.sfx("reel"),n.held){let r=this.tip(n);n.held.x=r.x-n.held.w/2,n.held.y=r.y+1}if(t.p.b&&n.held&&n.tnt>0){n.tnt--;let r=n.held;r.alive=!1,n.held=null,e.sfx("boom"),n.shake=8,n.fx.burst(r.x+r.w/2,r.y+r.h/2,16,[Ot.tnt,Ot.fuse,"#ffffff"],{speed:1.6})}if(n.len<=10&&(n.len=10,n.state="swing",n.held)){let r=n.held;r.alive=!1,n.held=null;let a=gl[r.kind].val,o;if(r.kind==="bag"){let c=n.rng();c<.25?(n.tnt++,a=0,o="+1 TNT"):c<.4?(n.time+=600,a=0,o="+10S LAMP"):a=50+Math.floor(n.rng()*6)*100}r.kind==="mole"&&(a+=0),n.money+=a,n.score+=a,a>0&&(e.sfx(a>=250?"gem":"cash"),o=o||"$"+a),n.pops.push({x:$i.x,y:$i.y-6,t:40,text:o||"NOTHING"})}}for(let i of n.pops)i.t--,i.y-=.3;n.pops=n.pops.filter(i=>i.t>0),n.fx.update()},draw(n,t){t.ox=n.shake?(n.shake&2)-1:0,t.clear(Ot.sky),t.rect(0,0,160,12,Ot.ink),t.rect(0,30,160,4,Ot.wood);for(let s=4;s<160;s+=16)t.rect(s,30,1,4,"#7a5030");t.rect(0,34,160,110,Ot.rock);for(let s=0;s<9;s++){let r=44+s*12+s*7%5;for(let a=0;a<160;a+=2)t.px(a,r+Math.round(Math.sin(a*.07+s)*2),Ot.seam)}for(let s=0;s<70;s++)t.px(s*53%160,36+s*97%106,s%3?Ot.rockD:Ot.rockL);t.spr(P_,$i.x-18,15),t.spr(C_,$i.x-6,22);let e=this.tip(n);t.line($i.x,$i.y+2,e.x,e.y,Ot.rope);for(let s of n.items)s.alive&&t.spr(gl[s.kind].spr,s.x,s.y,s.kind==="mole"&&s.vx>0);t.spr(I_[n.held?1:0],e.x-2,e.y-1),n.fx.draw(t);for(let s of n.pops)t.text(s.text,s.x,s.y,Ot.goldL,{align:"center",shadow:Ot.ink});t.ox=0,t.text("$"+n.money,3,2,n.money>=n.quota?Ot.gold:Ot.hud),t.text("/"+n.quota,3+(String(n.money).length+1)*6,2,"#a891c8");let i=Math.ceil(n.time/60);t.text(String(i),157,2,i<=10&&n.t>>3&1?Ot.tnt:Ot.lamp,{align:"right"});for(let s=0;s<Math.min(6,n.tnt);s++)t.rect(120-s*5,3,3,5,Ot.tnt);t.text("L"+n.level,108-Math.min(6,n.tnt)*5,2,"#a891c8",{align:"right"}),n.clear&&(t.rect(0,62,160,16,Ot.ink),t.text("SEAM "+n.level+" CLEARED",160/2,67,Ot.gold,{align:"center"}))},demo(n){let t={u:0,d:0,l:0,r:0,a:0,b:0,st:0,se:0};if(n.state==="swing"){let e=Math.sin(n.ang),i=Math.cos(n.ang);for(let s of n.items){if(!s.alive||s.kind==="tnt"||s.kind==="stone")continue;let r=s.x+s.w/2-$i.x,a=s.y+s.h/2-$i.y,o=r*e+a*i,c=Math.abs(r*i-a*e);if(o>0&&c<s.w/2){t.a=1;break}}}else n.state==="in"&&n.held&&n.held.kind==="stone"&&n.tnt>0&&(t.b=1);return t}};var te=16,kn=24,Zi=22,Wt={road:"#3a3f5c",roadL:"#4a5070",lane:"#f2e27a",walk:"#8a8fae",walkD:"#6f7494",grass:"#3f9a63",grassD:"#2f7a4c",roof:["#e86a5a","#5aa0e8","#e8b85a","#a07ae8","#5ae0b0","#e87ab8"],roofD:["#a8473b","#3b6fa8","#a8823b","#6f4fa8","#3ba07c","#a84f80"],win:"#ffe9a0",winD:"#2a2f48",shop:"#ff4f6d",door:"#ffd23f",ink:"#151829",scoot:"#ff4f6d",scootD:"#a82a40",helm:"#ffffff",car:["#5ad1ff","#ffd23f","#9cff5a","#ff8a3d","#e9e9f5"],hud:"#ffffff",bowl:"#ffffff",broth:"#ffb43f",steam:"#d9e2ff",water:"#2f6fd1",tree:"#2f8a52"};function L_(n){let t=[];for(let r=0;r<Zi;r++)t.push(new Array(kn).fill(1));let e=[1,6,11,16,22],i=[1,5,10,15,20];for(let r of e)for(let a=1;a<Zi-1;a++)t[a][r]=0;for(let r of i)for(let a=1;a<kn-1;a++)t[r][a]=0;for(let r=0;r<6;r++){let a=Math.floor(n()*4),o=Math.floor(n()*4),c=e[a],l=e[a+1],f=i[o],u=i[o+1];if(n()<.5){let d=Math.floor((f+u)/2);for(let m=c;m<=l;m++)t[d][m]=0}else{let d=Math.floor((c+l)/2);for(let m=f;m<=u;m++)t[m][d]=0}}for(let r=0;r<3;r++){let a=Math.floor(n()*4),o=Math.floor(n()*4);for(let c=i[o]+1;c<i[o+1];c++)for(let l=e[a]+1;l<e[a+1];l++)t[c][l]===1&&(t[c][l]=r===0?3:2)}let s=[];for(let r=0;r<Zi;r++)for(let a=0;a<kn;a++){if(t[r][a]!==1)continue;t[r+1]&&t[r+1][a]===0&&s.push({x:a,y:r})}return{m:t,doors:s,color:t.map((r,a)=>r.map((o,c)=>(c*7+a*13+c*a%5)%6))}}var D_=[at(["...hh....","...hhk...",".ssss....","s.sssss..","kkk...kkk","kwk...kwk"],{h:Wt.helm,k:Wt.ink,s:Wt.scoot,w:"#9aa0c0"}),at(["...hh....","...hhk...",".ssss....","s.sssss..","kkk...kkk","k.k...k.k"],{h:Wt.helm,k:Wt.ink,s:Wt.scoot,w:"#9aa0c0"})],N_=[at([".hh.","hhhh","shhs","ssss",".kk.",".kk.",".ss.",".kk."],{h:Wt.helm,k:Wt.ink,s:Wt.scoot}),at([".kk.",".ss.","ssss","shhs","hhhh",".hh.",".kk.",".kk."],{h:Wt.helm,k:Wt.ink,s:Wt.scoot})],Wp=at([".s.s.","s.s.s","bbbbb","wwwww",".www."],{s:Wt.steam,b:Wt.broth,w:Wt.bowl}),k_=n=>[at([".cccccccc.","cwwccccwwc","cwwccccwwc","cccccccccc","ycccccccyr","kk......kk"],{c:n,w:"#1d2340",y:"#fff6b0",r:"#ff3b3b",k:Wt.ink}),at([".cccccc.","cyccccyc","cwwwwwwc","cccccccc","cccccccc","cwwwwwwc","crccccrc",".cccccc."],{c:n,w:"#1d2340",y:"#fff6b0",r:"#ff3b3b"})],Xp=Wt.car.map(k_),qp={id:"noodle-dash",title:"Noodle Dash",genre:"City delivery",tag:"HOT BOWLS ONLY",ink:"#ffffff",shade:"#151829",accent:Wt.broth,icon:[".#.#.#....","..#.#.....","#########.",".#######..","..#####...",".........."],colors:[Wt.scoot,Wt.broth,Wt.car[0]],controls:{dpad:"Ride",a:"Boost",b:"Honk"},init(n){n.city=L_(n.rng),n.p={x:6*te+4,y:10*te+4,vx:0,vy:0,face:1,dirV:0,hit:0},n.bat=100,n.shift=4500,n.deliv=0,n.streak=0,n.fx=new an,n.pops=[],n.cars=[],n.honk=0;for(let t=0;t<9;t++)this.spawnCar(n);this.newOrder(n)},spawnCar(n){let t=[1,6,11,16,22],e=[1,5,10,15,20],i=n.rng()<.5,s=i?e[Math.floor(n.rng()*e.length)]:t[Math.floor(n.rng()*t.length)],r=n.rng()<.5?-1:1,a=(1+n.rng()*((i?kn:Zi)-2))*te,o=r>0?9:2,c=i?{x:a,y:s*te+(r>0?9:1),vx:r,vy:0}:{x:s*te+(r>0?1:9),y:a,vx:0,vy:r};c.sp=.55+n.rng()*.4,c.col=Math.floor(n.rng()*Xp.length),c.stall=0,c.off=o,Math.abs(c.x-n.p.x)+Math.abs(c.y-n.p.y)<40&&(c.x+=i?80:0),n.cars.push(c)},newOrder(n){let t=n.city.doors,e=()=>t[Math.floor(n.rng()*t.length)],i=e(),s=e(),r=0;for(;(Math.abs(i.x-s.x)+Math.abs(i.y-s.y)<9||i===s)&&r++<50;)s=e();n.order={shop:i,drop:s,got:!1,heat:0}},tile(n,t,e){let i=Math.floor(t/te),s=Math.floor(e/te);return i<0||s<0||i>=kn||s>=Zi?1:n.city.m[s][i]},update(n,t,e){let i=n.p;if(n.shift--,n.shift<=0){n.shift=0,e.over();return}let s=t.a&&n.bat>0;s?n.bat=Math.max(0,n.bat-.45):n.bat=Math.min(100,n.bat+.08);let r=(s?2.1:1.3)*(i.hit>0?.4:1),a=(t.r?1:0)-(t.l?1:0),o=(t.d?1:0)-(t.u?1:0);a&&o&&(o=0),i.vx+=(a*r-i.vx)*.2,i.vy+=(o*r-i.vy)*.2,a?(i.face=a,i.dirV=0):o&&(i.dirV=o);let c=(u,d)=>this.tile(n,u,d)===0&&this.tile(n,u+7,d)===0&&this.tile(n,u,d+7)===0&&this.tile(n,u+7,d+7)===0;if(c(i.x+i.vx,i.y))i.x+=i.vx;else{let u=Math.round((i.y-4)/te)*te+4;Math.abs(u-i.y)<7&&c(i.x+i.vx,u)?i.y+=Math.sign(u-i.y)*1:i.vx=0}if(c(i.x,i.y+i.vy))i.y+=i.vy;else{let u=Math.round((i.x-4)/te)*te+4;Math.abs(u-i.x)<7&&c(u,i.y+i.vy)?i.x+=Math.sign(u-i.x)*1:i.vy=0}i.hit>0&&i.hit--,t.p.b&&(n.honk=30,e.sfx("honk")),n.honk>0&&n.honk--;for(let u of n.cars){if(n.honk===29){let g=u.x-i.x,x=u.y-i.y;g*g+x*x<2304&&(u.stall=90)}if(u.stall>0){u.stall--;continue}u.x+=u.vx*u.sp,u.y+=u.vy*u.sp,(u.x<te||u.x>(kn-2)*te)&&(u.vx=-u.vx,u.y+=u.vx>0?8:-8),(u.y<te||u.y>(Zi-2)*te)&&(u.vy=-u.vy,u.x+=u.vy>0?-8:8);let d=u.vx?10:8,m=u.vx?6:8;i.hit===0&&i.x+7>u.x&&i.x<u.x+d&&i.y+7>u.y&&i.y<u.y+m&&(i.hit=50,e.sfx("bump"),n.streak=0,n.fx.burst(i.x+4,i.y+4,10,[Wt.scoot,"#ffffff",Wt.broth],{speed:1.2}),i.vx=-i.vx*2,i.vy=-i.vy*2,n.order.got&&(n.order.heat+=300))}let l=n.order;l.got&&l.heat++;let f=u=>Math.abs(i.x+4-(u.x*te+8))<12&&Math.abs(i.y+4-((u.y+1)*te+4))<10;if(!l.got&&f(l.shop))l.got=!0,l.heat=0,e.sfx("order"),n.pops.push({x:i.x,y:i.y-6,t:40,text:"ORDER UP!"});else if(l.got&&f(l.drop)){let u=l.heat>1500,d=u?20:Math.max(40,220-Math.floor(l.heat/6));n.streak=u?0:n.streak+1;let m=100+d*Math.min(4,1+Math.floor(n.streak/3));n.score+=m,n.deliv++,n.shift+=720,e.sfx("deliver"),n.fx.burst(i.x+4,i.y,14,[Wt.broth,Wt.door,"#ffffff"],{speed:1}),n.pops.push({x:i.x,y:i.y-6,t:50,text:"+"+m}),n.deliv%3===0&&n.cars.length<18&&(this.spawnCar(n),this.spawnCar(n)),this.newOrder(n)}for(let u of n.pops)u.t--,u.y-=.4;n.pops=n.pops.filter(u=>u.t>0),n.fx.update(),n.camX=ge(i.x+4-160/2,0,kn*te-160),n.camY=ge(i.y+4-154/2,-10,Zi*te-144)},draw(n,t){let e=Math.round(n.camX||0),i=Math.round(n.camY||0);t.clear(Wt.ink);let s=Math.floor(e/te),r=Math.floor(i/te);for(let m=r;m<=r+10;m++)for(let g=s;g<=s+11;g++){if(g<0||m<0||g>=kn||m>=Zi)continue;let x=n.city.m[m][g],p=g*te-e,h=m*te-i;if(x===0){t.rect(p,h,te,te,Wt.road);let y=n.city.m[m][g-1]===0||n.city.m[m][g+1]===0,b=(n.city.m[m-1]||[])[g]===0||(n.city.m[m+1]||[])[g]===0;if(y&&!b)for(let v=0;v<te;v+=8)t.rect(p+v+1,h+7,4,1,Wt.lane);if(b&&!y)for(let v=0;v<te;v+=8)t.rect(p+7,h+v+1,1,4,Wt.lane);y&&b&&t.rect(p+2,h+2,te-4,te-4,Wt.roadL)}else if(x===1){let y=n.city.color[m][g];t.rect(p,h,te,te,Wt.walk),t.rect(p+1,h+1,te-2,te-3,Wt.roof[y]),t.rect(p+1,h+te-5,te-2,3,Wt.roofD[y]);let b=(g*3+m*5+(n.t>>7))%4!==0;t.rect(p+3,h+te-4,3,2,b?Wt.win:Wt.winD),t.rect(p+10,h+te-4,3,2,(g+m)%3?Wt.win:Wt.winD),t.rect(p+4,h+3,4,3,Wt.roofD[y])}else x===2?(t.rect(p,h,te,te,Wt.grass),(g+m)%2===0?(t.circle(p+8,h+7,4,Wt.tree),t.px(p+7,h+5,Wt.grass)):(t.px(p+3,h+4,Wt.grassD),t.px(p+11,h+10,Wt.grassD))):x===3&&(t.rect(p,h,te,te,Wt.water),((n.t>>4)+g+m)%3===0&&t.rect(p+4,h+6,5,1,"#6fa8ff"))}let a=n.order,o=(m,g,x)=>{let p=m.x*te-e,h=m.y*te-i;n.t>>3&1&&t.frame(p-1,h-1,te+2,te+2,g),t.rect(p+5,h+te-6,6,5,g),x&&t.text(x,p+8,h-9,g,{align:"center",shadow:Wt.ink})};a.got?o(a.drop,Wt.door,"DROP"):o(a.shop,Wt.shop,"SHOP");for(let m of n.cars){let g=Xp[m.col],x=m.x-e,p=m.y-i;x<-12||x>172||p<-12||p>156||(m.vx?t.spr(g[0],x,p,m.vx<0):t.spr(g[1],x,p),m.stall>0&&n.t>>3&1&&t.text("!",x+3,p-8,Wt.lane))}let c=n.p;if(!(c.hit>0&&c.hit>>2&1)){let m=Math.abs(c.vx)+Math.abs(c.vy)>.3?n.t>>2&1:0;c.dirV&&!c.vx?t.spr(N_[c.dirV>0?0:1],c.x-e+2,c.y-i):t.spr(D_[m],c.x-e-1,c.y-i+1,c.face<0),a.got&&t.spr(Wp,c.x-e+(c.face<0?5:-2),c.y-i-5)}n.honk>20&&t.circle(c.x-e+4,c.y-i+4,14+(30-n.honk),Wt.lane,!1),n.fx.list.forEach(m=>t.px(m.x-e,m.y-i,m.col));for(let m of n.pops)t.text(m.text,m.x-e+4,m.y-i,Wt.door,{align:"center",shadow:Wt.ink});let l=a.got?a.drop:a.shop,f=l.x*te+8-e,u=(l.y+1)*te-i;if(f<0||f>160||u<12||u>144){let m=ge(f,8,152),g=ge(u,18,136),x=Math.atan2(u-144/2,f-160/2),p=a.got?Wt.door:Wt.shop;for(let h=0;h<5;h++)t.px(m-Math.cos(x)*h,g-Math.sin(x)*h,p);t.rect(m-1,g-1,3,3,p)}t.rect(0,0,160,11,Wt.ink),t.text("$"+n.score,3,2,Wt.hud);let d=Math.ceil(n.shift/60);if(t.text(Math.floor(d/60)+":"+String(d%60).padStart(2,"0"),78,2,d<15&&n.t>>3&1?Wt.shop:Wt.hud,{align:"center"}),t.frame(134,2,22,7,"#9aa0c0"),t.rect(156,4,1,3,"#9aa0c0"),t.rect(135,3,Math.round(n.bat/100*20),5,n.bat<25?Wt.shop:"#9cff5a"),a.got){let m=ge(1-a.heat/1500,0,1);t.spr(Wp,104,2),t.rect(111,4,12,3,"#2a2f48"),t.rect(111,4,Math.round(m*12),3,m>.3?Wt.broth:"#8fb4ff")}},demo(n){let t={u:0,d:0,l:0,r:0,a:0,b:0,st:0,se:0},e=n.p,i=n.order,s=i.got?i.drop:i.shop,r=n.city.m,a=Math.floor((e.x+4)/te),o=Math.floor((e.y+4)/te),c=s.x,l=s.y+1;if(!n.path||n.pathT--<=0||n.pathGoal!==c+l*kn){let u=new Int16Array(kn*Zi).fill(-1),d=a+o*kn,m=c+l*kn,g=[d];for(u[d]=d;g.length;){let p=g.shift();if(p===m)break;let h=p%kn,y=p/kn|0;for(let[b,v]of[[1,0],[-1,0],[0,1],[0,-1]]){let E=h+b,T=y+v;if(E<0||T<0||E>=kn||T>=Zi||r[T][E]!==0)continue;let _=E+T*kn;u[_]===-1&&(u[_]=p,g.push(_))}}let x=[];if(u[m]!==-1)for(let p=m;p!==d;p=u[p])x.unshift(p);n.path=x,n.pathT=20,n.pathGoal=m}let f=n.path[0];if(f!==void 0){let u=f%kn*te+4,d=(f/kn|0)*te+4,m=u-e.x,g=d-e.y;Math.abs(m)<3&&Math.abs(g)<3?n.path.shift():Math.abs(m)>Math.abs(g)?m>0?t.r=1:t.l=1:g>0?t.d=1:t.u=1}return t.a=n.bat>40&&n.path.length>3?1:0,t}};var Jt={sky0:"#ff9a6a",sky1:"#ffc27a",sky2:"#ffe3a3",sun:"#fff4d0",far:"#c98a9e",mid:"#8a5f8f",near:"#4d3a6b",sea:"#3f7fc4",seaL:"#7fb8ff",plane:"#ffffff",planeD:"#c9d6f0",ink:"#2b1d3d",kite:["#ff3b6e","#3fe0ff","#ffd23f","#7b4cff"],string:"#ffffff",brick:"#b8574a",brickD:"#7a3a32",smoke:"#e6dce8",cloud:"#5a4f7a",cloudD:"#3a3157",bolt:"#fff26a",thermal:"#ffffff",feather:"#9cff5a",featherD:"#3a9a3a",hud:"#ffffff",gull:"#ffffff"},F_=[at(["k..........","pk.........","ppppk......","pppppppppkk",".ddddddkk..","...dkk....."],{p:Jt.plane,d:Jt.planeD,k:Jt.ink}),at(["...........","k..........","ppk........","pppppppppkk","ppppddddkk.","..ddkk....."],{p:Jt.plane,d:Jt.planeD,k:Jt.ink}),at(["....dkk....","..ddddddkk.","pppppppppkk","ppppk......","pk.........","k.........."],{p:Jt.plane,d:Jt.planeD,k:Jt.ink})],Yp=at(["....ff","...fFf","..fFf.",".fFf..","fFf...","k....."],{f:Jt.feather,F:Jt.featherD,k:Jt.ink}),U_=[at(["w.....w",".w...w.","..www..","...k..."],{w:Jt.gull,k:Jt.ink}),at([".......","ww...ww","..www..","...k..."],{w:Jt.gull,k:Jt.ink})],O_=n=>at(["...c...","..ccc..",".cwccc.","ccccccc",".ccccc.","..ccc..","...c..."],{c:n,w:"#ffffff"}),B_=Jt.kite.map(O_),$p={id:"updraft",title:"Updraft",genre:"One-button flight",tag:"HOLD TO CLIMB",ink:"#2b1d3d",shade:"#ffe3a3",accent:"#ffffff",icon:["#.........","##........","####......","##########",".######...","...##....."],colors:[Jt.sky0,Jt.kite[0],Jt.feather],controls:{a:"Hold to climb",b:"Hold to climb",dpad:"Hold to climb"},init(n){n.y=60,n.vy=0,n.x=34,n.dist=0,n.speed=1.2,n.obs=[],n.items=[],n.fx=new an,n.trail=[],n.next=60,n.shield=0,n.feathers=0,n.hurt=0,n.thermals=[],n.flashT=0,n.gulls=[]},spawn(n){let t=n.dist/1e3,e=n.rng(),i=172;if(e<.28){let s=30+n.rng()*(36+Math.min(20,t*4));n.obs.push({k:"chimney",x:i,w:12,top:134-s})}else if(e<.5){let s=18+n.rng()*56;n.obs.push({k:"kite",x:i,y:s,ax:-18-n.rng()*16,col:Math.floor(n.rng()*4),ph:n.rng()*6})}else if(e<.66&&t>.3){let s=20+n.rng()*28;n.obs.push({k:"storm",x:i,w:28,h:s,t:0})}else if(e<.8)n.thermals.push({x:i,w:18}),n.items.push({k:"feather",x:i+4,y:26+n.rng()*60});else{let s=20+n.rng()*70;for(let r=0;r<3;r++)n.gulls.push({x:i+r*10,y:s+r%2*6,vy:0,ph:r})}n.next=Math.max(34,74-t*6)+n.rng()*30},hit(n,t){if(!(n.hurt>0)){if(n.shield>0){n.shield--,n.hurt=50,t.sfx("hit"),n.fx.burst(n.x+5,n.y+3,12,[Jt.feather,"#ffffff"],{speed:1.2});return}t.sfx("crash"),n.fx.burst(n.x+5,n.y+3,18,[Jt.plane,Jt.planeD,Jt.ink],{speed:1.4}),t.over()}},update(n,t,e){let i=t.a||t.b||t.u||t.d||t.l||t.r,s=n.dist/1e3;n.speed=1.2+Math.min(1.3,s*.22);let r=i?-.16:.13;for(let u of n.thermals)n.x+6>u.x&&n.x<u.x+u.w&&(r-=.12,(n.t&15)===0&&e.sfx("wind"));if(n.vy=ge(n.vy+r,-2.1,2.4),n.y+=n.vy,i&&(n.t&15)===0&&e.sfx("flap"),n.dist+=n.speed,n.score=Math.floor(n.dist/10)+n.feathers*25,n.y<12&&(n.y=12,n.vy=0),n.y>128){n.hurt=0,n.shield=0,this.hit(n,e);return}n.hurt>0&&n.hurt--,--n.next<=0&&this.spawn(n);let a=u=>{u.x-=n.speed};n.obs.forEach(a),n.items.forEach(a),n.thermals.forEach(a);for(let u of n.gulls)u.x-=n.speed+.5,u.y+=Math.sin((n.t+u.ph*20)*.1)*.4;n.obs=n.obs.filter(u=>u.x>-40),n.items=n.items.filter(u=>u.x>-10&&!u.got),n.thermals=n.thermals.filter(u=>u.x>-30),n.gulls=n.gulls.filter(u=>u.x>-10);let o=n.x+1,c=n.x+10,l=n.y+1,f=n.y+5;for(let u of n.obs){if(u.k==="chimney"&&c>u.x&&o<u.x+u.w&&f>u.top&&this.hit(n,e),u.k==="kite"){let d=u.y+Math.sin(n.t*.05+u.ph)*6,m=u.x+Math.cos(n.t*.04+u.ph)*3;c>m&&o<m+7&&f>d&&l<d+7&&this.hit(n,e),c>m+1&&o<m+5&&f>d+7&&l<d+13&&this.hit(n,e)}u.k==="storm"&&(u.t++,c>u.x&&o<u.x+u.w&&l<10+u.h&&this.hit(n,e),u.t%90>70&&c>u.x+8&&o<u.x+20&&l>10+u.h&&this.hit(n,e),u.t%90===71&&e.sfx("boom"))}for(let u of n.gulls)c>u.x&&o<u.x+7&&f>u.y&&l<u.y+4&&this.hit(n,e);for(let u of n.items)!u.got&&c>u.x&&o<u.x+6&&f>u.y&&l<u.y+6&&(u.got=!0,n.feathers++,e.sfx("feather"),n.feathers%5===0&&(n.shield=Math.min(3,n.shield+1),e.sfx("power")),n.fx.burst(u.x+3,u.y+3,8,[Jt.feather,"#ffffff"],{speed:.9}));n.trail.push({x:n.x,y:n.y+3}),n.trail.length>14&&n.trail.shift();for(let u of n.trail)u.x-=n.speed;n.fx.update()},draw(n,t){let e=[Jt.sky0,Jt.sky1,Jt.sky2];for(let s=0;s<3;s++)t.rect(0,s*28,160,28,e[s]);t.dither(0,26,160,6,Jt.sky1,.5),t.dither(0,54,160,6,Jt.sky2,.5),t.rect(0,84,160,60,Jt.sky2),t.circle(118,70,16,Jt.sun);let i=(s,r,a,o,c)=>{let l=n.dist*s;for(let f=0;f<160;f++){let u=a+Math.sin((f+l)*c)*o+Math.sin((f+l)*c*2.7)*o*.4;t.rect(f,u,1,144-u,r)}};i(.15,Jt.far,92,6,.04),i(.35,Jt.mid,104,7,.03),t.rect(0,122,160,22,Jt.sea);for(let s=(-n.dist*.6%12+12)%12;s<160;s+=12)t.rect(s,126+(s>>3&1)*4,5,1,Jt.seaL);t.rect(0,134,160,10,Jt.near);for(let s of n.thermals)for(let r=0;r<9;r++){let a=132-(n.t*1.2+r*13)%124;t.px(s.x+3+r*5%s.w,a,Jt.thermal),t.px(s.x+3+(r*7+4)%s.w,a+5,Jt.sky2)}for(let s of n.obs)if(s.k==="chimney"){t.rect(s.x,s.top,s.w,134-s.top,Jt.brick);for(let r=s.top+3;r<134;r+=4)t.rect(s.x+(r>>2&1)*3,r,s.w-3,1,Jt.brickD);t.rect(s.x-2,s.top,s.w+4,3,Jt.brickD);for(let r=0;r<4;r++)t.circle(s.x+6-r*4-(n.t>>2)%4,s.top-4-r*5,2+r,Jt.smoke)}else if(s.k==="kite"){let r=s.y+Math.sin(n.t*.05+s.ph)*6,a=s.x+Math.cos(n.t*.04+s.ph)*3;t.line(a+3,r+7,s.x+s.ax,134,Jt.string),t.spr(B_[s.col],a,r);for(let o=0;o<3;o++)t.px(a+3-o,r+8+o*2,Jt.kite[(s.col+1)%4])}else if(s.k==="storm"){t.rect(s.x,0,s.w,10+s.h,Jt.cloudD);for(let r=0;r<5;r++)t.circle(s.x+3+r*6,10+s.h-2+r%2*2,4,Jt.cloud);if(s.t%90>64)if(s.t%90>70){let a=s.x+14,o=14+s.h;for(let c=0;c<10;c++){let l=a+c*7%5-2;t.line(a,o,l,o+10,Jt.bolt),a=l,o+=10}}else n.t>>1&1&&t.rect(s.x+12,12+s.h,4,2,Jt.bolt)}for(let s of n.gulls)t.spr(U_[n.t>>3&1],s.x,s.y);for(let s of n.items)s.got||t.spr(Yp,s.x,s.y+Math.sin(n.t*.1)*1.5);for(let s=0;s<n.trail.length;s+=2)t.px(n.trail[s].x,n.trail[s].y,"#ffffff");if(!(n.hurt>0&&n.hurt>>2&1)){let s=n.vy<-.6?0:n.vy>.8?2:1;t.spr(F_[s],n.x,n.y),n.shield>0&&t.circle(n.x+5,n.y+3,8,Jt.feather,!1)}n.fx.draw(t),t.text(Math.floor(n.dist/10)+"M",3,3,Jt.hud,{shadow:Jt.ink}),t.spr(Yp,126,2),t.text("\xD7"+n.feathers,134,3,Jt.hud,{shadow:Jt.ink});for(let s=0;s<n.shield;s++)t.circle(120-s*7,5,2,Jt.feather)},demo(n){let t=54;for(let i of n.obs)if(!(i.x<n.x-14||i.x>n.x+52)&&(i.k==="chimney"&&(t=Math.min(t,i.top-16)),i.k==="storm"&&(t=Math.max(t,10+i.h+12)),i.k==="kite")){let s=i.y;t=s>60?s-18:s+20}for(let i of n.gulls)i.x>n.x-6&&i.x<n.x+40&&(t=i.y>50?i.y-16:i.y+16);for(let i of n.items)i.x>n.x&&i.x<n.x+30&&Math.abs(i.y-t)<24&&(t=i.y);return t=ge(t,16,110),{u:0,d:0,l:0,r:0,a:n.y+n.vy*8>t?1:0,b:0,st:0,se:0}}};var Ct=16,ti=10,ei=8,ue=16,wt={floor:"#3a2f44",floorL:"#463a52",wall:"#6b5a7a",wallD:"#4a3d57",wallL:"#8a77a0",ink:"#140f1c",ember:"#ff8a2a",emberL:"#ffd23f",knight:"#d9e2f0",knightD:"#8794a8",plume:"#ff3b5c",skin:"#ffcfa3",sword:"#ffffff",shield:"#3f7fd1",shieldL:"#7fb4ff",slime:"#5ae07a",slimeD:"#2f9a4c",bat:"#a07ae8",batD:"#5e3a9a",bone:"#f2e6c8",boneD:"#bba982",arrow:"#ffe9a0",gold:"#ffd23f",goldD:"#c98e12",heart:"#ff3b5c",key:"#c9d6f0",chest:"#a8713e",chestD:"#6b4325",grate:"#9aa0c0",hud:"#ffffff"},Gr=n=>at(n,{k:wt.knight,d:wt.knightD,p:wt.plume,s:wt.skin,i:wt.ink,b:wt.shield}),Lu={down:[Gr(["...pp...","..kkkk..",".kksskk.",".kisiik.","..kkkk..",".dkkkkd.",".dkkkkd.","..k..k.."]),Gr(["...pp...","..kkkk..",".kksskk.",".kisiik.","..kkkk..",".dkkkkd.",".dkkkkd.","..k...k."])],up:[Gr(["...pp...","..kppk..",".kkkkkk.",".kkkkkk.","..kkkk..",".dkkkkd.",".dkkkkd.","..k..k.."]),Gr(["...pp...","..kppk..",".kkkkkk.",".kkkkkk.","..kkkk..",".dkkkkd.",".dkkkkd.",".k...k.."])],side:[Gr(["..pp....",".kkkk...",".kkssk..",".kksik..","..kkk...",".dkkkd..",".dkkkd..","..k.k..."]),Gr(["..pp....",".kkkk...",".kkssk..",".kksik..","..kkk...",".dkkkd..",".dkkkd..",".k...k.."])]},z_=[at(["..gggg..",".gggggg.","gwggwggg","gggggggg","GGGGGGGG"],{g:wt.slime,G:wt.slimeD,w:"#ffffff"}),at(["........","..gggg..",".gwggwg.","gggggggg","GGGGGGGG"],{g:wt.slime,G:wt.slimeD,w:"#ffffff"})],H_=[at(["b......b","bb.bb.bb",".bbrrbb.","..bbbb.."],{b:wt.bat,r:"#ff3b5c"}),at(["........","..bbbb..","bbbrrbbb","b..bb..b"],{b:wt.bat,r:"#ff3b5c"})],G_=[at(["..bbb...",".bkbkb..","..bbb...",".b.b.b.w","bbbbbbbw","..bbb..w","..b.b...",".b...b.."],{b:wt.bone,k:wt.ink,w:"#a8713e"}),at(["..bbb...",".bkbkb..","..bbb...",".b.b.b.w","bbbbbbbw","..bbb..w","..b.b...","..b.b..."],{b:wt.bone,k:wt.ink,w:"#a8713e"})],V_=[at([".cccccc.","cCCCCCCc","cccggccc","cCCggCCc","cccccccc","cCCCCCCc"],{c:wt.chest,C:wt.chestD,g:wt.gold}),at(["cCCCCCCc",".cccccc.","c......c","cCCCCCCc","cccccccc","cCCCCCCc"],{c:wt.chest,C:wt.chestD})],W_=at([".kk.....","k..kkkkk",".kk..k.k"],{k:wt.key}),Zp=at([".gg.","gGgg","gggG",".gg."],{g:wt.gold,G:wt.goldD}),Du=at(["hh.hh","hhhhh",".hhh.","..h.."],{h:wt.heart}),X_=at(["hh.hh","h.h.h",".h.h.","..h.."],{h:"#6a3a4a"}),ir={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};function Jp(n,t){let i=[];for(let m=0;m<3;m++)for(let g=0;g<3;g++)i.push({x:g,y:m,doors:{},kind:"fight",cleared:!1,enemies:null,items:[],seed:Math.floor(n()*1e9)});let s=(m,g)=>i[g*3+m],r=new Set([4]),a=[4];for(;a.length;){let m=a[a.length-1],g=m%3,x=m/3|0,p=[["up",0,-1,"down"],["down",0,1,"up"],["left",-1,0,"right"],["right",1,0,"left"]].filter(([,T,_])=>{let w=g+T,k=x+_;return w>=0&&k>=0&&w<3&&k<3&&!r.has(k*3+w)});if(!p.length){a.pop();continue}let[h,y,b,v]=p[Math.floor(n()*p.length)],E=(x+b)*3+g+y;s(g,x).doors[h]=!0,s(g+y,x+b).doors[v]=!0,r.add(E),a.push(E)}let o=new Array(9).fill(99);o[4]=0;let c=[4];for(;c.length;){let m=c.shift(),g=m%3,x=m/3|0;for(let p in i[m].doors){let[h,y]=ir[p],b=(x+y)*3+g+h;o[b]>o[m]+1&&(o[b]=o[m]+1,c.push(b))}}let l=0;for(let m=0;m<9;m++)o[m]>o[l]&&(l=m);i[4].kind="start",i[4].cleared=!0,i[l].kind="stairs";let f=i.map((m,g)=>g).filter(m=>m!==4&&m!==l),u=f[Math.floor(n()*f.length)];i[u].kind="key";let d=f.filter(m=>m!==u);return d.length&&(i[d[Math.floor(n()*d.length)]].kind="treasure"),{rooms:i,cur:4,depth:t,hasKey:!1}}var Kp={id:"crypt-of-embers",title:"Crypt of Embers",genre:"Fantasy dungeon",tag:"DESCEND THE CRYPT",ink:"#ffd23f",shade:"#140f1c",accent:wt.ember,icon:["....#.....","....#.....","....#.....","..#####...","....#.....","....#....."],colors:[wt.ember,wt.slime,wt.bat],controls:{dpad:"Walk",a:"Sword",b:"Shield"},init(n){n.hp=6,n.maxHp=6,n.gold=0,n.fx=new an,n.pops=[],n.F=Jp(n.rng,1),n.k={x:72,y:ue+56,dir:"down",atk:0,cd:0,inv:0,kb:null,shield:!1},n.trans=0,this.enter(n,null)},room(n){return n.F.rooms[n.F.cur]},enter(n,t){let e=this.room(n);if(!e.enemies){e.enemies=[];let i=n.F.depth;if(e.kind!=="start"){let s=e.kind==="stairs"?2+Math.min(3,i):2+Math.min(4,Math.floor(i*.8)+(n.rng()<.5?1:0));for(let r=0;r<s;r++){let a=n.rng(),o=i>=2&&a<.25?"skel":a<.55?"bat":"slime",c,l,f=0;do c=24+n.rng()*(ti*Ct-56),l=ue+24+n.rng()*(ei*Ct-56),f++;while(f<20&&Math.hypot(c-n.k.x,l-n.k.y)<40);e.enemies.push({type:o,x:c,y:l,hp:o==="slime"?2:o==="bat"?1:3,vx:0,vy:0,t:Math.floor(n.rng()*60),hit:0})}}else e.cleared=!0;(e.kind==="key"||e.kind==="treasure")&&e.items.push({k:"chest",x:72,y:ue+52,open:!1,loot:e.kind==="key"?"key":"gold"});for(let s=0;s<4;s++)n.rng()<.4&&e.items.push({k:"pot",x:s%2?128:24,y:ue+(s<2?22:92)})}n.arrows=[]},solidAt(n,t,e){let i=this.room(n);if(t<Ct||t>=(ti-1)*Ct||e<ue+Ct||e>=ue+(ei-1)*Ct){let s=ti*Ct/2,r=ue+ei*Ct/2,a=i.cleared;return!(a&&i.doors.up&&e<ue+Ct&&Math.abs(t-s)<10||a&&i.doors.down&&e>=ue+(ei-1)*Ct&&Math.abs(t-s)<10||a&&i.doors.left&&t<Ct&&Math.abs(e-r)<10||a&&i.doors.right&&t>=(ti-1)*Ct&&Math.abs(e-r)<10)}return!1},hurt(n,t,e,i,s){let r=n.k;if(r.inv>0)return;n.hp-=t,r.inv=60,s.sfx("hurt");let a=Math.atan2(r.y-i,r.x-e);r.kb={x:Math.cos(a)*2.6,y:Math.sin(a)*2.6,t:8},n.fx.burst(r.x+4,r.y+4,8,[wt.heart,"#ffffff"],{speed:1}),n.hp<=0&&(n.hp=0,s.over())},update(n,t,e){let i=n.k;if(n.trans>0){n.trans--,n.trans===0&&n.descend&&(n.descend=!1,n.F=Jp(n.rng,n.F.depth+1),i.x=72,i.y=ue+56,this.enter(n,null),n.pops.push({x:80,y:60,t:80,text:"DEPTH "+n.F.depth}));return}let s=this.room(n);i.shield=t.b;let r=i.shield?.6:1.15,a=0,o=0;i.atk===0&&(t.l?(a=-1,i.dir="left"):t.r&&(a=1,i.dir="right"),t.u?(o=-1,a||(i.dir="up")):t.d&&(o=1,a||(i.dir="down"))),a&&o&&(a*=.72,o*=.72);let c=a*r,l=o*r;i.kb&&(c+=i.kb.x,l+=i.kb.y,--i.kb.t<=0&&(i.kb=null));let f=(h,y)=>this.solidAt(n,h+1,y+2)||this.solidAt(n,h+7,y+2)||this.solidAt(n,h+1,y+7)||this.solidAt(n,h+7,y+7);f(i.x+c,i.y)||(i.x+=c),f(i.x,i.y+l)||(i.y+=l),i.inv>0&&i.inv--,i.cd>0&&i.cd--,i.atk>0&&i.atk--,t.p.a&&i.cd===0&&!i.shield&&(i.atk=12,i.cd=18,e.sfx("slash"));let u=null;if(i.atk>2){let[h,y]=ir[i.dir];u={x:i.x+4+h*10-6,y:i.y+4+y*10-6,w:12,h:12}}let d=n.F.depth;for(let h of s.enemies){if(h.t++,h.hit>0)h.hit--,h.x+=h.vx,h.y+=h.vy,h.vx*=.8,h.vy*=.8;else if(h.type==="slime"){if(h.t%50===0){let y=Math.atan2(i.y-h.y,i.x-h.x)+(n.rng()-.5);h.vx=Math.cos(y)*(1.1+d*.1),h.vy=Math.sin(y)*(1.1+d*.1)}h.x+=h.vx,h.y+=h.vy,h.vx*=.93,h.vy*=.93}else if(h.type==="bat"){let y=Math.atan2(i.y-h.y,i.x-h.x)+Math.sin(h.t*.08)*1.4;h.x+=Math.cos(y)*(.7+d*.06),h.y+=Math.sin(y)*(.7+d*.06)}else if(h.type==="skel"){let y=i.x-h.x,b=i.y-h.y,v=Math.hypot(y,b);v<50?(h.x-=y/v*.5,h.y-=b/v*.5):v>80&&(h.x+=y/v*.4,h.y+=b/v*.4),h.t%Math.max(70,120-d*8)===0&&(n.arrows.push({x:h.x+4,y:h.y+4,vx:y/v*1.6,vy:b/v*1.6}),e.sfx("shoot"))}if(h.x=ge(h.x,Ct,(ti-1)*Ct-8),h.y=ge(h.y,ue+Ct,ue+(ei-1)*Ct-8),u&&h.hit===0&&h.x+8>u.x&&h.x<u.x+u.w&&h.y+8>u.y&&h.y<u.y+u.h){h.hp--,h.hit=14;let[y,b]=ir[i.dir];h.vx=y*3,h.vy=b*3,e.sfx("hit"),n.fx.burst(h.x+4,h.y+4,6,[h.type==="slime"?wt.slime:h.type==="bat"?wt.bat:wt.bone,"#ffffff"],{speed:1}),h.hp<=0&&(h.dead=!0,n.score+=h.type==="skel"?150:h.type==="bat"?60:40,n.rng()<.3&&s.items.push({k:n.rng()<.3?"heart":"coin",x:h.x+2,y:h.y+2}),n.fx.burst(h.x+4,h.y+4,12,[wt.ember,wt.emberL],{speed:1.4}))}!h.dead&&h.hit===0&&Math.abs(h.x-i.x)<7&&Math.abs(h.y-i.y)<7&&this.hurt(n,1,h.x,h.y,e)}s.enemies=s.enemies.filter(h=>!h.dead);for(let h of n.arrows){if(h.x+=h.vx,h.y+=h.vy,Math.abs(h.x-(i.x+4))<5&&Math.abs(h.y-(i.y+4))<5){h.dead=!0;let[y,b]=ir[i.dir],v=h.vx*y+h.vy*b<0;i.shield&&v?(e.sfx("bump"),n.fx.burst(h.x,h.y,4,[wt.shieldL],{speed:.8})):this.hurt(n,1,h.x-h.vx,h.y-h.vy,e)}u&&h.x>u.x&&h.x<u.x+u.w&&h.y>u.y&&h.y<u.y+u.h&&(h.dead=!0),(h.x<Ct||h.x>(ti-1)*Ct||h.y<ue+Ct||h.y>ue+(ei-1)*Ct)&&(h.dead=!0)}n.arrows=n.arrows.filter(h=>!h.dead),!s.cleared&&s.enemies.length===0&&(s.cleared=!0,e.sfx("door"));for(let h of s.items){if(h.gone)continue;let y=Math.abs(h.x-i.x)<9&&Math.abs(h.y-i.y)<9;if(h.k==="chest"){if(!h.open&&s.cleared&&y)if(h.open=!0,e.sfx("chest"),h.loot==="key")n.F.hasKey=!0,n.pops.push({x:h.x+4,y:h.y-8,t:60,text:"IRON KEY"}),e.sfx("key");else{let b=100+Math.floor(n.rng()*4)*50;n.gold+=b,n.score+=b,n.pops.push({x:h.x+4,y:h.y-8,t:60,text:"+"+b+" GOLD"})}}else h.k==="pot"?u&&h.x+8>u.x&&h.x<u.x+u.w&&h.y+8>u.y&&h.y<u.y+u.h&&(h.gone=!0,e.sfx("crumble"),n.fx.burst(h.x+4,h.y+4,8,["#c97a4a","#8a4a2a"],{speed:1}),n.rng()<.5&&s.items.push({k:n.rng()<.25?"heart":"coin",x:h.x+2,y:h.y+2})):y&&(h.gone=!0,h.k==="coin"&&(n.gold+=10,n.score+=10,e.sfx("coin")),h.k==="heart"&&(n.hp=Math.min(n.maxHp,n.hp+2),e.sfx("pickup")))}if(s.items=s.items.filter(h=>!h.gone),s.kind==="stairs"&&s.cleared){let y=ue+56;Math.abs(i.x-72)<6&&Math.abs(i.y-y)<6&&(n.F.hasKey?(e.sfx("stairs"),n.score+=500*n.F.depth,n.trans=40,n.descend=!0,n.F.depth%2===0&&(n.maxHp=Math.min(10,n.maxHp+2)),n.hp=n.maxHp):(n.t&63)===0&&n.pops.push({x:80,y:ue+40,t:40,text:"LOCKED. FIND THE KEY"}))}let m=3,g=n.F.cur%m,x=n.F.cur/m|0,p=null;if(i.y<ue+4?p=["up",i.x,ue+(ei-1)*Ct-10]:i.y>ue+(ei-1)*Ct+2?p=["down",i.x,ue+Ct+2]:i.x<2?p=["left",(ti-1)*Ct-10,i.y]:i.x>(ti-1)*Ct+4&&(p=["right",Ct+2,i.y]),p){let[h,y]=ir[p[0]];n.F.cur=(x+y)*m+g+h,i.x=p[1],i.y=p[2],n.trans=12,this.enter(n,p[0]),e.sfx("door")}for(let h of n.pops)h.t--,h.y-=.25;n.pops=n.pops.filter(h=>h.t>0),n.fx.update()},draw(n,t){let e=this.room(n);t.clear(wt.ink);let i=Math.sin(n.t*.3)*.5+Math.sin(n.t*.13)*.5;for(let c=1;c<ei-1;c++)for(let l=1;l<ti-1;l++){let f=l*Ct,u=ue+c*Ct;t.rect(f,u,Ct,Ct,(l+c)%2?wt.floor:wt.floorL),t.rect(f,u,Ct,1,wt.ink),t.rect(f,u,1,Ct,wt.ink),(l*7+c*3+e.seed)%11===0&&(t.px(f+5,u+7,wt.ink),t.px(f+6,u+8,wt.ink))}for(let c=0;c<ti;c++)t.rect(c*Ct,ue,Ct,Ct,wt.wall),t.rect(c*Ct,ue+Ct-3,Ct,3,wt.wallD),t.rect(c*Ct+1,ue+2,6,4,wt.wallL),t.rect(c*Ct+9,ue+7,5,3,wt.wallL),t.rect(c*Ct,ue+(ei-1)*Ct,Ct,Ct,wt.wallD),t.rect(c*Ct+2,ue+(ei-1)*Ct+3,5,3,wt.wall);for(let c=1;c<ei-1;c++)t.rect(0,ue+c*Ct,Ct,Ct,wt.wallD),t.rect(Ct-3,ue+c*Ct,3,Ct,wt.wall),t.rect((ti-1)*Ct,ue+c*Ct,Ct,Ct,wt.wallD),t.rect((ti-1)*Ct,ue+c*Ct,3,Ct,wt.wall);let s=(c,l,f,u)=>{if(t.rect(c,l,f,u,e.cleared?wt.ink:"#2a2236"),!e.cleared)for(let d=1;d<f;d+=3)t.rect(c+d,l,1,u,wt.grate)},r=ti*Ct/2,a=ue+ei*Ct/2;e.doors.up&&s(r-10,ue,20,Ct),e.doors.down&&s(r-10,ue+(ei-1)*Ct,20,Ct),e.doors.left&&s(0,a-10,Ct,20),e.doors.right&&s((ti-1)*Ct,a-10,Ct,20);for(let[c,l]of[[40,ue+4],[112,ue+4]]){t.rect(c,l+3,3,6,"#6b4325");let f=n.t>>2&1;t.rect(c-1+f,l-1,4-f,4,wt.ember),t.rect(c,l,2,2,wt.emberL),(n.t+c)%9===0&&n.fx.list.push({x:c+1,y:l-1,vx:(Math.random()-.5)*.3,vy:-.4,life:30,col:wt.ember,g:0})}if(e.kind==="stairs"){let l=ue+52;for(let f=0;f<4;f++)t.rect(68+f,l+f*4,16-f*2,4,f%2?"#241c2e":"#30263c");if(!n.F.hasKey)for(let f=0;f<16;f+=3)t.rect(68+f,l,1,16,wt.grate);t.frame(67,l-1,18,18,wt.grate)}for(let c of e.items)c.k==="chest"?t.spr(V_[c.open?1:0],c.x,c.y):c.k==="pot"?(t.rect(c.x+1,c.y+2,6,6,"#c97a4a"),t.rect(c.x+2,c.y,4,2,"#8a4a2a"),t.rect(c.x+2,c.y+4,4,1,"#8a4a2a")):c.k==="coin"?t.spr(Zp,c.x,c.y+(n.t>>3&1)):c.k==="heart"&&t.spr(Du,c.x,c.y+(n.t>>3&1));for(let c of e.enemies){if(c.hit>0&&c.hit>>1&1)continue;let l=c.t>>4&1;c.type==="slime"?t.spr(z_[l],c.x,c.y+3):c.type==="bat"?t.spr(H_[c.t>>2&1],c.x,c.y):t.spr(G_[l],c.x,c.y,n.k.x<c.x)}for(let c of n.arrows)t.line(c.x,c.y,c.x-c.vx*2,c.y-c.vy*2,wt.arrow);let o=n.k;if(!(o.inv>0&&o.inv>>2&1)){let c=n.t>>3&1,l=o.dir==="up"?Lu.up:o.dir==="down"?Lu.down:Lu.side;if(t.spr(l[c],o.x,o.y,o.dir==="left"),o.shield){let[f,u]=ir[o.dir];t.rect(o.x+2+f*6,o.y+2+u*6,u?6:3,u?3:6,wt.shield),t.px(o.x+3+f*6,o.y+3+u*6,wt.shieldL)}if(o.atk>2){let[f,u]=ir[o.dir],d=(12-o.atk)/10,m=Math.atan2(u,f)-1+d*2;for(let g=3;g<12;g++)t.px(o.x+4+Math.cos(m)*g,o.y+4+Math.sin(m)*g,g>9?wt.emberL:wt.sword)}}n.fx.draw(t),t.dither(0,ue,160,6,wt.ink,.35+i*.05);for(let c of n.pops)t.text(c.text,c.x,c.y,wt.emberL,{align:"center",shadow:wt.ink});n.trans>0&&t.dither(0,ue,160,144-ue,wt.ink,n.descend?1-n.trans/40:n.trans/12),t.rect(0,0,160,ue,wt.ink);for(let c=0;c<n.maxHp/2;c++)t.spr(n.hp>=(c+1)*2||n.hp===c*2+1?Du:X_,3+c*7,4);n.hp%2===1&&t.rect(3+Math.floor(n.hp/2)*7+3,4,2,4,wt.ink),t.spr(Zp,76,5),t.text(String(n.gold),82,4,wt.gold),n.F.hasKey&&t.spr(W_,108,6),t.text("B"+n.F.depth,157,4,wt.ember,{align:"right"});for(let c=0;c<9;c++){let l=n.F.rooms[c];!l.enemies&&c!==n.F.cur||t.rect(122+c%3*4,3+(c/3|0)*4,3,3,c===n.F.cur?wt.emberL:l.kind==="stairs"?wt.ember:"#5a4a6a")}},demo(n){let t={u:0,d:0,l:0,r:0,a:0,b:0,st:0,se:0},e=n.k,i=this.room(n),s,r,a=i.enemies[0];if(a){s=a.x,r=a.y;let o=a.x-e.x,c=a.y-e.y;if(Math.abs(o)+Math.abs(c)<18)return e.dir=Math.abs(o)>Math.abs(c)?o>0?"right":"left":c>0?"down":"up",t.a=n.t%16===0?1:0,t}else{let o=i.items.find(c=>c.k==="chest"&&!c.open);if(o)s=o.x,r=o.y;else if(i.kind==="stairs"&&n.F.hasKey)s=72,r=ue+56;else{let c=Object.keys(i.doors);n.dd=n.dd&&i.doors[n.dd]&&n.ddRoom===n.F.cur?n.dd:c[(n.t>>9)%c.length],n.ddRoom=n.F.cur;let l=ti*Ct/2-4,f=ue+ei*Ct/2-4;n.dd==="up"?(s=l,r=ue-10):n.dd==="down"?(s=l,r=154):n.dd==="left"?(s=-10,r=f):(s=170,r=f),n.dd==="up"||n.dd==="down"?Math.abs(e.x-l)>2&&(r=e.y):Math.abs(e.y-f)>2&&(s=e.x)}}return s>e.x+1?t.r=1:s<e.x-1&&(t.l=1),r>e.y+1?t.d=1:r<e.y-1&&(t.u=1),t}};var Zt={bg:"#101a2e",bgL:"#16233d",wall:"#2a3a5c",wallL:"#3b4f78",spike:"#d9e2f0",spikeD:"#8794a8",norm:"#7fd1ff",normD:"#3f8fc4",hurt:"#ff3b5c",hurtD:"#a81c3a",crumb:"#c9a26a",crumbD:"#8a6a3a",spring:"#9cff5a",springD:"#3a9a3a",belt:"#ffd23f",beltD:"#a8820f",hero:"#ff8a3d",heroD:"#c45a1a",skin:"#ffcfa3",ink:"#0a0f1c",gem:"#ff4fd8",gemD:"#a8248f",hud:"#ffffff",lamp:"#fff2a8"},q_=[at(["..hhh...",".hhhhh..","..sks...","..sss...",".oooo...","o.oo.o..","..oo....",".d..d..."],{h:Zt.lamp,s:Zt.skin,k:Zt.ink,o:Zt.hero,d:Zt.heroD}),at(["..hhh...",".hhhhh..","..sks...","..sss...",".oooo...",".ooooo..","..oo....","..d.d..."],{h:Zt.lamp,s:Zt.skin,k:Zt.ink,o:Zt.hero,d:Zt.heroD}),at(["..hhh...",".hhhhh..","..sks...","o.sss.o.",".oooo...","..oo....",".d..d...","........"],{h:Zt.lamp,s:Zt.skin,k:Zt.ink,o:Zt.hero,d:Zt.heroD})],jp=at([".gg.","gWgg","gggG",".gG."],{g:Zt.gem,G:Zt.gemD,W:"#ffffff"}),Nu=30,Qp={id:"deep-drop",title:"Deep Drop",genre:"Falling survival",tag:"KEEP FALLING",ink:"#ffffff",shade:"#101a2e",accent:Zt.norm,icon:["##########","#.#.#.#.#.","..........","....#.....","...###....",".######..."],colors:[Zt.norm,Zt.hurt,Zt.spring],controls:{dpad:"Run",a:"Hop",b:"Dig through"},init(n){n.p={x:76,y:50,vx:0,vy:0,on:null,inv:0,face:1},n.hp=10,n.depth=0,n.speed=.45,n.plats=[],n.gems=[],n.fx=new an,n.hitFlash=0,n.plats.push({x:64,y:62,w:Nu,k:"norm"});for(let t=92;t<184;t+=30)this.addPlat(n,t)},addPlat(n,t){let e=n.depth/100,i=n.rng(),s=Math.min(.28,.1+e*.015),r=i<s?"hurt":i<s+.14?"crumb":i<s+.24?"spring":i<s+.36?"belt":"norm",a=10+Math.floor(n.rng()*(140-Nu));n.plats.push({x:a,y:t,w:Nu,k:r,dir:n.rng()<.5?-1:1,t:0}),r!=="hurt"&&n.rng()<.35&&n.gems.push({x:a+12,y:t-10})},update(n,t,e){let i=n.p,s=n.depth/100;n.speed=.45+Math.min(.75,s*.035);for(let c of n.plats)c.y-=n.speed;for(let c of n.gems)c.y-=n.speed;n.depth+=n.speed/6,n.score=Math.floor(n.depth)*10+(n.gemsGot||0)*50,n.plats=n.plats.filter(c=>c.y>-6&&!c.gone),n.gems=n.gems.filter(c=>c.y>-6&&!c.got);let r=n.plats.reduce((c,l)=>Math.max(c,l.y),0);r<154&&this.addPlat(n,r+26+n.rng()*10);let a=.35,o=1.5;if(t.l?(i.vx=Math.max(-o,i.vx-a),i.face=-1):t.r?(i.vx=Math.min(o,i.vx+a),i.face=1):i.vx*=.6,i.on&&i.on.k==="belt"&&(i.x+=i.on.dir*.8),i.x=ge(i.x+i.vx,8,144),t.p.a&&i.on&&(i.vy=-2.2,i.on=null,e.sfx("jump")),t.p.b&&i.on&&i.on.k==="crumb"&&(i.on.gone=!0,i.on=null,e.sfx("crumble"),n.fx.burst(i.x+4,i.y+8,10,[Zt.crumb,Zt.crumbD],{speed:1})),i.on&&(i.y=i.on.y-8,i.x+6<i.on.x||i.x+2>i.on.x+i.on.w||i.on.gone?i.on=null:i.on.k==="crumb"&&(i.on.t++,i.on.t>30&&(i.on.gone=!0,n.fx.burst(i.on.x+15,i.on.y,12,[Zt.crumb,Zt.crumbD],{speed:1}),e.sfx("crumble"),i.on=null))),!i.on){let c=i.y+8;if(i.vy=Math.min(3,i.vy+.18),i.y+=i.vy,i.vy>=0){for(let l of n.plats)if(!l.gone&&i.x+6>l.x&&i.x+2<l.x+l.w&&c<=l.y+n.speed+.5&&i.y+8>=l.y){i.on=l,i.y=l.y-8,i.vy=0,l.k==="hurt"?i.inv===0&&(n.hp-=3,i.inv=40,n.hitFlash=6,e.sfx("hurt"),n.fx.burst(i.x+4,i.y+8,8,[Zt.hurt,"#ffffff"],{speed:1})):l.k==="spring"?(i.on=null,i.vy=-3.6,e.sfx("spring"),l.t=8):(e.sfx("land"),n.hp<10&&!l.healed&&(n.hp++,l.healed=!0));break}}}i.y<12&&(i.inv===0&&(n.hp-=4,i.inv=50,n.hitFlash=8,e.sfx("hurt"),n.fx.burst(i.x+4,12,10,[Zt.hurt,Zt.spike],{speed:1.2})),i.on=null,i.y=14,i.vy=1.5),i.inv>0&&i.inv--,n.hitFlash>0&&n.hitFlash--;for(let c of n.gems)!c.got&&Math.abs(c.x-i.x)<7&&Math.abs(c.y-i.y)<8&&(c.got=!0,n.gemsGot=(n.gemsGot||0)+1,e.sfx("gem"),n.fx.burst(c.x+2,c.y+2,8,[Zt.gem,"#ffffff"],{speed:.9}));for(let c of n.plats)c.t>0&&c.k==="spring"&&c.t--;(i.y>148||n.hp<=0)&&(n.hp=0,e.sfx("fall"),e.over()),n.fx.update()},draw(n,t){t.clear(Zt.bg);let e=Math.floor(n.depth*6)%24;for(let s=-e;s<144;s+=24)t.rect(18,s+4,2,10,Zt.bgL),t.rect(132,s+14,2,8,Zt.bgL),t.rect(70,s+18,1,4,Zt.bgL);t.rect(0,0,6,144,Zt.wall),t.rect(154,0,6,144,Zt.wall);for(let s=-e;s<144;s+=12)t.rect(0,s,5,1,Zt.wallL),t.rect(155,s+6,5,1,Zt.wallL);for(let s of n.plats){if(s.gone)continue;let r={norm:[Zt.norm,Zt.normD],hurt:[Zt.hurt,Zt.hurtD],crumb:[Zt.crumb,Zt.crumbD],spring:[Zt.spring,Zt.springD],belt:[Zt.belt,Zt.beltD]}[s.k],a=s.k==="crumb"&&s.t>10?n.t>>1&1:0;if(s.k==="spring"){let o=s.t>0?1:0;t.rect(s.x,s.y+o,s.w,3,r[0]);for(let c=3;c<s.w;c+=6)t.rect(s.x+c,s.y+3,2,3-o,r[1])}else{if(t.rect(s.x+a,s.y,s.w,4,r[0]),t.rect(s.x+a,s.y+4,s.w,1,r[1]),s.k==="hurt")for(let o=1;o<s.w;o+=4)t.px(s.x+o+1,s.y-1,Zt.spike),t.px(s.x+o+1,s.y-2,Zt.spike);if(s.k==="belt")for(let o=0;o<s.w;o+=5)t.rect(s.x+((o+(n.t>>2)*s.dir)%s.w+s.w)%s.w,s.y+1,2,2,r[1]);s.k==="crumb"&&(t.px(s.x+7+a,s.y+1,r[1]),t.px(s.x+18+a,s.y+2,r[1]),t.px(s.x+24+a,s.y+1,r[1]))}}for(let s of n.gems)s.got||t.spr(jp,s.x,s.y+(n.t>>4&1));let i=n.p;i.inv>0&&i.inv>>2&1||t.spr(q_[i.on?Math.abs(i.vx)>.3?n.t>>3&1:0:2],i.x,i.y,i.face<0),n.fx.draw(t),t.rect(0,0,160,10,Zt.wall);for(let s=0;s<160;s+=6)t.rect(s+1,10,4,2,Zt.spikeD),t.rect(s+2,12,2,2,Zt.spike);n.hitFlash>0&&t.dither(0,0,160,144,Zt.hurt,.25),t.text(String(Math.floor(n.depth)).padStart(4,"0")+"M",3,2,Zt.hud);for(let s=0;s<10;s++)t.rect(110+s*4,3,3,4,s<n.hp?n.hp<=3?Zt.hurt:Zt.spring:"#1c2840");t.spr(jp,64,3),t.text(String(n.gemsGot||0),70,2,Zt.gem)},demo(n){let t={u:0,d:0,l:0,r:0,a:0,b:0,st:0,se:0},e=n.p,i=null,s=-1e9;for(let r of n.plats){if(r.gone||r.y<e.y+6)continue;let a=-Math.abs(r.x+12-e.x)*.6-(r.y-e.y)*.4;r.k==="hurt"&&(a-=200),r.k==="spring"&&e.y>50&&(a-=40),a>s&&(s=a,i=r)}return e.on&&(e.on.k==="hurt"||e.y<40||i&&i.y-e.y<40)?(i&&i.x+12<e.x?t.l=1:t.r=1,i&&e.on&&Math.abs(i.x+12-e.x)<6&&(e.x-e.on.x<e.on.x+e.on.w-e.x?(t.l=1,t.r=0):(t.r=1,t.l=0))):!e.on&&i&&(i.x+10>e.x+2?t.r=1:i.x+14<e.x&&(t.l=1)),t}};var Xt={sand:"#ffd99a",sandD:"#e8b86a",sandL:"#fff0c8",wet:"#d9a86a",sea:"#2f9fe0",seaD:"#1f6fb0",foam:"#ffffff",sky:"#9fe0ff",crab:"#ff5a3a",crabD:"#b8301a",shellA:"#ffb8d0",shellB:"#fff2e0",shellC:"#ffd23f",star:"#ff8a3d",pearl:"#f4f4ff",jelly:"#d98aff",jellyD:"#9a4ad1",gull:"#ffffff",gullD:"#9aa8c0",beak:"#ffb43f",ink:"#2a1a12",rival:"#7b4cff",rivalD:"#4a2aa8",burrow:"#8a5a2a",hud:"#ffffff",home:"#5a3a1a"},Y_=[at([".s.....s..","ss.....ss.",".ssSSSSs..","..sSssSs..",".cccccccc.","ckkcccckkc",".cccccccc.","c.c....c.c"],{s:Xt.shellA,S:"#ff8ab0",c:Xt.crab,k:Xt.ink}),at([".s.....s..","ss.....ss.",".ssSSSSs..","..sSssSs..",".cccccccc.","ckkcccckkc",".cccccccc.",".c.c..c.c."],{s:Xt.shellA,S:"#ff8ab0",c:Xt.crab,k:Xt.ink})],$_=at(["cc......cc",".c......c.",".cccccccc.","ckkcccckkc",".cccccccc.","c.c....c.c"],{c:Xt.crab,k:Xt.ink}),Z_=at(["..k..k....","..k..k....",".ssssssss.","dddddddddd"],{k:Xt.ink,s:Xt.sandD,d:Xt.wet}),J_=[at(["..aa..",".aAAa.","aAaaAa","aaaaaa",".a..a."],{a:Xt.shellA,A:"#ff8ab0"}),at([".bbbb.","bBbBbb","bbbbbb",".bbbb."],{b:Xt.shellB,B:"#d9c8a8"}),at(["...c.","..cc.",".cCc.","cccc.",".cc.."],{c:Xt.shellC,C:"#c98e12"})],K_=at(["..s..",".sss.","sssss",".s.s.","s...s"],{s:Xt.star}),j_=at([".pp.","pwpp","pppp",".pp."],{p:Xt.pearl,w:"#ffffff"}),Q_=[at([".jjjj.","jJjjJj","jjjjjj","j.j.j.",".j.j.j"],{j:Xt.jelly,J:"#ffffff"}),at([".jjjj.","jJjjJj","jjjjjj",".j.j.j","j.j.j."],{j:Xt.jelly,J:"#ffffff"})],tb=[at(["r......r",".rrrrrr.","rkrrrrkr",".rrrrrr.","r.r..r.r"],{r:Xt.rival,k:"#ffffff"}),at(["r......r",".rrrrrr.","rkrrrrkr",".rrrrrr.",".r.rr.r."],{r:Xt.rival,k:"#ffffff"})],eb=[at(["g.........g","gg.......gg",".ggg.w.ggg.","...wwwwb...","....kw....."],{g:Xt.gullD,w:Xt.gull,b:Xt.beak,k:Xt.ink}),at(["...........","...........","ggggwwwgggg","...wwwwb...","....kw....."],{g:Xt.gullD,w:Xt.gull,b:Xt.beak,k:Xt.ink})],Vr=46,Ji={x:8,y:118},t0={id:"crab-cove",title:"Crab Cove",genre:"Seaside arcade",tag:"WORK THE TIDE",ink:"#2a1a12",shade:"#ffd99a",accent:Xt.crab,icon:[".#......#.","##......##",".########.","#.######.#",".########.","#.#....#.#"],colors:[Xt.crab,Xt.sea,Xt.shellA],controls:{dpad:"Scuttle",a:"Pinch",b:"Burrow"},init(n){n.c={x:76,y:100,pinch:0,cd:0,bur:0,stamina:100,inv:0,face:1,carry:0},n.lives=3,n.items=[],n.foes=[],n.fx=new an,n.pops=[],n.wave={y:0,t:0,big:0,warn:0},n.waveT=60,n.round=0,n.banked=0,n.bigT=1320},spawnWash(n,t){let e=n.round,i=n.rng(),s=14+n.rng()*132,r=i<.5?"shell":i<.64?"star":i<.7?"pearl":i<.84+Math.min(.08,e*.01)?"jelly":"rival";n.items.push({k:r,x:s,y:t,v:Math.floor(n.rng()*3),t:0,vx:r==="rival"?n.rng()<.5?-.5:.5:0,life:60*(r==="jelly"?9:14)})},update(n,t,e){let i=n.c,s=n.wave;s.t++,--n.waveT<=0&&(s.t=0,s.max=26+n.rng()*22,n.waveT=150-Math.min(60,n.round*4),n.round++,e.sfx("wave"));let r=s.t/70;if(s.y=r<1?Math.sin(r*Math.PI)*(s.max||30):0,s.t===36){let c=1+(n.rng()<.6?1:0)+(n.round>6&&n.rng()<.4?1:0);for(let l=0;l<c;l++)this.spawnWash(n,Vr+4+n.rng()*((s.max||30)-6))}if(--n.bigT<=0&&(s.big=1,s.warn=90,n.bigT=60*(22-Math.min(8,n.round/6))),s.warn>0)s.warn--,s.warn%30===0&&e.sfx("tick"),s.warn===0&&(s.bigT=0,e.sfx("wave"));else if(s.big){if(s.bigT++,s.by=Math.sin(Math.min(1,s.bigT/80)*Math.PI)*96,s.bigT>80&&(s.big=0,s.by=0),s.by>20&&i.y<Vr+s.by-4&&i.bur===0&&i.inv===0&&(n.lives--,i.inv=90,i.carry=0,e.sfx("lose"),n.pops.push({x:i.x+5,y:i.y-8,t:60,text:"SWEPT AWAY!"}),i.x=76,i.y=120,n.lives<=0)){e.over();return}for(let c of n.items)c.y<Vr+(s.by||0)-4&&(c.gone=!0)}if(i.bur>0)i.bur--,i.stamina=Math.max(0,i.stamina-.7),(!t.b||i.stamina<=0)&&(i.bur=0);else{i.stamina=Math.min(100,i.stamina+.35);let c=(t.r?1:0)-(t.l?1:0),l=(t.d?1:0)-(t.u?1:0),f=i.carry>=5?.75:1;i.x=ge(i.x+c*1.6*f,2,148),i.y=ge(i.y+l*.75*f,Vr-4,134),c&&(i.face=c),t.p.b&&i.stamina>20&&(i.bur=9999,e.sfx("dig"),n.fx.burst(i.x+5,i.y+7,8,[Xt.sandD,Xt.sand],{speed:.8}))}i.cd>0&&i.cd--,i.pinch>0&&i.pinch--,t.p.a&&i.cd===0&&i.bur===0&&(i.pinch=10,i.cd=20,e.sfx("pinch")),i.inv>0&&i.inv--;let a=c=>{if(i.inv>0||i.bur>0)return;n.lives--,i.inv=80,e.sfx("hurt");let l=i.carry;i.carry=0,l&&n.pops.push({x:i.x+5,y:i.y-8,t:50,text:"DROPPED "+l}),n.fx.burst(i.x+5,i.y+4,10,[Xt.crab,"#ffffff"],{speed:1}),n.lives<=0&&e.over()};for(let c of n.items){c.t++,c.life--,c.life<=0&&(c.gone=!0);let l=Math.abs(c.x-(i.x+2))<8&&Math.abs(c.y-(i.y+2))<7;if(c.k==="rival"){c.x+=c.vx,(c.x<4||c.x>148)&&(c.vx=-c.vx),c.t%40===0&&(c.vy=i.y-c.y>0?.3:-.3),c.y=ge(c.y+(c.vy||0),Vr,134);for(let f of n.items)f!==c&&!f.gone&&f.k==="shell"&&Math.abs(f.x-c.x)<5&&Math.abs(f.y-c.y)<5&&(f.gone=!0,c.loot=(c.loot||0)+1);i.pinch>4&&Math.abs(c.x-(i.x+(i.face>0?8:-4)))<9&&Math.abs(c.y-i.y)<8?(c.gone=!0,n.score+=80+(c.loot||0)*30,e.sfx("stomp"),n.pops.push({x:c.x+4,y:c.y-6,t:40,text:"+"+(80+(c.loot||0)*30)}),n.fx.burst(c.x+4,c.y+2,10,[Xt.rival,"#ffffff"],{speed:1})):l&&a("rival");continue}if(!(!l||i.bur>0)){if(c.k==="jelly"){a("jelly"),c.gone=!0;continue}c.gone=!0,c.k==="shell"?(i.carry++,e.sfx("shell")):c.k==="star"?(n.score+=40,e.sfx("coin"),n.pops.push({x:c.x,y:c.y-6,t:30,text:"+40"})):c.k==="pearl"&&(n.score+=300,e.sfx("gem"),n.pops.push({x:c.x,y:c.y-6,t:40,text:"+300"})),n.fx.burst(c.x+2,c.y+2,5,["#ffffff",Xt.shellA],{speed:.7})}}if(n.items=n.items.filter(c=>!c.gone),i.carry>0&&Math.abs(i.x-Ji.x)<12&&Math.abs(i.y-Ji.y)<12){let c=i.carry,l=c*25*c;n.score+=l,n.banked+=c,i.carry=0,e.sfx("cash"),n.pops.push({x:Ji.x+12,y:Ji.y-10,t:50,text:c+" SHELL"+(c>1?"S":"")+" +"+l})}let o=n.round;n.t%Math.max(160,340-o*10)===0&&n.t>200&&n.foes.push({x:n.rng()<.5?-12:172,y:14,st:"circle",t:0});for(let c of n.foes)c.t++,c.st==="circle"?(c.x+=(i.x-c.x)*.02,c.y=14+Math.sin(c.t*.08)*4,c.t>80&&(c.st="dive",c.tx=i.x,c.ty=i.y,e.sfx("gull"))):c.st==="dive"?(c.x+=(c.tx-c.x)*.08,c.y+=(c.ty-c.y)*.08,Math.abs(c.y-c.ty)<3&&(c.st="land",c.t=0)):c.st==="land"?c.t>40&&(c.st="leave"):(c.y-=1.4,c.x+=c.x<80?-1:1,c.y<-10&&(c.gone=!0)),Math.abs(c.x+5-(i.x+5))<9&&Math.abs(c.y+2-(i.y+3))<7&&(c.st==="land"||c.st==="dive")&&(i.pinch>4?(c.gone=!0,n.score+=150,e.sfx("stomp"),n.pops.push({x:c.x+5,y:c.y-6,t:40,text:"+150"}),n.fx.burst(c.x+5,c.y+2,12,["#ffffff",Xt.gullD],{speed:1.2})):c.st==="dive"&&(a("gull"),c.st="leave"));n.foes=n.foes.filter(c=>!c.gone);for(let c of n.pops)c.t--,c.y-=.3;n.pops=n.pops.filter(c=>c.t>0),n.fx.update()},draw(n,t){let e=n.wave;t.clear(Xt.sand);let i=Vr+Math.max(e.y||0,e.by||0);t.rect(0,0,160,12,Xt.sky),t.rect(0,12,160,i-12,Xt.sea);for(let r=0;r<160;r+=2){let a=i+Math.round(Math.sin(r*.15+n.t*.1)*1.5);t.rect(r,a-2,2,3,Xt.foam)}for(let r=0;r<8;r++)t.rect((r*37+(n.t>>2))%160,16+r*7%(i-20>4?i-20:4),6,1,Xt.seaD);t.rect(0,i+1,160,6,Xt.wet),t.dither(0,i+7,160,4,Xt.wet,.5);for(let r=0;r<40;r++)t.px(r*41%160,60+r*67%80,r%2?Xt.sandD:Xt.sandL);t.circle(Ji.x+4,Ji.y+4,7,Xt.sandD),t.circle(Ji.x+4,Ji.y+5,4,Xt.home);for(let r of n.items){let a=r.t>>4&1;r.life<90&&r.t>>2&1||(r.k==="shell"?t.spr(J_[r.v],r.x,r.y):r.k==="star"?t.spr(K_,r.x,r.y):r.k==="pearl"?t.spr(j_,r.x,r.y-a):r.k==="jelly"?t.spr(Q_[a],r.x,r.y):r.k==="rival"&&t.spr(tb[r.t>>3&1],r.x,r.y))}let s=n.c;s.inv>0&&s.inv>>2&1||(s.bur>0?t.spr(Z_,s.x,s.y+4):s.pinch>4?t.spr($_,s.x,s.y+2,s.face<0):t.spr(Y_[n.t>>3&1&&n.c.x!==n.c.lx?1:0],s.x,s.y,s.face<0),s.carry>0&&s.bur===0&&t.text(String(s.carry),s.x+5,s.y-8,Xt.ink,{align:"center"})),n.c.lx=n.c.x;for(let r of n.foes)(r.st==="circle"||r.st==="dive")&&t.rect(r.x+3,(r.st==="dive"?r.ty:s.y)+8,5,1,Xt.sandD),t.spr(eb[r.st==="land"?1:n.t>>3&1],r.x,r.y,r.x>s.x);n.fx.draw(t);for(let r of n.pops)t.text(r.text,r.x,r.y,Xt.ink,{align:"center"});e.warn>0&&e.warn>>3&1&&(t.rect(0,60,160,12,Xt.seaD),t.text("BIG WAVE! BURROW!",160/2,62,Xt.foam,{align:"center"})),t.text(String(n.score).padStart(6,"0"),3,3,Xt.seaD);for(let r=0;r<n.lives;r++)t.rect(152-r*7,4,5,4,Xt.crab);t.rect(64,4,30,4,"#ffffff"),t.rect(64,4,Math.round(s.stamina/100*30),4,s.stamina>20?Xt.sandD:Xt.crab)},demo(n){let t={u:0,d:0,l:0,r:0,a:0,b:0,st:0,se:0},e=n.c,i=n.wave;if(i.warn>0||i.big)return t.b=e.y<110?1:0,t.b||(t.d=1),t;let s,r;if(e.carry>=4)s=Ji.x,r=Ji.y;else{let o=null,c=1e9;for(let l of n.items){if(l.k==="jelly"||l.k==="rival")continue;let f=Math.abs(l.x-e.x)+Math.abs(l.y-e.y)*2;f<c&&(c=f,o=l)}o?(s=o.x-2,r=o.y-2):(s=76,r=80)}for(let o of n.items)o.k==="jelly"&&Math.abs(o.x-e.x)<12&&Math.abs(o.y-e.y)<10&&(r=e.y+(o.y>e.y?-10:10));return s>e.x+2?t.r=1:s<e.x-2&&(t.l=1),r>e.y+2?t.d=1:r<e.y-2&&(t.u=1),(n.foes.some(o=>(o.st==="dive"||o.st==="land")&&Math.abs(o.x-e.x)<12&&Math.abs(o.y-e.y)<10)||n.items.some(o=>o.k==="rival"&&Math.abs(o.x-e.x)<14&&Math.abs(o.y-e.y)<8))&&(t.a=n.t%20===0?1:0),t}};var Mn=[Np,Fp,zp,Gp,Vp,qp,$p,Kp,Qp,t0];var nb=n=>440*Math.pow(2,(n-69)/12),ib={C:0,"C#":1,D:2,"D#":3,E:4,F:5,"F#":6,G:7,"G#":8,A:9,"A#":10,B:11};function e0(n){let t=/^([A-G])([#b]?)(-?\d)$/.exec(n);return t?nb(ib[t[1]]+(t[2]==="#"?1:t[2]==="b"?-1:0)+(parseInt(t[3],10)+1)*12):0}var sb={shoot:{w:"square",f:[1400,380],d:.07,v:.16},dash:{w:"noise",f:[1800,300],d:.22,v:.22},rock:{w:"noise",f:[900,120],d:.16,v:.3},explode:{w:"noise",f:[1400,60],d:.34,v:.34},hit:{w:"noise",f:[600,40],d:.5,v:.4,also:{w:"square",f:[300,50],d:.4,v:.14}},pickup:{w:"square",f:[880,880],d:.16,v:.14,arp:[0,7,12],s:.045},power:{w:"square",f:[523,523],d:.4,v:.13,arp:[0,4,7,12,16,19,24],s:.05},jump:{w:"square",f:[300,720],d:.14,v:.14},land:{w:"triangle",f:[200,90],d:.08,v:.2},coin:{w:"square",f:[988,988],d:.18,v:.13,arp:[0,5],s:.06},stomp:{w:"square",f:[500,120],d:.12,v:.16},bounce:{w:"triangle",f:[260,520],d:.1,v:.25},hitball:{w:"square",f:[700,300],d:.06,v:.18,also:{w:"noise",f:[3e3,2e3],d:.03,v:.12}},point:{w:"square",f:[660,660],d:.3,v:.12,arp:[0,4,7],s:.08},lose:{w:"square",f:[440,440],d:.42,v:.12,arp:[0,-3,-7],s:.12},gate:{w:"triangle",f:[1046,1046],d:.12,v:.22,arp:[0,12],s:.05},miss:{w:"square",f:[200,160],d:.2,v:.1},crash:{w:"noise",f:[800,80],d:.45,v:.32},swish:{w:"noise",f:[4e3,1500],d:.12,v:.08},claw:{w:"square",f:[180,260],d:.1,v:.1},reel:{w:"triangle",f:[120,140],d:.06,v:.12},grab:{w:"square",f:[400,800],d:.08,v:.14},cash:{w:"square",f:[1318,1318],d:.25,v:.12,arp:[0,4,7,12],s:.05},boom:{w:"noise",f:[500,30],d:.6,v:.45},honk:{w:"square",f:[392,392],d:.22,v:.1,also:{w:"square",f:[466,466],d:.22,v:.08}},bump:{w:"noise",f:[400,100],d:.15,v:.25},deliver:{w:"square",f:[784,784],d:.35,v:.12,arp:[0,4,7,12,7,12],s:.055},order:{w:"triangle",f:[880,880],d:.2,v:.2,arp:[0,12],s:.08},flap:{w:"noise",f:[1200,600],d:.05,v:.08},wind:{w:"noise",f:[500,900],d:.3,v:.08},feather:{w:"triangle",f:[1200,1600],d:.12,v:.18},sword:{w:"noise",f:[3e3,800],d:.09,v:.14},slash:{w:"square",f:[900,200],d:.08,v:.12},hurt:{w:"square",f:[220,90],d:.2,v:.16},door:{w:"triangle",f:[110,220],d:.25,v:.25},key:{w:"square",f:[1568,1568],d:.2,v:.11,arp:[0,7,12],s:.05},chest:{w:"square",f:[523,523],d:.5,v:.12,arp:[0,4,7,12,16],s:.08},stairs:{w:"triangle",f:[700,200],d:.5,v:.2},fall:{w:"triangle",f:[900,150],d:.3,v:.16},spring:{w:"square",f:[200,900],d:.16,v:.13},crumble:{w:"noise",f:[600,200],d:.2,v:.18},gem:{w:"square",f:[1760,1760],d:.15,v:.1,arp:[0,7],s:.04},shell:{w:"triangle",f:[1046,1046],d:.16,v:.22,arp:[0,7,12],s:.04},pinch:{w:"square",f:[1200,600],d:.05,v:.12},wave:{w:"noise",f:[300,1200],d:.9,v:.2},gull:{w:"square",f:[1400,900],d:.18,v:.07,also:{w:"square",f:[1500,1e3],d:.18,v:.05}},dig:{w:"noise",f:[700,300],d:.12,v:.15},over:{w:"square",f:[392,392],d:.9,v:.12,arp:[0,-2,-4,-5,-7,-12],s:.13},start:{w:"square",f:[523,523],d:.3,v:.11,arp:[0,7,12],s:.07},select:{w:"square",f:[1046,1046],d:.05,v:.08},tick:{w:"triangle",f:[2400,2400],d:.018,v:.05},click:{w:"square",f:[1800,900],d:.03,v:.05},ui:{w:"triangle",f:[880,1320],d:.06,v:.08},snap:{w:"noise",f:[5e3,2e3],d:.035,v:.16,also:{w:"triangle",f:[700,300],d:.05,v:.12}},thunk:{w:"triangle",f:[160,70],d:.12,v:.3,also:{w:"noise",f:[1200,300],d:.06,v:.1}},screw:{w:"noise",f:[2600,2200],d:.18,v:.05},whoosh:{w:"noise",f:[300,1600],d:.5,v:.06},unwhoosh:{w:"noise",f:[1600,300],d:.45,v:.06},boot:{w:"square",f:[1046,1046],d:.5,v:.08,arp:[0,7,12,19],s:.07,also:{w:"triangle",f:[523,523],d:.6,v:.12}}},xl=class{constructor(){this.ctx=null,this.muted=!1,this.volume=.7,this.enabled=!0,this.overrides={},this.last={}}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t){this.enabled=!1;return}this.ctx=new t;let e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.muted?0:this.volume*.6,this.tone=e.createBiquadFilter(),this.tone.type="lowpass",this.tone.frequency.value=7200,this.comp=e.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.ratio.value=4,this.master.connect(this.tone).connect(this.comp).connect(e.destination);let i=e.sampleRate*1;this.noise=e.createBuffer(1,i,e.sampleRate);let s=this.noise.getChannelData(0),r=1;for(let a=0;a<i;a++){if(a%4===0){let o=(r^r>>1)&1;r=r>>1|o<<14}s[a]=r&1?.9:-.9}this.pulse={}}setMuted(t){this.muted=t,this.applyGain()}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.applyGain()}applyGain(){if(!this.ctx)return;let t=this.muted?0:this.volume*.6;this.master.gain.setTargetAtTime(t,this.ctx.currentTime,.02)}pulseWave(t){if(this.pulse[t])return this.pulse[t];let e=64,i=new Float32Array(e),s=new Float32Array(e);for(let r=1;r<e;r++)s[r]=2/(r*Math.PI)*Math.sin(r*Math.PI*t);return this.pulse[t]=this.ctx.createPeriodicWave(i,s)}play(t,e){if(!this.ctx||this.muted||!this.enabled)return;let i=e&&this.overrides[e]&&this.overrides[e][t]||sb[t];if(!i)return;let s=this.ctx.currentTime;this.last[t]&&s-this.last[t]<.025||(this.last[t]=s,this.voice(i,s),i.also&&this.voice(i.also,s))}voice(t,e){let i=this.ctx,s=i.createGain(),r=t.d||.1,a=t.v||.1;s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(a,e+.004),s.gain.setValueAtTime(a,e+r*.55),s.gain.exponentialRampToValueAtTime(1e-4,e+r),s.connect(this.master);let o;if(t.w==="noise"){o=i.createBufferSource(),o.buffer=this.noise,o.loop=!0;let c=i.createBiquadFilter();c.type="bandpass",c.Q.value=.9,c.frequency.setValueAtTime(t.f[0],e),c.frequency.exponentialRampToValueAtTime(Math.max(30,t.f[1]),e+r),o.connect(c).connect(s)}else{if(o=i.createOscillator(),t.w==="square"?o.setPeriodicWave(this.pulseWave(t.duty||.25)):o.type=t.w,o.frequency.setValueAtTime(t.f[0],e),t.arp){let c=t.s||.05;t.arp.forEach((l,f)=>o.frequency.setValueAtTime(t.f[0]*Math.pow(2,l/12),e+f*c))}else t.f[1]!==t.f[0]&&o.frequency.exponentialRampToValueAtTime(Math.max(20,t.f[1]),e+r);o.connect(s)}o.start(e),o.stop(e+r+.02)}note(t,e,i,s=.06,r="square",a=.5){if(!this.ctx||this.muted)return;let o=this.ctx,c=o.createOscillator();r==="square"?c.setPeriodicWave(this.pulseWave(a)):c.type=r,c.frequency.setValueAtTime(t,e);let l=o.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(s,e+.006),l.gain.exponentialRampToValueAtTime(s*.6,e+i*.5),l.gain.exponentialRampToValueAtTime(1e-4,e+i),c.connect(l).connect(this.master),c.start(e),c.stop(e+i+.02)}hat(t,e=.03){if(!this.ctx||this.muted)return;let i=this.ctx,s=i.createBufferSource();s.buffer=this.noise,s.loop=!0;let r=i.createBiquadFilter();r.type="highpass",r.frequency.value=6e3;let a=i.createGain();a.gain.setValueAtTime(e,t),a.gain.exponentialRampToValueAtTime(1e-4,t+.04),s.connect(r).connect(a).connect(this.master),s.start(t),s.stop(t+.06)}},yl=class{constructor(t){this.s=t,this.song=null,this.on=!0,this.step=0,this.next=0,this.timer=null}play(t){this.song=t,this.step=0,this.s.ctx&&(this.next=this.s.ctx.currentTime+.1,this.timer||(this.timer=setInterval(()=>this.pump(),60)))}stop(){this.song=null,this.timer&&(clearInterval(this.timer),this.timer=null)}pump(){let t=this.s,e=this.song;if(!e||!t.ctx||!this.on)return;let i=60/e.bpm/4;for(;this.next<t.ctx.currentTime+.25;){let s=this.step,r=e.lead[s%e.lead.length],a=e.bass[s%e.bass.length];r&&r!=="."&&t.note(e0(r),this.next,i*(e.leadLen||1.8),e.leadVol||.035,e.leadWave||"square",.25),a&&a!=="."&&t.note(e0(a),this.next,i*1.9,e.bassVol||.05,"triangle"),e.hats&&s%2===0&&t.hat(this.next,s%4===0?.025:.012),this.step++,this.next+=i}}};var un=n=>n.trim().split(/\s+/),n0={"star-courier":{bpm:132,hats:!0,lead:un(`E5 . . . B4 . E5 . F#5 . G5 . F#5 . E5 . D5 . . . A4 . D5 . E5 . F#5 . E5 . D5 .
               C5 . . . G4 . C5 . D5 . E5 . D5 . C5 . B4 . . . D5 . F#5 . B5 . . . A5 . F#5 .`),bass:un(`E3 . E3 . E4 . E3 . E3 . E4 . E3 . E4 . D3 . D3 . D4 . D3 . D3 . D4 . D3 . D4 .
               C3 . C3 . C4 . C3 . C3 . C4 . C3 . C4 . B2 . B2 . B3 . B2 . B2 . B3 . B2 . B3 .`)},"powder-run":{bpm:150,hats:!0,leadLen:1.4,lead:un(`G5 . D5 . B4 . D5 . G5 . A5 . B5 . . . A5 . F#5 . D5 . F#5 . A5 . . . G5 . E5 .
               C5 . E5 . G5 . C6 . B5 . G5 . E5 . . . D5 . F#5 . A5 . D6 . C6 . A5 . F#5 .`),bass:un(`G3 . . . D3 . . . G3 . . . D3 . . . D3 . . . A2 . . . D3 . . . A2 . . .
               C3 . . . G2 . . . C3 . . . E3 . . . D3 . . . A2 . . . D3 . F#3 . A3 . . .`)},"rally-ace":{bpm:124,hats:!0,leadLen:1.2,lead:un(`C5 . E5 . . . G5 . E5 . . . C5 . . . D5 . F5 . . . A5 . F5 . . . D5 . . .
               E5 . G5 . . . B5 . G5 . . . E5 . . . F5 . E5 . D5 . C5 . . . G4 . . . . .`),bass:un(`C3 . . C3 G2 . . . C3 . . C3 G2 . . . D3 . . D3 A2 . . . D3 . . D3 A2 . . .
               E3 . . E3 B2 . . . E3 . . E3 B2 . . . F3 . . . G3 . . . C3 . G2 . C3 . . .`)},"pips-meadow":{bpm:140,hats:!1,leadLen:1.5,lead:un(`E5 . G5 . A5 . . . G5 . E5 . C5 . D5 . E5 . . . D5 . C5 . A4 . C5 . . .
               F5 . A5 . C6 . . . A5 . F5 . D5 . E5 . G5 . . . F5 . E5 . D5 . C5 . . .`),bass:un(`C3 . G3 . C3 . G3 . A2 . E3 . A2 . E3 . F2 . C3 . F2 . C3 . G2 . D3 . G2 . D3 .
               F2 . C3 . F2 . C3 . D3 . A3 . D3 . A3 . G2 . D3 . G2 . D3 . C3 . G3 . C3 . . .`)},"lode-hook":{bpm:112,hats:!0,leadLen:1.6,leadWave:"triangle",leadVol:.06,lead:un(`A4 . . C5 . . E5 . D5 . C5 . B4 . . . G4 . . B4 . . D5 . C5 . B4 . A4 . . .
               F4 . . A4 . . C5 . B4 . A4 . G#4 . . . E4 . G#4 . B4 . E5 . D5 . B4 . G#4 . . .`),bass:un(`A2 . A2 . E3 . A2 . A2 . A2 . E3 . A2 . G2 . G2 . D3 . G2 . G2 . G2 . D3 . G2 .
               F2 . F2 . C3 . F2 . F2 . F2 . C3 . F2 . E2 . E2 . B2 . E2 . E2 . G#2 . B2 . E3 .`)},"noodle-dash":{bpm:118,hats:!0,leadLen:1.1,lead:un(`D5 . F5 . A5 . . G5 . F5 . D5 . . C5 . D5 . F5 . . . . . . . . . . . .
               D5 . F5 . A5 . . C6 . A5 . G5 . . F5 . G5 . A5 . . . G5 . F5 . E5 . . .`),bass:un(`D3 . D3 D4 . D3 . D3 . . D3 D4 . D3 . C3 Bb2 . Bb2 Bb3 . Bb2 . Bb2 . . Bb2 Bb3 . C3 . C3 C4
               D3 . D3 D4 . D3 . D3 . . D3 D4 . D3 . C3 G2 . G2 G3 . G2 . G2 A2 . A2 A3 . A2 . A2 A3`)},updraft:{bpm:96,hats:!1,leadLen:3.2,leadWave:"triangle",leadVol:.07,lead:un(`A5 . . . E5 . . . C#5 . . . E5 . . . F#5 . . . E5 . . . C#5 . . . B4 . . .
               D5 . . . F#5 . . . A5 . . . B5 . . . A5 . . . G#5 . . . E5 . . . . . . .`),bass:un(`A2 . . . . . . . E3 . . . . . . . F#2 . . . . . . . C#3 . . . . . . .
               D3 . . . . . . . A2 . . . . . . . E3 . . . . . . . E2 . . . . . . .`)},"crypt-of-embers":{bpm:104,hats:!1,leadLen:1.8,lead:un(`D5 . . D5 F5 . E5 . D5 . C5 . A4 . . . Bb4 . . C5 D5 . C5 . Bb4 . A4 . G4 . . .
               A4 . . Bb4 C5 . D5 . E5 . F5 . E5 . D5 . C#5 . . . E5 . . . A4 . . . . . . .`),bass:un(`D2 . D3 . D2 . D3 . D2 . D3 . D2 . D3 . G2 . G3 . G2 . G3 . G2 . G3 . G2 . G3 .
               F2 . F3 . F2 . F3 . Bb2 . Bb3 . Bb2 . Bb3 . A2 . A3 . A2 . A3 . A2 . E3 . C#3 . A2 .`)},"deep-drop":{bpm:144,hats:!0,leadLen:1.2,lead:un(`E5 D#5 E5 . B4 . G4 . E4 . G4 . B4 . E5 . D5 C#5 D5 . A4 . F#4 . D4 . F#4 . A4 . D5 .
               C5 B4 C5 . G4 . E4 . C4 . E4 . G4 . C5 . B4 A#4 B4 . F#4 . D#4 . B3 . D#4 . F#4 . B4 .`),bass:un(`E2 E3 E2 E3 E2 E3 E2 E3 E2 E3 E2 E3 E2 E3 E2 E3 D2 D3 D2 D3 D2 D3 D2 D3 D2 D3 D2 D3 D2 D3 D2 D3
               C2 C3 C2 C3 C2 C3 C2 C3 C2 C3 C2 C3 C2 C3 C2 C3 B1 B2 B1 B2 B1 B2 B1 B2 B1 B2 B1 B2 B1 B2 D#3 F#3`)},"crab-cove":{bpm:120,hats:!0,leadLen:1.3,lead:un(`G5 . E5 G5 . E5 C5 . D5 . E5 . F5 . E5 . D5 . B4 D5 . B4 G4 . A4 . B4 . C5 . D5 .
               E5 . C5 E5 . C5 A4 . B4 . C5 . D5 . E5 . F5 . E5 . D5 . B4 . C5 . . . . . . .`),bass:un(`C3 . . G2 . . C3 . C3 . . G2 . . C3 . G2 . . D3 . . G2 . G2 . . D3 . . G2 .
               A2 . . E3 . . A2 . F2 . . C3 . . F2 . G2 . . D3 . . G2 . C3 . G2 . C3 . . .`)}};var i0={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",KeyZ:"a",KeyJ:"a",Space:"a",KeyX:"b",KeyK:"b",Enter:"st",ShiftLeft:"se",ShiftRight:"se",Backspace:"se",Tab:"se"},vl=["u","d","l","r","a","b","st","se"],_l=class{constructor(){this.keys={},this.pointer=new Map,this.pad={},this.enabled=!1,this.listeners=[],this.lastSource="keyboard",window.addEventListener("keydown",t=>{let e=i0[t.code];!e||!this.enabled||t.metaKey||t.ctrlKey||t.altKey||(t.preventDefault(),this.keys[e]||(this.keys[e]=!0,this.emit(e,!0)),this.lastSource="keyboard")}),window.addEventListener("keyup",t=>{let e=i0[t.code];e&&this.keys[e]&&(this.keys[e]=!1,this.emit(e,!1))}),window.addEventListener("blur",()=>{this.keys={},this.pointer.clear()})}on(t){this.listeners.push(t)}emit(t,e){for(let i of this.listeners)i(t,e)}setPointer(t,e){let i=this.lines();e&&e.length?this.pointer.set(t,e):this.pointer.delete(t);let s=this.lines();for(let r of vl)i[r]!==s[r]&&this.emit(r,!!s[r]);this.lastSource="touch"}pollGamepads(){let t=navigator.getGamepads?navigator.getGamepads():[],e={};for(let r of t){if(!r||!r.connected)continue;let a=l=>r.buttons[l]&&r.buttons[l].pressed,o=r.axes[0]||0,c=r.axes[1]||0;e.u=e.u||a(12)||c<-.45,e.d=e.d||a(13)||c>.45,e.l=e.l||a(14)||o<-.45,e.r=e.r||a(15)||o>.45,e.a=e.a||a(0)||a(3),e.b=e.b||a(1)||a(2),e.st=e.st||a(9),e.se=e.se||a(8)}let i=this.lines(),s=vl.some(r=>!!e[r]!=!!this.pad[r]);if(this.pad=e,s){this.lastSource="gamepad";let r=this.lines();for(let a of vl)i[a]!==r[a]&&this.emit(a,!!r[a])}}lines(){let t={u:0,d:0,l:0,r:0,a:0,b:0,st:0,se:0};for(let e of vl)t[e]=this.keys[e]||this.pad[e]?1:0;for(let e of this.pointer.values())for(let i of e)t[i]=1;return t}state(){let t=this.lines();return t.u&&t.d&&(t.u=0,t.d=0),t.l&&t.r&&(t.l=0,t.r=0),t}release(){this.keys={},this.pointer.clear(),this.pad={}}};function Xa(n,t,e,i,s="left",r){return`<path d="${il(n,t,e,i,{align:s,tracking:i*.12})}" stroke-width="${(r||i*.11).toFixed(2)}"/>`}var bl=class{constructor(t){this.svg=t,t.setAttribute("fill","none"),t.setAttribute("stroke","#eaf4ff"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round"),this.last=""}render({balloons:t=[],notes:e=[],dims:i=null}){let s="";for(let r of t){if(r.alpha<.01)continue;let a=12.5,o=r.bx-r.ax,c=r.by-r.ay,l=Math.hypot(o,c)||1,f=r.bx-o/l*a,u=r.by-c/l*a,d=r.hover;if(s+=`<g opacity="${r.alpha.toFixed(3)}">`,s+=`<circle cx="${r.ax.toFixed(1)}" cy="${r.ay.toFixed(1)}" r="1.9" fill="#eaf4ff" stroke="none"/>`,s+=`<path d="M${r.ax.toFixed(1)} ${r.ay.toFixed(1)}L${f.toFixed(1)} ${u.toFixed(1)}" stroke-width="0.9" opacity="0.75"/>`,s+=`<circle cx="${r.bx.toFixed(1)}" cy="${r.by.toFixed(1)}" r="${a}" stroke-width="${(1.1+d*.5).toFixed(2)}" fill="rgba(8,42,78,${(.35+d*.4).toFixed(2)})"/>`,s+=Xa(String(r.no).padStart(2,"0"),r.bx,r.by+4,8.4,"center",1.05),d>.02){let m=r.name.toUpperCase(),g=Ba(m,8.4,1),x=r.bx+a+8;s+=`<g opacity="${d.toFixed(3)}"><path d="M${(r.bx+a).toFixed(1)} ${r.by.toFixed(1)}h${(6+g+6).toFixed(1)}" stroke-width="0.8" opacity="0.6"/>`,s+=Xa(m,x,r.by-4,8.4,"left",1)+"</g>"}s+="</g>"}for(let r of e){if(r.alpha<.01)continue;let a=r.side<0,o=14,c=r.lx+(a?o:-o);s+=`<g opacity="${r.alpha.toFixed(3)}">`,s+=`<circle cx="${r.ax.toFixed(1)}" cy="${r.ay.toFixed(1)}" r="2.2" fill="#eaf4ff" stroke="none"/>`,s+=`<circle cx="${r.ax.toFixed(1)}" cy="${r.ay.toFixed(1)}" r="5" stroke-width="0.7" opacity="0.5"/>`,s+=`<path d="M${r.ax.toFixed(1)} ${r.ay.toFixed(1)}L${c.toFixed(1)} ${r.ly.toFixed(1)}H${r.lx.toFixed(1)}" stroke-width="0.9" opacity="0.8"/>`,s+=Xa(r.text.toUpperCase(),r.lx+(a?-6:6),r.ly+4,8.6,a?"right":"left",1),s+="</g>"}if(i&&i.alpha>.01){let{x0:r,x1:a,y0:o,y1:c,alpha:l,w:f,h:u}=i,d=18,m=5;s+=`<g opacity="${l.toFixed(3)}" stroke-width="0.8">`;let g=c+d;s+=`<path d="M${r} ${c+4}V${g+m}M${a} ${c+4}V${g+m}" opacity="0.6"/>`,s+=`<path d="M${r} ${g}H${a}"/><path d="M${r+7} ${g-2.5}L${r} ${g}L${r+7} ${g+2.5}M${a-7} ${g-2.5}L${a} ${g}L${a-7} ${g+2.5}"/>`,s+=`<rect x="${(r+a)/2-16}" y="${g-6}" width="32" height="12" fill="#0a3462" stroke="none"/>`,s+=Xa(String(f),(r+a)/2,g+4,8,"center",.95);let x=r-d;s+=`<path d="M${r-4} ${o}H${x-m}M${r-4} ${c}H${x-m}" opacity="0.6"/>`,s+=`<path d="M${x} ${o}V${c}"/><path d="M${x-2.5} ${o+7}L${x} ${o}L${x+2.5} ${o+7}M${x-2.5} ${c-7}L${x} ${c}L${x+2.5} ${c-7}"/>`,s+=`<g transform="translate(${x} ${(o+c)/2}) rotate(-90)"><rect x="-18" y="-6" width="36" height="12" fill="#0a3462" stroke="none"/>${Xa(String(u),0,4,8,"center",.95)}</g>`,s+="</g>"}s!==this.last&&(this.svg.innerHTML=s,this.last=s)}};var Ht=n=>document.getElementById(n),Al=Math.PI/180,c0="pocket-arcade-v1:state",Ml=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Ka=window.matchMedia("(pointer: coarse)").matches;Ka&&(Ht("hint").textContent="Tap a part to take it out of the drawing.");function rb(){try{return JSON.parse(localStorage.getItem(c0)||"{}")}catch{return{}}}function Ou(){try{localStorage.setItem(c0,JSON.stringify(ci))}catch{}}var ci=Object.assign({game:0,muted:!1,volume:.7},rb());ci.game=Math.max(0,Math.min(Mn.length-1,ci.game|0));var $a=Ht("ui"),ab=Ht("paper"),sr=Kd(),Ke;try{Ke=new el(Ht("gl"),sr)}catch(n){throw Ht("loader").textContent="This drawing needs WebGL, which is not available in this browser.",n}hp(Ke.maxAniso);var ob=new bl(Ht("ink")),Dl=document.createElement("canvas");Dl.width=160;Dl.height=144;var ks=new _s(Dl);ks.colorSpace=Rn;ks.magFilter=hn;ks.minFilter=ri;ks.generateMipmaps=!0;var Nl=document.createElement("canvas");Nl.width=160;Nl.height=144;var Xr=new _s(Nl);Xr.colorSpace=Rn;Xr.magFilter=hn;Xr.minFilter=ri;var Ue=new xl;Ue.muted=ci.muted;Ue.volume=ci.volume;var Rl=new yl(Ue),en=new zr(Dl,{sfx:(n,t)=>Ue.play(n,t),onScore:()=>kl()}),Za=new zr(Nl,{sfx:()=>{}}),nn=ci.game;en.load(Mn[nn],"attract");var Ee=new Wa(sr,ks,Mn[nn],nn);Ke.scene.add(Ee.group);var Sn=Ee.parts,wn=new _l,B={mode:"loading",t:0,detail:null,hover:null,library:!1,controls:!1,enlarge:!1,paused:!1,intro:0,mouse:{x:.5,y:.5,sx:.5,sy:.5},view:{w:1,h:1},rig:null,layout:"landscape",lastSnap:{},libPreview:-1},l0={cover:{yaw:-28,pitch:16,rot:[0,180,0]},batteries:{yaw:-34,pitch:22,rot:[0,0,0]},screws:{yaw:-58,pitch:18,rot:[0,180,0]},rear:{yaw:-32,pitch:30,rot:[0,0,0]},pcb:{yaw:-24,pitch:30,rot:[0,0,0]},lcd:{yaw:-46,pitch:20,rot:[0,0,0]},front:{yaw:-36,pitch:14,rot:[0,0,0]},cart:{yaw:-40,pitch:22,rot:[0,0,0]}},Wr={yaw:-56,pitch:12},Ce={yaw:Wr.yaw,pitch:Wr.pitch,scale:3,target:new N,ox:0,oy:0},Oi=null,Ya={};for(let n of Fi)Ya[n]=1;var Ja={};for(let n of Fi)Ja[n]=0;var s0={};function cb(){let{w:n,h:t}=B.view,e=n/t<.85,i=Su(n);if(e){let a=Ht("panel").getBoundingClientRect(),o=a.height>0?t-a.top+28:250,c=t*.09;return{portrait:e,exploded:{x:i+8,y:c,w:n-i*2-16,h:Math.max(200,t-o-c)}}}let s=t*.1,r=t*.12;return{portrait:e,exploded:{x:n*.05,y:s,w:n*.9,h:t-s-r}}}function lb(){let n=cb(),t=n.portrait?"portrait":"landscape";Ee.layout!==t&&Ee.setLayout(t),B.layout=t;let e=Ee.compositionPoints(0);Oi=wu(e,Wr.yaw,Wr.pitch,n.exploded,B.view),Oi.yaw=Wr.yaw,Oi.pitch=Wr.pitch}function h0(n){let{w:t,h:e}=B.view,i=l0[n],s=Sn[n],a=t<760?{x:16,y:64,w:t-32,h:e*.46-40}:{x:t*.15,y:e*.15,w:t*.38,h:e*.7},o={e:Ee.explode[n]};Ee.explode[n]=1,Ee.apply(),Fu(n,1),s.root.updateWorldMatrix(!0,!0);let c=[];s.main.group.traverse(f=>{if(!f.isMesh||f.renderOrder>=6||!f.geometry.boundingBox)return;let u=f.geometry.boundingBox;for(let d=0;d<8;d++)c.push(new N(d&1?u.max.x:u.min.x,d&2?u.max.y:u.min.y,d&4?u.max.z:u.min.z).applyMatrix4(f.matrixWorld))}),Ee.explode[n]=o.e,Ee.apply(),Fu(n,Ee.view[n]);let l=wu(c,i.yaw,i.pitch,a,B.view,40);return l.yaw=i.yaw,l.pitch=i.pitch,l.pts=c,l}function Fu(n,t){let e=Sn[n],i=l0[n],s=new mn().setFromEuler(new ni(i.rot[0]*Al,i.rot[1]*Al,i.rot[2]*Al)),r=new mn().slerp(s,bn(t));e.lift.quaternion.copy(r);let a=e.center;e.lift.position.copy(a).sub(a.clone().applyQuaternion(r)),e.lift.position.y+=Ja[n]*2.4}var r0=.36;function u0(){let{w:n,h:t}=B.view,e=46,i=Ka?40:58,s=t-e-i,r=B.library&&n>760?Math.min(640,n*.54):0,a=n-r,o=68+75.5,c=80,l,f=new N(0,(68-75.5)/2,0);B.enlarge?(l=Math.min(s*.86/P.act.h,a*.94/P.act.w),f.set(0,P.act.cy,0)):l=Math.min(s*.84/o,a*.9/c);let u=Ke.size.pr,d=l*r0*u,m=Math.round(d);m>=1&&Math.abs(m-d)/d<.09&&(l=m/(r0*u));let g=r?-r/2:0,x=e+s/2-t/2,p=n/2+g+(P.act.cx-P.act.w/2-f.x)*l,h=t/2+x-(P.act.cy+P.act.h/2-f.y)*l;return g-=(p*u-Math.round(p*u))/u,x-=(h*u-Math.round(h*u))/u,{yaw:0,pitch:0,scale:l,target:f,ox:g,oy:x}}function f0(){let n=window.innerWidth,t=window.innerHeight;B.view={w:n,h:t},op(ab,n,t,window.devicePixelRatio||1,{titleBlock:!0}),Ke.resize(),lb()}function hb(n,t,e={}){let s=il(n,2,t+2,t,{tracking:e.tracking||0}),r=0;for(let a of s.matchAll(/[ML](-?[\d.]+) /g))r=Math.max(r,parseFloat(a[1]));return`<svg viewBox="0 0 ${(r+2+1).toFixed(1)} ${(t+4).toFixed(1)}" aria-hidden="true"><path d="${s}" fill="none" stroke="currentColor" stroke-width="${e.weight||t*.12}" stroke-linecap="round" stroke-linejoin="round"/></svg>`}function ub(){Ht("markWord").innerHTML=hb("POCKET ARCADE",10,{tracking:3.2,weight:1.25}),Ht("markIcon").innerHTML=`<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M5 30.5 20 37l15-6.5L20 24z"/><path d="M5 30.5V33l15 6.5L35 33v-2.5" opacity=".7"/>
    <ellipse cx="20" cy="29.6" rx="6" ry="2.6"/><path d="M16.2 28.2 18.6 17M23.8 28.2 21.4 17" opacity=".9"/>
    <path d="M18.9 16.2v-2M21.1 16.2v-2"/><circle cx="20" cy="9.8" r="5"/><path d="M17.6 7.6a3 3 0 0 1 2.6-1.4" opacity=".7"/>
    <ellipse cx="29.2" cy="28.2" rx="2.2" ry="1" /><path d="M27 28.2v-1.1c0-.6 1-1 2.2-1s2.2.4 2.2 1v1.1"/>
    <circle cx="10.4" cy="30.6" r=".55" fill="currentColor"/><circle cx="20" cy="35.6" r=".55" fill="currentColor"/></svg>`}function rr(n){B.mode=n,$a.dataset.mode=n;let t=n==="play";Ht("toolbar").hidden=!t,Ht("keys").hidden=!t||Ka,Ht("touchHint").hidden=!t||!Ka,Ht("detail").hidden=n!=="detail",t||(to(!0),Ul()),wn.enabled=t&&!B.library&&!B.controls,t||wn.release()}function kl(n=0){let t=Mn[nn];Ht("countNow").textContent=String(nn+1).padStart(2,"0"),Ht("countAll").textContent=String(Mn.length).padStart(2,"0"),Ht("gameTitle").textContent=t.title,Ht("gameGenre").textContent=t.genre;let e=en.hiFor(t.id);Ht("gameHi").textContent=e?"Best "+e.toLocaleString("en-US"):"",Ht("tbTitle").textContent=t.title,fb(Ht("tbIcon"),t);let i=document.querySelector(".panel-body");n&&(i.classList.remove("swap-l","swap-r"),i.offsetWidth,i.classList.add(n<0?"swap-l":"swap-r"));let s=t.controls||{};Ht("gameControls").textContent=`${t.title}: cross key to ${String(s.dpad||"move").toLowerCase()}, A to ${String(s.a||"act").toLowerCase()}${s.b?", B to "+s.b.toLowerCase():""}.`}function fb(n,t){let e=n.getContext("2d");e.clearRect(0,0,10,10);let i=t.icon||[];e.fillStyle=t.colors&&t.colors[0]||"#fff";let s=Math.floor((10-i.length)/2);i.forEach((r,a)=>{for(let o=0;o<r.length;o++)r[o]!=="."&&e.fillRect(o,a+s,1,1)})}function ja(n,t){nn=(n+Mn.length)%Mn.length,ci.game=nn,Ou(),en.load(Mn[nn],B.mode==="play"?"play":"attract"),Sn.cart.setGame(Mn[nn],nn),kl(t),Ue.play("select")}function Bu(n){ci.muted=!n,Ou(),Ue.setMuted(!n);for(let t of[Ht("soundBtn"),Ht("tbSound")])t.setAttribute("aria-pressed",n?"true":"false"),t.setAttribute("aria-label",n?"Sound on":"Sound off");n?(Ue.unlock(),B.mode==="play"&&Uu()):Rl.stop()}function Uu(){let n=n0[Mn[nn].id];n&&!ci.muted?Rl.play(n):Rl.stop()}function Cl(n){if(B.mode!=="exploded"&&B.mode!=="detail")return;let t=B.detail;B.detail=n,rr("detail");let e=Sn[n],i=Pu[n];Ht("detailItem").innerHTML=`Item <b>${String(e.info.no).padStart(2,"0")}</b>  <span>${e.info.pn}</span>`,Ht("detailTitle").textContent=e.info.name,Ht("detailText").textContent=i.text,Ht("detailSpecs").innerHTML=i.specs.map(([s,r])=>`<div><dt>${s}</dt><dd>${r}</dd></div>`).join(""),B.detailRig=h0(n),Ue.play(t?"tick":"ui"),B.hover=null,$a.classList.remove("hovering-part")}function Fl(){B.mode==="detail"&&(B.detail=null,rr("exploded"),Ue.play("click"))}function Pl(n){let t=Fi.slice().sort((i,s)=>Sn[i].info.no-Sn[s].info.no),e=t.indexOf(B.detail);Cl(t[(e+n+t.length)%t.length])}function zu(){B.mode!=="exploded"&&B.mode!=="detail"||(Ue.unlock(),B.mode==="detail"&&(B.detail=null),B.rigFrom={...Ce,target:Ce.target.clone()},rr("assembling"),B.lastSnap={},Ue.play("whoosh"))}function d0(){B.mode==="play"&&(B.paused=!1,en.paused=!1,Ht("tbPause").setAttribute("aria-pressed","false"),B.enlarge=!1,Ht("tbEnlarge").setAttribute("aria-pressed","false"),to(!0),rr("disassembling"),Rl.stop(),en.attract(),Ue.play("unwhoosh"))}function db(n){let t=Oi,e=u0(),i=bn(Ui((n-.42)/.58));return{yaw:t.yaw+(e.yaw-t.yaw)*i,pitch:t.pitch+(e.pitch-t.pitch)*i,scale:t.scale*Math.pow(e.scale/t.scale,i),target:t.target.clone().lerp(e.target,i),ox:t.ox+(e.ox-t.ox)*i,oy:t.oy+(e.oy-t.oy)*i}}var Sl=null;function pb(){return Sl||(Sl=Mn.map(n=>{let t=document.createElement("canvas");t.width=160,t.height=144;let e=new zr(t,{sfx:()=>{}});e.noTag=!0,e.load(n,"attract"),e.newGame("demo");for(let i=0;i<240;i++)e.step(Br());return e.draw(),t.toDataURL()}),Sl)}function mb(){let n=pb();Ht("libGrid").innerHTML=Mn.map((t,e)=>{let i=en.hiFor(t.id);return`<li><button type="button" class="cart" data-i="${e}" ${e===nn?'aria-current="true"':""}>
      <span class="cart-body"><span class="cart-no">${String(e+1).padStart(2,"0")}</span><span class="cart-label"><img src="${n[e]}" alt=""></span></span>
      <span class="cart-name">${t.title}</span><span class="cart-meta"><span>${t.genre}</span><span>${i?i.toLocaleString("en-US"):""}</span></span></button></li>`}).join("")}function p0(){B.mode==="play"&&(mb(),B.library=!0,Ht("library").hidden=!1,Ht("tbLibrary").setAttribute("aria-expanded","true"),en.paused=!0,wn.enabled=!1,wn.release(),Ue.play("ui"))}function to(n){B.library&&(B.library=!1,Ht("library").hidden=!0,Ht("tbLibrary").setAttribute("aria-expanded","false"),Hu(),B.mode==="play"&&(en.paused=B.paused,wn.enabled=!B.controls),n||Ue.play("click"))}function m0(n){B.libPreview!==n&&(B.libPreview=n,Za.load(Mn[n],"attract"),Za.newGame("demo"),Ee.screenMat.uniforms.uMap.value=Xr,Sn.lcd.echo.material.uniforms.uMap.value=Xr,Sn.cart.setGame(Mn[n],n))}function Hu(){B.libPreview<0||(B.libPreview=-1,Ee.screenMat.uniforms.uMap.value=ks,Sn.lcd.echo.material.uniforms.uMap.value=ks,Sn.cart.setGame(Mn[nn],nn))}function g0(n){Hu(),to(!0),B.cartSwap={t:0,i:n,swapped:!1},Ue.play("click")}function gb(){B.controls=!0,Ht("controlsSheet").hidden=!1,Ht("tbControls").setAttribute("aria-expanded","true"),en.paused=!0,wn.enabled=!1,wn.release(),Ht("sheetClose").focus({preventScroll:!0})}function Ul(){B.controls&&(B.controls=!1,Ht("controlsSheet").hidden=!0,Ht("tbControls").setAttribute("aria-expanded","false"),B.mode==="play"&&(en.paused=B.paused||B.library,wn.enabled=!B.library))}function Qa(n){B.mode==="play"&&(B.paused=n??!B.paused,en.paused=B.paused||B.library||B.controls,Ht("tbPause").setAttribute("aria-pressed",B.paused?"true":"false"),Ht("tbPause").querySelector("span").textContent=B.paused?"Resume":"Pause",Ue.play("select"))}Ht("prevBtn").addEventListener("click",()=>{Ue.unlock(),ja(nn-1,-1)});Ht("nextBtn").addEventListener("click",()=>{Ue.unlock(),ja(nn+1,1)});Ht("playBtn").addEventListener("click",zu);Ht("soundBtn").addEventListener("click",()=>Bu(ci.muted));Ht("tbSound").addEventListener("click",()=>Bu(ci.muted));Ht("detailBack").addEventListener("click",Fl);Ht("detailPrev").addEventListener("click",()=>Pl(-1));Ht("detailNext").addEventListener("click",()=>Pl(1));Ht("tbBack").addEventListener("click",d0);Ht("tbLibrary").addEventListener("click",()=>B.library?to():p0());Ht("tbPause").addEventListener("click",()=>Qa());Ht("tbEnlarge").addEventListener("click",()=>{B.enlarge=!B.enlarge,Ht("tbEnlarge").setAttribute("aria-pressed",B.enlarge?"true":"false"),Ue.play("tick")});Ht("tbControls").addEventListener("click",()=>B.controls?Ul():gb());Ht("sheetClose").addEventListener("click",Ul);Ht("tbFull").addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen&&document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})});Ht("libGrid").addEventListener("pointerover",n=>{let t=n.target.closest(".cart");t&&m0(+t.dataset.i)});Ht("libGrid").addEventListener("focusin",n=>{let t=n.target.closest(".cart");t&&m0(+t.dataset.i)});Ht("libGrid").addEventListener("pointerleave",()=>Hu());Ht("libGrid").addEventListener("click",n=>{let t=n.target.closest(".cart");t&&g0(+t.dataset.i)});window.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey)return;let t=B.mode;if(n.code==="Escape"){B.controls?Ul():B.library?to():t==="detail"?Fl():t==="play"&&Qa();return}if(t==="play"&&n.code==="KeyP"){Qa();return}t==="exploded"&&!n.target.closest("button")?(n.code==="ArrowLeft"&&(Ue.unlock(),ja(nn-1,-1)),n.code==="ArrowRight"&&(Ue.unlock(),ja(nn+1,1)),n.code==="Enter"&&zu()):t==="detail"&&(n.code==="ArrowLeft"&&Pl(-1),n.code==="ArrowRight"&&Pl(1))});window.addEventListener("pointerdown",()=>Ue.unlock(),{once:!0});window.addEventListener("keydown",()=>Ue.unlock(),{once:!0});var Fs=Ht("gl"),Il=new Map,a0=new Zs,xb=new fi(new N(0,0,1),-P.front.zFace);function x0(n,t){let e=Fs.getBoundingClientRect(),i=new Lt((n-e.left)/e.width*2-1,-((t-e.top)/e.height)*2+1);a0.setFromCamera(i,Ke.camera);let s=new N;return a0.ray.intersectPlane(xb,s)?s:null}function y0(n){if(!n)return[];let t=P.dpad,e=n.x-t.cx,i=n.y-t.cy,s=Math.hypot(e,i);if(s<t.well+3){if(s<2.4)return[];let o=Math.atan2(i,e)/Al,c=[];return o>-67.5&&o<67.5&&c.push("r"),(o>112.5||o<-112.5)&&c.push("l"),o>22.5&&o<157.5&&c.push("u"),o<-22.5&&o>-157.5&&c.push("d"),c}let r=Math.hypot(n.x-P.btnA.cx,n.y-P.btnA.cy),a=Math.hypot(n.x-P.btnB.cx,n.y-P.btnB.cy);if(r<8.5||a<8.5)return Math.abs(r-a)<2.2?["a","b"]:[r<a?"a":"b"];for(let[o,c]of[["se",P.sel],["st",P.start]])if(Math.hypot(n.x-c.cx,n.y-c.cy)<7)return[o];return[]}Fs.addEventListener("pointerdown",n=>{if(Ue.unlock(),Il.set(n.pointerId,{x:n.clientX,y:n.clientY,x0:n.clientX,y0:n.clientY,t:performance.now()}),B.mode==="play"&&!B.library&&!B.controls){let t=y0(x0(n.clientX,n.clientY));if(t.length){try{Fs.setPointerCapture(n.pointerId)}catch{}wn.setPointer(n.pointerId,t),n.preventDefault()}}});Fs.addEventListener("pointermove",n=>{B.mouse.x=n.clientX/B.view.w,B.mouse.y=n.clientY/B.view.h;let t=Il.get(n.pointerId);t&&(t.x=n.clientX,t.y=n.clientY),B.mode==="play"&&wn.pointer.has(n.pointerId)&&wn.setPointer(n.pointerId,y0(x0(n.clientX,n.clientY))),B.pointerX=n.clientX,B.pointerY=n.clientY,B.pointerType=n.pointerType});var v0=n=>{let t=Il.get(n.pointerId);if(Il.delete(n.pointerId),wn.pointer.has(n.pointerId)&&wn.setPointer(n.pointerId,null),!(!t||n.type==="pointercancel"||Math.hypot(n.clientX-t.x0,n.clientY-t.y0)>8)){if(B.mode==="exploded"){let i=Ee.pick(Ke,n.clientX,n.clientY);i&&Cl(i.id)}else if(B.mode==="detail"){let i=Ee.pick(Ke,n.clientX,n.clientY);i?i.id!==B.detail&&Cl(i.id):Fl()}}};Fs.addEventListener("pointerup",v0);Fs.addEventListener("pointercancel",v0);Fs.addEventListener("pointerleave",()=>{B.pointerX=null});Fs.addEventListener("contextmenu",n=>n.preventDefault());wn.on(n=>{let t=wn.state();Ee.setPress("btnA",t.a),Ee.setPress("btnB",t.b),Ee.setPress("btnSel",t.se),Ee.setPress("btnStart",t.st);let e=t.r-t.l,i=t.u-t.d;Ee.setPress("dpad",e||i?.6:0),Ee.buttonState.dpadDir={x:e,y:i},n==="st"&&t.st&&B.mode==="play"&&!B.library&&!B.controls&&en.phase==="play"&&Qa()});window.addEventListener("resize",()=>{f0(),B.mode==="detail"&&(B.detailRig=h0(B.detail))});document.addEventListener("visibilitychange",()=>{document.hidden&&B.mode==="play"&&!B.paused&&Qa(!0)});var Ll=performance.now(),ku=0,Xn=(n,t,e)=>n+(t-n)*e,o0=new N,qa=[];function _0(n){let t=Math.max(0,Math.min(.1,(n-Ll)/1e3));if(Ll=n,b0(t,n),Ke.render(),qa.push(t),qa.length>90){let e=qa.reduce((i,s)=>i+s,0)/qa.length;qa=[],e>.028&&Ke.quality>.6&&(Ke.quality-=.15,Ke.resize())}requestAnimationFrame(_0)}function b0(n,t){sr.uTime.value=t/1e3,B.mode==="loading"&&(B.introStart||(B.introStart=t),B.intro=Math.min(1,(t-B.introStart)/1e3/(Ml?.3:1.6)),sr.uLineOpacity.value=bn(B.intro),sr.uFillGain.value=bn(Ui(B.intro*1.4-.3)),B.intro>=1&&(rr("exploded"),$a.classList.remove("is-loading"))),wn.pollGamepads(),ku+=n;let e=0;for(;ku>=1/60&&e<4;)ku-=1/60,e++,en.step(wn.enabled?wn.state():Br()),B.libPreview>=0&&Za.step(Br());en.dirty&&(en.draw(),ks.needsUpdate=!0),B.libPreview>=0&&Za.dirty&&(Za.draw(),Xr.needsUpdate=!0);let i=Ml?1.4:4.4;if(B.mode==="assembling"){B.t=Math.min(1,B.t+n/i);for(let[u,[,d]]of Object.entries(Wa.WINDOWS))d>0&&B.t>=d&&!B.lastSnap[u]&&(B.lastSnap[u]=1,Ue.play(u==="screws"?"screw":u==="front"||u==="cover"?"thunk":"snap"));B.t>=1&&(rr("play"),en.play(),Ue.play("boot"),Uu())}else B.mode==="disassembling"&&(B.t=Math.max(0,B.t-n/(Ml?.8:2.4)),B.t<=0&&rr("exploded"));Ee.setAssembly(B.t);for(let u of Fi){let d=B.mode==="detail"&&B.detail===u?1:0;Ee.explode[u]=Xn(Ee.explode[u],d,Math.min(1,n*4.2)),Ee.view[u]=Xn(Ee.view[u],d,Math.min(1,n*3.6));let m=B.mode==="detail"?B.detail===u?1:.07:1;Ya[u]=Xn(Ya[u],m,Math.min(1,n*5)),Sn[u].u.uFade.value=Ya[u],Sn[u].setSolid(Ya[u]>.55);let g=B.mode==="exploded"&&B.hover===u?1:0;Ja[u]=Xn(Ja[u],g,Math.min(1,n*9)),Sn[u].u.uHover.value=Ja[u]+(B.mode==="detail"&&B.detail===u,0),Fu(u,Ee.view[u])}if(Ee.screenMat.depthWrite=Sn.front.solid,Ee.apply(),B.cartSwap){let u=B.cartSwap;u.t+=n/1;let d=u.t<.5?bn(u.t/.5):1-bn((u.t-.5)/.5);Sn.cart.root.position.y=-44*d,u.t>=.5&&!u.swapped&&(u.swapped=!0,nn=u.i,ci.game=nn,Ou(),Sn.cart.setGame(Mn[nn],nn),en.load(Mn[nn],"play"),en.power=0,kl()),en.power=u.swapped?Ui((u.t-.75)*4):1-Ui(u.t*4),en.dirty=!0,u.t>=1&&(B.cartSwap=null,Sn.cart.root.position.y=0,en.power=1,Ue.play("snap"),en.play(),Uu())}if(B.mode==="exploded"&&B.pointerX!=null&&B.pointerType!=="touch"){let u=Ee.pick(Ke,B.pointerX,B.pointerY),d=u?u.id:null;d!==B.hover&&(B.hover=d,$a.classList.toggle("hovering-part",!!d),d&&Ue.play("tick"))}else B.mode!=="exploded"&&B.hover&&(B.hover=null,$a.classList.remove("hovering-part"));let s;B.mode==="assembling"||B.mode==="disassembling"?s=db(B.t):B.mode==="play"?s=u0():B.mode==="detail"?s=B.detailRig:s=Oi,B.mouse.sx=Xn(B.mouse.sx,B.mouse.x,Math.min(1,n*2.5)),B.mouse.sy=Xn(B.mouse.sy,B.mouse.y,Math.min(1,n*2.5));let r=(B.mode==="exploded"||B.mode==="detail"||B.mode==="loading")&&!Ml&&!Ka?1:0,a=s.yaw+(B.mouse.sx-.5)*5*r,o=s.pitch+(B.mouse.sy-.5)*-3.2*r,l=B.mode==="assembling"||B.mode==="disassembling"?1:Math.min(1,n*(B.mode==="play"?6:3.4));Ce.yaw=Xn(Ce.yaw,a,l),Ce.pitch=Xn(Ce.pitch,o,l),Ce.scale=Math.exp(Xn(Math.log(Ce.scale),Math.log(s.scale),l)),Ce.target.lerp(s.target,l),Ce.ox=Xn(Ce.ox,s.ox,l),Ce.oy=Xn(Ce.oy,s.oy,l),B.mode==="play"&&Math.abs(Ce.scale-s.scale)/s.scale<.002&&(Ce.scale=s.scale,Ce.target.copy(s.target),Ce.ox=s.ox,Ce.oy=s.oy,Ce.yaw=0,Ce.pitch=0),Object.assign(Ke.rig,{yaw:Ce.yaw,pitch:Ce.pitch,scale:Ce.scale,ox:Ce.ox,oy:Ce.oy}),Ke.rig.target.copy(Ce.target),Ke.applyCamera();let f=B.mode==="exploded"||B.mode==="loading"||B.mode==="assembling"||B.mode==="disassembling"?1:0;B.cl=Xn(B.cl??0,f,Math.min(1,n*4)),Ee.construct.opacity.value=B.cl*(B.mode==="loading"?bn(B.intro):1),Ee.updateConstruction(1),vb(n)}function yb(n,t=1/30){let e=Ll;for(let i=0;i<Math.round(n/t);i++)e+=t*1e3,b0(t,e);Ll=performance.now(),Ke.render()}var wl={v:0},El={v:0},Tl={v:0};function vb(n){let t=B.mode;wl.v=Xn(wl.v,t==="exploded"?1:0,Math.min(1,n*(t==="exploded"?3:8))),El.v=Xn(El.v,t==="detail"&&Ee.view[B.detail]>.85?1:0,Math.min(1,n*6)),Tl.v=Xn(Tl.v,t==="play"&&!B.enlarge&&!B.library?1:0,Math.min(1,n*3));let e=[];if(wl.v>.01)for(let r of Fi){let a=Sn[r],o=a.worldAnchor("balloon",o0),c=Ke.project(o),l={x:c.x,y:c.y},f=s0[r]=Xn(s0[r]||0,B.hover===r?1:0,Math.min(1,n*10)),u=r==="cart"?[-44,-8]:r==="screws"?[12,-44]:[-24,-40];e.push({no:a.info.no,name:a.info.name,ax:l.x,ay:l.y,bx:Math.min(Ke.size.w-28,Math.max(28,l.x+u[0])),by:Math.max(28,l.y+u[1]),alpha:wl.v*(B.intro>=1?1:0),hover:f})}let i=[];if(El.v>.01&&B.detail){let r=B.detail,a=Sn[r],c=Pu[r].notes.map(([p,h])=>{let y=a.worldAnchor(p,o0);if(!y)return null;let b=Ke.project(y);return{ax:b.x,ay:b.y,text:h}}).filter(Boolean),l=1/0,f=-1/0;for(let p of B.detailRig.pts){let h=Ke.project(p);l=Math.min(l,h.x),f=Math.max(f,h.x)}let u=(l+f)/2,d=B.view.w<760,m=c.filter(p=>p.ax<u).sort((p,h)=>p.ay-h.ay),g=c.filter(p=>p.ax>=u).sort((p,h)=>p.ay-h.ay),x=(p,h)=>{let y=d?18:24,b=-1/0;for(let E of p)E.ly=Math.max(E.ay,b+y),b=E.ly;let v=h<0?Math.max(d?120:170,l-28):Math.min(B.view.w-(d?120:200),f+28);for(let E of p)i.push({...E,lx:v,side:h,alpha:El.v})};x(m,-1),x(g,1)}let s=null;if(Tl.v>.01){let r=Ke.project(new N(-40,68,0)),a=Ke.project(new N(40,-68,0));s={x0:Math.round(r.x)+.5,x1:Math.round(a.x)+.5,y0:Math.round(r.y)+.5,y1:Math.round(a.y)+.5,w:80,h:136,alpha:Tl.v*.55}}ob.render({balloons:e,notes:i,dims:s})}ub();Bu(!ci.muted);Ue.setVolume(ci.volume);kl();f0();Ce.yaw=Oi.yaw;Ce.pitch=Oi.pitch;Ce.scale=Oi.scale;Ce.target.copy(Oi.target);Ce.ox=Oi.ox;Ce.oy=Oi.oy;sr.uLineOpacity.value=0;sr.uFillGain.value=0;window.__ready=!0;(navigator.webdriver||new URLSearchParams(location.search).has("debug"))&&(window.__app={advance:yb,app:B,device:Ee,runner:en,stage:Ke,rig:Ce,selectGame:ja,startAssembly:zu,startDisassembly:d0,openDetail:Cl,closeDetail:Fl,openLibrary:p0,insertCart:g0,GAMES:Mn,input:wn});requestAnimationFrame(_0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
