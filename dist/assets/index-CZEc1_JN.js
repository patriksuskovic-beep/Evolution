(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const dl="188",Ud=0,Jl=1,Fd=2,Oa=1,Od=2,Fs=3,Vi=0,nn=1,mn=2,cs=0,Hs=1,us=2,Ql=3,jl=4,Bd=5,ls=100,zd=101,kd=102,Hd=103,Gd=104,Vd=200,Wd=201,Xd=202,qd=203,cf=204,ff=205,$d=206,Yd=207,Kd=208,Zd=209,Jd=210,Qd=211,jd=212,tu=213,eu=214,uo=0,ho=1,po=2,Vs=3,mo=4,go=5,xo=6,_o=7,ul=0,nu=1,iu=2,ui=0,df=1,uf=2,hf=3,mr=4,pf=5,mf=6,gf=7,xf=300,Pi=301,Wi=302,Ba=303,za=304,vo=1e3,ci=1001,Mo=1002,we=1003,Cr=1004,tc=1005,cn=1006,su=1007,hs=1008,gn=1009,_f=1010,vf=1011,Ws=1012,hl=1013,Jn=1014,zn=1015,Qn=1016,pl=1017,ml=1018,ps=1020,Mf=35902,bf=35899,Sf=1021,yf=1022,$n=1023,gi=1026,li=1027,Ef=1028,gl=1029,Xi=1030,xl=1031,_l=1033,ka=33776,Ha=33777,Ga=33778,Va=33779,bo=35840,So=35841,yo=35842,Eo=35843,wo=36196,To=37492,Ao=37496,Ro=37488,Co=37489,$a=37490,Lo=37491,Po=37808,Do=37809,Io=37810,No=37811,Uo=37812,Fo=37813,Oo=37814,Bo=37815,zo=37816,ko=37817,Ho=37818,Go=37819,Vo=37820,Wo=37821,Xo=36492,qo=36494,$o=36495,Yo=36283,Ko=36284,Ya=36285,Zo=36286,au=3200,Jo=0,ru=1,Ei="",en="srgb",Ka="srgb-linear",Za="linear",oe="srgb",Lr=7680,ou=519,lu=512,cu=513,fu=514,wf=515,du=516,uu=517,Tf=518,Af=519,hu=35044,ec="300 es",kn=2e3,Xs=2001;function pu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ja(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mu(){const i=Ja("canvas");return i.style.display="block",i}const nc={};function ic(...i){const t="THREE."+i.shift();console.log(t,...i)}function Rf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Rf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=Rf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fi(...i){const t=i.join(" ");t in nc||(nc[t]=!0,zt(...i))}function gu(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const xu={[uo]:uo,[po]:xo,[mo]:mo,[Vs]:go,[ho]:ho,[xo]:po,[_o]:_o,[go]:Vs};class qi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pr=Math.PI/180,Qo=180/Math.PI;function Zs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function _u(i,t){return(i%t+t)%t}function Dr(i,t,e){return(1-e)*i+e*t}function jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Mu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const bu={clamp:Jt},Fl=class Fl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fl.prototype.isVector2=!0;let Kt=Fl;class ys{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let l=n[s+0],f=n[s+1],c=n[s+2],u=n[s+3],d=a[r+0],p=a[r+1],h=a[r+2],x=a[r+3];if(u!==x||l!==d||f!==p||c!==h){let m=l*d+f*p+c*h+u*x;m<0&&(d=-d,p=-p,h=-h,x=-x,m=-m);let g=1-o;if(m<.9995){const v=Math.acos(m),w=Math.sin(v);g=Math.sin(g*v)/w,o=Math.sin(o*v)/w,l=l*g+d*o,f=f*g+p*o,c=c*g+h*o,u=u*g+x*o}else{l=l*g+d*o,f=f*g+p*o,c=c*g+h*o,u=u*g+x*o;const v=1/Math.sqrt(l*l+f*f+c*c+u*u);l*=v,f*=v,c*=v,u*=v}}t[e]=l,t[e+1]=f,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],l=n[s+1],f=n[s+2],c=n[s+3],u=a[r],d=a[r+1],p=a[r+2],h=a[r+3];return t[e]=o*h+c*u+l*p-f*d,t[e+1]=l*h+c*d+f*u-o*p,t[e+2]=f*h+c*p+o*d-l*u,t[e+3]=c*h-o*u-l*d-f*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,f=o(n/2),c=o(s/2),u=o(a/2),d=l(n/2),p=l(s/2),h=l(a/2);switch(r){case"XYZ":this._x=d*c*u+f*p*h,this._y=f*p*u-d*c*h,this._z=f*c*h+d*p*u,this._w=f*c*u-d*p*h;break;case"YXZ":this._x=d*c*u+f*p*h,this._y=f*p*u-d*c*h,this._z=f*c*h-d*p*u,this._w=f*c*u+d*p*h;break;case"ZXY":this._x=d*c*u-f*p*h,this._y=f*p*u+d*c*h,this._z=f*c*h+d*p*u,this._w=f*c*u-d*p*h;break;case"ZYX":this._x=d*c*u-f*p*h,this._y=f*p*u+d*c*h,this._z=f*c*h-d*p*u,this._w=f*c*u+d*p*h;break;case"YZX":this._x=d*c*u+f*p*h,this._y=f*p*u+d*c*h,this._z=f*c*h-d*p*u,this._w=f*c*u-d*p*h;break;case"XZY":this._x=d*c*u-f*p*h,this._y=f*p*u-d*c*h,this._z=f*c*h+d*p*u,this._w=f*c*u+d*p*h;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],f=e[2],c=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(a-f)*p,this._z=(r-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+f)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(a-f)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(r-s)/p,this._x=(a+f)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,f=e._z,c=e._w;return this._x=n*c+r*o+s*f-a*l,this._y=s*c+r*l+a*o-n*f,this._z=a*c+r*f+n*l-s*o,this._w=r*c-n*o-s*l-a*f,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const f=Math.acos(o),c=Math.sin(f);l=Math.sin(l*f)/c,e=Math.sin(e*f)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ol=class Ol{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,f=2*(r*s-o*n),c=2*(o*e-a*s),u=2*(a*n-r*e);return this.x=e+l*f+r*u-o*c,this.y=n+l*c+o*f-a*u,this.z=s+l*u+a*c-r*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ir.copy(this).projectOnVector(t),this.sub(Ir)}reflect(t){return this.sub(Ir.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ol.prototype.isVector3=!0;let O=Ol;const Ir=new O,sc=new ys,Bl=class Bl{constructor(t,e,n,s,a,r,o,l,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,f)}set(t,e,n,s,a,r,o,l,f){const c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=a,c[5]=l,c[6]=n,c[7]=r,c[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],f=n[1],c=n[4],u=n[7],d=n[2],p=n[5],h=n[8],x=s[0],m=s[3],g=s[6],v=s[1],w=s[4],S=s[7],A=s[2],y=s[5],_=s[8];return a[0]=r*x+o*v+l*A,a[3]=r*m+o*w+l*y,a[6]=r*g+o*S+l*_,a[1]=f*x+c*v+u*A,a[4]=f*m+c*w+u*y,a[7]=f*g+c*S+u*_,a[2]=d*x+p*v+h*A,a[5]=d*m+p*w+h*y,a[8]=d*g+p*S+h*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],f=t[7],c=t[8];return e*r*c-e*o*f-n*a*c+n*o*l+s*a*f-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],f=t[7],c=t[8],u=c*r-o*f,d=o*l-c*a,p=f*a-r*l,h=e*u+n*d+s*p;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/h;return t[0]=u*x,t[1]=(s*f-c*n)*x,t[2]=(o*n-s*r)*x,t[3]=d*x,t[4]=(c*e-s*l)*x,t[5]=(s*a-o*e)*x,t[6]=p*x,t[7]=(n*l-f*e)*x,t[8]=(r*e-n*a)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const l=Math.cos(a),f=Math.sin(a);return this.set(n*l,n*f,-n*(l*r+f*o)+r+t,-s*f,s*l,-s*(-f*r+l*o)+o+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nr.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nr.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Bl.prototype.isMatrix3=!0;let Ht=Bl;const Nr=new Ht,ac=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rc=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Su(){const i={enabled:!0,workingColorSpace:Ka,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===oe&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===oe&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ka]:{primaries:t,whitePoint:n,transfer:Za,toXYZ:ac,fromXYZ:rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:ac,fromXYZ:rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}const te=Su();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ki;class yu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ki===void 0&&(Ki=Ja("canvas")),Ki.width=t.width,Ki.height=t.height;const s=Ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ja("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=hi(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Eu=0;class Ml{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Ur(s[r].image)):a.push(Ur(s[r]))}else a=Ur(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Ur(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}let wu=0;const Fr=new O;class Qe extends qi{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,n=ci,s=ci,a=cn,r=hs,o=$n,l=gn,f=Qe.DEFAULT_ANISOTROPY,c=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Zs(),this.name="",this.source=new Ml(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fr).x}get height(){return this.source.getSize(Fr).y}get depth(){return this.source.getSize(Fr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vo:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vo:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=xf;Qe.DEFAULT_ANISOTROPY=1;const zl=class zl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=Jt(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,f=l[0],c=l[4],u=l[8],d=l[1],p=l[5],h=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(h-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(h+m)<.1&&Math.abs(f+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(f+1)/2,S=(p+1)/2,A=(g+1)/2,y=(c+d)/4,_=(u+x)/4,E=(h+m)/4;return w>S&&w>A?w<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(w),s=y/n,a=_/n):S>A?S<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(S),n=y/s,a=E/s):A<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),n=_/a,s=E/a),this.set(n,s,a,e),this}let v=Math.sqrt((m-h)*(m-h)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(m-h)/v,this.y=(u-x)/v,this.z=(d-c)/v,this.w=Math.acos((f+p+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zl.prototype.isVector4=!0;let pe=zl;class Tu extends qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new Qe({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ml(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends Tu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Cf extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Au extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const pr=class pr{constructor(t,e,n,s,a,r,o,l,f,c,u,d,p,h,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,l,f,c,u,d,p,h,x,m)}set(t,e,n,s,a,r,o,l,f,c,u,d,p,h,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=f,g[6]=c,g[10]=u,g[14]=d,g[3]=p,g[7]=h,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),a=1/Zi.setFromMatrixColumn(t,1).length(),r=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),f=Math.sin(s),c=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=r*c,p=r*u,h=o*c,x=o*u;e[0]=l*c,e[4]=-l*u,e[8]=f,e[1]=p+h*f,e[5]=d-x*f,e[9]=-o*l,e[2]=x-d*f,e[6]=h+p*f,e[10]=r*l}else if(t.order==="YXZ"){const d=l*c,p=l*u,h=f*c,x=f*u;e[0]=d+x*o,e[4]=h*o-p,e[8]=r*f,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=p*o-h,e[6]=x+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*c,p=l*u,h=f*c,x=f*u;e[0]=d-x*o,e[4]=-r*u,e[8]=h+p*o,e[1]=p+h*o,e[5]=r*c,e[9]=x-d*o,e[2]=-r*f,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*c,p=r*u,h=o*c,x=o*u;e[0]=l*c,e[4]=h*f-p,e[8]=d*f+x,e[1]=l*u,e[5]=x*f+d,e[9]=p*f-h,e[2]=-f,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,p=r*f,h=o*l,x=o*f;e[0]=l*c,e[4]=x-d*u,e[8]=h*u+p,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-f*c,e[6]=p*u+h,e[10]=d-x*u}else if(t.order==="XZY"){const d=r*l,p=r*f,h=o*l,x=o*f;e[0]=l*c,e[4]=-u,e[8]=f*c,e[1]=d*u+x,e[5]=r*c,e[9]=p*u-h,e[2]=h*u-p,e[6]=o*c,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ru,t,Cu)}lookAt(t,e,n){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),vi.crossVectors(n,un),vi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),vi.crossVectors(n,un)),vi.normalize(),aa.crossVectors(un,vi),s[0]=vi.x,s[4]=aa.x,s[8]=un.x,s[1]=vi.y,s[5]=aa.y,s[9]=un.y,s[2]=vi.z,s[6]=aa.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],f=n[12],c=n[1],u=n[5],d=n[9],p=n[13],h=n[2],x=n[6],m=n[10],g=n[14],v=n[3],w=n[7],S=n[11],A=n[15],y=s[0],_=s[4],E=s[8],F=s[12],C=s[1],T=s[5],P=s[9],I=s[13],B=s[2],G=s[6],Z=s[10],z=s[14],tt=s[3],$=s[7],et=s[11],xt=s[15];return a[0]=r*y+o*C+l*B+f*tt,a[4]=r*_+o*T+l*G+f*$,a[8]=r*E+o*P+l*Z+f*et,a[12]=r*F+o*I+l*z+f*xt,a[1]=c*y+u*C+d*B+p*tt,a[5]=c*_+u*T+d*G+p*$,a[9]=c*E+u*P+d*Z+p*et,a[13]=c*F+u*I+d*z+p*xt,a[2]=h*y+x*C+m*B+g*tt,a[6]=h*_+x*T+m*G+g*$,a[10]=h*E+x*P+m*Z+g*et,a[14]=h*F+x*I+m*z+g*xt,a[3]=v*y+w*C+S*B+A*tt,a[7]=v*_+w*T+S*G+A*$,a[11]=v*E+w*P+S*Z+A*et,a[15]=v*F+w*I+S*z+A*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],f=t[13],c=t[2],u=t[6],d=t[10],p=t[14],h=t[3],x=t[7],m=t[11],g=t[15],v=l*p-f*d,w=o*p-f*u,S=o*d-l*u,A=r*p-f*c,y=r*d-l*c,_=r*u-o*c;return e*(x*v-m*w+g*S)-n*(h*v-m*A+g*y)+s*(h*w-x*A+g*_)-a*(h*S-x*y+m*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],f=t[6],c=t[10];return e*(r*c-o*f)-n*(a*c-o*l)+s*(a*f-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],f=t[7],c=t[8],u=t[9],d=t[10],p=t[11],h=t[12],x=t[13],m=t[14],g=t[15],v=e*o-n*r,w=e*l-s*r,S=e*f-a*r,A=n*l-s*o,y=n*f-a*o,_=s*f-a*l,E=c*x-u*h,F=c*m-d*h,C=c*g-p*h,T=u*m-d*x,P=u*g-p*x,I=d*g-p*m,B=v*I-w*P+S*T+A*C-y*F+_*E;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/B;return t[0]=(o*I-l*P+f*T)*G,t[1]=(s*P-n*I-a*T)*G,t[2]=(x*_-m*y+g*A)*G,t[3]=(d*y-u*_-p*A)*G,t[4]=(l*C-r*I-f*F)*G,t[5]=(e*I-s*C+a*F)*G,t[6]=(m*S-h*_-g*w)*G,t[7]=(c*_-d*S+p*w)*G,t[8]=(r*P-o*C+f*E)*G,t[9]=(n*C-e*P-a*E)*G,t[10]=(h*y-x*S+g*v)*G,t[11]=(u*S-c*y-p*v)*G,t[12]=(o*F-r*T-l*E)*G,t[13]=(e*T-n*F+s*E)*G,t[14]=(x*w-h*A-m*v)*G,t[15]=(c*A-u*w+d*v)*G,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,f=a*r,c=a*o;return this.set(f*r+n,f*o-s*l,f*l+s*o,0,f*o+s*l,c*o+n,c*l-s*r,0,f*l-s*o,c*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,f=a+a,c=r+r,u=o+o,d=a*f,p=a*c,h=a*u,x=r*c,m=r*u,g=o*u,v=l*f,w=l*c,S=l*u,A=n.x,y=n.y,_=n.z;return s[0]=(1-(x+g))*A,s[1]=(p+S)*A,s[2]=(h-w)*A,s[3]=0,s[4]=(p-S)*y,s[5]=(1-(d+g))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(h+w)*_,s[9]=(m-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let r=Zi.set(s[0],s[1],s[2]).length();const o=Zi.set(s[4],s[5],s[6]).length(),l=Zi.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Dn.copy(this);const f=1/r,c=1/o,u=1/l;return Dn.elements[0]*=f,Dn.elements[1]*=f,Dn.elements[2]*=f,Dn.elements[4]*=c,Dn.elements[5]*=c,Dn.elements[6]*=c,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,a,r,o=kn,l=!1){const f=this.elements,c=2*a/(e-t),u=2*a/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let h,x;if(l)h=a/(r-a),x=r*a/(r-a);else if(o===kn)h=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Xs)h=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return f[0]=c,f[4]=0,f[8]=d,f[12]=0,f[1]=0,f[5]=u,f[9]=p,f[13]=0,f[2]=0,f[6]=0,f[10]=h,f[14]=x,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=kn,l=!1){const f=this.elements,c=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s);let h,x;if(l)h=1/(r-a),x=r/(r-a);else if(o===kn)h=-2/(r-a),x=-(r+a)/(r-a);else if(o===Xs)h=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return f[0]=c,f[4]=0,f[8]=0,f[12]=d,f[1]=0,f[5]=u,f[9]=0,f[13]=p,f[2]=0,f[6]=0,f[10]=h,f[14]=x,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};pr.prototype.isMatrix4=!0;let ge=pr;const Zi=new O,Dn=new ge,Ru=new O(0,0,0),Cu=new O(1,1,1),vi=new O,aa=new O,un=new O,oc=new ge,lc=new ys;class Di{constructor(t=0,e=0,n=0,s=Di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],f=s[5],c=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,f)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,f));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,f),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Jt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,f),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,p),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lc.setFromEuler(this),this.setFromQuaternion(lc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Di.DEFAULT_ORDER="XYZ";class Lf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Lu=0;const cc=new O,Ji=new ys,ti=new ge,ra=new O,Cs=new O,Pu=new O,Du=new ys,fc=new O(1,0,0),dc=new O(0,1,0),uc=new O(0,0,1),hc={type:"added"},Iu={type:"removed"},Qi={type:"childadded",child:null},Or={type:"childremoved",child:null};let Br=!0,zr=!0;class an extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=an.DEFAULT_UP.clone();const t=new O,e=new Di,n=new ys,s=new O(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Ht}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Br,this.matrixWorldAutoUpdate=zr,this.matrixWorldNeedsUpdate=!1,this.layers=new Lf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(fc,t)}rotateY(t){return this.rotateOnAxis(dc,t)}rotateZ(t){return this.rotateOnAxis(uc,t)}translateOnAxis(t,e){return cc.copy(t).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fc,t)}translateY(t){return this.translateOnAxis(dc,t)}translateZ(t){return this.translateOnAxis(uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Cs,ra,this.up):ti.lookAt(ra,Cs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(ti),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hc),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Iu),Or.child=t,this.dispatchEvent(Or),Or.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hc),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,t,Pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let f=0,c=l.length;f<c;f++){const u=l[f];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,f=this.material.length;l<f;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),f=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),h=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),f.length>0&&(n.textures=f),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),h.length>0&&(n.nodes=h)}return n.object=s,n;function r(o){const l=[];for(const f in o){const c=o[f];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Br}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Br=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zr=t}}an.DEFAULT_UP=new O(0,1,0);class St extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nu={type:"move"};class kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),g=this._getHandJoint(f,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const c=f.joints["index-finger-tip"],u=f.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,h=.005;f.inputState.pinching&&d>p+h?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&d<=p-h&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),f!==null&&(f.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new St;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Fi={h:0,s:0,l:0};function Hr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ct{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=_u(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Hr(r,a,t+1/3),this.g=Hr(r,a,t),this.b=Hr(r,a,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(a){a!==void 0&&parseFloat(a)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){const n=Pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return te.workingToColorSpace(Ye.copy(this),t),Math.round(Jt(Ye.r*255,0,255))*65536+Math.round(Jt(Ye.g*255,0,255))*256+Math.round(Jt(Ye.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Ye.copy(this),e);const n=Ye.r,s=Ye.g,a=Ye.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,f;const c=(o+r)/2;if(o===r)l=0,f=0;else{const u=r-o;switch(f=c<=.5?u/(r+o):u/(2-r-o),r){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=f,t.l=c,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=en){te.workingToColorSpace(Ye.copy(this),t);const e=Ye.r,n=Ye.g,s=Ye.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(In),t.getHSL(Fi),In.s===0&&(In.h=Fi.h),Fi.s===0&&(Fi.h=In.h);const n=Dr(In.h,Fi.h,e),s=Dr(In.s,Fi.s,e),a=Dr(In.l,Fi.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new Ct;Ct.NAMES=Pf;class bl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=n}clone(){return new bl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Df extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Nn=new O,ei=new O,Gr=new O,ni=new O,ji=new O,ts=new O,pc=new O,Vr=new O,Wr=new O,Xr=new O,qr=new pe,$r=new pe,Yr=new pe;class wi{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Nn.subVectors(s,e),ei.subVectors(n,e),Gr.subVectors(t,e);const r=Nn.dot(Nn),o=Nn.dot(ei),l=Nn.dot(Gr),f=ei.dot(ei),c=ei.dot(Gr),u=r*f-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,p=(f*l-o*c)*d,h=(r*c-o*l)*d;return a.set(1-p-h,h,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,a,r,o,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ni.x),l.addScaledVector(r,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,a,r){return qr.setScalar(0),$r.setScalar(0),Yr.setScalar(0),qr.fromBufferAttribute(t,e),$r.fromBufferAttribute(t,n),Yr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(qr,a.x),r.addScaledVector($r,a.y),r.addScaledVector(Yr,a.z),r}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),ei.subVectors(t,e),Nn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Nn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return wi.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return wi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;ji.subVectors(s,n),ts.subVectors(a,n),Vr.subVectors(t,n);const l=ji.dot(Vr),f=ts.dot(Vr);if(l<=0&&f<=0)return e.copy(n);Wr.subVectors(t,s);const c=ji.dot(Wr),u=ts.dot(Wr);if(c>=0&&u<=c)return e.copy(s);const d=l*u-c*f;if(d<=0&&l>=0&&c<=0&&l-c>0)return r=l/(l-c),e.copy(n).addScaledVector(ji,r);Xr.subVectors(t,a);const p=ji.dot(Xr),h=ts.dot(Xr);if(h>=0&&p<=h)return e.copy(a);const x=p*f-l*h;if(x<=0&&f>=0&&h<=0)return o=f/(f-h),e.copy(n).addScaledVector(ts,o);const m=c*h-p*u;if(m<=0&&u-c>=0&&p-h>=0)return pc.subVectors(a,s),o=(u-c)/(u-c+(p-h)),e.copy(s).addScaledVector(pc,o);const g=1/(m+x+d);return r=x*g,o=d*g,e.copy(n).addScaledVector(ji,r).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Js{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Un):Un.fromBufferAttribute(a,r),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ls),la.subVectors(this.max,Ls),es.subVectors(t.a,Ls),ns.subVectors(t.b,Ls),is.subVectors(t.c,Ls),!Kr(Uu,es,ns,is,la)))return!1;Mi.subVectors(ns,es),bi.subVectors(is,ns),Oi.subVectors(es,is);let e=[0,-Mi.z,Mi.y,0,-bi.z,bi.y,0,-Oi.z,Oi.y,Mi.z,0,-Mi.x,bi.z,0,-bi.x,Oi.z,0,-Oi.x,-Mi.y,Mi.x,0,-bi.y,bi.x,0,-Oi.y,Oi.x,0];return Kr(e,es,ns,is,la)?(ca.crossVectors(Mi,bi),e=[ca.x,ca.y,ca.z],Kr(e,es,ns,is,la)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ii=[new O,new O,new O,new O,new O,new O,new O,new O],Un=new O,oa=new Js,es=new O,ns=new O,is=new O,Mi=new O,bi=new O,Oi=new O,Ls=new O,la=new O,ca=new O,Bi=new O,Uu=[1,0,0,0,1,0,0,0,1];function Kr(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Bi.fromArray(i,a);const o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=t.dot(Bi),f=e.dot(Bi),c=n.dot(Bi);if(Math.max(-Math.max(l,f,c),Math.min(l,f,c))>o)return!1}return!0}const Le=new O,fa=new Kt;let Fu=0;class An extends qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?vl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vu(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mu(t,this.array)}}class If extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nf extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class We extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Ou=new Js,Ps=new O,Zr=new O;class Qs{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ou.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);const e=Ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(Zr)),this.expandByPoint(Ps.copy(t.center).sub(Zr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Bu=0;const Sn=new ge,Jr=new an,ss=new O,hn=new Js,Ds=new Js,Vn=new O,da=new O,ua=new O;class fn extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pu(t)?Nf:If)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ht().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return Jr.lookAt(t),Jr.updateMatrix(),this.applyMatrix4(Jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new We(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Js);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];hn.setFromBufferAttribute(a),this.morphTargetsRelative?(da.addVectors(this.boundingBox.min,hn.min),ua.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(da),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(da.addVectors(hn.min,Ds.min),ua.addVectors(hn.max,Ds.max),hn.expandByPoint(da),hn.expandByPoint(ua)):(hn.expandByPoint(Ds.min),hn.expandByPoint(Ds.max))}hn.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)Vn.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(Vn));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let f=0,c=o.count;f<c;f++)Vn.fromBufferAttribute(o,f),l&&(ss.fromBufferAttribute(t,f),Vn.add(ss)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],f=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new O,l[F]=new O;const c=new O,u=new O,d=new O,p=new Kt,h=new Kt,x=new Kt,m=new O,g=new O;function v(F,C,T){f[F]=f[C]=f[T]=1,c.fromBufferAttribute(n,F),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),p.fromBufferAttribute(a,F),h.fromBufferAttribute(a,C),x.fromBufferAttribute(a,T),u.sub(c),d.sub(c),h.sub(p),x.sub(p);const P=1/(h.x*x.y-x.x*h.y);isFinite(P)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-h.y).multiplyScalar(P),g.copy(d).multiplyScalar(h.x).addScaledVector(u,-x.x).multiplyScalar(P),o[F].add(m),o[C].add(m),o[T].add(m),l[F].add(g),l[C].add(g),l[T].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let F=0,C=w.length;F<C;++F){const T=w[F],P=T.start,I=T.count;for(let B=P,G=Math.min(t.count,P+I);B<G;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const S=new O,A=new O,y=new O,_=new O;function E(F){y.fromBufferAttribute(s,F),_.copy(y);const C=o[F];S.copy(C),S.sub(y.multiplyScalar(y.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),A.crossVectors(_,C);const P=A.dot(l[F])<0?-1:1;r.setXYZW(F,S.x,S.y,S.z,P)}for(let F=0,C=n.count;F<C;++F)f[F]&&E(F);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new O,a=new O,r=new O,o=new O,l=new O,f=new O,c=new O,u=new O;if(t)for(let d=0,p=t.count;d<p;d+=3){const h=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,h),a.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),c.subVectors(r,a),u.subVectors(s,a),c.cross(u),o.fromBufferAttribute(n,h),l.fromBufferAttribute(n,x),f.fromBufferAttribute(n,m),o.add(c),l.add(c),f.add(c),n.setXYZ(h,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,f.x,f.y,f.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,a),u.subVectors(s,a),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Vn.fromBufferAttribute(t,e),Vn.normalize(),t.setXYZ(e,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(o,l){const f=o.array,c=o.itemSize,u=o.normalized,d=new f.constructor(l.length*c);let p=0,h=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*c;for(let g=0;g<c;g++)d[h++]=f[p++]}return new An(d,c,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],f=t(l,n);e.setAttribute(o,f)}const a=this.morphAttributes;for(const o in a){const l=[],f=a[o];for(let c=0,u=f.length;c<u;c++){const d=f[c],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const f=r[o];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const f in l)l[f]!==void 0&&(t[f]=l[f]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const f=n[l];t.data.attributes[l]=f.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const f=this.morphAttributes[l],c=[];for(let u=0,d=f.length;u<d;u++){const p=f[u];c.push(p.toJSON(t.data))}c.length>0&&(s[l]=c,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const f in s){const c=s[f];this.setAttribute(f,c.clone(e))}const a=t.morphAttributes;for(const f in a){const c=[],u=a[f];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(e));this.morphAttributes[f]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let f=0,c=r.length;f<c;f++){const u=r[f];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qr=new O,zu=new O,ku=new Ht;class yi{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Qr.subVectors(n,e).cross(zu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Qr),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ku.getNormalMatrix(t),s=this.coplanarPoint(Qr).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Hu=0;class $i extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Hs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cf,this.blendDst=ff,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const si=new O,jr=new O,ha=new O,pa=new O;class Sl{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jr.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),pa.copy(this.origin).sub(jr);const a=t.distanceTo(e)*.5,r=-this.direction.dot(ha),o=pa.dot(this.direction),l=-pa.dot(ha),f=pa.lengthSq(),c=Math.abs(1-r*r);let u,d,p,h;if(c>0)if(u=r*l-o,d=r*o-l,h=a*c,u>=0)if(d>=-h)if(d<=h){const x=1/c;u*=x,d*=x,p=u*(u+r*d+2*o)+d*(r*u+d+2*l)+f}else d=a,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*l)+f;else d=-a,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*l)+f;else d<=-h?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+f):d<=h?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+f):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+f);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*l)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jr).addScaledVector(ha,d),p}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);const n=si.dot(this.direction),s=si.dot(si)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,l;const f=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return f>=0?(n=(t.min.x-d.x)*f,s=(t.max.x-d.x)*f):(n=(t.max.x-d.x)*f,s=(t.min.x-d.x)*f),c>=0?(a=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(a=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,a){const r=this.origin,o=this.direction,l=o.x,f=o.y,c=o.z,u=t.x-r.x,d=t.y-r.y,p=t.z-r.z,h=e.x-r.x,x=e.y-r.y,m=e.z-r.z,g=n.x-r.x,v=n.y-r.y,w=n.z-r.z,S=Math.abs(l),A=Math.abs(f),y=Math.abs(c);let _,E,F,C,T,P,I,B,G,Z,z,tt;if(S>=A&&S>=y?(F=l,P=u,G=h,tt=g,l>=0?(_=f,E=c,C=d,T=p,I=x,B=m,Z=v,z=w):(_=c,E=f,C=p,T=d,I=m,B=x,Z=w,z=v)):A>=y?(F=f,P=d,G=x,tt=v,f>=0?(_=c,E=l,C=p,T=u,I=m,B=h,Z=w,z=g):(_=l,E=c,C=u,T=p,I=h,B=m,Z=g,z=w)):(F=c,P=p,G=m,tt=w,c>=0?(_=l,E=f,C=u,T=d,I=h,B=x,Z=g,z=v):(_=f,E=l,C=d,T=u,I=x,B=h,Z=v,z=g)),F===0)return null;const $=_/F,et=E/F,xt=1/F,Et=C-$*P,Zt=T-et*P,Q=I-$*G,vt=B-et*G,Tt=Z-$*tt,It=z-et*tt,Mt=Tt*vt-It*Q,Gt=Et*It-Zt*Tt,Re=Q*Zt-vt*Et;if(s){if(Mt<0||Gt<0||Re<0)return null}else if((Mt<0||Gt<0||Re<0)&&(Mt>0||Gt>0||Re>0))return null;const Nt=Mt+Gt+Re;if(Nt===0)return null;const re=xt*(Mt*P+Gt*G+Re*tt);return(Nt>0?re<0:re>0)?null:this.at(re/Nt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ms extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const mc=new ge,zi=new Sl,ma=new Qs,gc=new O,ga=new O,xa=new O,_a=new O,xc=new O,_c=new O,vc=new O,va=new Kt,Ma=new Kt,ba=new Kt,to=new pe,Sa=new pe,Mc=new O,ya=new O;class sn extends an{constructor(t=new fn,e=new ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,a=s.attributes[t],r=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(r&&l){Sa.setScalar(0);for(let f=0,c=r.length;f<c;f++){const u=l[f];u!==0&&(to.fromBufferAttribute(r[f],e),o?Sa.addScaledVector(to,u):Sa.addScaledVector(to.sub(n),u))}n.add(Sa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(a),zi.copy(t.ray).recast(t.near),!(ma.containsPoint(zi.origin)===!1&&(zi.intersectSphere(ma,gc)===null||zi.origin.distanceToSquared(gc)>(t.far-t.near)**2))&&(mc.copy(a).invert(),zi.copy(t.ray).applyMatrix4(mc),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,f=a.attributes.uv,c=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let h=0,x=d.length;h<x;h++){const m=d[h],g=r[m.materialIndex],v=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=v,A=w;S<A;S+=3){const y=o.getX(S),_=o.getX(S+1),E=o.getX(S+2);s=Ea(this,g,t,n,f,c,u,y,_,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const h=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=h,g=x;m<g;m+=3){const v=o.getX(m),w=o.getX(m+1),S=o.getX(m+2);s=Ea(this,r,t,n,f,c,u,v,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let h=0,x=d.length;h<x;h++){const m=d[h],g=r[m.materialIndex],v=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=v,A=w;S<A;S+=3){const y=S,_=S+1,E=S+2;s=Ea(this,g,t,n,f,c,u,y,_,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const h=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=h,g=x;m<g;m+=3){const v=m,w=m+1,S=m+2;s=Ea(this,r,t,n,f,c,u,v,w,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Gu(i,t,e,n,s,a,r,o){let l;if(t.side===nn?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,t.side===Vi,o),l===null)return null;ya.copy(o),ya.applyMatrix4(i.matrixWorld);const f=e.ray.origin.distanceTo(ya);return f<e.near||f>e.far?null:{distance:f,point:ya.clone(),object:i}}function Ea(i,t,e,n,s,a,r,o,l,f){i.getVertexAttribute("position",o,ga),i.getVertexAttribute("position",l,xa),i.getVertexAttribute("position",f,_a);const c=Gu(i,t,e,n,ga,xa,_a,Mc);if(c){const u=new O;wi.getBarycoord(Mc,ga,xa,_a,u),s&&(i.getVertexAttribute("uv",o,va),i.getVertexAttribute("uv",l,Ma),i.getVertexAttribute("uv",f,ba),c.uv=new Kt().addScaledVector(va,u.x).addScaledVector(Ma,u.y).addScaledVector(ba,u.z)),a&&(i.getVertexAttribute("uv1",o,va),i.getVertexAttribute("uv1",l,Ma),i.getVertexAttribute("uv1",f,ba),c.uv1=new Kt().addScaledVector(va,u.x).addScaledVector(Ma,u.y).addScaledVector(ba,u.z)),r&&(i.getVertexAttribute("normal",o,xc),i.getVertexAttribute("normal",l,_c),i.getVertexAttribute("normal",f,vc),c.normal=new O().addScaledVector(xc,u.x).addScaledVector(_c,u.y).addScaledVector(vc,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:f,normal:new O,materialIndex:0};wi.getNormal(ga,xa,_a,d.normal),c.face=d,c.barycoord=u}return c}class Vu extends Qe{constructor(t=null,e=1,n=1,s,a,r,o,l,f=we,c=we,u,d){super(null,r,o,l,f,c,s,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ki=new Qs,Wu=new Kt(.5,.5),wa=new O;class qs{constructor(t=new yi,e=new yi,n=new yi,s=new yi,a=new yi,r=new yi){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){const s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],f=a[3],c=a[4],u=a[5],d=a[6],p=a[7],h=a[8],x=a[9],m=a[10],g=a[11],v=a[12],w=a[13],S=a[14],A=a[15];if(s[0].setComponents(f-r,p-c,g-h,A-v).normalize(),s[1].setComponents(f+r,p+c,g+h,A+v).normalize(),s[2].setComponents(f+o,p+u,g+x,A+w).normalize(),s[3].setComponents(f-o,p-u,g-x,A-w).normalize(),n)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(f-l,p-d,g-m,A-S).normalize();else if(s[4].setComponents(f-l,p-d,g-m,A-S).normalize(),e===kn)s[5].setComponents(f+l,p+d,g+m,A+S).normalize();else if(e===Xs)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);const e=Wu.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const bc=new ge;class yl{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const a=e[s];bc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new qs),n[s].setFromProjectionMatrix(bc,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new yl().copy(this)}}class Uf extends $i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qa=new O,ja=new O,Sc=new ge,Is=new Sl,Ta=new Qs,eo=new O,yc=new O;class Xu extends an{constructor(t=new fn,e=new Uf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,a=e.count;s<a;s++)Qa.fromBufferAttribute(e,s-1),ja.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Qa.distanceTo(ja);t.setAttribute("lineDistance",new We(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=a,t.ray.intersectsSphere(Ta)===!1)return;Sc.copy(s).invert(),Is.copy(t.ray).applyMatrix4(Sc);const o=a/s.getMaxScaleOnAxis(),l=o*o,f=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){const p=Math.max(0,r.start),h=Math.min(c.count,r.start+r.count);for(let x=p,m=h-1;x<m;x+=f){const g=c.getX(x),v=c.getX(x+1),w=Aa(this,t,Is,l,g,v,x);w&&e.push(w)}if(this.isLineLoop){const x=c.getX(h-1),m=c.getX(p),g=Aa(this,t,Is,l,x,m,h-1);g&&e.push(g)}}else{const p=Math.max(0,r.start),h=Math.min(d.count,r.start+r.count);for(let x=p,m=h-1;x<m;x+=f){const g=Aa(this,t,Is,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=Aa(this,t,Is,l,h-1,p,h-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Aa(i,t,e,n,s,a,r){const o=i.geometry.attributes.position;if(Qa.fromBufferAttribute(o,s),ja.fromBufferAttribute(o,a),e.distanceSqToSegment(Qa,ja,eo,yc)>n)return;eo.applyMatrix4(i.matrixWorld);const f=t.ray.origin.distanceTo(eo);if(!(f<t.near||f>t.far))return{distance:f,point:yc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class Ff extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ec=new ge,tl=new Sl,Ra=new Qs,Ca=new O;class qu extends an{constructor(t=new fn,e=new Ff){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=a,t.ray.intersectsSphere(Ra)===!1)return;Ec.copy(s).invert(),tl.copy(t.ray).applyMatrix4(Ec);const o=a/s.getMaxScaleOnAxis(),l=o*o,f=n.index,u=n.attributes.position;if(f!==null){const d=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let h=d,x=p;h<x;h++){const m=f.getX(h);Ca.fromBufferAttribute(u,m),wc(Ca,m,l,s,t,e,this)}}else{const d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let h=d,x=p;h<x;h++)Ca.fromBufferAttribute(u,h),wc(Ca,h,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function wc(i,t,e,n,s,a,r){const o=tl.distanceSqToPoint(i);if(o<e){const l=new O;tl.closestPointToPoint(i,l),l.applyMatrix4(n);const f=s.ray.origin.distanceTo(l);if(f<s.near||f>s.far)return;a.push({distance:f,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Of extends Qe{constructor(t=[],e=Pi,n,s,a,r,o,l,f,c){super(t,e,n,s,a,r,o,l,f,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $u extends Qe{constructor(t,e,n,s,a,r,o,l,f){super(t,e,n,s,a,r,o,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gs extends Qe{constructor(t,e,n=Jn,s,a,r,o=we,l=we,f,c=gi,u=1){if(c!==gi&&c!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,a,r,o,l,c,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ml(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Bf extends gs{constructor(t,e=Jn,n=Pi,s,a,r=we,o=we,l,f=gi){const c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,s,a,r,o,l,f),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class zf extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Es extends fn{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],f=[],c=[],u=[];let d=0,p=0;h("z","y","x",-1,-1,n,e,t,r,a,0),h("z","y","x",1,-1,n,e,-t,r,a,1),h("x","z","y",1,1,t,n,e,s,r,2),h("x","z","y",1,-1,t,n,-e,s,r,3),h("x","y","z",1,-1,t,e,n,s,a,4),h("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(u,2));function h(x,m,g,v,w,S,A,y,_,E,F){const C=S/_,T=A/E,P=S/2,I=A/2,B=y/2,G=_+1,Z=E+1;let z=0,tt=0;const $=new O;for(let et=0;et<Z;et++){const xt=et*T-I;for(let Et=0;Et<G;Et++){const Zt=Et*C-P;$[x]=Zt*v,$[m]=xt*w,$[g]=B,f.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[g]=y>0?1:-1,c.push($.x,$.y,$.z),u.push(Et/_),u.push(1-et/E),z+=1}}for(let et=0;et<E;et++)for(let xt=0;xt<_;xt++){const Et=d+xt+G*et,Zt=d+xt+G*(et+1),Q=d+(xt+1)+G*(et+1),vt=d+(xt+1)+G*et;l.push(Et,Zt,vt),l.push(Zt,Q,vt),tt+=6}o.addGroup(p,tt,F),p+=tt,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Es(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class xs extends fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(s),f=o+1,c=l+1,u=t/o,d=e/l,p=[],h=[],x=[],m=[];for(let g=0;g<c;g++){const v=g*d-r;for(let w=0;w<f;w++){const S=w*u-a;h.push(S,-v,0),x.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){const w=v+f*g,S=v+f*(g+1),A=v+1+f*(g+1),y=v+1+f*g;p.push(w,S,y),p.push(S,A,y)}this.setIndex(p),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xs(t.width,t.height,t.widthSegments,t.heightSegments)}}class gr extends fn{constructor(t=.5,e=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],f=[],c=[];let u=t;const d=(e-t)/s,p=new O,h=new Kt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const g=a+m/n*r;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),f.push(0,0,1),h.x=(p.x/e+1)/2,h.y=(p.y/e+1)/2,c.push(h.x,h.y)}u+=d}for(let x=0;x<s;x++){const m=x*(n+1);for(let g=0;g<n;g++){const v=g+m,w=v,S=v+n+1,A=v+n+2,y=v+1;o.push(w,S,y),o.push(S,A,y)}}this.setIndex(o),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class El extends fn{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let f=0;const c=[],u=new O,d=new O,p=[],h=[],x=[],m=[];for(let g=0;g<=n;g++){const v=[],w=g/n,S=r+w*o,A=t*Math.cos(S),y=Math.sqrt(t*t-A*A);let _=0;g===0&&r===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const F=E/e,C=s+F*a;u.x=-y*Math.cos(C),u.y=A,u.z=y*Math.sin(C),h.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(F+_,1-w),v.push(f++)}c.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const w=c[g][v+1],S=c[g][v],A=c[g+1][v],y=c[g+1][v+1];(g!==0||r>0)&&p.push(w,S,y),(g!==n-1||l<Math.PI)&&p.push(S,A,y)}this.setIndex(p),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new El(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function _s(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Tc(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Tc(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function tn(i){const t={};for(let e=0;e<i.length;e++){const n=_s(i[e]);for(const s in n)t[s]=n[s]}return t}function Tc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const Ku={clone:_s,merge:tn};var Zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zu,this.fragmentShader=Ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Qu extends Zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ju extends $i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class th extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class eh extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class xr extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Hf extends xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const no=new ge,Ac=new O,Rc=new O;class Gf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Ac.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ac),Rc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){no.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(no,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,f=s?s.y/a.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+f,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+f,0,0,.5,.5,0,0,0,1),e.multiply(no)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const La=new O,Pa=new ys,Wn=new O;class Vf extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(La,Pa,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Pa,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(La,Pa,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Pa,Wn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Si=new O,Cc=new Kt,Lc=new Kt;class pn extends Vf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Cc,Lc),e.subVectors(Lc,Cc)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,f=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*n/f,s*=r.width/l,n*=r.height/f}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class nh extends Gf{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}}class Gs extends xr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Wf extends Vf{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,r=a+f*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ih extends Gf{constructor(){super(new Wf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class el extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class sh extends xr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const as=-90,rs=1;class wl extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(as,rs,t,e);s.layers=this.layers,this.add(s);const a=new pn(as,rs,t,e);a.layers=this.layers,this.add(a);const r=new pn(as,rs,t,e);r.layers=this.layers,this.add(r);const o=new pn(as,rs,t,e);o.layers=this.layers,this.add(o);const l=new pn(as,rs,t,e);l.layers=this.layers,this.add(l);const f=new pn(as,rs,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,l]=e;for(const f of e)this.remove(f);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,f,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),h=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,p),t.xr.enabled=h,n.texture.needsPMREMUpdate=!0}}class ah extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Pc(i,t,e,n){const s=rh(n);switch(e){case Sf:return i*t;case Ef:return i*t/s.components*s.byteLength;case gl:return i*t/s.components*s.byteLength;case Xi:return i*t*2/s.components*s.byteLength;case xl:return i*t*2/s.components*s.byteLength;case yf:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case _l:return i*t*4/s.components*s.byteLength;case ka:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case So:case Eo:return Math.max(i,16)*Math.max(t,8)/4;case bo:case yo:return Math.max(i,8)*Math.max(t,8)/2;case wo:case To:case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:case $a:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xo:case qo:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yo:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ya:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rh(i){switch(i){case gn:case _f:return{byteLength:1,components:1};case Ws:case vf:case Qn:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Jn:case hl:case zn:return{byteLength:4,components:1};case Mf:case bf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dl}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dl);function Xf(){let i=null,t=!1,e=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),e(a,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function oh(i){const t=new WeakMap;function e(l,f){const c=l.array,u=l.usage,d=c.byteLength,p=i.createBuffer();i.bindBuffer(f,p),i.bufferData(f,c,u),l.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,f,c){const u=f.array,d=f.updateRanges;if(i.bindBuffer(c,l),d.length===0)i.bufferSubData(c,0,u);else{d.sort(s);let p=0;for(let h=1;h<d.length;h++){const x=d[p],m=d[h];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,d[p]=m)}d.length=p+1;for(let h=0,x=d.length;h<x;h++){const m=d[h];i.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(l,f){return l.start-f.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const f=t.get(l);f&&(i.deleteBuffer(f.buffer),t.delete(l))}function o(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=t.get(l);if(c===void 0)t.set(l,e(l,f));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,f),c.version=l.version}}return{get:a,remove:r,update:o}}var lh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ch=`#ifdef USE_ALPHAHASH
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
#endif`,fh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ph=`#ifdef USE_AOMAP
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
#endif`,mh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gh=`#ifdef USE_BATCHING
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
#endif`,xh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_h=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bh=`#ifdef USE_IRIDESCENCE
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
#endif`,Sh=`#ifdef USE_BUMPMAP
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
#endif`,yh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Th=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ah=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ch=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ph=`#define PI 3.141592653589793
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
} // validated`,Dh=`vec3 transformedNormal = objectNormal;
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
#endif`,Ih=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zh=`#ifdef USE_ENVMAP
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
#endif`,kh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hh=`#ifdef USE_ENVMAP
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
#endif`,Gh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vh=`#ifdef USE_ENVMAP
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
#endif`,Wh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$h=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yh=`#ifdef USE_GRADIENTMAP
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
}`,Kh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jh=`#ifdef USE_ANISOTROPY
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
#endif`,tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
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
#endif`,ap=`uniform sampler2D dfgLUT;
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
}`,rp=`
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xp=`#if defined( USE_POINTS_UV )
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
#endif`,_p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lp=`#ifdef USE_NORMALMAP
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
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qp=`float getShadowMask() {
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
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,Jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const o0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l0=`uniform sampler2D t2D;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform float backgroundBlurriness;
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`#include <common>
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
}`,p0=`#if DEPTH_PACKING == 3200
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
}`,m0=`#define DISTANCE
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
}`,g0=`#define DISTANCE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`uniform float scale;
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
}`,M0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,S0=`uniform vec3 diffuse;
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
}`,y0=`#define LAMBERT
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
}`,E0=`#define LAMBERT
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
}`,w0=`#define MATCAP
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
}`,T0=`#define MATCAP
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
}`,A0=`#define NORMAL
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
}`,R0=`#define NORMAL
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
}`,C0=`#define PHONG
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
}`,L0=`#define PHONG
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
}`,P0=`#define STANDARD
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
}`,D0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,N0=`#define TOON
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
}`,U0=`uniform float size;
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,B0=`uniform vec3 color;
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
}`,z0=`uniform float rotation;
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
}`,k0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:lh,alphahash_pars_fragment:ch,alphamap_fragment:fh,alphamap_pars_fragment:dh,alphatest_fragment:uh,alphatest_pars_fragment:hh,aomap_fragment:ph,aomap_pars_fragment:mh,batching_pars_vertex:gh,batching_vertex:xh,begin_vertex:_h,beginnormal_vertex:vh,bsdfs:Mh,iridescence_fragment:bh,bumpmap_pars_fragment:Sh,clipping_planes_fragment:yh,clipping_planes_pars_fragment:Eh,clipping_planes_pars_vertex:wh,clipping_planes_vertex:Th,color_fragment:Ah,color_pars_fragment:Rh,color_pars_vertex:Ch,color_vertex:Lh,common:Ph,defaultnormal_vertex:Dh,displacementmap_pars_vertex:Ih,displacementmap_vertex:Nh,emissivemap_fragment:Uh,emissivemap_pars_fragment:Fh,colorspace_fragment:Oh,colorspace_pars_fragment:Bh,envmap_fragment:zh,envmap_common_pars_fragment:kh,envmap_pars_fragment:Hh,envmap_pars_vertex:Gh,envmap_physical_pars_fragment:jh,envmap_vertex:Vh,fog_vertex:Wh,fog_pars_vertex:Xh,fog_fragment:qh,fog_pars_fragment:$h,gradientmap_pars_fragment:Yh,lightmap_pars_fragment:Kh,lights_lambert_fragment:Zh,lights_lambert_pars_fragment:Jh,lights_pars_begin:Qh,lights_toon_fragment:tp,lights_toon_pars_fragment:ep,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:ap,lights_fragment_begin:rp,lights_fragment_maps:op,lights_fragment_end:lp,lightprobes_pars_fragment:cp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:dp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:hp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:xp,metalnessmap_fragment:_p,metalnessmap_pars_fragment:vp,morphinstance_vertex:Mp,morphcolor_vertex:bp,morphnormal_vertex:Sp,morphtarget_pars_vertex:yp,morphtarget_vertex:Ep,normal_fragment_begin:wp,normal_fragment_maps:Tp,normal_pars_fragment:Ap,normal_pars_vertex:Rp,normal_vertex:Cp,normalmap_pars_fragment:Lp,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Dp,clearcoat_pars_fragment:Ip,iridescence_pars_fragment:Np,opaque_fragment:Up,packing:Fp,premultiplied_alpha_fragment:Op,project_vertex:Bp,dithering_fragment:zp,dithering_pars_fragment:kp,roughnessmap_fragment:Hp,roughnessmap_pars_fragment:Gp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Wp,shadowmap_vertex:Xp,shadowmask_pars_fragment:qp,skinbase_vertex:$p,skinning_pars_vertex:Yp,skinning_vertex:Kp,skinnormal_vertex:Zp,specularmap_fragment:Jp,specularmap_pars_fragment:Qp,tonemapping_fragment:jp,tonemapping_pars_fragment:t0,transmission_fragment:e0,transmission_pars_fragment:n0,uv_pars_fragment:i0,uv_pars_vertex:s0,uv_vertex:a0,worldpos_vertex:r0,background_vert:o0,background_frag:l0,backgroundCube_vert:c0,backgroundCube_frag:f0,cube_vert:d0,cube_frag:u0,depth_vert:h0,depth_frag:p0,distance_vert:m0,distance_frag:g0,equirect_vert:x0,equirect_frag:_0,linedashed_vert:v0,linedashed_frag:M0,meshbasic_vert:b0,meshbasic_frag:S0,meshlambert_vert:y0,meshlambert_frag:E0,meshmatcap_vert:w0,meshmatcap_frag:T0,meshnormal_vert:A0,meshnormal_frag:R0,meshphong_vert:C0,meshphong_frag:L0,meshphysical_vert:P0,meshphysical_frag:D0,meshtoon_vert:I0,meshtoon_frag:N0,points_vert:U0,points_frag:F0,shadow_vert:O0,shadow_frag:B0,sprite_vert:z0,sprite_frag:k0};class Tl extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Of(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Es(5,5,5),a=new Zn({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:cs});a.uniforms.tEquirect.value=e;const r=new sn(s,a),o=e.minFilter;return e.minFilter===hs&&(e.minFilter=cn),new wl(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}class qf{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new wl(1,10,null),this._boxMesh=new sn(new Es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Pi||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function tr(i,t,e){return new Tl(i,{minFilter:hs,generateMipmaps:t,type:Qn,colorSpace:Ka,depthBuffer:e})}function ws(i,t,e){return new Zn({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:nn,blending:cs,depthTest:!1,depthWrite:!1})}function Dc(i){return ws(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ic(i){return ws(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const H0=256,Nc=256,G0=512;class V0{constructor(t){this._cubeMapGenerator=new qf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(jo(6/a),16),H0),o=Math.min(2*r,Nc),l=2/o,f=2/r,c=Math.max(Math.sqrt(Math.max(a*a-f*f/3-l*l/6,0)),.25*f);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=tr(r,!1,!1),n.texture.minFilter=cn);const u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=W0());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Pi||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(jo(s),Nc),G0);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tr(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function W0(){return ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const _t={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},qn={basic:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:tn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:tn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ct(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:tn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:tn([_t.points,_t.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:tn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:tn([_t.common,_t.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:tn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:tn([_t.sprite,_t.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:tn([_t.common,_t.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:tn([_t.lights,_t.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};qn.physical={uniforms:tn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Da={r:0,b:0,g:0},X0=new ge,$f=new Ht;$f.set(-1,0,0,0,1,0,0,0,1);function q0(i,t,e,n,s,a){const r=new Ct(0);let o=s===!0?0:1,l,f,c=null,u=0,d=null,p=new WeakMap,h=null;function x(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){const _=y.mapping;(_===Pi||_===Wi||_===Ba||_===za)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(A):y=t.get(y)}return y}function m(A){const y=A.background;let _=p.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(A,_));const E=A.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==E){const F=y.image;if(!(F&&(y.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;h===null&&(h=new V0(i)),_.renderTarget=h.fromTexture(y,E,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function g(A){let y=!1;const _=x(A);_===null?w(r,o):_&&_.isColor&&(w(_,1),y=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,y){const _=x(y);_&&_.isCubeTexture?(f===void 0&&(f=new sn(new Es(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:_s(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,F,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=_,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply($f),f.material.toneMapped=te.getTransfer(_.colorSpace)!==oe,(c!==_||u!==_.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,c=_,u=_.version,d=i.toneMapping),f.layers.enableAll(),A.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new sn(new xs(2,2),new Zn({name:"BackgroundMaterial",uniforms:_s(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=te.getTransfer(_.colorSpace)!==oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,c=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,y){A.getRGB(Da,kf(i)),e.buffers.color.setClear(Da.r,Da.g,Da.b,y,a)}function S(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,h!==null&&(h.dispose(),h=null)}return{getClearColor:function(){return r},setClearColor:function(A,y=1){r.set(A),o=y,w(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(r,o)},render:g,addToRenderList:v,dispose:S}}function $0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(T,P,I,B,G){let Z=!1;const z=u(T,B,I,P);a!==z&&(a=z,f(a.object)),Z=p(T,B,I,G),Z&&h(T,B,I,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,S(T,P,I,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function f(T){return i.bindVertexArray(T)}function c(T){return i.deleteVertexArray(T)}function u(T,P,I,B){const G=B.wireframe===!0;let Z=n[P.id];Z===void 0&&(Z={},n[P.id]=Z);const z=T.isInstancedMesh===!0?T.id:0;let tt=Z[z];tt===void 0&&(tt={},Z[z]=tt);let $=tt[I.id];$===void 0&&($={},tt[I.id]=$);let et=$[G];return et===void 0&&(et=d(l()),$[G]=et),et}function d(T){const P=[],I=[],B=[];for(let G=0;G<e;G++)P[G]=0,I[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:B,object:T,attributes:{},index:null}}function p(T,P,I,B){const G=a.attributes,Z=P.attributes;let z=0;const tt=I.getAttributes();for(const $ in tt)if(tt[$].location>=0){const xt=G[$];let Et=Z[$];if(Et===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(Et=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(Et=T.instanceColor)),xt===void 0||xt.attribute!==Et||Et&&xt.data!==Et.data)return!0;z++}return a.attributesNum!==z||a.index!==B}function h(T,P,I,B){const G={},Z=P.attributes;let z=0;const tt=I.getAttributes();for(const $ in tt)if(tt[$].location>=0){let xt=Z[$];xt===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(xt=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(xt=T.instanceColor));const Et={};Et.attribute=xt,xt&&xt.data&&(Et.data=xt.data),G[$]=Et,z++}a.attributes=G,a.attributesNum=z,a.index=B}function x(){const T=a.newAttributes;for(let P=0,I=T.length;P<I;P++)T[P]=0}function m(T){g(T,0)}function g(T,P){const I=a.newAttributes,B=a.enabledAttributes,G=a.attributeDivisors;I[T]=1,B[T]===0&&(i.enableVertexAttribArray(T),B[T]=1),G[T]!==P&&(i.vertexAttribDivisor(T,P),G[T]=P)}function v(){const T=a.newAttributes,P=a.enabledAttributes;for(let I=0,B=P.length;I<B;I++)P[I]!==T[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function w(T,P,I,B,G,Z,z){z===!0?i.vertexAttribIPointer(T,P,I,G,Z):i.vertexAttribPointer(T,P,I,B,G,Z)}function S(T,P,I,B){x();const G=B.attributes,Z=I.getAttributes(),z=P.defaultAttributeValues;for(const tt in Z){const $=Z[tt];if($.location>=0){let et=G[tt];if(et===void 0&&(tt==="instanceMatrix"&&T.instanceMatrix&&(et=T.instanceMatrix),tt==="instanceColor"&&T.instanceColor&&(et=T.instanceColor)),et!==void 0){const xt=et.normalized,Et=et.itemSize,Zt=t.get(et);if(Zt===void 0)continue;const Q=Zt.buffer,vt=Zt.type,Tt=Zt.bytesPerElement,It=vt===i.INT||vt===i.UNSIGNED_INT||et.gpuType===hl;if(et.isInterleavedBufferAttribute){const Mt=et.data,Gt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Re=et.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Nt=0;Nt<$.locationSize;Nt++)g($.location+Nt,Mt.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Nt=0;Nt<$.locationSize;Nt++)m($.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Nt=0;Nt<$.locationSize;Nt++)w($.location+Nt,Et/$.locationSize,vt,xt,Gt*Tt,(Re+Et/$.locationSize*Nt)*Tt,It)}else{if(et.isInstancedBufferAttribute){for(let Mt=0;Mt<$.locationSize;Mt++)g($.location+Mt,et.meshPerAttribute);T.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Mt=0;Mt<$.locationSize;Mt++)m($.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Mt=0;Mt<$.locationSize;Mt++)w($.location+Mt,Et/$.locationSize,vt,xt,Et*Tt,Et/$.locationSize*Mt*Tt,It)}}else if(z!==void 0){const xt=z[tt];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv($.location,xt);break;case 3:i.vertexAttrib3fv($.location,xt);break;case 4:i.vertexAttrib4fv($.location,xt);break;default:i.vertexAttrib1fv($.location,xt)}}}}v()}function A(){F();for(const T in n){const P=n[T];for(const I in P){const B=P[I];for(const G in B){const Z=B[G];for(const z in Z)c(Z[z].object),delete Z[z];delete B[G]}}delete n[T]}}function y(T){if(n[T.id]===void 0)return;const P=n[T.id];for(const I in P){const B=P[I];for(const G in B){const Z=B[G];for(const z in Z)c(Z[z].object),delete Z[z];delete B[G]}}delete n[T.id]}function _(T){for(const P in n){const I=n[P];for(const B in I){const G=I[B];if(G[T.id]===void 0)continue;const Z=G[T.id];for(const z in Z)c(Z[z].object),delete Z[z];delete G[T.id]}}}function E(T){for(const P in n){const I=n[P],B=T.isInstancedMesh===!0?T.id:0,G=I[B];if(G!==void 0){for(const Z in G){const z=G[Z];for(const tt in z)c(z[tt].object),delete z[tt];delete G[Z]}delete I[B],Object.keys(I).length===0&&delete n[P]}}}function F(){C(),r=!0,a!==s&&(a=s,f(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Y0(i,t,e){let n;function s(l){n=l}function a(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function r(l,f,c){c!==0&&(i.drawArraysInstanced(n,l,f,c),e.update(f,n,c))}function o(l,f,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,c);let d=0;for(let p=0;p<c;p++)d+=f[p];e.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function K0(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==$n&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const E=_===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==gn&&_!==zn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp";const c=l(f);c!==f&&(zt("WebGLRenderer:",f,"not supported, using",c,"instead."),f=c);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:h,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:S,maxSamples:A,samples:y}}function Z0(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new yi,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,p){const h=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||h===null||h.length===0||a&&!m)a?c(null):f();else{const v=a?0:n,w=v*4;let S=g.clippingState||null;l.value=S,S=c(h,d,w,p);for(let A=0;A!==w;++A)S[A]=e[A];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function f(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,p,h){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,h!==!0||m===null){const g=p+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,S=p;w!==x;++w,S+=4)r.copy(u[w]).applyMatrix4(v,o),r.normal.toArray(m,S),m[S+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}const Uc=256,J0=3,Q0=20,Yf=256,Kf=16,j0=3,tm=new O,em=new Ct;class er{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:r=256,position:o=tm}=a,l=this._renderer;this._setSize(r);const f=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,h=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(em));const m=new wl(n,s,c);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=h,t.background=x,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uc,jo(t))}_fromTexture(t,e){t.mapping===Pi||t.mapping===Wi?this._setSize(t.image.length===0?Uc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=tr(t,!1,!1),n=Math.log2(t)-J0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tr(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nm(),this._integrationMaterial=im());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/Kf);for(let r=0;r<=n;r++){const o=er.lodToRoughness(r,n);if(r>n-j0)a.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Yf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=sm());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,n)}}function nm(){return ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yf}u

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
	`)}function im(){return ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kf}},`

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
	`)}function sm(){return ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q0}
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
	`)}function am(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?r(d):a(d)}function a(d){if(d&&d.isTexture){const p=d.mapping;if(p===Ba||p===za)if(t.has(d)){const h=t.get(d).texture;return o(h,d.mapping)}else{const h=d.image;if(h&&h.height>0){const x=new Tl(h.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",f),o(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,h=p===Ba||p===za,x=p===Pi||p===Wi;if(h||x){let m=e.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new er(i)),m=h?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const v=d.image;return h&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new er(i)),m=h?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function o(d,p){return p===Ba?d.mapping=Pi:p===za&&(d.mapping=Wi),d}function l(d){let p=0;const h=6;for(let x=0;x<h;x++)d[x]!==void 0&&p++;return p===h}function f(d){const p=d.target;p.removeEventListener("dispose",f);const h=t.get(p);h!==void 0&&(t.delete(p),h.dispose())}function c(d){const p=d.target;p.removeEventListener("dispose",c);const h=e.get(p);h!==void 0&&(e.delete(p),h.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function rm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function om(i,t,e,n){const s={},a=new WeakMap,r=new FinalizationRegistry(h=>delete s[h]);function o(h){l(h.target)}function l(h){h.index!==null&&t.remove(h.index);for(const m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete s[h.id],r.unregister(h);const x=a.get(h);x&&(t.remove(x),a.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function f(h,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function c(h){const x=h.attributes;for(const m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(h){const x=h.index,m=h.attributes.position;let g=0;if(m===void 0)return;const v=x!==null?x.count:m.count-1,w=m.count>=65535?Nf:If,S=new w(Math.ceil(v/3)*6,1),A=S.array;if(x!==null){const _=x.array;g=x.version;for(let E=0,F=0;E<v;E+=3){const C=_[E+0],T=_[E+1],P=_[E+2];A[F++]=C,A[F++]=T,A[F++]=T,A[F++]=P,A[F++]=P,A[F++]=C}}else{g=m.version;for(let _=0,E=0;_<v;_+=3){const F=_+0,C=_+1,T=_+2;A[E++]=F,A[E++]=C,A[E++]=C,A[E++]=T,A[E++]=T,A[E++]=F}}S.version=g;const y=a.get(h);y&&t.remove(y),a.set(h,S)}function d(h){const x=a.get(h);if(x){const m=h.index;m!==null&&x.version<m.version&&u(h)}else u(h);return a.get(h)}function p(){for(const h in s){const x=s[h].deref();x!==void 0&&l(x)}}return{get:f,update:c,getWireframeAttribute:d,dispose:p}}function lm(i,t,e){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){i.drawElements(n,d,a,u*r),e.update(d,n,1)}function f(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,a,u*r,p),e.update(d,n,p))}function c(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=c}function cm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:ae("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fm(i,t,e){const n=new WeakMap,s=new pe;function a(r,o,l){const f=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let C=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",C)};var p=C;d!==void 0&&d.texture.dispose();const h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let S=0;h===!0&&(S=1),x===!0&&(S=2),m===!0&&(S=3);let A=o.attributes.position.count*S,y=1;A>t.maxTextureSize&&(y=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const _=new Float32Array(A*y*4*u),E=new Cf(_,A,y,u);E.type=zn,E.needsUpdate=!0;const F=S*4;for(let T=0;T<u;T++){const P=g[T],I=v[T],B=w[T],G=A*y*4*T;for(let Z=0;Z<P.count;Z++){const z=Z*F;h===!0&&(s.fromBufferAttribute(P,Z),_[G+z+0]=s.x,_[G+z+1]=s.y,_[G+z+2]=s.z,_[G+z+3]=0),x===!0&&(s.fromBufferAttribute(I,Z),_[G+z+4]=s.x,_[G+z+5]=s.y,_[G+z+6]=s.z,_[G+z+7]=0),m===!0&&(s.fromBufferAttribute(B,Z),_[G+z+8]=s.x,_[G+z+9]=s.y,_[G+z+10]=s.z,_[G+z+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new Kt(A,y)},n.set(o,d),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let h=0;for(let m=0;m<f.length;m++)h+=f[m];const x=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",f)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function dm(i,t,e,n,s){let a=new WeakMap;function r(f){const c=s.render.frame,u=f.geometry,d=t.get(f,u);if(a.get(d)!==c&&(t.update(d),a.set(d,c)),f.isInstancedMesh&&(f.hasEventListener("dispose",l)===!1&&f.addEventListener("dispose",l),a.get(f)!==c&&(e.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,i.ARRAY_BUFFER),a.set(f,c))),f.isSkinnedMesh){const p=f.skeleton;a.get(p)!==c&&(p.update(),a.set(p,c))}return d}function o(){a=new WeakMap}function l(f){const c=f.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const um={[df]:"LINEAR_TONE_MAPPING",[uf]:"REINHARD_TONE_MAPPING",[hf]:"CINEON_TONE_MAPPING",[mr]:"ACES_FILMIC_TONE_MAPPING",[mf]:"AGX_TONE_MAPPING",[gf]:"NEUTRAL_TONE_MAPPING",[pf]:"CUSTOM_TONE_MAPPING"};function hm(i,t,e,n,s,a){const r=new Kn(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,f=null;const c=new fn;c.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new We([0,2,0,0,2,0],2));const u=new Qu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new sn(c,u),p=new Wf(-1,1,1,-1,0,1);let h=null,x=null,m=!1,g,v=null,w=[],S=!1,A=performance.now();this.setSize=function(y,_){r.setSize(y,_),o!==null&&o.setSize(y,_),l!==null&&l.setSize(y,_);for(let E=0;E<w.length;E++){const F=w[E];F.setSize&&F.setSize(y,_)}},this.setEffects=function(y){w=y,S=w.length>0&&w[0].isRenderPass===!0;const _=r.width,E=r.height;w.length>0&&o===null&&(o=new Kn(_,E,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new Kn(_,E,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));const F=s===!0&&w.some(C=>C.needsDepthTexture===!0);F!==(r.depthTexture!==null)&&(F===!0&&f===null&&(f=new gs(_,E),a===!0&&(f.format=li,f.type=ps)),r.dispose(),r.depthTexture=F?f:null,r.resolveDepthBuffer=F,r.storeMultisampledDepthBuffer=F);for(let C=0;C<w.length;C++){const T=w[C];T.setSize&&T.setSize(_,E),F&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(f)}},this.begin=function(y,_){if(m||y.toneMapping===ui&&w.length===0)return!1;if(v=_,_!==null){const E=_.width,F=_.height;(r.width!==E||r.height!==F)&&this.setSize(E,F)}return S===!1&&y.setRenderTarget(r),g=y.toneMapping,y.toneMapping=ui,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=g,m=!0;const _=performance.now(),E=(_-A)/1e3;A=_;let F=r,C=o;for(let T=0;T<w.length;T++){const P=w[T];P.enabled!==!1&&(P.render(y,C,F,E),P.needsSwap!==!1&&(F=C,C=C===o?l:o))}if(h!==y.outputColorSpace||x!==y.toneMapping){h=y.outputColorSpace,x=y.toneMapping,u.defines={},te.getTransfer(h)===oe&&(u.defines.SRGB_TRANSFER="");const T=um[x];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,y.setRenderTarget(v),y.render(d,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f!==null&&f.dispose(),c.dispose(),u.dispose()}}const Zf=new Qe,Jf=new gs(1,1),Qf=new Bf(1),jf=new Cf,td=new Au,ed=new Of,Fc=[],Oc=[],Bc=new Float32Array(16),zc=new Float32Array(9),kc=new Float32Array(4);function Ts(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Fc[s];if(a===void 0&&(a=new Float32Array(s),Fc[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _r(i,t){let e=Oc[t];e===void 0&&(e=new Int32Array(t),Oc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function _m(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;kc.set(n),i.uniformMatrix2fv(this.addr,!1,kc),Be(e,n)}}function vm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;zc.set(n),i.uniformMatrix3fv(this.addr,!1,zc),Be(e,n)}}function Mm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Bc.set(n),i.uniformMatrix4fv(this.addr,!1,Bc),Be(e,n)}}function bm(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function wm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function vr(i){return i.version===0&&(i.compareFunction=Af,i.needsUpdate=!0),i}function Cm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=vr(Jf):a=Zf,e.setTexture2D(t||a,s)}function Lm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||td,s)}function Pm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vr(Qf):a=ed,e.setTextureCube(t||a,s)}function Dm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jf,s)}function Im(i){switch(i){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return xm;case 35674:return _m;case 35675:return vm;case 35676:return Mm;case 5124:case 35670:return bm;case 35667:case 35671:return Sm;case 35668:case 35672:return ym;case 35669:case 35673:return Em;case 5125:return wm;case 36294:return Tm;case 36295:return Am;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Dm}}function Nm(i,t){i.uniform1fv(this.addr,t)}function Um(i,t){const e=Ts(t,this.size,2);i.uniform2fv(this.addr,e)}function Fm(i,t){const e=Ts(t,this.size,3);i.uniform3fv(this.addr,e)}function Om(i,t){const e=Ts(t,this.size,4);i.uniform4fv(this.addr,e)}function Bm(i,t){const e=Ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zm(i,t){const e=Ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function km(i,t){const e=Ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hm(i,t){i.uniform1iv(this.addr,t)}function Gm(i,t){i.uniform2iv(this.addr,t)}function Vm(i,t){i.uniform3iv(this.addr,t)}function Wm(i,t){i.uniform4iv(this.addr,t)}function Xm(i,t){i.uniform1uiv(this.addr,t)}function qm(i,t){i.uniform2uiv(this.addr,t)}function $m(i,t){i.uniform3uiv(this.addr,t)}function Ym(i,t){i.uniform4uiv(this.addr,t)}function Km(i,t,e){const n=this.cache,s=t.length,a=_r(e,s);Oe(n,a)||(i.uniform1iv(this.addr,a),Be(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=vr(Jf):r=Zf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||r,a[o])}function Zm(i,t,e){const n=this.cache,s=t.length,a=_r(e,s);Oe(n,a)||(i.uniform1iv(this.addr,a),Be(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||td,a[r])}function Jm(i,t,e){const n=this.cache,s=t.length,a=_r(e,s);Oe(n,a)||(i.uniform1iv(this.addr,a),Be(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vr(Qf):r=ed;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||r,a[o])}function Qm(i,t,e){const n=this.cache,s=t.length,a=_r(e,s);Oe(n,a)||(i.uniform1iv(this.addr,a),Be(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||jf,a[r])}function jm(i){switch(i){case 5126:return Nm;case 35664:return Um;case 35665:return Fm;case 35666:return Om;case 35674:return Bm;case 35675:return zm;case 35676:return km;case 5124:case 35670:return Hm;case 35667:case 35671:return Gm;case 35668:case 35672:return Vm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return $m;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Qm}}class tg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Im(e.type)}}class eg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jm(e.type)}}class ng{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const io=/(\w+)(\])?(\[|\.)?/g;function Hc(i,t){i.seq.push(t),i.map[t.id]=t}function ig(i,t,e){const n=i.name,s=n.length;for(io.lastIndex=0;;){const a=io.exec(n),r=io.lastIndex;let o=a[1];const l=a[2]==="]",f=a[3];if(l&&(o=o|0),f===void 0||f==="["&&r+2===s){Hc(e,f===void 0?new tg(o,i,t):new eg(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ng(o),Hc(e,u)),e=u}}}class Wa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);ig(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Gc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const sg=37297;let ag=0;function rg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Vc=new Ht;function og(i){te._getMatrix(Vc,te.workingColorSpace,i);const t=`mat3( ${Vc.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case Za:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+rg(i.getShaderSource(t),o)}else return a}function lg(i,t){const e=og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const cg={[df]:"Linear",[uf]:"Reinhard",[hf]:"Cineon",[mr]:"ACESFilmic",[mf]:"AgX",[gf]:"Neutral",[pf]:"Custom"};function fg(i,t){const e=cg[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ia=new O;function dg(){te.getLuminanceCoefficients(Ia);const i=Ia.x.toFixed(4),t=Ia.y.toFixed(4),e=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function hg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Os(i){return i!==""}function Xc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(i){return i.replace(mg,gg)}function gg(i,t){const e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nl(e)}const xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $c(i){return i.replace(xg,_g)}function _g(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Yc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const vg={[Oa]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function Mg(i){return vg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const bg={[Wi]:"ENVMAP_MODE_REFRACTION"};function Sg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const yg={[ul]:"ENVMAP_BLENDING_MULTIPLY",[nu]:"ENVMAP_BLENDING_MIX",[iu]:"ENVMAP_BLENDING_ADD"};function Eg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yg[i.combine]||"ENVMAP_BLENDING_NONE"}function wg(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Mg(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Sg(e),u=Eg(e),d=ug(e),p=hg(a),h=s.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Os).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Os).join(`
`),m.length>0&&(m+=`
`)):(x=[Yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),m=[Yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?qt.tonemapping_pars_fragment:"",e.toneMapping!==ui?fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,lg("linearToOutputTexel",e.outputColorSpace),dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Os).join(`
`)),r=nl(r),r=Xc(r,e),r=qc(r,e),o=nl(o),o=Xc(o,e),o=qc(o,e),r=$c(r),o=$c(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=g+x+r,w=g+m+o,S=Gc(s,s.VERTEX_SHADER,v),A=Gc(s,s.FRAGMENT_SHADER,w);s.attachShader(h,S),s.attachShader(h,A),e.index0AttributeName!==void 0?s.bindAttribLocation(h,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(h,0,"position"),s.linkProgram(h);function y(C){if(i.debug.checkShaderErrors){const T=s.getProgramInfoLog(h)||"",P=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(A)||"",B=T.trim(),G=P.trim(),Z=I.trim();let z=!0,tt=!0;if(s.getProgramParameter(h,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,h,S,A);else{const $=Wc(s,S,"vertex"),et=Wc(s,A,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(h,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+$+`
`+et)}else B!==""?zt("WebGLProgram: Program Info Log:",B):(G===""||Z==="")&&(tt=!1);tt&&(C.diagnostics={runnable:z,programLog:B,vertexShader:{log:G,prefix:x},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(S),s.deleteShader(A),_=new Wa(s,h),E=pg(s,h)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(h,sg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(h),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ag++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=S,this.fragmentShader=A,this}let Tg=0;class Ag{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Rg(t),e.set(t,n)),n}}class Rg{constructor(t){this.id=Tg++,this.code=t,this.usedTimes=0}}function Cg(i){return i===Xi||i===$a||i===Ya}function Lg(i,t,e,n,s,a){const r=new Lf,o=new Ag,l=new Set,f=[],c=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function h(_,E,F,C,T,P){const I=C.fog,B=T.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||G,Z),tt=d[_.type];let $=n.precision;_.precision!==null&&($=n.getMaxPrecision(_.precision),$!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",$,"instead."));const et=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,xt=et!==void 0?et.length:0;let Et=0;B.morphAttributes.position!==void 0&&(Et=1),B.morphAttributes.normal!==void 0&&(Et=2),B.morphAttributes.color!==void 0&&(Et=3);let Zt,Q,vt,Tt;if(tt){const gt=qn[tt];Zt=gt.vertexShader,Q=gt.fragmentShader}else{Zt=_.vertexShader,Q=_.fragmentShader;const gt=o.getVertexShaderStage(_),Xt=o.getFragmentShaderStage(_);o.update(_,gt,Xt),vt=gt.id,Tt=Xt.id}const It=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Gt=T.isInstancedMesh===!0,Re=T.isBatchedMesh===!0,Nt=!!_.map,re=!!_.matcap,xe=!!z,Qt=xe&&z.isPMREMTexture===!0,He=!!_.aoMap,ye=!!_.lightMap,_n=!!_.bumpMap&&_.wireframe===!1,_e=!!_.normalMap,Cn=!!_.displacementMap,Ge=!!_.emissiveMap,dn=!!_.metalnessMap,vn=!!_.roughnessMap,Mn=_.anisotropy>0,U=_.clearcoat>0,bn=_.diffuseRoughness>0,ve=_.dispersion>0,Me=_.retroreflectivity>0,ft=_.iridescence>0,Ne=_.sheen>0,Ut=_.transmission>0,kt=Mn&&!!_.anisotropyMap,R=U&&!!_.clearcoatMap,M=U&&!!_.clearcoatNormalMap,k=U&&!!_.clearcoatRoughnessMap,it=bn&&!!_.diffuseRoughnessMap,j=ft&&!!_.iridescenceMap,lt=ft&&!!_.iridescenceThicknessMap,dt=Ne&&!!_.sheenColorMap,K=Ne&&!!_.sheenRoughnessMap,J=!!_.specularMap,ct=!!_.specularColorMap,wt=!!_.specularIntensityMap,D=Ut&&!!_.transmissionMap,Y=Ut&&!!_.thicknessMap,st=!!_.gradientMap,rt=!!_.alphaMap,pt=_.alphaTest>0,mt=!!_.alphaHash,Ft=!!_.extensions;let at=ui;_.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(at=i.toneMapping);const Wt=Qt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Pt={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:Zt,fragmentShader:Q,defines:_.defines,customVertexShaderID:vt,customFragmentShaderID:Tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:$,batching:Re,batchingColor:Re&&T._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&T.instanceColor!==null,instancingMorph:Gt&&T.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Nt,matcap:re,envMap:xe,envMapMode:xe&&z.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Wt.length-1:null,envMapSize:Qt?Wt[0].width:null,aoMap:He,lightMap:ye,bumpMap:_n,normalMap:_e,displacementMap:Cn,emissiveMap:Ge,normalMapObjectSpace:_e&&_.normalMapType===ru,normalMapTangentSpace:_e&&_.normalMapType===Jo,packedNormalMap:_e&&_.normalMapType===Jo&&Cg(_.normalMap.format),metalnessMap:dn,roughnessMap:vn,anisotropy:Mn,anisotropyMap:kt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:bn,diffuseRoughnessMap:it,dispersion:ve,retroreflection:Me,iridescence:ft,iridescenceMap:j,iridescenceThicknessMap:lt,sheen:Ne,sheenColorMap:dt,sheenRoughnessMap:K,specularMap:J,specularColorMap:ct,specularIntensityMap:wt,transmission:Ut,transmissionMap:D,thicknessMap:Y,gradientMap:st,opaque:_.transparent===!1&&_.blending===Hs&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:pt,alphaHash:mt,combine:_.combine,mapUv:Nt&&p(_.map.channel),aoMapUv:He&&p(_.aoMap.channel),lightMapUv:ye&&p(_.lightMap.channel),bumpMapUv:_n&&p(_.bumpMap.channel),normalMapUv:_e&&p(_.normalMap.channel),displacementMapUv:Cn&&p(_.displacementMap.channel),emissiveMapUv:Ge&&p(_.emissiveMap.channel),metalnessMapUv:dn&&p(_.metalnessMap.channel),roughnessMapUv:vn&&p(_.roughnessMap.channel),anisotropyMapUv:kt&&p(_.anisotropyMap.channel),clearcoatMapUv:R&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(_.sheenRoughnessMap.channel),specularMapUv:J&&p(_.specularMap.channel),specularColorMapUv:ct&&p(_.specularColorMap.channel),specularIntensityMapUv:wt&&p(_.specularIntensityMap.channel),transmissionMapUv:D&&p(_.transmissionMap.channel),thicknessMapUv:Y&&p(_.thicknessMap.channel),alphaMapUv:rt&&p(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_e||Mn),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!B.attributes.uv&&(Nt||rt),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&_e===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Et,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(gt=>gt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Nt&&_.map.isVideoTexture===!0&&te.getTransfer(_.map.colorSpace)===oe,decodeVideoTextureEmissive:Ge&&_.emissiveMap.isVideoTexture===!0&&te.getTransfer(_.emissiveMap.colorSpace)===oe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mn,flipSided:_.side===nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ft&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&_.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function x(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const F in _.defines)E.push(F),E.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(m(E,_),g(E,_)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function v(_){const E=d[_.type];let F;if(E){const C=qn[E];F=Ku.clone(C.uniforms)}else F=_.uniforms;return F}function w(_,E){let F=c.get(E);return F!==void 0?++F.usedTimes:(F=new wg(i,E,_,s),f.push(F),c.set(E,F)),F}function S(_){if(--_.usedTimes===0){const E=f.indexOf(_);f[E]=f[f.length-1],f.pop(),c.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function y(){o.dispose()}return{getParameters:h,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:f,dispose:y}}function Pg(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Dg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Kc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zc(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,h,x,m,g){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:h,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=h,v.materialVariant=r(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,p,h,x,m,g,v){v.reversedDepth===!0&&(m=-m);const w=o(d,p,h,x,m,g);h.transmission>0?n.push(w):h.transparent===!0?s.push(w):e.push(w)}function f(d,p,h,x,m,g){const v=o(d,p,h,x,m,g);h.transmission>0?n.unshift(v):h.transparent===!0?s.unshift(v):e.unshift(v)}function c(d,p){e.length>1&&e.sort(d||Dg),n.length>1&&n.sort(p||Kc),s.length>1&&s.sort(p||Kc)}function u(){for(let d=t,p=i.length;d<p;d++){const h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:f,finish:u,sort:c}}function Ig(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new Zc,i.set(n,[r])):s>=a.length?(r=new Zc,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ng(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Ct};break;case"SpotLight":e={position:new O,direction:new O,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Ug(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Fg=0;function Og(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bg(i){const t=new Ng,e=Ug(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,a=new ge,r=new ge;function o(f){let c=0,u=0,d=0,p=0,h=0,x=0,m=0,g=0,v=0,w=0,S=0,A=0,y=0,_=0,E=0,F=0;f.sort(Og);for(let T=0,P=f.length;T<P;T++){const I=f[T],B=I.color,G=I.intensity,Z=I.distance;let z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Xi?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)c+=B.r*G,u+=B.g*G,d+=B.b*G;else if(I.isSunLight){const tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const $=I.shadow,et=e.get(I);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[h]=et,n.sunShadowMap[h]=z;const xt=$.getViewportCount();for(let Et=0;Et<xt;Et++)n.sunShadowMatrix[x+Et]=$.getMatrix(Et),n.sunShadowCascade[x+Et]=$._cascadeData[Et];x+=xt,h++}n.sun[p]=tt,p++}else if(I.isDirectionalLight){const tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const $=I.shadow,et=e.get(I);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=I.shadow.matrix,A++}n.directional[m]=tt,m++}else if(I.isSpotLight){const tt=t.get(I);tt.position.setFromMatrixPosition(I.matrixWorld),tt.color.copy(B).multiplyScalar(G),tt.distance=Z,tt.coneCos=Math.cos(I.angle),tt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),tt.decay=I.decay,n.spot[v]=tt;const $=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,$.updateMatrices(I),I.castShadow&&F++),n.spotLightMatrix[v]=$.matrix,I.castShadow){const et=e.get(I);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,n.spotShadow[v]=et,n.spotShadowMap[v]=z,_++}v++}else if(I.isRectAreaLight){const tt=t.get(I);tt.color.copy(B).multiplyScalar(G),tt.halfWidth.set(I.width*.5,0,0),tt.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=tt,w++}else if(I.isPointLight){const tt=t.get(I);if(tt.color.copy(I.color).multiplyScalar(I.intensity),tt.distance=I.distance,tt.decay=I.decay,I.castShadow){const $=I.shadow,et=e.get(I);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,et.shadowCameraNear=$.camera.near,et.shadowCameraFar=$.camera.far,n.pointShadow[g]=et,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=tt,g++}else if(I.isHemisphereLight){const tt=t.get(I);tt.skyColor.copy(I.color).multiplyScalar(G),tt.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[S]=tt,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==w||C.hemiLength!==S||C.numSunShadows!==h||C.numDirectionalShadows!==A||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=g,n.hemi.length=S,n.sunShadow.length=h,n.sunShadowMap.length=h,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-F,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=F,C.sunLength=p,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=w,C.hemiLength=S,C.numSunShadows=h,C.numDirectionalShadows=A,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=E,n.version=Fg++)}function l(f,c){let u=0,d=0,p=0,h=0,x=0,m=0;const g=c.matrixWorldInverse;for(let v=0,w=f.length;v<w;v++){const S=f[v];if(S.isSunLight){const A=n.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),u++}else if(S.isDirectionalLight){const A=n.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(S.isSpotLight){const A=n.spot[h];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),h++}else if(S.isRectAreaLight){const A=n.rectArea[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),r.identity(),a.copy(S.matrixWorld),a.premultiply(g),r.extractRotation(a),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),x++}else if(S.isPointLight){const A=n.point[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){const A=n.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Jc(i){const t=new Bg(i),e=[],n=[],s=[];function a(u){c.camera=u,e.length=0,n.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function f(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:l,setupLightsView:f,pushLight:r,pushShadow:o}}function zg(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new Jc(i),t.set(s,[o])):a>=r.length?(o=new Jc(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hg=`uniform sampler2D shadow_pass;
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
}`,Gg=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Vg=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Qc=new ge,Ns=new O,so=new O;function Wg(i,t,e){let n=new qs;const s=new Kt,a=new Kt,r=new pe,o=new th,l=new eh,f={},c=e.maxTextureSize,u={[Vi]:nn,[nn]:Vi,[mn]:mn},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:kg,fragmentShader:Hg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const h=new fn;h.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new sn(h,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oa;let g=this.type;this.render=function(y,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Od&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oa);const F=i.getRenderTarget(),C=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),P=i.state;P.setBlending(cs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const I=g!==this.type;I&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(G=>G.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,G=y.length;B<G;B++){const Z=y[B],z=Z.shadow;if(z===void 0){zt("WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const tt=z.getFrameExtents();s.multiply(tt),a.copy(z.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(a.x=Math.floor(c/tt.x),s.x=a.x*tt.x,z.mapSize.x=a.x),s.y>c&&(a.y=Math.floor(c/tt.y),s.y=a.y*tt.y,z.mapSize.y=a.y));const $=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=$,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Fs){if(Z.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Kn(s.x,s.y,{format:Xi,type:Qn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),z.map.texture.name=Z.name+".shadowMap",z.map.depthTexture=new gs(s.x,s.y,zn),z.map.depthTexture.name=Z.name+".shadowMapDepth",z.map.depthTexture.format=gi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=we,z.map.depthTexture.magFilter=we}else Z.isPointLight?(z.map=new Tl(s.x),z.map.depthTexture=new Bf(s.x,Jn)):(z.map=new Kn(s.x,s.y),z.map.depthTexture=new gs(s.x,s.y,Jn)),z.map.depthTexture.name=Z.name+".shadowMap",z.map.depthTexture.format=gi,this.type===Oa?(z.map.depthTexture.compareFunction=$?Tf:wf,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=we,z.map.depthTexture.magFilter=we);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const et=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Z.isPointLight!==!0&&z.updateMatrices(Z,E);const xt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let Et=0;Et<et;Et++){const Zt=z.getCamera(Et);if(Z.isPointLight){const Q=z.camera,vt=z.matrix,Tt=Z.distance||Q.far;Tt!==Q.far&&(Q.far=Tt,Q.updateProjectionMatrix()),Ns.setFromMatrixPosition(Z.matrixWorld),Q.position.copy(Ns),so.copy(Q.position),so.add(Gg[Et]),Q.up.copy(Vg[Et]),Q.lookAt(so),Q.updateMatrixWorld(),vt.makeTranslation(-Ns.x,-Ns.y,-Ns.z),Qc.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Qc,Q.coordinateSystem,Q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Et),i.clear();else{Et===0&&(i.setRenderTarget(z.map),i.clear());const Q=z.getViewport(Et);r.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),P.viewport(r)}n=z.getFrustum(Et),S(_,E,Zt,Z,xt,this.type)}z.isPointLightShadow!==!0&&this.type===Fs&&v(z,E),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(F,C,T)};function v(y,_){const E=t.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new Kn(s.x,s.y,{format:Xi,type:Qn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,E,d,x,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,E,p,x,null)}function w(y,_,E,F){let C=null;const T=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(T!==void 0)C=T;else if(C=E.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const P=C.uuid,I=_.uuid;let B=f[P];B===void 0&&(B={},f[P]=B);let G=B[I];G===void 0&&(G=C.clone(),B[I]=G,_.addEventListener("dispose",A)),C=G}if(C.visible=_.visible,C.wireframe=_.wireframe,F===Fs?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:u[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const P=i.properties.get(C);P.light=E}return C}function S(y,_,E,F,C,T){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&T===Fs)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const B=t.update(y),G=y.material;if(Array.isArray(G)){const Z=B.groups;for(let z=0,tt=Z.length;z<tt;z++){const $=Z[z],et=G[$.materialIndex];if(et&&et.visible){const xt=w(y,et,F,T);y.onBeforeShadow(i,y,_,E,B,xt,$),i.renderBufferDirect(E,null,B,xt,y,$),y.onAfterShadow(i,y,_,E,B,xt,$)}}}else if(G.visible){const Z=w(y,G,F,T);y.onBeforeShadow(i,y,_,E,B,Z,null),i.renderBufferDirect(E,null,B,Z,y,null),y.onAfterShadow(i,y,_,E,B,Z,null)}}const I=y.children;for(let B=0,G=I.length;B<G;B++)S(I[B],_,E,F,C,T)}function A(y){y.target.removeEventListener("dispose",A);for(const E in f){const F=f[E],C=y.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function Xg(i,t){function e(){let D=!1;const Y=new pe;let st=null;const rt=new pe(0,0,0,0);return{setMask:function(pt){st!==pt&&!D&&(i.colorMask(pt,pt,pt,pt),st=pt)},setLocked:function(pt){D=pt},setClear:function(pt,mt,Ft,at,Wt){Wt===!0&&(pt*=at,mt*=at,Ft*=at),Y.set(pt,mt,Ft,at),rt.equals(Y)===!1&&(i.clearColor(pt,mt,Ft,at),rt.copy(Y))},reset:function(){D=!1,st=null,rt.set(-1,0,0,0)}}}function n(){let D=!1,Y=!1,st=null,rt=null,pt=null;return{setReversed:function(mt){if(Y!==mt){const Ft=t.get("EXT_clip_control");mt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),Y=mt;const at=pt;pt=null,this.setClear(at)}},getReversed:function(){return Y},setTest:function(mt){mt?Mt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(mt){st!==mt&&!D&&(i.depthMask(mt),st=mt)},setFunc:function(mt){if(Y&&(mt=xu[mt]),rt!==mt){switch(mt){case uo:i.depthFunc(i.NEVER);break;case ho:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=mt}},setLocked:function(mt){D=mt},setClear:function(mt){pt!==mt&&(pt=mt,Y&&(mt=1-mt),i.clearDepth(mt))},reset:function(){D=!1,st=null,rt=null,pt=null,Y=!1}}}function s(){let D=!1,Y=null,st=null,rt=null,pt=null,mt=null,Ft=null,at=null,Wt=null;return{setTest:function(Pt){D||(Pt?Mt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(Pt){Y!==Pt&&!D&&(i.stencilMask(Pt),Y=Pt)},setFunc:function(Pt,gt,Xt){(st!==Pt||rt!==gt||pt!==Xt)&&(i.stencilFunc(Pt,gt,Xt),st=Pt,rt=gt,pt=Xt)},setOp:function(Pt,gt,Xt){(mt!==Pt||Ft!==gt||at!==Xt)&&(i.stencilOp(Pt,gt,Xt),mt=Pt,Ft=gt,at=Xt)},setLocked:function(Pt){D=Pt},setClear:function(Pt){Wt!==Pt&&(i.clearStencil(Pt),Wt=Pt)},reset:function(){D=!1,Y=null,st=null,rt=null,pt=null,mt=null,Ft=null,at=null,Wt=null}}}const a=new e,r=new n,o=new s;let l={};const f=new WeakMap;let c={},u={},d={},p=new WeakMap,h=[],x=null,m=!1,g=null,v=null,w=null,S=null,A=null,y=null,_=null,E=new Ct(0,0,0),F=0,C=!1,T=null,P=null,I=null,B=null,G=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,tt=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec($)[1]),z=tt>=1):$.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),z=tt>=2);let et=null,xt={};const Et=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),Q=new pe().fromArray(Et),vt=new pe().fromArray(Zt);function Tt(D,Y,st,rt){const pt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(D,mt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<st;Ft++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(Y+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return mt}const It={};It[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),r.setFunc(Vs),_e(!1),Cn(Jl),Mt(i.CULL_FACE),ye(cs);function Mt(D){c[D]!==!0&&(i.enable(D),c[D]=!0)}function Gt(D){c[D]!==!1&&(i.disable(D),c[D]=!1)}function Re(D,Y){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Y&&d[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),d[i.DRAW_FRAMEBUFFER]=Y,d[i.READ_FRAMEBUFFER]=Y,!0):d[D]===Y?!1:(i.bindFramebuffer(D,Y),d[D]=Y,!0)}function Nt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function re(D,Y){let st=h,rt=!1;if(D){st=p.get(Y),st===void 0&&(st=[],p.set(Y,st));const pt=D.textures;if(st.length!==pt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ft=pt.length;mt<Ft;mt++)st[mt]=i.COLOR_ATTACHMENT0+mt;st.length=pt.length,rt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,rt=!0);rt&&i.drawBuffers(st)}function xe(D){return x!==D?(i.useProgram(D),x=D,!0):!1}const Qt={[ls]:i.FUNC_ADD,[zd]:i.FUNC_SUBTRACT,[kd]:i.FUNC_REVERSE_SUBTRACT};Qt[Hd]=i.MIN,Qt[Gd]=i.MAX;const He={[Vd]:i.ZERO,[Wd]:i.ONE,[Xd]:i.SRC_COLOR,[cf]:i.SRC_ALPHA,[Jd]:i.SRC_ALPHA_SATURATE,[Kd]:i.DST_COLOR,[$d]:i.DST_ALPHA,[qd]:i.ONE_MINUS_SRC_COLOR,[ff]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[Yd]:i.ONE_MINUS_DST_ALPHA,[Qd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[tu]:i.CONSTANT_ALPHA,[eu]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(D,Y,st,rt,pt,mt,Ft,at,Wt,Pt){if(D===cs){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(Mt(i.BLEND),m=!0),D!==Bd){if(D!==g||Pt!==C){if((v!==ls||A!==ls)&&(i.blendEquation(i.FUNC_ADD),v=ls,A=ls),Pt)switch(D){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",D);break}else switch(D){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ql:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",D);break}w=null,S=null,y=null,_=null,E.set(0,0,0),F=0,g=D,C=Pt}return}pt=pt||Y,mt=mt||st,Ft=Ft||rt,(Y!==v||pt!==A)&&(i.blendEquationSeparate(Qt[Y],Qt[pt]),v=Y,A=pt),(st!==w||rt!==S||mt!==y||Ft!==_)&&(i.blendFuncSeparate(He[st],He[rt],He[mt],He[Ft]),w=st,S=rt,y=mt,_=Ft),(at.equals(E)===!1||Wt!==F)&&(i.blendColor(at.r,at.g,at.b,Wt),E.copy(at),F=Wt),g=D,C=!1}function _n(D,Y){D.side===mn?Gt(i.CULL_FACE):Mt(i.CULL_FACE);let st=D.side===nn;Y&&(st=!st),_e(st),D.blending===Hs&&D.transparent===!1?ye(cs):ye(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);const rt=D.stencilWrite;o.setTest(rt),rt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),dn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(D){T!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),T=D)}function Cn(D){D!==Ud?(Mt(i.CULL_FACE),D!==P&&(D===Jl?i.cullFace(i.BACK):D===Fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),P=D}function Ge(D){D!==I&&(z&&i.lineWidth(D),I=D)}function dn(D,Y,st){D?(Mt(i.POLYGON_OFFSET_FILL),(B!==Y||G!==st)&&(B=Y,G=st,r.getReversed()&&(Y=-Y,st=-st),i.polygonOffset(Y,st))):Gt(i.POLYGON_OFFSET_FILL)}function vn(D){D?Mt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function Mn(D){D===void 0&&(D=i.TEXTURE0+Z-1),et!==D&&(i.activeTexture(D),et=D)}function U(D,Y,st){st===void 0&&(et===null?st=i.TEXTURE0+Z-1:st=et);let rt=xt[st];rt===void 0&&(rt={type:void 0,texture:void 0},xt[st]=rt),(rt.type!==D||rt.texture!==Y)&&(et!==st&&(i.activeTexture(st),et=st),i.bindTexture(D,Y||It[D]),rt.type=D,rt.texture=Y)}function bn(){const D=xt[et];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(D){ae("WebGLState:",D)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(D){ae("WebGLState:",D)}}function ft(){try{i.texSubImage2D(...arguments)}catch(D){ae("WebGLState:",D)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(D){ae("WebGLState:",D)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ae("WebGLState:",D)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ae("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){ae("WebGLState:",D)}}function M(){try{i.texStorage3D(...arguments)}catch(D){ae("WebGLState:",D)}}function k(){try{i.texImage2D(...arguments)}catch(D){ae("WebGLState:",D)}}function it(){try{i.texImage3D(...arguments)}catch(D){ae("WebGLState:",D)}}function j(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function lt(D,Y){u[D]!==Y&&(i.pixelStorei(D,Y),u[D]=Y)}function dt(D){Q.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Q.copy(D))}function K(D){vt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),vt.copy(D))}function J(D,Y){let st=f.get(Y);st===void 0&&(st=new WeakMap,f.set(Y,st));let rt=st.get(D);rt===void 0&&(rt=i.getUniformBlockIndex(Y,D.name),i.uniformBlockBinding(Y,rt,rt),st.set(D,rt))}function ct(D,Y,st){const pt=f.get(Y).get(D);l[pt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,st),l[pt]=st)}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},et=null,xt={},d={},l={},p=new WeakMap,h=[],x=null,m=!1,g=null,v=null,w=null,S=null,A=null,y=null,_=null,E=new Ct(0,0,0),F=0,C=!1,T=null,P=null,I=null,B=null,G=null,Q.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Mt,disable:Gt,bindFramebuffer:Re,getBoundFramebuffer:Nt,drawBuffers:re,useProgram:xe,setBlending:ye,setMaterial:_n,setFlipSided:_e,setCullFace:Cn,setLineWidth:Ge,setPolygonOffset:dn,setScissorTest:vn,activeTexture:Mn,bindTexture:U,unbindTexture:bn,compressedTexImage2D:ve,compressedTexImage3D:Me,texImage2D:k,texImage3D:it,pixelStorei:lt,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ct,texStorage2D:R,texStorage3D:M,texSubImage2D:ft,texSubImage3D:Ne,compressedTexSubImage2D:Ut,compressedTexSubImage3D:kt,scissor:dt,viewport:K,reset:wt}}function qg(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Kt,c=new WeakMap,u=new Set;let d;const p=new WeakMap,h=new Set,x=new FinalizationRegistry(R=>h.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):Ja("canvas")}function v(R,M,k){let it=1;const j=kt(R);if((j.width>k||j.height>k)&&(it=k/Math.max(j.width,j.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const lt=Math.floor(it*j.width),dt=Math.floor(it*j.height);d===void 0&&(d=g(lt,dt));const K=M?g(lt,dt):d;return K.width=lt,K.height=dt,K.getContext("2d").drawImage(R,0,0,lt,dt),zt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+lt+"x"+dt+")."),K}else return"data"in R&&zt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function w(R){return R.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,M,k,it,j,lt=!1){if(R!==null){if(i[R]!==void 0)return i[R];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let dt;it&&(dt=t.get("EXT_texture_norm16"),dt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8),k===i.UNSIGNED_SHORT&&dt&&(K=dt.R16_EXT),k===i.SHORT&&dt&&(K=dt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),M===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8),k===i.UNSIGNED_SHORT&&dt&&(K=dt.RG16_EXT),k===i.SHORT&&dt&&(K=dt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&dt&&(K=dt.RGB16_EXT),k===i.SHORT&&dt&&(K=dt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){const J=lt?Za:te.getTransfer(j);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=J===oe?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&dt&&(K=dt.RGBA16_EXT),k===i.SHORT&&dt&&(K=dt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(R,M){let k;return R?M===null||M===Jn||M===ps?k=i.DEPTH24_STENCIL8:M===zn?k=i.DEPTH32F_STENCIL8:M===Ws&&(k=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Jn||M===ps?k=i.DEPTH_COMPONENT24:M===zn?k=i.DEPTH_COMPONENT32F:M===Ws&&(k=i.DEPTH_COMPONENT16),k}function E(R,M){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==we&&R.minFilter!==cn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function F(R){const M=new WeakRef(R);n.get(R).__ref=M,h.add(M),x.register(R,M,M)}function C(R){const M=n.get(R).__ref;M!==void 0&&(h.delete(M),x.unregister(M))}function T(R){I(R.target)}function P(R){B(R.target)}function I(R){R.removeEventListener("dispose",T),C(R),Z(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&u.delete(R)}function B(R){R.removeEventListener("dispose",P),C(R),tt(R)}function G(){for(const R of h){const M=R.deref();M!==void 0&&(M.isRenderTarget===!0?B(M):I(M))}h.clear(),u.clear()}function Z(R){const M=n.get(R);if(M.__webglInit===void 0)return;const k=R.source,it=p.get(k);if(it){const j=it[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(R),Object.keys(it).length===0&&p.delete(k)}n.remove(R)}function z(R){const M=n.get(R);i.deleteTexture(M.__webglTexture);const k=R.source,it=p.get(k);delete it[M.__cacheKey],r.memory.textures--}function tt(R){const M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();const k=R.depthTexture;if(k&&k.renderTarget===R&&I(k),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let lt=0;lt<M.__webglFramebuffer[j].length;lt++)i.deleteFramebuffer(M.__webglFramebuffer[j][lt]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const it=R.textures;for(let j=0,lt=it.length;j<lt;j++){const dt=n.get(it[j]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),r.memory.textures--),n.remove(it[j])}n.remove(R)}let $=0;function et(){$=0}function xt(){return $}function Et(R){$=R}function Zt(){const R=$;return R>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,R}function Q(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function vt(R,M){const k=n.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){const it=R.image;if(it===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(k,R,M);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function Tt(R,M){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ye(k,R,M);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function It(R,M){const k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ye(k,R,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function Mt(R,M){const k=n.get(R);if(R.version>0&&k.__version!==R.version){_n(k,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}const Gt={[vo]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Mo]:i.MIRRORED_REPEAT},Re={[we]:i.NEAREST,[Cr]:i.NEAREST_MIPMAP_NEAREST,[tc]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[su]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},Nt={[lu]:i.NEVER,[Af]:i.ALWAYS,[cu]:i.LESS,[wf]:i.LEQUAL,[fu]:i.EQUAL,[Tf]:i.GEQUAL,[du]:i.GREATER,[uu]:i.NOTEQUAL};function re(R,M){let k=M.magFilter,it=M.minFilter;if(M.type===zn&&M.format!==gi&&M.format!==li&&t.has("OES_texture_float_linear")===!1&&((k!==we||it!==we&&it!==Cr)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=we,it=it!==we&&it!==cn&&M.mipmaps.length>0?Cr:we),i.texParameteri(R,i.TEXTURE_WRAP_S,Gt[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Gt[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Gt[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Re[k]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Re[it]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Nt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===we||M.minFilter!==tc&&M.minFilter!==hs||M.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function xe(R,M){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",T),F(M));const it=M.source;let j=p.get(it);j===void 0&&(j={},p.set(it,j));const lt=Q(M);if(lt!==R.__cacheKey){j[lt]===void 0&&(j[lt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,k=!0),j[lt].usedTimes++;const dt=j[R.__cacheKey];dt!==void 0&&(j[R.__cacheKey].usedTimes--,dt.usedTimes===0&&z(M)),R.__cacheKey=lt,R.__webglTexture=j[lt].texture}return k}function Qt(R,M,k){return Math.floor(Math.floor(R/k)/M)}function He(R,M,k,it){const lt=R.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,it,M.data);else{lt.sort((wt,D)=>wt.start-D.start);let dt=0;for(let wt=1;wt<lt.length;wt++){const D=lt[dt],Y=lt[wt],st=D.start+D.count,rt=Qt(Y.start,M.width,4),pt=Qt(D.start,M.width,4);Y.start<=st+1&&rt===pt&&Qt(Y.start+Y.count-1,M.width,4)===rt?D.count=Math.max(D.count,Y.start+Y.count-D.start):(++dt,lt[dt]=Y)}lt.length=dt+1;const K=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let wt=0,D=lt.length;wt<D;wt++){const Y=lt[wt],st=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),pt=st%M.width,mt=Math.floor(st/M.width),Ft=rt,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,pt,mt,Ft,at,k,it,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function ye(R,M,k){let it=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=i.TEXTURE_3D);const j=xe(R,M),lt=M.source;e.bindTexture(it,R.__webglTexture,i.TEXTURE0+k);const dt=n.get(lt);if(lt.version!==dt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const at=te.getPrimaries(te.workingColorSpace),Wt=M.colorSpace===Ei?null:te.getPrimaries(M.colorSpace),Pt=M.colorSpace===Ei||at===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let J=v(M.image,!1,s.maxTextureSize);J=Ut(M,J);const ct=a.convert(M.format,M.colorSpace),wt=a.convert(M.type);let D=y(M.internalFormat,ct,wt,M.normalized,M.colorSpace,M.isVideoTexture);re(it,M);let Y;const st=M.mipmaps,rt=M.isVideoTexture!==!0,pt=dt.__version===void 0||j===!0,mt=lt.dataReady,Ft=E(M,J);if(M.isDepthTexture)D=_(M.format===li,M.type),pt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,D,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,ct,wt,null));else if(M.isDataTexture)if(st.length>0){rt&&pt&&e.texStorage2D(i.TEXTURE_2D,Ft,D,st[0].width,st[0].height);for(let at=0,Wt=st.length;at<Wt;at++)Y=st[at],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Y.width,Y.height,ct,wt,Y.data):e.texImage2D(i.TEXTURE_2D,at,D,Y.width,Y.height,0,ct,wt,Y.data);M.generateMipmaps=!1}else rt?(pt&&e.texStorage2D(i.TEXTURE_2D,Ft,D,J.width,J.height),mt&&He(M,J,ct,wt)):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,ct,wt,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,D,st[0].width,st[0].height,J.depth);for(let at=0,Wt=st.length;at<Wt;at++)if(Y=st[at],M.format!==$n)if(ct!==null)if(rt){if(mt)if(M.layerUpdates.size>0){const Pt=Pc(Y.width,Y.height,M.format,M.type);for(const gt of M.layerUpdates){const Xt=Y.data.subarray(gt*Pt/Y.data.BYTES_PER_ELEMENT,(gt+1)*Pt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,gt,Y.width,Y.height,1,ct,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,J.depth,ct,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,D,Y.width,Y.height,J.depth,0,Y.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,J.depth,ct,wt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,D,Y.width,Y.height,J.depth,0,ct,wt,Y.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{rt&&pt&&e.texStorage2D(i.TEXTURE_2D,Ft,D,st[0].width,st[0].height);for(let at=0,Wt=st.length;at<Wt;at++)Y=st[at],M.format!==$n?ct!==null?rt?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,Y.width,Y.height,ct,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,at,D,Y.width,Y.height,0,Y.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Y.width,Y.height,ct,wt,Y.data):e.texImage2D(i.TEXTURE_2D,at,D,Y.width,Y.height,0,ct,wt,Y.data)}else if(M.isDataArrayTexture)if(rt){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,D,J.width,J.height,J.depth),mt)if(M.layerUpdates.size>0){const at=Pc(J.width,J.height,M.format,M.type);for(const Wt of M.layerUpdates){const Pt=J.data.subarray(Wt*at/J.data.BYTES_PER_ELEMENT,(Wt+1)*at/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,J.width,J.height,1,ct,wt,Pt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,wt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,ct,wt,J.data);else if(M.isData3DTexture)rt?(pt&&e.texStorage3D(i.TEXTURE_3D,Ft,D,J.width,J.height,J.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,wt,J.data)):e.texImage3D(i.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,ct,wt,J.data);else if(M.isFramebufferTexture){if(pt)if(rt)e.texStorage2D(i.TEXTURE_2D,Ft,D,J.width,J.height);else{let at=J.width,Wt=J.height;for(let Pt=0;Pt<Ft;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,D,at,Wt,0,ct,wt,null),at>>=1,Wt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==at){at.appendChild(J),u.add(M),at.onpaint=Xt=>{const Ce=Xt.changedElements;for(const Ln of u)Ce.includes(Ln.image)&&(Ln.needsUpdate=!0)},at.requestPaint();return}let Wt;try{Wt=at.getElementImageDefaultSize(J)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;at.requestPaint();return}const Pt=Math.ceil(Wt.width),gt=Math.ceil(Wt.height);if(Pt===0||gt===0)return;(pt||R.__width!==Pt||R.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Pt,R.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Pt,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(rt&&pt){const at=kt(st[0]);e.texStorage2D(i.TEXTURE_2D,Ft,D,at.width,at.height)}for(let at=0,Wt=st.length;at<Wt;at++)Y=st[at],rt?mt&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,ct,wt,Y):e.texImage2D(i.TEXTURE_2D,at,D,ct,wt,Y);M.generateMipmaps=!1}else if(rt){if(pt){const at=kt(J);e.texStorage2D(i.TEXTURE_2D,Ft,D,at.width,at.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,wt,J)}else e.texImage2D(i.TEXTURE_2D,0,D,ct,wt,J);w(M)&&M.mipmapsAutoUpdate===!0&&S(it),dt.__version=lt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function _n(R,M,k){if(M.image.length!==6)return;const it=xe(R,M),j=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);const lt=n.get(j);if(j.version!==lt.__version||it===!0){e.activeTexture(i.TEXTURE0+k);const dt=te.getPrimaries(te.workingColorSpace),K=M.colorSpace===Ei?null:te.getPrimaries(M.colorSpace),J=M.colorSpace===Ei||dt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ct=M.isCompressedTexture||M.image[0].isCompressedTexture,wt=M.image[0]&&M.image[0].isDataTexture,D=[];for(let gt=0;gt<6;gt++)!ct&&!wt?D[gt]=v(M.image[gt],!0,s.maxCubemapSize):D[gt]=wt?M.image[gt].image:M.image[gt],D[gt]=Ut(M,D[gt]);const Y=D[0],st=a.convert(M.format,M.colorSpace),rt=a.convert(M.type);let pt=y(M.internalFormat,st,rt,M.normalized,M.colorSpace);const mt=M.isVideoTexture!==!0,Ft=lt.__version===void 0||it===!0,at=j.dataReady;let Wt=E(M,Y);re(i.TEXTURE_CUBE_MAP,M);let Pt;if(M.isDepthTexture){if(pt=_(M.format===li,M.type),Ft)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,Y.width,Y.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,Y.width,Y.height,0,st,rt,null)}else if(ct){mt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,pt,Y.width,Y.height);for(let gt=0;gt<6;gt++){Pt=D[gt].mipmaps;for(let Xt=0;Xt<Pt.length;Xt++){const Ce=Pt[Xt];M.format!==$n?st!==null?mt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,Ce.width,Ce.height,st,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,pt,Ce.width,Ce.height,0,Ce.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,Ce.width,Ce.height,st,rt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,pt,Ce.width,Ce.height,0,st,rt,Ce.data)}}}else{if(Pt=M.mipmaps,mt&&Ft){Pt.length>0&&Wt++;const gt=kt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,pt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(wt){mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,D[gt].width,D[gt].height,st,rt,D[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,D[gt].width,D[gt].height,0,st,rt,D[gt].data);for(let Xt=0;Xt<Pt.length;Xt++){const Ln=Pt[Xt].image[gt].image;mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,Ln.width,Ln.height,st,rt,Ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,pt,Ln.width,Ln.height,0,st,rt,Ln.data)}}else{mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,st,rt,D[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,st,rt,D[gt]);for(let Xt=0;Xt<Pt.length;Xt++){const Ce=Pt[Xt];mt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,st,rt,Ce.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,pt,st,rt,Ce.image[gt])}}}w(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),lt.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function _e(R,M,k,it,j,lt){const dt=a.convert(k.format,k.colorSpace),K=a.convert(k.type),J=y(k.internalFormat,dt,K,k.normalized,k.colorSpace),ct=n.get(M),wt=n.get(k);if(wt.__renderTarget=M,!ct.__hasExternalTextures){const D=Math.max(1,M.width>>lt),Y=Math.max(1,M.height>>lt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,lt,J,D,Y,M.depth,0,dt,K,null):e.texImage2D(j,lt,J,D,Y,0,dt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ft(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,j,wt.__webglTexture,0,Me(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,j,wt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Cn(R,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){const it=M.depthTexture,j=it&&it.isDepthTexture?it.type:null,lt=_(M.stencilBuffer,j),dt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(M),lt,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(M),lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,lt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,R)}else{const it=M.textures;for(let j=0;j<it.length;j++){const lt=it[j],dt=a.convert(lt.format,lt.colorSpace),K=a.convert(lt.type),J=y(lt.internalFormat,dt,K,lt.normalized,lt.colorSpace);ft(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(M),J,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(M),J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(R,M,k){const it=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(M.depthTexture);j.__renderTarget=M;const lt=it?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||lt.width!==M.width||lt.height!==M.height)&&(lt.width=M.width,lt.height=M.height,M.depthTexture.needsUpdate=!0),it?Mt(M.depthTexture,0):vt(M.depthTexture,0);const dt=j.__webglTexture,K=Me(M),J=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ct=M.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===gi)ft(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,dt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,dt,0);else if(M.depthTexture.format===li)ft(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,J,dt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ct,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(R){const M=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const it=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){const j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=it}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let it=0;it<6;it++)Ge(M.__webglFramebuffer[it],R,it);else R.texture.mipmaps.length>0?Ge(M.__webglFramebuffer[0],R,0):Ge(M.__webglFramebuffer,R,0);else if(k){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=i.createRenderbuffer(),Cn(M.__webglDepthbuffer[it],R,!1);else{const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=M.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,lt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Cn(M.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(R,M,k){const it=n.get(R);M!==void 0&&_e(it.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&dn(R)}function Mn(R){const M=R.texture,k=n.get(R),it=n.get(M);R.addEventListener("dispose",P),F(R);const j=R.textures,lt=R.isWebGLCubeRenderTarget===!0,dt=j.length>1;if(dt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=M.version,r.memory.textures++),lt){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[K][J]=i.createFramebuffer()}else k.__webglFramebuffer[K]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[K]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(dt)for(let K=0,J=j.length;K<J;K++){const ct=n.get(j[K]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&ft(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){const J=j[K];k.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[K]);const ct=a.convert(J.format,J.colorSpace),wt=a.convert(J.type),D=y(J.internalFormat,ct,wt,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),Y=Me(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,k.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Cn(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),re(i.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)_e(k.__webglFramebuffer[K][J],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else _e(k.__webglFramebuffer[K],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let K=0,J=j.length;K<J;K++){const ct=j[K],wt=n.get(ct);let D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,wt.__webglTexture),re(D,ct),_e(k.__webglFramebuffer,R,ct,i.COLOR_ATTACHMENT0+K,D,0),w(ct)&&S(D)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),re(K,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)_e(k.__webglFramebuffer[J],R,M,i.COLOR_ATTACHMENT0,K,J);else _e(k.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,K,0);w(M)?S(K):M.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&dn(R)}function U(R){const M=R.textures;for(let k=0,it=M.length;k<it;k++){const j=M[k];if(w(j)&&j.mipmapsAutoUpdate===!0){const lt=A(R),dt=n.get(j).__webglTexture;e.bindTexture(lt,dt),S(lt),e.unbindTexture()}}}const bn=[];function ve(R){if(R.samples>0){if(ft(R)===!1){const M=R.textures,k=R.width,it=R.height;let j=i.COLOR_BUFFER_BIT;const lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(R),K=M.length>1;if(K)for(let ct=0;ct<M.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ct=0;ct<M.length;ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);const wt=n.get(M[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,k,it,0,0,k,it,j,i.NEAREST),l===!0&&(bn.length=0,bn.push(i.COLOR_ATTACHMENT0+ct),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&bn.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ct=0;ct<M.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);const wt=n.get(M[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Me(R){return Math.min(s.maxSamples,R.samples)}function ft(R){const M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ne(R){const M=r.render.frame;c.get(R)!==M&&(c.set(R,M),R.update())}function Ut(R,M){const k=R.colorSpace,it=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Ka&&k!==Ei&&(te.getTransfer(k)===oe?(it!==$n||j!==gn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",k)),M}function kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(f.width=R.naturalWidth||R.width,f.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(f.width=R.displayWidth,f.height=R.displayHeight):(f.width=R.width,f.height=R.height),f}this.allocateTextureUnit=Zt,this.resetTextureUnits=et,this.getTextureUnits=xt,this.setTextureUnits=Et,this.setTexture2D=vt,this.setTexture2DArray=Tt,this.setTexture3D=It,this.setTextureCube=Mt,this.rebindTextures=vn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ft,this.dispose=G}function $g(i,t){function e(n,s=Ei){let a;const r=te.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_f)return i.BYTE;if(n===vf)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Sf)return i.ALPHA;if(n===yf)return i.RGB;if(n===$n)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===Ef)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===ka||n===Ha||n===Ga||n===Va)if(r===oe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ka)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ka)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===So||n===yo||n===Eo)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===bo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===So)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===To||n===Ao||n===Ro||n===Co||n===$a||n===Lo)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===wo||n===To)return r===oe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ao)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ro)return a.COMPRESSED_R11_EAC;if(n===Co)return a.COMPRESSED_SIGNED_R11_EAC;if(n===$a)return a.COMPRESSED_RG11_EAC;if(n===Lo)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Po||n===Do||n===Io||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Ho||n===Go||n===Vo||n===Wo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Po)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===No)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zo)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ko)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===qo||n===$o)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Xo)return r===oe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$o)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yo||n===Ko||n===Ya||n===Zo)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Yo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ya)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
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

}`;class Zg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new zf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Zn({vertexShader:Yg,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jg extends qi{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,f=null,c=null,u=null,d=null,p=null,h=null;const x=typeof XRWebGLBinding<"u",m=new Zg,g={},v=e.getContextAttributes();let w=null,S=null;const A=[],y=[],_=new Kt;let E=null,F=null;const C=new pn;C.viewport=new pe;const T=new pn;T.viewport=new pe;const P=[C,T],I=new ah;let B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let vt=A[Q];return vt===void 0&&(vt=new kr,A[Q]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(Q){let vt=A[Q];return vt===void 0&&(vt=new kr,A[Q]=vt),vt.getGripSpace()},this.getHand=function(Q){let vt=A[Q];return vt===void 0&&(vt=new kr,A[Q]=vt),vt.getHandSpace()};function Z(Q){const vt=y.indexOf(Q.inputSource);if(vt===-1)return;const Tt=A[vt];Tt!==void 0&&(Tt.update(Q.inputSource,Q.frame,f||r),Tt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",tt);for(let Q=0;Q<A.length;Q++){const vt=y[Q];vt!==null&&(y[Q]=null,A[Q].disconnect(vt))}B=null,G=null,m.reset();for(const Q in g)delete g[Q];if(t.setRenderTarget(w),p=null,d=null,u=null,s=null,S=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),F!==null){const Q=F.camera;Q.fov=F.fov,Q.zoom=F.zoom,Q.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||r},this.setReferenceSpace=function(Q){f=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",z),s.addEventListener("inputsourceschange",tt),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,It=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=v.stencil?li:gi,It=v.stencil?ps:Jn);const Gt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Kn(d.textureWidth,d.textureHeight,{format:$n,type:gn,depthTexture:new gs(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Kn(p.framebufferWidth,p.framebufferHeight,{format:$n,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),f=null,r=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(Q){for(let vt=0;vt<Q.removed.length;vt++){const Tt=Q.removed[vt],It=y.indexOf(Tt);It>=0&&(y[It]=null,A[It].disconnect(Tt))}for(let vt=0;vt<Q.added.length;vt++){const Tt=Q.added[vt];let It=y.indexOf(Tt);if(It===-1){for(let Gt=0;Gt<A.length;Gt++)if(Gt>=y.length){y.push(Tt),It=Gt;break}else if(y[Gt]===null){y[Gt]=Tt,It=Gt;break}if(It===-1)break}const Mt=A[It];Mt&&Mt.connect(Tt)}}function $(Q,vt){vt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(vt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let vt=Q.near,Tt=Q.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),I.near=T.near=C.near=vt,I.far=T.far=C.far=Tt,(B!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),B=I.near,G=I.far),I.layers.mask=Q.layers.mask|6,C.layers.mask=I.layers.mask&-5,T.layers.mask=I.layers.mask&-3;const It=Q.parent,Mt=I.cameras;$(I,It);for(let Gt=0;Gt<Mt.length;Gt++)$(Mt[Gt],It);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&Q.isPerspectiveCamera&&(F={camera:Q,fov:Q.fov,zoom:Q.zoom}),et(Q,I,It)};function et(Q,vt,Tt){Tt===null?Q.matrix.copy(vt.matrixWorld):(Q.matrix.copy(Tt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(vt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(vt.projectionMatrix),Q.projectionMatrixInverse.copy(vt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Qo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Q){return g[Q]};let xt=null;function Et(Q,vt){if(c=vt.getViewerPose(f||r),h=vt,c!==null){const Tt=c.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let It=!1;Tt.length!==I.cameras.length&&(I.cameras.length=0,It=!0);for(let Nt=0;Nt<Tt.length;Nt++){const re=Tt[Nt];let xe=null;if(p!==null)xe=p.getViewport(re);else{const He=u.getViewSubImage(d,re);xe=He.viewport,Nt===0&&(t.setRenderTargetTextures(S,He.colorTexture,He.depthStencilTexture),t.setRenderTarget(S))}let Qt=P[Nt];Qt===void 0&&(Qt=new pn,Qt.layers.enable(Nt),Qt.viewport=new pe,P[Nt]=Qt),Qt.matrix.fromArray(re.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(re.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(xe.x,xe.y,xe.width,xe.height),Nt===0&&(I.matrix.copy(Qt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),It===!0&&I.cameras.push(Qt)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Nt=u.getDepthInformation(Tt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Nt=0;Nt<Tt.length;Nt++){const re=Tt[Nt].camera;if(re){let xe=g[re];xe||(xe=new zf,g[re]=xe);const Qt=u.getCameraImage(re);xe.sourceTexture=Qt}}}}for(let Tt=0;Tt<A.length;Tt++){const It=y[Tt],Mt=A[Tt];It!==null&&Mt!==void 0&&Mt.update(It,vt,f||r)}xt&&xt(Q,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),h=null}const Zt=new Xf;Zt.setAnimationLoop(Et),this.setAnimationLoop=function(Q){xt=Q},this.dispose=function(){}}}const Qg=new ge,nd=new Ht;nd.set(-1,0,0,0,1,0,0,0,1);function jg(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,kf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,w,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),u(m,g)):g.isMeshPhongMaterial?(a(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,S)):g.isMeshMatcapMaterial?(a(m,g),h(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),x(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,w):g.isSpriteMaterial?f(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const v=t.get(g),w=v.envMap,S=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function h(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tx(i,t,e,n){let s={},a={};function r(v,w){const S=w.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,w){let S=s[v.id];S===void 0&&(h(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",m));const A=w.program;n.updateUBOMapping(v,A);const y=t.render.frame;a[v.id]!==y&&(f(v),a[v.id]=y)}function l(v){const w=i.createBuffer(),S=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function f(v){const w=s[v.id],S=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,_=S.length;y<_;y++){const E=S[y];if(Array.isArray(E))for(let F=0,C=E.length;F<C;F++)c(E[F],y,F,A);else c(E,y,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(v,w,S,A){if(d(v,w,S,A)===!0){const y=v.__offset,_=v.value;if(Array.isArray(_)){let E=0;for(let F=0;F<_.length;F++){const C=_[F],T=x(C,!0);u(C,v.__data,E),E+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function u(v,w,S){typeof v=="number"||typeof v=="boolean"?w[S]=v:v.isMatrix3?(w[S]=v.elements[0],w[S+1]=v.elements[1],w[S+2]=v.elements[2],w[S+3]=0,w[S+4]=v.elements[3],w[S+5]=v.elements[4],w[S+6]=v.elements[5],w[S+7]=0,w[S+8]=v.elements[6],w[S+9]=v.elements[7],w[S+10]=v.elements[8],w[S+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-S),S):v.toArray(w,S)}function d(v,w,S,A){const y=v.value,_=w+"_"+S;if(Array.isArray(y)){A[_]===void 0&&(A[_]=[]);const E=A[_];let F=!1;for(let C=0;C<y.length;C++)p(y[C],E,C)===!0&&(F=!0);return F}return p(y,A,_)}function p(v,w,S){if(w[S]===void 0)return typeof v=="number"||typeof v=="boolean"?w[S]=v:ArrayBuffer.isView(v)?w[S]=v.slice():w[S]=v.clone(),!0;{const A=w[S];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return w[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function h(v){const w=v.uniforms;let S=0;const A=16;for(let _=0,E=w.length;_<E;_++){const F=Array.isArray(w[_])?w[_]:[w[_]];for(let C=0,T=F.length;C<T;C++){const P=F[C],I=Array.isArray(P.value)?P.value:[P.value],B=Array.isArray(w[_])||Array.isArray(P.value);let G=S;for(let z=0,tt=I.length;z<tt;z++){const $=I[z],et=x($,B),xt=S%A,Et=xt%et.boundary,Zt=xt+Et;S+=Et,Zt!==0&&A-Zt<et.storage&&(S+=A-Zt),z===0&&(G=S),S+=et.storage}const Z=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new Z((S-G)/Float32Array.BYTES_PER_ELEMENT),P.__offset=G}}const y=S%A;return y>0&&(S+=A-y),v.__size=S,v.__cache={},this}function x(v,w){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){const w=v.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},a={}}return{bind:r,update:o,dispose:g}}const ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Xn=null;function nx(){return Xn===null&&(Xn=new Vu(ex,16,16,Xi,Qn),Xn.name="DFG_LUT",Xn.minFilter=cn,Xn.magFilter=cn,Xn.wrapS=ci,Xn.wrapT=ci,Xn.generateMipmaps=!1,Xn.needsUpdate=!0),Xn}class id{constructor(t={}){const{canvas:e=mu(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=gn}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;const x=p,m=new Set([_l,xl,gl]),g=new Set([gn,Jn,Ws,ps,pl,ml]),v=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,y=null;const _=[],E=[];let F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let T=!1,P=null,I=null,B=null,G=null;this._outputColorSpace=en;let Z=0,z=0,tt=null,$=-1,et=null;const xt=new pe,Et=new pe;let Zt=null;const Q=new Ct(0);let vt=0,Tt=e.width,It=e.height,Mt=1,Gt=null,Re=null;const Nt=new pe(0,0,Tt,It),re=new pe(0,0,Tt,It);let xe=!1;const Qt=new qs,He=new yl;let ye=!1,_n=!1;const _e=new ge,Cn=new O,Ge=new pe,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vn=!1;function Mn(){return tt===null?Mt:1}let U=n;function bn(b,N){return e.getContext(b,N)}let ve,Me,ft,Ne,Ut,kt,R,M,k,it,j,lt,dt,K,J,ct,wt,D,Y,st,rt,pt,mt;try{const b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dl}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),U===null){const N="webgl2";if(U=bn(N,b),U===null)throw bn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(b){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),ae("WebGLRenderer: "+b.message),b}function Ft(){ve=new rm(U),ve.init(),rt=new $g(U,ve),Me=new K0(U,ve,t,rt),ft=new Xg(U,ve),Me.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),I=U.createFramebuffer(),B=U.createFramebuffer(),G=U.createFramebuffer(),Ne=new cm(U),Ut=new Pg,kt=new qg(U,ve,ft,Ut,Me,rt,Ne),R=new am(C),M=new oh(U),pt=new $0(U,M),k=new om(U,M,Ne,pt),it=new dm(U,k,M,pt,Ne),D=new fm(U,Me,kt),J=new Z0(Ut),j=new Lg(C,R,ve,Me,pt,J),lt=new jg(C,Ut),dt=new Ig,K=new zg(ve),wt=new q0(C,R,ft,it,h,l),ct=new Wg(C,it,Me),mt=new tx(U,Ne,Me,ft),Y=new Y0(U,ve,Ne),st=new lm(U,ve,Ne),Ne.programs=j.programs,C.capabilities=Me,C.extensions=ve,C.properties=Ut,C.renderLists=dt,C.shadowMap=ct,C.state=ft,C.info=Ne}x!==gn&&(F=new hm(x,e.width,e.height,o,s,a));const at=new Jg(C,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const b=ve.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ve.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(b){b===void 0||b===Mt||(Mt=b,this.setSize(Tt,It,!1))},this.getSize=function(b){return b.set(Tt,It)},this.setSize=function(b,N,q=!0){if(at.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=b,It=N,e.width=Math.floor(b*Mt),e.height=Math.floor(N*Mt),q===!0&&(e.style.width=b+"px",e.style.height=N+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(Tt*Mt,It*Mt).floor()},this.setDrawingBufferSize=function(b,N,q){Tt=b,It=N,Mt=q,e.width=Math.floor(b*q),e.height=Math.floor(N*q),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(x===gn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(xt)},this.getViewport=function(b){return b.copy(Nt)},this.setViewport=function(b,N,q,H){b.isVector4?Nt.set(b.x,b.y,b.z,b.w):Nt.set(b,N,q,H),ft.viewport(xt.copy(Nt).multiplyScalar(Mn()).round())},this.getScissor=function(b){return b.copy(re)},this.setScissor=function(b,N,q,H){b.isVector4?re.set(b.x,b.y,b.z,b.w):re.set(b,N,q,H),ft.scissor(Et.copy(re).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(b){ft.setScissorTest(xe=b)},this.setOpaqueSort=function(b){Gt=b},this.setTransparentSort=function(b){Re=b},this.getClearColor=function(b){return b.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,q=!0){let H=0;if(b){let V=!1;if(tt!==null){const ut=tt.texture.format;V=m.has(ut)}if(V){const ut=tt.texture.type,At=g.has(ut),ht=wt.getClearColor(),bt=wt.getClearAlpha(),Dt=ht.r,Ot=ht.g,jt=ht.b;At?(v[0]=Dt,v[1]=Ot,v[2]=jt,v[3]=bt,U.clearBufferuiv(U.COLOR,0,v)):(w[0]=Dt,w[1]=Ot,w[2]=jt,w[3]=bt,U.clearBufferiv(U.COLOR,0,w))}else H|=U.COLOR_BUFFER_BIT}N&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),P=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),F!==null&&F.dispose(),wt.dispose(),dt.dispose(),K.dispose(),kt.dispose(),Ut.dispose(),R.dispose(),it.dispose(),k.dispose(),pt.dispose(),mt.dispose(),j.dispose(),at.dispose(),at.removeEventListener("sessionstart",Hl),at.removeEventListener("sessionend",Gl),Ii.stop()};function Wt(b){b.preventDefault(),ic("WebGLRenderer: Context Lost."),T=!0}function Pt(){ic("WebGLRenderer: Context Restored."),T=!1;const b=Ne.autoReset,N=ct.enabled,q=ct.autoUpdate,H=ct.needsUpdate,V=ct.type;Ft(),Ne.autoReset=b,ct.enabled=N,ct.autoUpdate=q,ct.needsUpdate=H,ct.type=V}function gt(b){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Xt(b){const N=b.target;N.removeEventListener("dispose",Xt),Ce(N)}function Ce(b){Ln(b),Ut.remove(b)}function Ln(b){const N=Ut.get(b).programs;N!==void 0&&(N.forEach(function(q){j.releaseProgram(q)}),(b.isShaderMaterial||b.isNodeMaterial)&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,q,H,V,ut){N===null&&(N=dn);const At=V.isMesh&&V.matrixWorld.determinantAffine()<0,ht=Dd(b,N,q,H,V);ft.setMaterial(H,At);let bt=q.index,Dt=1;if(H.wireframe===!0){if(bt=k.getWireframeAttribute(q),bt===void 0)return;Dt=2}const Ot=q.drawRange,jt=q.attributes.position;let Lt=Ot.start*Dt,Yt=(Ot.start+Ot.count)*Dt;ut!==null&&(Lt=Math.max(Lt,ut.start*Dt),Yt=Math.min(Yt,(ut.start+ut.count)*Dt)),bt!==null?(Lt=Math.max(Lt,0),Yt=Math.min(Yt,bt.count)):jt!=null&&(Lt=Math.max(Lt,0),Yt=Math.min(Yt,jt.count));const Ee=Yt-Lt;if(Ee<0||Ee===1/0)return;pt.setup(V,H,ht,q,bt);let fe,ce=Y;if(bt!==null&&(fe=M.get(bt),ce=st,ce.setIndex(fe)),V.isMesh)H.wireframe===!0?(ft.setLineWidth(H.wireframeLinewidth*Mn()),ce.setMode(U.LINES)):ce.setMode(U.TRIANGLES);else if(V.isLine){let Xe=H.linewidth;Xe===void 0&&(Xe=1),ft.setLineWidth(Xe*Mn()),V.isLineSegments?ce.setMode(U.LINES):V.isLineLoop?ce.setMode(U.LINE_LOOP):ce.setMode(U.LINE_STRIP)}else V.isPoints?ce.setMode(U.POINTS):V.isSprite&&ce.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))ce.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Xe=V._multiDrawStarts,Rt=V._multiDrawCounts,je=V._multiDrawCount,ie=bt?M.get(bt).bytesPerElement:1,Ni=Ut.get(H).currentProgram.getUniforms();for(let qe=0;qe<je;qe++)Ni.setValue(U,"_gl_DrawID",qe),ce.render(Xe[qe]/ie,Rt[qe])}else if(V.isInstancedMesh)ce.renderInstances(Lt,Ee,V.count);else if(q.isInstancedBufferGeometry){const Xe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rt=Math.min(q.instanceCount,Xe);ce.renderInstances(Lt,Ee,Rt)}else ce.render(Lt,Ee)};function kl(b,N,q,H){P!==null&&b.isNodeMaterial&&P.setObject(H,b),ye===!0&&J.setState(b,q,!1),b.transparent===!0&&b.side===mn&&b.forceSinglePass===!1?(b.side=nn,b.needsUpdate=!0,Rs(b,N,H),b.side=Vi,b.needsUpdate=!0,Rs(b,N,H),b.side=mn):Rs(b,N,H)}this.compile=function(b,N,q=null){q===null&&(q=b),P!==null&&P.renderStart(b,N,q),y=K.get(q),y.init(N),E.push(y),q.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),b!==q&&b.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(y.pushLight(V),V.castShadow&&y.pushShadow(V))}),y.setupLights(),P!==null&&P.updateLights(y.state.lightsArray),_n=this.localClippingEnabled,ye=J.init(this.clippingPlanes,_n),ye===!0&&J.setGlobalState(this.clippingPlanes,N),P!==null&&ct.render(y.state.shadowsArray,q,N);const H=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ut=V.material;if(ut)if(Array.isArray(ut))for(let At=0;At<ut.length;At++){const ht=ut[At];kl(ht,q,N,V),H.add(ht)}else kl(ut,q,N,V),H.add(ut)}),y=E.pop(),P!==null&&P.renderEnd(),H},this.compileAsync=function(b,N,q=null){const H=this.compile(b,N,q);return new Promise(V=>{function ut(){if(H.forEach(function(At){const bt=Ut.get(At).currentProgram;(bt===void 0||bt.isReady())&&H.delete(At)}),H.size===0){V(b);return}setTimeout(ut,10)}ve.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Ar=null;function Ld(b){Ar&&Ar(b)}function Hl(){Ii.stop()}function Gl(){Ii.start()}const Ii=new Xf;Ii.setAnimationLoop(Ld),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(b){Ar=b,at.setAnimationLoop(b),b===null?Ii.stop():Ii.start()},at.addEventListener("sessionstart",Hl),at.addEventListener("sessionend",Gl),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;P!==null&&P.renderStart(b,N);const q=at.enabled===!0&&at.isPresenting===!0,H=F!==null&&(tt===null||q)&&F.begin(C,tt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,N,tt),y=K.get(b,E.length),y.init(N),y.state.textureUnits=kt.getTextureUnits(),E.push(y),_e.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?He.setFromArrayCamera(N):Qt.setFromProjectionMatrix(_e,kn,N.reversedDepth),_n=this.localClippingEnabled,ye=J.init(this.clippingPlanes,_n),A=dt.get(b,_.length),A.init(),_.push(A),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){const At=C.xr.getDepthSensingMesh();At!==null&&Rr(At,N,-1/0,C.sortObjects)}Rr(b,N,0,C.sortObjects),A.finish(),P!==null&&P.updateLights(y.state.lightsArray),C.sortObjects===!0&&A.sort(Gt,Re),vn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,vn&&wt.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),ye===!0&&J.beginShadows();const V=y.state.shadowsArray;if(ct.render(V,b,N),ye===!0&&J.endShadows(),(H&&F.hasRenderPass())===!1){const At=A.opaque,ht=A.transmissive;if(y.setupLights(),N.isArrayCamera){const bt=N.cameras;if(ht.length>0)for(let Dt=0,Ot=bt.length;Dt<Ot;Dt++){const jt=bt[Dt];Wl(At,ht,b,jt)}vn&&wt.render(b);for(let Dt=0,Ot=bt.length;Dt<Ot;Dt++){const jt=bt[Dt];Vl(A,b,jt,jt.viewport)}}else ht.length>0&&Wl(At,ht,b,N),vn&&wt.render(b),Vl(A,b,N)}tt!==null&&z===0&&(kt.updateMultisampleRenderTarget(tt),kt.updateRenderTargetMipmap(tt)),H&&F.end(C),b.isScene===!0&&b.onAfterRender(C,b,N),pt.resetDefaultState(),$=-1,et=null,E.pop(),E.length>0?(y=E[E.length-1],kt.setTextureUnits(y.state.textureUnits),ye===!0&&J.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,P!==null&&P.renderEnd()};function Rr(b,N,q,H){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)y.pushLight(b),b.castShadow&&y.pushShadow(b);else if(b.isSprite){const At=N.isArrayCamera?He:Qt;if(!b.frustumCulled||b.intersectsFrustum(At)){H&&Ge.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_e);const ht=it.update(b),bt=b.material;bt.visible&&A.push(b,ht,bt,q,Ge.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){const At=N.isArrayCamera?He:Qt;if(!b.frustumCulled||b.intersectsFrustum(At)){const ht=it.update(b),bt=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ge.copy(b.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ge.copy(ht.boundingSphere.center)),Ge.applyMatrix4(b.matrixWorld).applyMatrix4(_e)),Array.isArray(bt)){const Dt=ht.groups;for(let Ot=0,jt=Dt.length;Ot<jt;Ot++){const Lt=Dt[Ot],Yt=bt[Lt.materialIndex];Yt&&Yt.visible&&A.push(b,ht,Yt,q,Ge.z,Lt,N)}}else bt.visible&&A.push(b,ht,bt,q,Ge.z,null,N)}}}const ut=b.children;for(let At=0,ht=ut.length;At<ht;At++)Rr(ut[At],N,q,H)}function Vl(b,N,q,H){const{opaque:V,transmissive:ut,transparent:At}=b;y.setupLightsView(q),ye===!0&&J.setGlobalState(C.clippingPlanes,q),H&&ft.viewport(xt.copy(H)),V.length>0&&ia(V,N,q),ut.length>0&&ia(ut,N,q),At.length>0&&ia(At,N,q),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Wl(b,N,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[H.id]===void 0){const Lt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[H.id]=new Kn(1,1,{generateMipmaps:!0,type:Lt?Qn:gn,minFilter:hs,samples:Math.max(4,Me.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}const ut=y.state.transmissionRenderTarget[H.id],At=H.viewport||xt;ut.setSize(At.z*C.transmissionResolutionScale,At.w*C.transmissionResolutionScale);const ht=C.getRenderTarget(),bt=C.getActiveCubeFace(),Dt=C.getActiveMipmapLevel();C.setRenderTarget(ut),C.getClearColor(Q),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),vn&&wt.render(q);const Ot=C.toneMapping;C.toneMapping=ui;const jt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),y.setupLightsView(H),ye===!0&&J.setGlobalState(C.clippingPlanes,H),ia(b,q,H),kt.updateMultisampleRenderTarget(ut),kt.updateRenderTargetMipmap(ut),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Yt=0,Ee=N.length;Yt<Ee;Yt++){const fe=N[Yt],{object:ce,geometry:Xe,material:Rt,group:je}=fe;if(Rt.side===mn&&ce.layers.test(H.layers)){const ie=Rt.side;Rt.side=nn,Rt.needsUpdate=!0,Xl(ce,q,H,Xe,Rt,je),Rt.side=ie,Rt.needsUpdate=!0,Lt=!0}}Lt===!0&&(kt.updateMultisampleRenderTarget(ut),kt.updateRenderTargetMipmap(ut))}C.setRenderTarget(ht,bt,Dt),C.setClearColor(Q,vt),jt!==void 0&&(H.viewport=jt),C.toneMapping=Ot}function ia(b,N,q){const H=N.isScene===!0?N.overrideMaterial:null;for(let V=0,ut=b.length;V<ut;V++){const At=b[V],{object:ht,geometry:bt,group:Dt}=At;let Ot=At.material;Ot.allowOverride===!0&&H!==null&&(Ot=H),ht.layers.test(q.layers)&&Xl(ht,N,q,bt,Ot,Dt)}}function Xl(b,N,q,H,V,ut){P!==null&&V.isNodeMaterial&&P.setObject(b,V),b.onBeforeRender(C,N,q,H,V,ut),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(C,N,q,H,b,ut),V.transparent===!0&&V.side===mn&&V.forceSinglePass===!1?(V.side=nn,V.needsUpdate=!0,C.renderBufferDirect(q,N,H,V,b,ut),V.side=Vi,V.needsUpdate=!0,C.renderBufferDirect(q,N,H,V,b,ut),V.side=mn):C.renderBufferDirect(q,N,H,V,b,ut),b.onAfterRender(C,N,q,H,V,ut)}function ql(b){let N=0;for(const q of b)q.texture!==null&&N++;return N}function Rs(b,N,q){N.isScene!==!0&&(N=dn);const H=Ut.get(b),V=y.state.lights,ut=y.state.shadowsArray,At=V.state.version,ht=j.getParameters(b,V.state,ut,N,q,y.state.lightProbeGridArray),bt=j.getProgramCacheKey(ht);let Dt=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;const Ot=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=R.get(b.envMap||H.environment,Ot),H.envMapRotation=H.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Dt===void 0&&(b.addEventListener("dispose",Xt),Dt=new Map,H.programs=Dt,H.programVariants=new Map);let jt=Dt.get(bt);if(jt!==void 0){if(H.currentProgram===jt&&H.lightsStateVersion===At)return Yl(b,ht),jt}else ht.uniforms=j.getUniforms(b),P!==null&&b.isNodeMaterial&&P.build(b,q,ht),b.onBeforeCompile(ht,C),jt=j.acquireProgram(ht,bt),Dt.set(bt,jt),H.uniforms=ht.uniforms;const Lt=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Lt.clippingPlanes=J.uniform),Yl(b,ht),H.needsLights=Nd(b),H.lightsStateVersion=At,H.needsLights&&(Lt.ambientLightColor.value=V.state.ambient,Lt.sunLights.value=V.state.sun,Lt.sunLightShadows.value=V.state.sunShadow,Lt.directionalLights.value=V.state.directional,Lt.directionalLightShadows.value=V.state.directionalShadow,Lt.spotLights.value=V.state.spot,Lt.spotLightShadows.value=V.state.spotShadow,Lt.rectAreaLights.value=V.state.rectArea,Lt.ltc_1.value=V.state.rectAreaLTC1,Lt.ltc_2.value=V.state.rectAreaLTC2,Lt.pointLights.value=V.state.point,Lt.pointLightShadows.value=V.state.pointShadow,Lt.hemisphereLights.value=V.state.hemi,Lt.sunShadowMatrix.value=V.state.sunShadowMatrix,Lt.sunShadowCascade.value=V.state.sunShadowCascade,Lt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Lt.spotLightMatrix.value=V.state.spotLightMatrix,Lt.spotLightMap.value=V.state.spotLightMap,Lt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=ql(y.state.lightProbeGridArray),H.currentProgram=jt,H.uniformsList=null,jt}function Pd(b,N,q,H,V){const ut=Ut.get(b),At=ut.currentProgram.id+","+H+","+V;let ht=ut.programVariants.get(At);return ht===void 0?(ht=Rs(b,N,q),ut.programVariants.set(At,ht)):(ut.currentProgram=ht,ut.uniformsList=null,ut.outputColorSpace=H,ut.toneMapping=V),ht}function $l(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=Wa.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Yl(b,N){const q=Ut.get(b);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Dd(b,N,q,H,V){N.isScene!==!0&&(N=dn),kt.resetTextureUnits();const ut=N.fog,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,ht=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:te.workingColorSpace,bt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Dt=R.get(H.envMap||At,bt),Ot=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,jt=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!q.morphAttributes.position,Yt=!!q.morphAttributes.normal,Ee=!!q.morphAttributes.color;let fe=ui;H.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(fe=C.toneMapping);const ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Xe=ce!==void 0?ce.length:0,Rt=Ut.get(H),je=y.state.lights;if(ye===!0&&(_n===!0||b!==et)){const ue=b===et&&H.id===$;J.setState(H,b,ue)}let ie=!1,Ni=!1;H.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==je.state.version||V.isBatchedMesh&&Rt.batching===!1||!V.isBatchedMesh&&Rt.batching===!0||V.isBatchedMesh&&Rt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Rt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Rt.instancing===!1||!V.isInstancedMesh&&Rt.instancing===!0||V.isSkinnedMesh&&Rt.skinning===!1||!V.isSkinnedMesh&&Rt.skinning===!0||V.isInstancedMesh&&Rt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Rt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Rt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Rt.instancingMorph===!1&&V.morphTexture!==null||Rt.envMap!==Dt||H.fog===!0&&Rt.fog!==ut||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==J.numPlanes||Rt.numIntersection!==J.numIntersection)||Rt.vertexAlphas!==Ot||Rt.vertexTangents!==jt||Rt.morphTargets!==Lt||Rt.morphNormals!==Yt||Rt.morphColors!==Ee||Rt.morphTargetsCount!==Xe||Rt.numLightProbeGrids!==ql(y.state.lightProbeGridArray)?ie=!0:(Rt.outputColorSpace!==ht||Rt.toneMapping!==fe)&&(Ni=!0):(ie=!0,Rt.__version=H.version);let qe=Rt.currentProgram;(ie===!0||Ni===!0)&&(qe=Ni===!0?Pd(H,N,V,ht,fe):Rs(H,N,V),P&&H.isNodeMaterial&&P.onUpdateProgram(H,qe,Rt));let sa=!1,_i=!1,Ui=!1;const ne=qe.getUniforms(),ze=Rt.uniforms;if(ft.useProgram(qe.program)&&(sa=!0,_i=!0,Ui=!0),H.id!==$&&($=H.id,_i=!0),sa||et!==b){ft.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ne.setValue(U,"projectionMatrix",b.projectionMatrix),ne.setValue(U,"viewMatrix",b.matrixWorldInverse);const Ue=ne.map.cameraPosition;Ue!==void 0&&Ue.setValue(U,Cn.setFromMatrixPosition(b.matrixWorld)),Me.logarithmicDepthBuffer&&ne.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ne.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),et!==b&&(et=b,_i=!0,Ui=!0)}if(Rt.needsLights&&(je.state.sunShadowMap.length>0&&ne.setValue(U,"sunShadowMap",je.state.sunShadowMap,kt),je.state.directionalShadowMap.length>0&&ne.setValue(U,"directionalShadowMap",je.state.directionalShadowMap,kt),je.state.spotShadowMap.length>0&&ne.setValue(U,"spotShadowMap",je.state.spotShadowMap,kt),je.state.pointShadowMap.length>0&&ne.setValue(U,"pointShadowMap",je.state.pointShadowMap,kt)),V.isSkinnedMesh){ne.setOptional(U,V,"bindMatrix"),ne.setOptional(U,V,"bindMatrixInverse");const ue=V.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),ne.setValue(U,"boneTexture",ue.boneTexture,kt))}V.isBatchedMesh&&(ne.setOptional(U,V,"batchingTexture"),ne.setValue(U,"batchingTexture",V._matricesTexture,kt),ne.setOptional(U,V,"batchingIdTexture"),ne.setValue(U,"batchingIdTexture",V._indirectTexture,kt),ne.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&ne.setValue(U,"batchingColorTexture",V._colorsTexture,kt));const Pn=q.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&D.update(V,q,qe),(_i||Rt.receiveShadow!==V.receiveShadow)&&(Rt.receiveShadow=V.receiveShadow,ne.setValue(U,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(ze.envMapIntensity.value=N.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=nx()),_i){if(ne.setValue(U,"toneMappingExposure",C.toneMappingExposure),Rt.needsLights&&Id(ze,Ui),ut&&H.fog===!0&&lt.refreshFogUniforms(ze,ut),lt.refreshMaterialUniforms(ze,H,Mt,It,y.state.transmissionRenderTarget[b.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){const ue=S;let Ue=0;for(const Gn of y.state.lightProbeGridArray)Gn.texture!==null&&(ue.textures[Ue]=Gn.texture,ue.min[Ue]=Gn.boundingBox.min,ue.max[Ue]=Gn.boundingBox.max,ue.resolution[Ue]=Gn.resolution,ue.intensity[Ue]=Gn.intensity,Ue++);for(const Gn in ue)ue[Gn].length=Ue;ze.probesSH.value=ue.textures,ze.probesMin.value=ue.min,ze.probesMax.value=ue.max,ze.probesResolution.value=ue.resolution,ze.probesIntensity.value=ue.intensity}Wa.upload(U,$l(Rt),ze,kt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Wa.upload(U,$l(Rt),ze,kt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ne.setValue(U,"center",V.center),ne.setValue(U,"modelViewMatrix",V.modelViewMatrix),ne.setValue(U,"normalMatrix",V.normalMatrix),ne.setValue(U,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const ue=H.uniformsGroups;for(let Ue=0,Gn=ue.length;Ue<Gn;Ue++){const Zl=ue[Ue];mt.update(Zl,qe),mt.bind(Zl,qe)}}return qe}function Id(b,N){b.ambientLightColor.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Nd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(b,N,q){const H=Ut.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ut.get(b.texture).__webglTexture=N,Ut.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const q=Ut.get(b);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,q=0){tt=b,Z=N,z=q;let H=null,V=!1,ut=!1;if(b){const ht=Ut.get(b);if(ht.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(U.FRAMEBUFFER,ht.__webglFramebuffer),xt.copy(b.viewport),Et.copy(b.scissor),Zt=b.scissorTest,ft.viewport(xt),ft.scissor(Et),ft.setScissorTest(Zt),$=-1;return}else if(ht.__webglFramebuffer===void 0)kt.setupRenderTarget(b);else if(ht.__hasExternalTextures)kt.rebindTextures(b,Ut.get(b.texture).__webglTexture,Ut.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ot=b.depthTexture;if(ht.__boundDepthTexture!==Ot){if(Ot!==null&&Ut.has(Ot)&&(b.width!==Ot.image.width||b.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(b)}}const bt=b.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ut=!0);const Dt=Ut.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?H=Dt[N][q]:H=Dt[N],V=!0):b.samples>0&&kt.useMultisampledRTT(b)===!1?H=Ut.get(b).__webglMultisampledFramebuffer:Array.isArray(Dt)?H=Dt[q]:H=Dt,xt.copy(b.viewport),Et.copy(b.scissor),Zt=b.scissorTest}else xt.copy(Nt).multiplyScalar(Mt).round(),Et.copy(re).multiplyScalar(Mt).round(),Zt=xe;if(q!==0&&(H=I),ft.bindFramebuffer(U.FRAMEBUFFER,H)&&ft.drawBuffers(b,H),ft.viewport(xt),ft.scissor(Et),ft.setScissorTest(Zt),V){const ht=Ut.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,ht.__webglTexture,q)}else if(ut){const ht=N;for(let bt=0;bt<b.textures.length;bt++){const Dt=Ut.get(b.textures[bt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+bt,Dt.__webglTexture,q,ht)}}else if(b!==null&&q!==0){const ht=Ut.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ht.__webglTexture,q)}$=-1};function Kl(b){const N=Ut.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=Me.textureFormatReadable(b.format),N.__typeReadable=Me.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,q,H,V,ut,At,ht=0){if(!(b&&b.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),Array.isArray(bt)&&(bt=bt[0]),bt){const Dt=ft.getBoundFramebuffer(U.READ_FRAMEBUFFER);ft.bindFramebuffer(U.READ_FRAMEBUFFER,bt);try{const Ot=b.textures[ht],jt=Ot.format,Lt=Ot.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);const Yt=Kl(Ot);if(Yt.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-H&&q>=0&&q<=b.height-V&&U.readPixels(N,q,H,V,rt.convert(jt),rt.convert(Lt),ut)}finally{ft.bindFramebuffer(U.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(b,N,q,H,V,ut,At,ht=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ut.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),Array.isArray(bt)&&(bt=bt[0]),bt)if(N>=0&&N<=b.width-H&&q>=0&&q<=b.height-V){const Dt=ft.getBoundFramebuffer(U.READ_FRAMEBUFFER);ft.bindFramebuffer(U.READ_FRAMEBUFFER,bt);const Ot=b.textures[ht],jt=Ot.format,Lt=Ot.type;b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);const Yt=Kl(Ot);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.bufferData(U.PIXEL_PACK_BUFFER,ut.byteLength,U.STREAM_READ),U.readPixels(N,q,H,V,rt.convert(jt),rt.convert(Lt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(U.READ_FRAMEBUFFER,Dt);const fe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await gu(U,fe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ee),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ut),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ee),U.deleteSync(fe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,q=0){const H=Math.pow(2,-q),V=Math.floor(b.image.width*H),ut=Math.floor(b.image.height*H),At=N!==null?N.x:0,ht=N!==null?N.y:0;kt.setTexture2D(b,0),ft.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,At,ht,V,ut),ft.unbindTexture()},this.copyTextureToTexture=function(b,N,q=null,H=null,V=0,ut=0){let At,ht,bt,Dt,Ot,jt,Lt,Yt,Ee;const fe=b.isCompressedTexture?b.mipmaps[ut]:b.image;if(q!==null)At=q.max.x-q.min.x,ht=q.max.y-q.min.y,bt=q.isBox3?q.max.z-q.min.z:1,Dt=q.min.x,Ot=q.min.y,jt=q.isBox3?q.min.z:0;else{const ne=Math.pow(2,-V);At=Math.floor(b.width*ne),ht=Math.floor(b.height*ne),b.isDataArrayTexture?bt=fe.depth:b.isData3DTexture?bt=Math.floor(fe.depth*ne):bt=1,Dt=0,Ot=0,jt=0}H!==null?(Lt=H.x,Yt=H.y,Ee=H.z):(Lt=0,Yt=0,Ee=0);const ce=rt.convert(N.format),Xe=rt.convert(N.type);let Rt;N.isData3DTexture?(kt.setTexture3D(N,0),Rt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(kt.setTexture2DArray(N,0),Rt=U.TEXTURE_2D_ARRAY):(kt.setTexture2D(N,0),Rt=U.TEXTURE_2D),ft.activeTexture(U.TEXTURE0),ft.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),ft.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ft.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);const je=ft.getParameter(U.UNPACK_ROW_LENGTH),ie=ft.getParameter(U.UNPACK_IMAGE_HEIGHT),Ni=ft.getParameter(U.UNPACK_SKIP_PIXELS),qe=ft.getParameter(U.UNPACK_SKIP_ROWS),sa=ft.getParameter(U.UNPACK_SKIP_IMAGES);ft.pixelStorei(U.UNPACK_ROW_LENGTH,fe.width),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fe.height),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,Dt),ft.pixelStorei(U.UNPACK_SKIP_ROWS,Ot),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,jt);const _i=b.isDataArrayTexture||b.isData3DTexture,Ui=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const ne=Ut.get(b),ze=Ut.get(N),Pn=Ut.get(ne.__renderTarget),ue=Ut.get(ze.__renderTarget);ft.bindFramebuffer(U.READ_FRAMEBUFFER,Pn.__webglFramebuffer),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Ue=0;Ue<bt;Ue++)_i&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(b).__webglTexture,V,jt+Ue),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(N).__webglTexture,ut,Ee+Ue)),U.blitFramebuffer(Dt,Ot,Dt+At,Ot+ht,Lt,Yt,Lt+At,Yt+ht,U.DEPTH_BUFFER_BIT,U.NEAREST);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||Ut.has(b)){const ne=Ut.get(b),ze=Ut.get(N);ft.bindFramebuffer(U.READ_FRAMEBUFFER,B),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let Pn=0;Pn<bt;Pn++)_i?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ne.__webglTexture,V,jt+Pn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ne.__webglTexture,V),Ui?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.__webglTexture,ut,Ee+Pn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ze.__webglTexture,ut),V!==0?U.blitFramebuffer(Dt,Ot,Dt+At,Ot+ht,Lt,Yt,Lt+At,Yt+ht,U.COLOR_BUFFER_BIT,U.NEAREST):Ui?U.copyTexSubImage3D(Rt,ut,Lt,Yt,Ee+Pn,Dt,Ot,At,ht):U.copyTexSubImage2D(Rt,ut,Lt,Yt,Dt,Ot,At,ht);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ui?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Rt,ut,Lt,Yt,Ee,At,ht,bt,ce,Xe,fe.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Rt,ut,Lt,Yt,Ee,fe.width,fe.height,bt,ce,fe.data):U.texSubImage3D(Rt,ut,Lt,Yt,Ee,At,ht,bt,ce,Xe,fe):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ut,Lt,Yt,At,ht,ce,Xe,fe.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ut,Lt,Yt,fe.width,fe.height,ce,fe.data):U.texSubImage2D(U.TEXTURE_2D,ut,Lt,Yt,At,ht,ce,Xe,fe);ft.pixelStorei(U.UNPACK_ROW_LENGTH,je),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ie),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,Ni),ft.pixelStorei(U.UNPACK_SKIP_ROWS,qe),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,sa),ut===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Rt),ft.unbindTexture()},this.initRenderTarget=function(b){Ut.get(b).__webglFramebuffer===void 0&&kt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?kt.setTextureCube(b,0):b.isData3DTexture?kt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?kt.setTexture2DArray(b,0):kt.setTexture2D(b,0),ft.unbindTexture()},this.resetState=function(){Z=0,z=0,tt=null,ft.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}const Se={regular:new ju({vertexColors:!0}),glow:new ms({vertexColors:!0,toneMapped:!1}),glowSoft:new ms({vertexColors:!0,toneMapped:!1,transparent:!0,opacity:.86,depthWrite:!1})},jc=[{n:[1,0,0],v:[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],shade:.9},{n:[-1,0,0],v:[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],shade:.84},{n:[0,1,0],v:[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]],shade:1.08},{n:[0,-1,0],v:[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]],shade:.8},{n:[0,0,1],v:[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],shade:.98},{n:[0,0,-1],v:[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],shade:.88}];class W{constructor(){this.items=[]}box(t,e,n,s,a,r,o){return this.items.push({x:t,y:e,z:n,w:s,h:a,d:r,color:o}),this}cube(t,e,n,s){return this.box(t,e,n,1,1,1,s)}ellipsoid(t,e,n,s,a,r,o,l=null){const f=Math.ceil(s),c=Math.ceil(a),u=Math.ceil(r);for(let d=-f;d<=f;d++)for(let p=-c;p<=c;p++)for(let h=-u;h<=u;h++){if(d*d/(s*s)+p*p/(a*a)+h*h/(r*r)>1.001||l&&!l(d,p,h))continue;const m=typeof o=="function"?o(d,p,h):o;m&&this.items.push({x:t+d,y:e+p,z:n+h,w:1,h:1,d:1,color:m})}return this}flatZY(t,e,n,s=0,a=0){for(let r=0;r<e.length;r++){const o=e[r];for(let l=0;l<o.length;l++){if(o[l]===" ")continue;const f=typeof n=="function"?n(o[l],r,l):n;f&&this.items.push({x:t,y:a-r,z:s-l,w:.5,h:1,d:1,color:f})}}return this}}function ix(i,t=1){const e=i.length,n=new Float32Array(e*36*3),s=new Float32Array(e*36*3),a=new Float32Array(e*36*3),r=new Ct;let o=0;for(let f=0;f<e;f++){const c=i[f],u=c.w*.5*t,d=c.h*.5*t,p=c.d*.5*t,h=c.x*t,x=c.y*t,m=c.z*t;r.set(c.color);const g=Math.sin(c.x*12.9898+c.y*78.233+c.z*37.719+c.w*4.1)*43758.5453,v=.93+(g-Math.floor(g))*.14;for(let w=0;w<jc.length;w++){const S=jc[w],A=S.shade*v,y=Math.min(1.25,r.r*A),_=Math.min(1.25,r.g*A),E=Math.min(1.25,r.b*A),F=S.v,C=[0,1,2,0,2,3];for(let T=0;T<6;T++){const P=F[C[T]];n[o]=h+P[0]*u,n[o+1]=x+P[1]*d,n[o+2]=m+P[2]*p,s[o]=S.n[0],s[o+1]=S.n[1],s[o+2]=S.n[2],a[o]=y,a[o+1]=_,a[o+2]=E,o+=3}}}const l=new fn;return l.setAttribute("position",new An(n,3)),l.setAttribute("normal",new An(s,3)),l.setAttribute("color",new An(a,3)),l.computeBoundingSphere(),l}const $t=bu.clamp;function sx(i,t,e,n){return i+(t-i)*(1-Math.exp(-7*n))}function ax(i,t){let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}function pi(i,t,e,n){return i+ax(i,t)*(1-Math.exp(-e*n))}function $s(i){return i?i instanceof W?i.items:i:[]}function Ae(i,t,e){const n=$s(i),s=new sn(ix(n,t),e||Se.regular);return s.frustumCulled=!0,s}function yt(i,t,e,n,s=null,a={}){const r=new St;r.position.set(e[0]*t,e[1]*t,e[2]*t);const o=$s(n),l=$s(s);return o.length&&r.add(Ae(o,t,a.regularMaterial||Se.regular)),l.length&&r.add(Ae(l,t,a.glowMaterial||Se.glow)),i.add(r),r}function Vt(i,t,e,n,s=1,a={}){const r=a.s??.65,o=a.white??"#f7fff8",l=a.black??"#07111c";i.box(t,e,n,.5,r,r*1.1,o),i.box(t+s*.3,e,n+r*.14,.32,r*.56,r*.62,l),a.brow&&i.box(t,e+r*.55,n-r*.1,.62,r*.24,r*1.15,a.brow)}function il(i,t,e,n,s={}){const a=s.s??.65;i.box(t,e,n,a,a,.45,s.white??"#f7fff8"),i.box(t,e-a*.04,n+.28,a*.55,a*.58,.3,s.black??"#07111c")}function As(i,t,e,n,s,a=1){const r=new Gs(t,e,n,2);return r.position.set(s[0]*a,s[1]*a,s[2]*a),i.add(r),r}function ai(i,t,e,n,s,a,r,o,l,f,c=.8){const u=Math.hypot(s,a,r)||1,d=s/u,p=a/u,h=r/u;i.box(t,e,n,Math.abs(s)>.5?c:c*.85,Math.abs(a)>.5?c:c*.85,Math.abs(r)>.5?c:c*.85,o);const x=t+d*c*.75,m=e+p*c*.75,g=n+h*c*.75,v=c*.62;(f||i).box(x,m,g,Math.abs(s)>.5?v:v*.8,Math.abs(a)>.5?v:v*.8,Math.abs(r)>.5?v:v*.8,l)}const Je={x:-44,y:-10.5,z:4},Al=64,Yn={x:0,y:-103.5,z:0},nr=Math.PI*2,js=Math.atan2(Je.z,Je.x),di=Math.PI/3,Mr={shallows:0,kelp:nr/3,coral:-nr/3},vs=[{id:"shallows",name:"Sunlit Shallows",short:"SHALLOWS",range:"0–32m",min:0,max:32,shelf:!0,color:"#7df5e2",top:"#42b9cb",horizon:"#15758f",bottom:"#0a465e",fogNear:30,fogFar:128,icon:"sun",hint:"A bright nursery reef. Everything here is either food or looking for food."},{id:"kelp",name:"Kelp Canopy",short:"KELP CANOPY",range:"0–32m",min:0,max:32,shelf:!0,color:"#a6e86a",top:"#58bf83",horizon:"#1d7a68",bottom:"#083c3a",fogNear:24,fogFar:110,icon:"kelp",hint:"A swaying forest of giant kelp. Grazers browse the fronds while ambushers wait in the green."},{id:"coral",name:"Coral Labyrinth",short:"CORAL LABYRINTH",range:"0–32m",min:0,max:32,shelf:!0,color:"#ff8fb8",top:"#57d6d0",horizon:"#2a6fa5",bottom:"#14305f",fogNear:28,fogFar:118,icon:"coral",hint:"A maze of coral spires and arches. Every crevice hides a bright fish — or a set of teeth."},{id:"open",name:"Open Blue",short:"OPEN BLUE",range:"0–32m",min:0,max:32,color:"#6fc9ff",top:"#35add8",horizon:"#0f6fa6",bottom:"#07335e",fogNear:34,fogFar:148,icon:"current",hint:"The open water column above the trench. Bait balls shimmer here — and so do the shadows that hunt them."},{id:"reef",name:"Reef Drop",short:"REEF DROP",range:"32–60m",min:32,max:60,color:"#62c6ff",top:"#1b7fa8",horizon:"#0b4a73",bottom:"#062a4b",fogNear:22,fogFar:104,icon:"wave",hint:"The reef falls away into the rift. Fast hunters patrol the blue."},{id:"twilight",name:"Twilight Rift",short:"TWILIGHT RIFT",range:"60–90m",min:60,max:90,color:"#a39bff",top:"#123a6c",horizon:"#081d43",bottom:"#030c24",fogNear:12,fogFar:82,icon:"moon",hint:"Sunlight is fading. Lures glow, shadows bite."},{id:"abyss",name:"Abyssal Throne",short:"ABYSSAL THRONE",range:"90–108m",min:90,max:108,color:"#ff9d5c",top:"#0b1735",horizon:"#050d23",bottom:"#01040e",fogNear:9,fogFar:68,icon:"crown",hint:"The Dreadmaw Leviathan rules here. Only a titan should knock."},{id:"ember",name:"Ember Vent Fields",short:"EMBER VENTS",range:"108m+",min:108,max:220,color:"#ff6b4a",top:"#3a1518",horizon:"#6b2014",bottom:"#210705",fogNear:12,fogFar:78,icon:"flame",hint:"Superheated vents feed chemosynthetic life in the dark. Ember creatures thrive where sunlight never reaches."}],Pe=Object.fromEntries(vs.map(i=>[i.id,i]));function sd(i){let t=(i+Math.PI)%nr;return t<0&&(t+=nr),t-Math.PI}function ad(i,t){const e=sd(Math.atan2(t,i)-js);return e>di?"kelp":e<-di?"coral":"shallows"}function ta(i,t,e){const n=Math.max(0,-t);return n>=108?Pe.ember:n>=90?Pe.abyss:n>=60?Pe.twilight:n>=32?Pe.reef:Math.hypot(i,e)<=34.5?Pe.open:Pe[ad(i,e)]}const Hn={shark:{name:"Fang Shark",short:"Shark",color:"#8fd8ff",icon:"jaw"},crab:{name:"Pincer Crab",short:"Crab",color:"#ff8a66",icon:"claw"},eel:{name:"Voltaic Eel",short:"Eel",color:"#ffe45c",icon:"bolt"},barracuda:{name:"Razor Barracuda",short:"Barracuda",color:"#9ff0ff",icon:"fin"},squid:{name:"Vault Squid",short:"Squid",color:"#e08cff",icon:"tentacle"},angler:{name:"Gloom Angler",short:"Angler",color:"#7df9ff",icon:"lure"},turtle:{name:"Bulwark Turtle",short:"Turtle",color:"#8be08a",icon:"shell"},puffer:{name:"Spined Puffer",short:"Puffer",color:"#ffd166",icon:"spine"},jelly:{name:"Lantern Jelly",short:"Jelly",color:"#ff8be8",icon:"core"},leviathan:{name:"Dreadmaw Leviathan",short:"Dreadmaw",color:"#ff9d5c",icon:"crown"}},Rl={predation:{id:"predation",name:"Predation",tag:"OFFENSE",color:"#ff8968",icon:"jaw"},locomotion:{id:"locomotion",name:"Locomotion",tag:"MOBILITY",color:"#59e6dc",icon:"fin"},defense:{id:"defense",name:"Defense",tag:"SURVIVAL",color:"#a6e86a",icon:"scale"},apex:{id:"apex",name:"Apex",tag:"ASCENSION",color:"#ffd166",icon:"crown"}},xn=[{id:"jaws",branch:"predation",tier:1,name:"Raptor Jaws",icon:"jaw",cost:1,requires:[],dna:null,desc:"A hinged predator jaw with a bite that finally means something. Every future hunter starts here.",perks:["+7 Bite Damage","+0.45m Bite Reach"]},{id:"fangs",branch:"predation",tier:2,name:"Serrated Fangs",icon:"fangs",cost:2,requires:["jaws"],dna:"shark",desc:"Shark-glass teeth that leave prey bleeding long after the first bite lands.",perks:["+10 Bite Damage","Bites cause 5 Bleed/s for 3s"]},{id:"claws",branch:"predation",tier:2,name:"Crushing Claws",icon:"claw",cost:2,requires:["jaws"],dna:"crab",desc:"Crab-plate pincers bolted to your flanks. They pinch, they crack shells, and they briefly stun.",perks:["+8 Bite Damage","+5% Damage Reduction","Bites stun for 0.6s"]},{id:"voltaic",branch:"predation",tier:3,name:"Voltaic Sac",icon:"bolt",cost:3,requires:["fangs"],dna:"eel",desc:"An eel’s bio-battery woven along your spine. Every bite arcs lightning to nearby prey.",perks:["+6 Bite Damage","Shock arcs 50% damage to 2 nearby foes"]},{id:"fins",branch:"locomotion",tier:1,name:"Hydro Fins",icon:"fin",cost:1,requires:[],dna:null,desc:"Broad, flexible fins and a deeper tail fan. The first step from drifting to hunting.",perks:["+14% Swim Speed"]},{id:"torpedo",branch:"locomotion",tier:2,name:"Torpedo Frame",icon:"torpedo",cost:2,requires:["fins"],dna:"barracuda",desc:"Barracuda muscle and a razor-keeled tail. You become the fastest thing in the water.",perks:["+24% Swim Speed","Dash cooldown reduced by 35%"]},{id:"tentacles",branch:"locomotion",tier:2,name:"Grasping Tentacles",icon:"tentacle",cost:2,requires:["fins"],dna:"squid",desc:"Squid nerve cords curl around your jaw, dragging prey closer and slowing its escape.",perks:["+0.6m Bite Reach","Bites slow prey by 40%","+15% Evolution Points"]},{id:"lure",branch:"locomotion",tier:3,name:"Abyssal Lure",icon:"lure",cost:2,requires:["fins"],dna:"angler",desc:"A glowing anglerfish lure that lights the deep and makes every kill feed you more.",perks:["+30% Evolution Points","+10% Critical Bite Chance","Bright personal glow"]},{id:"scales",branch:"defense",tier:1,name:"Iron Scales",icon:"scale",cost:1,requires:[],dna:null,desc:"Layered mineral scales that turn glancing bites into mere scratches.",perks:["+30 Max Health","+8% Damage Reduction"]},{id:"carapace",branch:"defense",tier:2,name:"Reef Carapace",icon:"shell",cost:2,requires:["scales"],dna:"turtle",desc:"A living turtle shell grafted across your back. Heavy, homely, and wonderfully hard to kill.",perks:["+30% Damage Reduction","+15 Max Health"]},{id:"spines",branch:"defense",tier:2,name:"Venom Spines",icon:"spine",cost:2,requires:["scales"],dna:"puffer",desc:"Puffer spines loaded with irritant. Anything that bites you regrets it immediately.",perks:["+20 Max Health","Attackers take 12 thorns damage"]},{id:"regen",branch:"defense",tier:3,name:"Regenerative Core",icon:"core",cost:3,requires:["scales"],dna:"jelly",desc:"A pulsing jellyfish nucleus that knits wounds shut and floods you with vitality after a kill.",perks:["+15 Max Health","Heal 10 HP per devoured creature","Regenerate 1.2 HP/s"]},{id:"titan",branch:"apex",tier:1,name:"Titan Frame",icon:"titan",cost:3,requires:[],organCount:8,dna:null,desc:"Eight organs singing in unison. Your body surges in size and power, ready to challenge the deep.",perks:["+70 Max Health","+30% Bite Damage","+15% Swim Speed","Body grows 18%"]},{id:"apex",branch:"apex",tier:2,name:"Apex Crown",icon:"crown",cost:4,requires:["titan"],dna:"leviathan",desc:"The Dreadmaw’s genetic crown. Claim it, and no creature in the ocean will ever hunt you again.",perks:["+80 Max Health","+40% Bite Damage","+20% Swim Speed","+15% Damage Reduction","ASCEND TO APEX"]}],Ms=Object.fromEntries(xn.map(i=>[i.id,i])),Ke={krill:{id:"krill",name:"Glow Krill",tier:0,role:"prey",zone:"shallows",habitat:"shelfWater",hp:5,damage:0,speed:3.6,radius:.55,count:13,respawn:[3,6],ep:1,dna:null,detect:13,range:0,attackCd:0,mass:.4,desc:"Tiny, luminous, and delicious. The bottom of every food chain."},fry:{id:"fry",name:"Reef Fry",tier:0,role:"prey",zone:"shallows",habitat:"shelfWater",hp:8,damage:0,speed:6.6,radius:.65,count:8,respawn:[5,9],ep:1,dna:null,detect:12,range:0,attackCd:0,mass:.6,desc:"A skittish reef grazer. One solid bite is usually enough."},needle:{id:"needle",name:"Needlejack",tier:1,role:"predator",zone:"shallows",habitat:"shelfWater",hp:26,damage:5,speed:9.2,radius:.85,count:2,respawn:[18,26],ep:2,dna:null,detect:23,range:2.1,attackCd:1.7,windup:.32,mass:1,desc:"A slender ambush hunter. At the start of your journey, you are its prey."},crab:{id:"crab",name:"Pincer Crab",tier:1,role:"defensive",zone:"shallows",habitat:"shelfFloor",hp:36,damage:6,speed:2.9,radius:1.1,count:4,respawn:[15,23],ep:3,dna:"crab",detect:9,range:2.4,attackCd:1.8,windup:.4,mass:2.2,desc:"A territorial reef crab. Its pincers carry the code for Crushing Claws."},puffer:{id:"puffer",name:"Spined Puffer",tier:1,role:"defensive",zone:"shallows",habitat:"shelfWater",hp:46,damage:3,speed:2.7,radius:1.15,count:3,respawn:[16,24],ep:3,dna:"puffer",detect:9,range:2,attackCd:2,windup:.45,mass:2,desc:"A slow, spiny balloon. Its DNA grows Venom Spines along your back."},jelly:{id:"jelly",name:"Lantern Jelly",tier:1,role:"drift",zone:"reef",habitat:"pitWater",hp:30,damage:4,speed:1.6,radius:1.15,count:6,respawn:[7,12],ep:3,dna:"jelly",detect:0,range:2.2,attackCd:0,windup:0,aura:!0,mass:1,desc:"A drifting lantern that stings anything straying too close. Harvest its Regenerative Core."},turtle:{id:"turtle",name:"Bulwark Turtle",tier:2,role:"defensive",zone:"reef",habitat:"pitWater",hp:96,damage:6,speed:4.2,radius:1.7,count:2,respawn:[20,30],ep:4,dna:"turtle",armor:.35,detect:9,range:2.7,attackCd:2.1,windup:.42,mass:4.5,desc:"A walking fortress. Cracks slowly, hits hard, and carries the Reef Carapace sequence."},barracuda:{id:"barracuda",name:"Razor Barracuda",tier:2,role:"predator",zone:"reef",habitat:"pitWater",hp:58,damage:8,speed:14,radius:1.05,count:3,respawn:[18,27],ep:4,dna:"barracuda",detect:28,range:2.6,attackCd:1.15,windup:.26,mass:1.8,desc:"A silver missile with an underbite. Outswims most young predators — and yields Torpedo Frame DNA."},lantern:{id:"lantern",name:"Twilight Lanternfish",tier:1,role:"prey",zone:"twilight",habitat:"pitWater",hp:9,damage:0,speed:7.6,radius:.55,count:11,respawn:[5,9],ep:2,dna:null,detect:13,range:0,attackCd:0,windup:0,mass:.4,school:!0,desc:"A drifting constellation of blue lights. Every hunter in the Twilight Rift follows the glow."},eel:{id:"eel",name:"Voltaic Eel",tier:2,role:"predator",zone:"twilight",habitat:"pitWater",hp:64,damage:9,speed:12,radius:1,count:3,respawn:[18,26],ep:4,dna:"eel",detect:27,range:2.9,attackCd:1.25,windup:.28,mass:1.8,desc:"A living current. Its glowing sacs hold the secret of the Voltaic Sac."},angler:{id:"angler",name:"Gloom Angler",tier:2,role:"predator",zone:"twilight",habitat:"pitWater",hp:78,damage:11,speed:8.8,radius:1.3,count:2,respawn:[20,28],ep:4,dna:"angler",detect:21,range:3.3,attackCd:1.6,windup:.42,mass:2.8,desc:"It fishes with light. Devour it to grow an Abyssal Lure of your own."},shark:{id:"shark",name:"Fang Shark",tier:3,role:"predator",zone:"twilight",habitat:"pitWater",hp:140,damage:14,speed:13,radius:1.7,count:3,respawn:[24,34],ep:5,dna:"shark",detect:31,range:3.3,attackCd:1.45,windup:.36,mass:6,desc:"The rift’s top hunter. Its glass teeth unlock Serrated Fangs."},squid:{id:"squid",name:"Vault Squid",tier:3,role:"predator",zone:"twilight",habitat:"pitWater",hp:118,damage:11,speed:11.5,radius:1.5,count:2,respawn:[22,32],ep:5,dna:"squid",detect:27,range:3.7,attackCd:1.35,windup:.34,mass:4.5,desc:"A velvet-purple ambusher with reaching arms. Its DNA grows Grasping Tentacles."},gulper:{id:"gulper",name:"Pale Gulper",tier:2,role:"prey",zone:"abyss",habitat:"pitWater",hp:18,damage:0,speed:6.8,radius:.95,count:8,respawn:[6,10],ep:3,dna:null,detect:12,range:0,attackCd:0,windup:0,mass:1.2,desc:"A ghost-white drifter with an enormous jaw, feeding on marine snow in the dark. The Dusk Orca’s favourite meal."},orca:{id:"orca",name:"Dusk Orca",tier:4,role:"predator",zone:"abyss",habitat:"pitWater",hp:230,damage:19,speed:14,radius:2.2,count:1,respawn:[36,50],ep:8,dna:null,detect:38,range:3.9,attackCd:1.65,windup:.4,mass:12,desc:"The Dreadmaw’s courtier. Huge, fast, and utterly without mercy."},leviathan:{id:"leviathan",name:"Dreadmaw Leviathan",tier:5,role:"boss",zone:"abyss",habitat:"boss",hp:620,damage:24,speed:11,radius:3.7,count:1,respawn:null,ep:14,dna:"leviathan",detect:60,range:5.4,attackCd:1.75,windup:.48,armor:.08,mass:40,boss:!0,desc:"The tyrant of the Abyssal Throne. Devour it to harvest the Apex Crown sequence."},minnow:{id:"minnow",name:"Dart Minnow",tier:0,role:"prey",zone:"kelp",habitat:"shelfWater",hp:6,damage:0,speed:8.4,radius:.55,count:8,respawn:[5,9],ep:1,dna:null,detect:14,range:0,attackCd:0,windup:0,mass:.4,school:!0,desc:"A quicksilver schooler that flashes between the kelp fronds. Fast, twitchy, and worth exactly one bite."},grazer:{id:"grazer",name:"Kelp Grazer",tier:1,role:"prey",zone:"kelp",habitat:"shelfWater",hp:52,damage:0,speed:4.4,radius:1.55,count:3,respawn:[22,32],ep:3,dna:null,detect:10,range:0,attackCd:0,windup:0,mass:4.2,desc:"A gentle, moss-backed browser that keeps the kelp canopy in check. Slow, meaty, and a favourite of every large hunter."},mantis:{id:"mantis",name:"Kelp Mantis",tier:2,role:"predator",zone:"kelp",habitat:"shelfWater",hp:56,damage:8,speed:12.6,radius:1,count:2,respawn:[24,34],ep:4,dna:null,detect:24,range:2.8,attackCd:1.2,windup:.24,mass:1.8,desc:"A jade blur with hammer claws. It ambushes minnows and parrotfish from the kelp — and will happily try you next."},parrot:{id:"parrot",name:"Coral Parrot",tier:1,role:"prey",zone:"coral",habitat:"shelfWater",hp:14,damage:0,speed:7.2,radius:.75,count:6,respawn:[8,14],ep:2,dna:null,detect:12,range:0,attackCd:0,windup:0,mass:.8,desc:"A jewel-bright reef grazer with a beak built for nibbling coral. When the labyrinth empties, it is the first fish to return."},moray:{id:"moray",name:"Coral Moray",tier:2,role:"predator",zone:"coral",habitat:"shelfWater",hp:68,damage:9,speed:10.5,radius:1.15,count:2,respawn:[24,34],ep:4,dna:null,detect:23,range:3,attackCd:1.35,windup:.32,mass:2.4,desc:"A ribbon of muscle that threads the coral maze. Devours parrotfish and crabs — and guards its territory with needle teeth."},sardine:{id:"sardine",name:"Silver Sardine",tier:0,role:"prey",zone:"open",habitat:"openWater",hp:5,damage:0,speed:8,radius:.5,count:10,respawn:[5,9],ep:1,dna:null,detect:13,range:0,attackCd:0,windup:0,mass:.4,school:!0,desc:"One sardine is a snack. A thousand sardines are a bait ball — and a bait ball feeds the whole open ocean."},manta:{id:"manta",name:"Drift Manta",tier:2,role:"prey",zone:"open",habitat:"openWater",hp:88,damage:0,speed:5.4,radius:2.2,count:2,respawn:[32,46],ep:5,dna:null,detect:12,range:0,attackCd:0,windup:0,mass:6.5,desc:"A wide-winged filter feeder gliding through the open blue. Harmless, enormous, and a moving feast for the abyss’s largest hunters."},shrimp:{id:"shrimp",name:"Vent Shrimp",tier:0,role:"prey",zone:"ember",habitat:"emberWater",hp:6,damage:0,speed:4.8,radius:.45,count:8,respawn:[5,8],ep:2,dna:null,detect:9,range:0,attackCd:0,windup:0,mass:.3,school:!0,desc:"Pale vent shrimp that graze the glowing bacterial mats around superheated chimneys. The foundation of the Ember food web."},embercrab:{id:"embercrab",name:"Ember Crab",tier:2,role:"defensive",zone:"ember",habitat:"emberFloor",hp:62,damage:10,speed:3.2,radius:1.2,count:2,respawn:[26,38],ep:4,dna:null,detect:10,range:2.5,attackCd:1.7,windup:.4,mass:2.6,desc:"A basalt-armoured crab with molten seams. It snaps at anything that strays near its vent."},cinder:{id:"cinder",name:"Cinder Eel",tier:3,role:"predator",zone:"ember",habitat:"emberWater",hp:108,damage:13,speed:11.8,radius:1.3,count:2,respawn:[28,40],ep:6,dna:null,detect:26,range:3.1,attackCd:1.4,windup:.34,mass:3.2,desc:"A charcoal serpent veined with living embers. It patrols the vent fields hunting shrimp and crabs — and anything warmer."}},br={plankton:{name:"Plankton",short:"Plankton",color:"#8fe9d0"},kelp:{name:"Kelp",short:"Kelp",color:"#8fd76b"},algae:{name:"Reef Algae",short:"Algae",color:"#ffb36b"},vent:{name:"Vent Bacteria",short:"Vent Mats",color:"#ff8a4c"},snow:{name:"Marine Snow",short:"Marine Snow",color:"#a8bcff"}},Fn={krill:{diet:{plankton:.85,algae:.15},growth:.075,hit:.055},fry:{diet:{plankton:.55,algae:.45},growth:.08,hit:.075},minnow:{diet:{plankton:1},growth:.09,hit:.07},sardine:{diet:{plankton:1},growth:.1,hit:.065},grazer:{diet:{kelp:.85,algae:.15},growth:.045,hit:.16},parrot:{diet:{algae:.8,plankton:.2},growth:.065,hit:.085},manta:{diet:{plankton:.8,algae:.2},growth:.04,hit:.2},shrimp:{diet:{vent:1},growth:.085,hit:.065},embercrab:{diet:{vent:.6,snow:.4},growth:.055,hit:.16},needle:{diet:{krill:.4,fry:.35,minnow:.25},growth:.055,hit:.16},crab:{diet:{plankton:.5,krill:.5},growth:.05,hit:.12},puffer:{diet:{algae:.6,plankton:.4},growth:.05,hit:.12},jelly:{diet:{plankton:.55,snow:.45},growth:.06,hit:.12},turtle:{diet:{kelp:.45,algae:.4,snow:.15},growth:.04,hit:.16},mantis:{diet:{minnow:.5,grazer:.25,fry:.25},growth:.05,hit:.16},barracuda:{diet:{jelly:.7,sardine:.2,parrot:.1},growth:.045,hit:.16},moray:{diet:{parrot:.6,crab:.25,snow:.15},growth:.04,hit:.16},lantern:{diet:{snow:.75,plankton:.25},growth:.1,hit:.085},eel:{diet:{lantern:.6,angler:.12,squid:.12,snow:.16},growth:.04,hit:.15},angler:{diet:{lantern:.62,eel:.12,squid:.12,snow:.14},growth:.035,hit:.17},shark:{diet:{lantern:.35,eel:.2,angler:.2,squid:.2,barracuda:.05},growth:.028,hit:.2},squid:{diet:{lantern:.62,eel:.12,angler:.12,snow:.14},growth:.035,hit:.17},gulper:{diet:{snow:.8,plankton:.2},growth:.085,hit:.13},orca:{diet:{gulper:.65,shark:.15,manta:.1,turtle:.1},growth:.018,hit:.25},cinder:{diet:{shrimp:.72,embercrab:.18,snow:.1},growth:.04,hit:.17},leviathan:{diet:{gulper:.5,orca:.5},growth:0,hit:0}},rx=[{id:"bloom",name:"Plankton Bloom",short:"PLANKTON BLOOM",icon:"sun",duration:32,resources:{plankton:.36},growth:1.7,desc:"Plankton surges across the sunlit waters. Prey populations boom — and every predator follows."},{id:"baitball",name:"Bait Ball",short:"BAIT BALL",icon:"school",duration:30,zones:["open"],resources:{plankton:.18},growth:2.1,spawn:{sardine:5,minnow:3},desc:"A shimmering storm of baitfish masses in the Open Blue. Hunters are closing in from every side."},{id:"kelpbloom",name:"Kelp Bloom",short:"KELP BLOOM",icon:"kelp",duration:34,resources:{kelp:.34,algae:.22},growth:1.8,desc:"Warm currents feed the kelp canopy and coral gardens. Grazers and reef fish are thriving."},{id:"frenzy",name:"Feeding Frenzy",short:"FEEDING FRENZY",icon:"jaw",duration:28,predatorBoost:.16,growth:1.55,desc:"Hunters are on the move. Predator populations surge across the reef drop and the open blue."},{id:"vent",name:"Vent Eruption",short:"VENT ERUPTION",icon:"flame",duration:34,zones:["ember"],resources:{vent:.5},growth:2.2,spawn:{shrimp:4},desc:"Superheated plumes erupt from the Ember Vents. Chemosynthetic life swarms in the glow."},{id:"migration",name:"Great Migration",short:"GREAT MIGRATION",icon:"current",duration:36,resources:{plankton:.16,kelp:.12,algae:.12,vent:.16},growth:1.65,spawn:{sardine:4,minnow:4,shrimp:3},desc:"A warm current sweeps through every biome, carrying larvae and baitfish to new hunting grounds."}],os=[{at:0,label:"DRIFTING FRY"},{at:1,label:"REEF HUNTER"},{at:3,label:"RIFT STALKER"},{at:6,label:"DEEP TERROR"},{at:8,label:"TITAN FRAME"},{at:9,label:"APEX PREDATOR"}];function Cl(i){const t=i.length;return i.includes("apex")?os[5].label:i.includes("titan")?os[4].label:t>=6?os[3].label:t>=3?os[2].label:t>=1?os[1].label:os[0].label}const ke=Math.PI*2;function tf(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Xa(i){const t=Math.max(0,Math.min(1,i));return t*t*(3-2*t)}function be(i,t){const e=Math.round(i/3)*3,n=Math.round(t/3)*3,s=Math.hypot(e,n),a=-27+Math.sin(e*.13)*1.2+Math.cos(n*.17)*1.1+Math.sin((e+n)*.07)*.8,r=-122+Math.sin(e*.21+1.3)*1.6+Math.cos(n*.19)*1.5;if(s<=25.5)return Math.round(r);if(s>=35)return Math.round(a);const o=(s-25.5)/9.5;return Math.round(r+(a-r)*Xa(o))}function ox(){const i=new W;for(let t=-21;t<=21;t++)for(let e=-21;e<=21;e++){const n=t*3,s=e*3;if(Math.hypot(n,s)>Al)continue;const a=be(n,s),r=Math.sin(n*1.7+s*.9)+Math.cos(s*1.3-n*.6);let o,l;if(a>-40){const f=ad(n,s);f==="kelp"?r>1.2?(o=r>1.75?"#6f8f7c":"#4c7c5e",l="#405a4c"):(o=r>0?"#628a5a":r>-.8?"#527a57":"#7a9a63",l="#3f5a48"):f==="coral"?r>1.15?(o=r>1.7?"#a58aa8":"#d693a0",l="#7d5f7a"):(o=r>0?"#d9aba0":r>-.8?"#c88f9c":"#e6c9ae",l="#9c737d"):r>.95?(o=r>1.55?"#7f8f95":"#5f9c72",l="#6d6f78"):(o=r>0?"#d9b97a":r>-.8?"#c8a66a":"#e3c88e",l="#a1875f")}else if(a>-108){const f=Math.max(0,Math.min(1,(-a-40)/68)),c=new Ct("#536a7c"),u=new Ct("#242b58");c.lerp(u,f),o=`#${c.getHexString()}`,l=`#${c.clone().multiplyScalar(.72).getHexString()}`}else o=r>.9?"#5a2c25":r>0?"#3b2025":r>-.9?"#2c171d":"#4a1e18",r<-1.55?o="#d94a26":r<-1.28&&(o="#8c2f1c"),l="#150c11";i.box(n,a-.9,s,2.95,1.8,2.95,o),i.box(n,a-2.7,s,2.95,1.8,2.95,l),i.box(n,a-4.5,s,2.95,1.8,2.95,l),i.box(n,a-6.3,s,2.95,1.8,2.95,l)}return Ae(i,1,Se.regular)}const yn=[{main:"#ff6f91",dark:"#d94f7c",tip:"#ffd1dd",base:"#6d5f7d"},{main:"#ff8c42",dark:"#d96a2c",tip:"#ffe3a2",base:"#6f6076"},{main:"#9d6bff",dark:"#7744d6",tip:"#e5d4ff",base:"#5e5f82"},{main:"#2ec4b6",dark:"#179c9c",tip:"#d4fff9",base:"#5d6d7c"},{main:"#f25f5c",dark:"#c23f4c",tip:"#ffd6c4",base:"#6d5d76"}];function Na(i,t,e=!1){const n=new W,s=new W;n.box(0,.25,0,2.4,1.1,2.4,t.base),n.box(.6,.75,.4,1.4,.6,1.4,"#7b6b86");const a=3+Math.floor(i()*3),r=e?7:5;for(let l=0;l<a;l++){const f=l/a*ke+i()*.7,c=r+Math.floor(i()*5),u=1.4+i()*2.5;let d=Math.cos(f)*.55,p=Math.sin(f)*.55,h=.9;for(let x=0;x<c;x++){const m=x/Math.max(1,c-1),g=x===c-1?t.tip:x%3===0?t.dark:t.main,v=.82-m*.14;if(n.box(d,h,p,v,.84,v,g),x===Math.floor(c*.55)&&i()>.25){const w=f+(i()>.5?1:-1)*(.8+i()*.5);let S=d,A=p,y=h;const _=2+Math.floor(i()*3);for(let E=0;E<_;E++)S+=Math.cos(w)*.7,A+=Math.sin(w)*.7,y+=.7,n.box(S,y,A,.66,.68,.66,E===_-1?t.tip:t.main)}h+=.82,d+=Math.cos(f)*u*m*.55,p+=Math.sin(f)*u*m*.55}(t.main==="#9d6bff"||t.main==="#2ec4b6")&&s.box(d,h-.35,p,.5,.5,.5,t.tip)}const o=new St;return o.add(Ae(n,.55,Se.regular)),s.items.length&&o.add(Ae(s,.55,Se.glow)),o}function ao(i,t,e){const n=new W;return n.box(0,.3,0,4.4,.8,4.4,"#676a7e"),n.ellipsoid(0,.9,0,2.8,2,2.8,(s,a,r)=>Math.sin(s*1.7+r*1.1)+Math.cos(r*1.9-s*.7)>.5?t:e,(s,a)=>a>=-1),Ae(n,.52,Se.regular)}function Ua(i,t){const e=new W,n=new W;e.box(0,.25,0,2.8,1,2.8,t.base);const s=4+Math.floor(i()*3);for(let r=0;r<s;r++){const o=i()*ke,l=.3+i()*1.1,f=Math.cos(o)*l,c=Math.sin(o)*l,u=4+Math.floor(i()*5);for(let d=0;d<u;d++){const p=.9-d*.04;e.box(f,1+d*.82,c,p,.86,p,d===u-1?t.tip:d%2?t.main:t.dark)}r%2===0&&n.box(f,1.1+u*.82,c,.45,.3,.45,t.tip)}const a=new St;return a.add(Ae(e,.5,Se.regular)),n.items.length&&a.add(Ae(n,.5,Se.glow)),a}function Fa(i){const t=new W,e=1.6+i()*1.8,n=1+i()*1.8;return t.ellipsoid(0,.2,0,e,n,e*(.8+i()*.3),(s,a,r)=>(s*3+r*5+a*7+60)%4===0?"#6e8394":a>=1?"#8299a5":"#566b7b",(s,a)=>a>=-1),Ae(t,.62,Se.regular)}function ef(){const i=new W,t=new W,e=["#59657f","#6d7a95","#4a5570"];for(const s of[-1,1]){for(let a=0;a<8;a++){const r=s*(4.6-Math.sin(a/8*Math.PI)*1);i.box(r,.55+a*1,0,1.35,1.02,1.35,e[(a+(s>0?1:0))%3]),a%3===0&&i.box(r+s*.3,.55+a*1,.4,1.7,.55,1,"#7b8aa3")}i.box(s*4.3,1.9,1,.5,1.6,.5,"#ff7ea1"),i.box(s*4.1,2.8,1.2,.45,1,.45,"#ffc2d4"),i.box(s*3.8,6.7,-.7,.55,1.4,.55,"#2ec4b6"),t.box(s*3.8,7.5,-.7,.4,.4,.4,"#c9fff8")}for(let s=-3.7;s<=3.7;s+=1.05){const a=Math.abs(s)<2?.2:0;i.box(s,8.85+a,0,1.05,1,1.25,e[Math.round(Math.abs(s)*2)%3])}for(const s of[-2.4,-.9,1.2,2.8]){const a=2+Math.floor(Math.abs(s)*1.2);for(let r=0;r<a;r++)i.box(s+Math.sin(r*1.3)*.25,7.9-r*.85,.25,.36,.72,.36,r%2?"#4aa87a":"#7bc47f")}const n=new St;return n.add(Ae(i,.8,Se.regular)),n.add(Ae(t,.8,Se.glow)),n}function ro(i){const t=new St,e=[],n=5+Math.floor(i()*3),s=["#2c9a6b","#3eb377","#56c271","#8fd76b"];let a=t;for(let o=0;o<n;o++){const l=new St;l.position.y=o===0?.05:1.55,a.add(l),a=l,e.push(l);const f=new W;f.box(0,.78,0,.44,1.75,.44,s[o%s.length]);const c=o%2===0?1:-1;f.box(c*.65,.8,0,1.05,.28,.72,"#7bc96f"),f.box(c*1.05,1.15+i()*.25,.1,.5,.62,.55,"#a4de6a"),o>1&&f.box(-c*.55,.3,.1,.8,.22,.6,"#58b96f"),l.add(Ae(f,1,Se.regular))}const r=new W;return r.box(0,.85,0,.5,1.1,.5,"#9fe375"),r.box(.35,1.25,0,.45,.5,.45,"#c7ef8b"),a.add(Ae(r,1,Se.regular)),{group:t,segments:e,phase:i()*ke,amp:.038+i()*.025}}function lx(i,t){const e=new St,n=new W,s=new W;n.box(0,.3,0,3.4,1.1,3.4,"#131a33");const a=2+Math.floor(i()*3);for(let r=0;r<a;r++){const o=i()*ke,l=i()*1.2;let f=Math.cos(o)*l,c=Math.sin(o)*l;const u=3+Math.floor(i()*4);for(let d=0;d<u;d++)n.box(f,.9+d*.85,c,1-d*.08,.88,1-d*.08,d%2?"#232e58":"#1a2348"),f+=(i()-.5)*.18,c+=(i()-.5)*.18;s.box(f,.9+u*.85,c,.62,.9,.62,t[0]),s.box(f+.35,.9+u*.85+.25,c,.38,.45,.38,t[1])}return e.add(Ae(n,.75,Se.regular)),e.add(Ae(s,.75,Se.glow)),e}function cx(){const i=new W,t=new W,e=["#9aa9bd","#c4d0dd","#73829a"];for(let s=0;s<5;s++){const a=-5+s*2.6,r=5.4-Math.abs(s-2)*.55,o=8.5-Math.abs(s-2)*.7,l=9;for(const f of[-1,1])for(let c=0;c<=l;c++){const u=c/l,d=f*r*Math.cos(u*Math.PI*.5),p=o*Math.sin(u*Math.PI*.5)+.3;i.box(d,p,a+f*u*.45,1-u*.25,.95-u*.2,1-u*.2,e[(c+s)%3])}t.box(dx(s)*(r-.6),4.6+s%2*1.6,a,.4,.45,.45,s%2?"#7df9ff":"#ff9d5c")}for(let s=-7;s<=7;s+=1.2)i.box(0,.35,s,1.2,.62,.92,e[Math.abs(Math.round(s))%3]);const n=new St;return n.add(Ae(i,.86,Se.regular)),n.add(Ae(t,.86,Se.glow)),n}function fx(i){const t=new St,e=new W,n=new W,s=["#2a161b","#3b2025","#1d1015","#4a262a"];e.box(0,.35,0,5,1,5,"#261419"),e.box(.4,.95,-.3,3.8,.8,3.8,"#321b21");const a=3+Math.floor(i()*2);for(let r=0;r<a;r++){const o=r/a*ke+i()*.8,l=r===0?0:.8+i()*1.1;let f=Math.cos(o)*l,c=Math.sin(o)*l;const u=(r===0?13:8)+Math.floor(i()*5);for(let d=0;d<u;d++){const h=1.35-d/Math.max(1,u-1)*.85,x=s[(d+r)%s.length];e.box(f,1.2+d*.9,c,h,.92,h,x),d>2&&d%3===r%3&&n.box(f+(i()>.5?h*.42:-h*.42),1.2+d*.9,c,.26,.34,.5,d%2?"#ff6b3a":"#ffb347"),f+=(i()-.5)*.22,c+=(i()-.5)*.22}n.box(f,1.35+u*.9,c,.95,.55,.95,"#ff7a3c"),n.box(f,1.68+u*.9,c,.6,.42,.6,"#ffe08a");for(let d=0;d<3;d++)n.box(f+(i()-.5)*.9,2.2+u*.9+d*.75,c+(i()-.5)*.9,.28,.28,.28,d===2?"#ffe9b0":"#ff9d4c")}for(let r=0;r<3;r++){const o=i()*ke,l=Math.cos(o)*(2.2+i()*.8),f=Math.sin(o)*(2.2+i()*.8),c=2+Math.floor(i()*3);for(let u=0;u<c;u++)e.box(l,.8+u*.72,f,.62-u*.08,.74,.62-u*.08,u%2?"#5c3b42":"#3e272e");n.box(l,.95+c*.72,f,.36,.36,.36,"#ffb347")}return t.add(Ae(e,.78,Se.regular)),t.add(Ae(n,.78,Se.glow)),t}function dx(i){return i%2===0?1:-1}const ux=[{d:0,zone:Pe.shallows},{d:26,zone:Pe.shallows},{d:36,zone:Pe.reef},{d:54,zone:Pe.reef},{d:66,zone:Pe.twilight},{d:82,zone:Pe.twilight},{d:94,zone:Pe.abyss},{d:104,zone:Pe.abyss},{d:113,zone:Pe.ember},{d:165,zone:Pe.ember}];class hx{constructor(t){this.canvas=t,this.renderer=new id({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor("#0a4a63",1),this.renderer.toneMapping=mr,this.renderer.toneMappingExposure=1.06,this.renderer.outputColorSpace=en,this.scene=new Df,this.scene.fog=new bl("#15758f",30,128),this.camera=new pn(55,1,.1,260),this.camera.position.set(-44,-7,-9),this.envKeys=ux.map(e=>({d:e.d,top:new Ct(e.zone.top),horizon:new Ct(e.zone.horizon),bottom:new Ct(e.zone.bottom),fogNear:e.zone.fogNear,fogFar:e.zone.fogFar})),this._c1=new Ct,this._c2=new Ct,this._c3=new Ct,this.zoneColors={};for(const e of vs)this.zoneColors[e.id]={top:new Ct(e.top),horizon:new Ct(e.horizon),bottom:new Ct(e.bottom)};this.kelp=[],this.rays=[],this.glowMeshes=[],this.emberLights=[],this.time=0,this.buildSky(),this.buildLights(),this.buildTerrainAndProps(),this.buildSurface(),this.buildRays(),this.buildParticles(),this.updateEnvironment(10,0,this.camera)}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),this.renderer.setSize(t,e,!1)}buildSky(){const t=new El(190,24,16),e=new Zn({side:nn,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new Ct("#42b9cb")},uHorizon:{value:new Ct("#15758f")},uBottom:{value:new Ct("#0a465e")},uSun:{value:new Ct("#e8ffff")},uDay:{value:1}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uTop;
        uniform vec3 uHorizon;
        uniform vec3 uBottom;
        uniform vec3 uSun;
        uniform float uDay;
        varying vec3 vDir;
        void main() {
          vec3 d = normalize(vDir);
          vec3 col;
          if (d.y >= 0.0) {
            col = mix(uHorizon, uTop, pow(clamp(d.y, 0.0, 1.0), 0.55));
          } else {
            col = mix(uHorizon, uBottom, pow(clamp(-d.y, 0.0, 1.0), 0.5));
          }
          float sun = pow(max(dot(d, normalize(vec3(0.18, 0.95, 0.28))), 0.0), 10.0);
          float glow = pow(max(dot(d, normalize(vec3(0.18, 0.95, 0.28))), 0.0), 2.5);
          col += uSun * (sun * 0.5 + glow * 0.1) * uDay;
          gl_FragColor = vec4(col, 1.0);
        }
      `});this.sky=new sn(t,e),this.sky.renderOrder=-20,this.sky.frustumCulled=!1,this.scene.add(this.sky)}buildLights(){this.hemi=new Hf("#c1f5ff","#17425a",1.75),this.scene.add(this.hemi),this.sun=new el("#e4fbff",2.6),this.sun.position.set(22,70,18),this.scene.add(this.sun),this.ambient=new sh("#3c7fa6",.5),this.scene.add(this.ambient)}buildTerrainAndProps(){const t=tf(20261226);this.terrain=ox(),this.terrain.frustumCulled=!1,this.scene.add(this.terrain);const e=[],n=(w,S,A,y=0)=>{const _=be(w,S)+y;A.position.set(w,_,S),this.scene.add(A),e.push({x:w,z:S})},s=(w,S,A)=>{const y=js+(Mr[w]||0)+A;return{x:Math.cos(y)*S,z:Math.sin(y)*S}},a=[[-46.5,13.5,0,!1,.7],[-38.8,12,1,!0,2.2],[-51.8,10.5,2,!1,4.1],[-33.2,13.5,3,!1,1],[-42,19.5,1,!1,3.3],[-48.2,20.5,0,!0,5.2],[-37,26.5,2,!0,.4],[-52.5,27,3,!1,2.7],[-45.5,31.5,0,!0,1.5],[-33.5,34,1,!1,4.6],[-56,17,4,!1,.2],[-29.5,22,3,!1,2.9],[-47,-8,2,!1,1.1],[-39,-11,1,!0,3.8],[-53.5,-3,3,!1,5]];for(const[w,S,A,y,_]of a){const E=Na(t,yn[A],y);E.rotation.y=_,n(w,S,E)}const r=[[-49.5,16.5,"#8fd694","#5aa979"],[-36,17.5,"#ffb36b","#f0784f"],[-43.8,25.5,"#c7a6ff","#8a63d9"]];for(const[w,S,A,y]of r)n(w,S,ao(t,A,y));const o=[[-53,20.5,2],[-40,29.5,0],[-57,9,3],[-31.5,27.5,1]];for(const[w,S,A]of o){const y=Ua(t,yn[A]);y.rotation.y=t()*ke,n(w,S,y)}const l=ef();l.rotation.y=.35,n(-49.5,25.5,l);for(const[w,S,A]of[[-41,15.5,.55],[-53,13.5,.62],[-36.5,20.5,.5],[-55,23,.58]]){const y=ro(t);y.group.scale.setScalar(A),y.group.position.set(w,be(w,S),S),this.scene.add(y.group),this.kelp.push(y),e.push({x:w,z:S})}for(let w=0;w<11;w++){const S=(t()*2-1)*di*.78,A=37.5+t()*20,{x:y,z:_}=s("kelp",A,S),E=ro(t);E.group.scale.setScalar(.78+t()*.28),E.group.position.set(y,be(y,_),_),this.scene.add(E.group),this.kelp.push(E),e.push({x:y,z:_})}for(let w=0;w<4;w++){const S=(t()*2-1)*di*.7,{x:A,z:y}=s("kelp",38+t()*18,S),_=Fa(t);_.rotation.y=t()*ke,n(A,y,_)}for(let w=0;w<15;w++){const S=(t()*2-1)*di*.8,{x:A,z:y}=s("coral",37.5+t()*20,S),_=t();let E;_<.5?E=Na(t,yn[Math.floor(t()*yn.length)],t()>.5):_<.72?E=ao(t,["#ff8fb8","#ffb36b","#c7a6ff","#7be0d1"][Math.floor(t()*4)],["#b45c8f","#e0784f","#8a63d9","#3c9f9c"][Math.floor(t()*4)]):_<.92?E=Ua(t,yn[Math.floor(t()*yn.length)]):E=Fa(t),E.rotation.y=t()*ke,n(A,y,E)}for(let w=0;w<2;w++){const{x:S,z:A}=s("coral",43+w*9,(w===0?-1:1)*.42),y=ef();y.rotation.y=t()*ke,n(S,A,y)}const f=(w,S,A)=>e.some(y=>Math.hypot(y.x-w,y.z-S)<A),c=[{zone:"shallows",count:12,mix:["coral","coral","kelp","boulder","brain"]},{zone:"kelp",count:9,mix:["kelp","kelp","kelp","kelp","boulder"]},{zone:"coral",count:16,mix:["coral","coral","coral","brain","tube","boulder"]}];for(const w of c){let S=0,A=0;for(;S<w.count&&A++<160;){const y=(t()*2-1)*di*.9,_=36.5+t()*22,{x:E,z:F}=s(w.zone,_,y);if(Math.hypot(E-Je.x,F-Je.z)<7.5||f(E,F,4.2))continue;const C=w.mix[Math.floor(t()*w.mix.length)];let T,P=null;C==="coral"?T=Na(t,yn[Math.floor(t()*yn.length)],t()>.68):C==="kelp"?(P=ro(t),P.group.scale.setScalar(w.zone==="kelp"?.66+t()*.38:.48+t()*.32),T=P.group):C==="boulder"?T=Fa(t):C==="tube"?T=Ua(t,yn[Math.floor(t()*yn.length)]):T=ao(t,"#ffb36b","#e6d08a"),T.rotation.y=t()*ke,T.position.set(E,be(E,F),F),this.scene.add(T),P&&this.kelp.push(P),e.push({x:E,z:F}),S++}}for(let w=0;w<14;w++){const S=w/14*ke+t()*.3,A=31+t()*4,y=Math.cos(S)*A,_=Math.sin(S)*A,E=w%3===0?Na(t,yn[w%5],!0):w%3===1?Fa(t):Ua(t,yn[(w+2)%5]);E.position.set(y,be(y,_),_),E.rotation.y=t()*ke,this.scene.add(E)}const u=[["#7df9ff","#e6ffff"],["#ff8a5c","#ffe0a2"],["#c084fc","#f2e4ff"],["#62f5c8","#e6fff5"]];for(let w=0;w<11;w++){const S=w/11*ke+t()*.4,A=6+t()*19,y=Math.cos(S)*A,_=Math.sin(S)*A;if(Math.hypot(y-Yn.x,_-Yn.z)<5.5)continue;const E=lx(t,u[w%u.length]);E.position.set(y,be(y,_),_),E.rotation.y=t()*ke,this.scene.add(E)}const d=cx();d.position.set(-1.5,be(-1.5,6.5),6.5),d.rotation.y=.22,this.scene.add(d),this.emberLights=[];const p=[];let h=0,x=0;for(;h<10&&x++<80;){const w=t()*ke,S=4.5+t()*18.5,A=Math.cos(w)*S,y=Math.sin(w)*S;if(Math.hypot(A-Yn.x,y-Yn.z)<5||p.some(E=>Math.hypot(E.x-A,E.z-y)<5.5))continue;const _=fx(t);_.position.set(A,be(A,y),y),_.rotation.y=t()*ke,_.scale.setScalar(.9+t()*.35),this.scene.add(_),p.push({x:A,z:y}),h++}const m=["#ff7a3c","#ffb347","#ff4a26"];for(let w=0;w<Math.min(3,p.length);w++){const S=p[w*3]||p[w],A=new Gs(m[w%m.length],58,32,2);A.position.set(S.x,be(S.x,S.z)+7.5,S.z),this.scene.add(A),this.emberLights.push(A)}const g=new Gs("#7df9ff",55,34,2);g.position.set(-10,-108,-9),this.scene.add(g);const v=new Gs("#ff8a5c",50,32,2);v.position.set(9,-112,8),this.scene.add(v),this.deepLights=[g,v]}buildSurface(){const t=new xs(240,240,1,1);t.rotateX(Math.PI/2);const e=new Zn({transparent:!0,depthWrite:!1,side:mn,fog:!1,uniforms:{uTime:{value:0},uDeep:{value:new Ct("#0a6a82")},uBright:{value:new Ct("#c8fbff")},uOpacity:{value:.5}},vertexShader:`
        varying vec2 vWorld;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uDeep;
        uniform vec3 uBright;
        uniform float uOpacity;
        varying vec2 vWorld;
        void main() {
          vec2 p = vWorld * 0.085;
          float t = uTime * 0.5;
          float w = sin(p.x * 1.6 + t) + sin(p.y * 2.0 - t * 1.2) + sin((p.x + p.y) * 1.2 + t * 0.7);
          float caustic = pow(max(0.0, sin(p.x * 3.2 + w) * sin(p.y * 2.8 - w * 0.8)), 2.0);
          float ripple = 0.5 + 0.5 * sin(p.x * 0.8 + p.y * 1.1 + uTime * 0.6);
          vec3 col = mix(uDeep, uBright, caustic * 0.75 + ripple * 0.15);
          gl_FragColor = vec4(col, (0.34 + caustic * 0.4 + ripple * 0.1) * uOpacity);
        }
      `});this.surfaceMat=e;const n=new sn(t,e);n.position.y=2.6,n.renderOrder=-5,this.scene.add(n)}buildRays(){const t=tf(77123),e=()=>new Zn({transparent:!0,depthWrite:!1,side:mn,blending:us,fog:!1,uniforms:{uTime:{value:0},uOpacity:{value:.7},uPhase:{value:t()*ke},uColor:{value:new Ct("#b8fbff")}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform float uTime;
          uniform float uOpacity;
          uniform float uPhase;
          uniform vec3 uColor;
          varying vec2 vUv;
          void main() {
            float x = abs(vUv.x - 0.5) * 2.0;
            float beam = pow(max(0.0, 1.0 - x), 2.4);
            float topFade = smoothstep(0.0, 0.12, vUv.y);
            float bottomFade = 1.0 - smoothstep(0.35, 1.0, vUv.y);
            float shimmer = 0.7 + 0.3 * sin(uTime * 0.9 + vUv.x * 8.0 + uPhase);
            gl_FragColor = vec4(uColor * (0.75 + 0.25 * vUv.y), beam * topFade * bottomFade * shimmer * uOpacity * 0.13);
          }
        `}),n=[[-44,12,6.5,55,.2],[-36,22,5,48,1],[-51,24,7.5,60,2.1],[-40,34,5.5,52,.5],[-55,8,4.5,46,1.7],[-31,15,5,50,2.6],[-47,-2,5.5,52,.9],[-39,-9,4.5,44,1.4],[-58,30,6.5,54,.1],[-28,30,5,48,2.3],[-53,40,5,46,1.1],[-36,42,6,54,.7],[-46,20,3.6,40,2.9],[24,26,6,50,.4],[34,-20,5.5,52,1.9]];for(const[s,a,r,o,l]of n){const f=e();f.uniforms.uPhase.value=l;const c=new xs(1,1,1,1),u=new sn(c,f);u.position.set(s,2.8-o/2,a),u.scale.set(r,o,1),u.rotation.y=(t()-.5)*1.3,u.renderOrder=2,u.userData.baseYaw=u.rotation.y,u.userData.phase=l,u.userData.baseOpacity=.75+t()*.35,this.scene.add(u),this.rays.push(u)}}buildParticles(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.8)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=new $u(t);s.colorSpace=en;const a=(r,o,l,f,c,u)=>{const d=new Float32Array(r*3),p=new Float32Array(r*3),h=[],x=[new Ct("#c9fff8"),new Ct("#8be9ff"),new Ct("#fff4c7"),new Ct("#b8c7ff")];for(let w=0;w<r;w++){d[w*3]=(Math.random()*2-1)*o,d[w*3+1]=(Math.random()*2-1)*o,d[w*3+2]=(Math.random()*2-1)*o;const S=x[Math.floor(Math.random()*x.length)];p[w*3]=S.r,p[w*3+1]=S.g,p[w*3+2]=S.b,h.push({vx:(Math.random()-.5)*.35,vy:c+Math.random()*(u-c),vz:(Math.random()-.5)*.35})}const m=new fn;m.setAttribute("position",new An(d,3)),m.setAttribute("color",new An(p,3));const g=new Ff({size:l,map:s,transparent:!0,opacity:f,depthWrite:!1,blending:us,vertexColors:!0,sizeAttenuation:!0,fog:!1}),v=new qu(m,g);return v.frustumCulled=!1,this.scene.add(v),{points:v,positions:d,data:h,half:o,count:r,geo:m}};this.dust=a(850,25,.2,.75,.12,.5),this.bubbles=a(120,22,.42,.5,.35,.9)}updateParticles(t,e){const n=s=>{const{positions:a,data:r,half:o,count:l,geo:f}=s;for(let c=0;c<l;c++){const u=r[c];let d=a[c*3]+u.vx*t,p=a[c*3+1]+u.vy*t,h=a[c*3+2]+u.vz*t;p>o&&(p-=o*2),d>o&&(d-=o*2),d<-o&&(d+=o*2),h>o&&(h-=o*2),h<-o&&(h+=o*2),a[c*3]=d,a[c*3+1]=p,a[c*3+2]=h}f.attributes.position.needsUpdate=!0,s.points.position.copy(e.position)};n(this.dust),n(this.bubbles)}updateAmbient(t,e,n,s){this.time=t;const a=Xa(1-s/92);this.sky.position.copy(n.position),this.sky.material.uniforms.uTime&&(this.sky.material.uniforms.uTime.value=t),this.surfaceMat.uniforms.uTime.value=t,this.surfaceMat.uniforms.uOpacity.value=.15+a*.5;for(const r of this.rays)r.material.uniforms.uTime.value=t,r.material.uniforms.uOpacity.value=r.userData.baseOpacity*a,r.rotation.y=r.userData.baseYaw+Math.sin(t*.09+r.userData.phase)*.18,r.visible=a>.015;for(const r of this.kelp)r.segments.forEach((o,l)=>{o.rotation.z=Math.sin(t*.85+r.phase+l*.36)*r.amp*(.5+l*.11),o.rotation.x=Math.cos(t*.7+r.phase*1.3+l*.3)*r.amp*.6});this.deepLights&&(this.deepLights[0].intensity=48+Math.sin(t*1.7)*10,this.deepLights[1].intensity=44+Math.sin(t*1.3+1.5)*10);for(let r=0;r<this.emberLights.length;r++)this.emberLights[r].intensity=50+Math.sin(t*(2.1+r*.37)+r*1.7)*16;this.updateParticles(e,n)}updateEnvironment(t,e,n,s=null){const a=this.envKeys;let r=a[0],o=a[a.length-1];for(let x=0;x<a.length-1;x++)if(t>=a[x].d&&t<=a[x+1].d){r=a[x],o=a[x+1];break}t<=a[0].d&&(o=r),t>=a[a.length-1].d&&(r=o);const l=r===o?0:Math.max(0,Math.min(1,(t-r.d)/(o.d-r.d)));this._c1.copy(r.top).lerp(o.top,l),this._c2.copy(r.horizon).lerp(o.horizon,l),this._c3.copy(r.bottom).lerp(o.bottom,l);let f=r.fogNear+(o.fogNear-r.fogNear)*l,c=r.fogFar+(o.fogFar-r.fogFar)*l;const u=s&&t<32?this.zoneColors[s.id]:null;if(u){const x=s.id==="shallows"?.25:.52;this._c1.lerp(u.top,x),this._c2.lerp(u.horizon,x),this._c3.lerp(u.bottom,x),f+=(s.fogNear-f)*.6,c+=(s.fogFar-c)*.6}const d=this.sky.material.uniforms;d.uTop.value.copy(this._c1),d.uHorizon.value.copy(this._c2),d.uBottom.value.copy(this._c3);const p=Xa(1-t/92);d.uDay.value=.15+p*.85,this.scene.fog.color.copy(this._c2),this.scene.fog.near=f,this.scene.fog.far=c,this.renderer.setClearColor(this._c2,1);const h=Math.max(0,Math.min(1,t/105));this.hemi.intensity=1.85-h*1.15,this.hemi.color.setRGB(.76-h*.5,.96-h*.44,1-h*.26),this.hemi.groundColor.setRGB(.09-h*.04,.26-h*.14,.35-h*.1),this.sun.intensity=2.7*(1-Xa(h*1.25))+.18,this.ambient.intensity=.5-h*.12}render(){this.renderer.render(this.scene,this.camera)}}function rd(i=[]){const t=T=>i.includes(T),n=(t("titan")?1.18:1)*(t("apex")?1.16:1),s=new St,a=new St;s.add(a);const r=new W,o=new W,l=(T,P=0)=>2.05*Math.sqrt(Math.max(.06,1-(P/1.9)**2-(T/4)**2)),f=T=>1.9*Math.sqrt(Math.max(.04,1-(T/4)**2));r.ellipsoid(0,0,0,2.05,1.9,4,(T,P,I)=>P<=-1?P===-2?"#ffd48f":"#ffe8b0":P>=1?I>2?"#118896":"#0d7a8a":I<-2?"#15a6a3":"#19c4b5");for(const T of[-1,1])r.box(T*1.95,-.15,-.4,.42,.5,2.7,"#6ff3df"),r.box(T*1.35,-.45,3.05,.5,.75,.75,"#22cbbc");if(r.box(0,0,4.2,1.15,.9,.55,"#0f8493"),r.box(0,.2,4.42,.55,.35,.25,"#ffd166"),Vt(r,1.58,.8,2.2,1,{s:.86,brow:"#0a5d6b"}),Vt(r,-1.58,.8,2.2,-1,{s:.86,brow:"#0a5d6b"}),r.box(0,2.15,.1,.5,1.3,1.6,"#ff9f43"),r.box(0,2.98,-.28,.5,.95,1.05,"#ffb454"),r.box(0,3.62,-.62,.48,.6,.6,"#ffd166"),r.box(0,-2.18,-1.9,.45,.75,1,"#ff9f43"),t("fins")&&(r.box(0,2.3,.25,.55,1.5,2.3,"#ff9f43"),r.box(0,3.25,-.2,.52,1.1,1.5,"#ffb454"),r.box(0,4.05,-.65,.5,.85,.9,"#ffd166"),r.box(.32,2.75,-.15,.2,.95,1.2,"#59e6dc"),r.box(-.32,2.75,-.15,.2,.95,1.2,"#59e6dc")),t("torpedo")&&(r.box(0,2.05,-2.2,.5,.95,1.4,"#0c6b78"),r.box(0,2.65,-2.65,.48,.9,.85,"#59e6dc"),r.box(0,1.95,3.35,.5,.7,.9,"#0c6b78")),t("scales")){[-2.45,-1.35,-.25,.85].forEach((P,I)=>{for(const B of[-1,1])r.box(B*(l(P,.3)-.05),.25,P,.55,.95,.92,I%2?"#8fc2d2":"#c4e8ef"),r.box(B*(l(P,.3)-.06),.66,P+.05,.5,.26,.62,"#e9fbff")});for(const P of[-1.7,-.6,.5,1.5])r.box(0,f(P)+.12,P,1.1,.3,.7,"#a8d8e4")}if(t("carapace")){r.box(0,2.05,-.65,4.3,.75,4.9,"#3b8a62"),r.box(0,2.55,-.85,3.35,.62,3.75,"#4fa574"),r.box(0,2.98,-1.05,2.15,.5,2.55,"#6cc18d"),r.box(1.1,2.8,-.5,.75,.2,1,"#2f7354"),r.box(-1.1,2.8,-.5,.75,.2,1,"#2f7354"),r.box(0,2.8,.55,.8,.22,.9,"#2f7354");for(const T of[-1,1])r.box(T*2.3,1.85,-.65,.5,.8,5.05,"#d9b56b"),r.box(T*2.3,1.35,-.4,.38,.35,3.8,"#ffe0a0"),r.box(T*1.85,2.42,-.65,.42,.5,4.3,"#2e6f50");r.box(0,1.72,1.95,4.3,.62,.5,"#d9b56b"),r.box(0,1.72,-3.1,4,.58,.48,"#d9b56b")}if(t("spines")){for(const T of[-2.55,-1.85,1.35,2.2])r.box(0,f(T)+.55,T,.58,1,.58,"#a6e86a"),o.box(0,f(T)+1.28,T,.36,.58,.36,"#f4ff9a");for(const T of[-2.15,-1,.35,1.5])for(const P of[-1,1]){const I=l(T,.1);r.box(P*(I+.18),.2,T,.75,.55,.55,"#8fd44c"),o.box(P*(I+.72),.2,T,.5,.42,.42,"#efff9c")}}if(t("regen")){for(const T of[-1.85,-.65,.55,1.6])for(const P of[-1,1]){const I=l(T,-.95);r.box(P*(I+.02),-.95,T,.38,.7,.72,"#2b9d85"),o.box(P*(I+.18),-.95,T,.3,.45,.46,"#8bffde")}o.box(0,f(-2.3)+.25,-2.3,.55,.42,.6,"#8bffde")}if(t("voltaic")&&[-2.4,-1.3,-.2,.9].forEach((P,I)=>{for(const B of[-1,1]){const G=l(P,.6);r.box(B*(G+.02),.55,P,.42,.72,.76,"#0b5666"),o.box(B*(G+.2),.55,P,.36,.48,.5,I%2?"#ffe45c":"#7df9ff")}r.box(0,f(P)+.18,P,.5,.42,.64,"#0b5666"),o.box(0,f(P)+.42,P,.36,.34,.44,I%2?"#7df9ff":"#ffe45c")}),t("titan"))for(const T of[-1,1])r.box(T*1.55,2.15,2.55,.55,.95,1.05,"#e2a93d"),r.box(T*1.62,2.88,2.28,.48,.88,.72,"#ffd166"),o.box(T*1.66,3.45,2.1,.4,.4,.48,"#fff0a8"),r.box(T*(l(1.7,.2)+.08),-.1,1.55,.42,.95,.9,"#e2a93d"),r.box(T*(l(1.7,.2)+.15),.45,1.55,.42,.32,.6,"#ffe089");if(t("apex")){r.box(0,2.5,1.8,2.15,.45,1.25,"#ffd166"),r.box(0,2.36,2.34,2.2,.28,.25,"#fff0a8");for(const T of[-.82,0,.82])r.box(T,3.02,1.8,.46,.8,.85,"#ffdf80"),o.box(T,3.52,1.8,.34,.32,.34,"#fff7c9");for(const T of[-2.45,-1.35,-.25,.85])for(const P of[-1,1])o.box(P*(l(T,.15)+.16),.15,T,.28,.4,.62,"#ffd166")}const c=new W,u=new W;c.box(0,0,-.45,1,1.45,1.25,"#128f96");const d=t("fins");c.box(0,0,-1.3,.55,d?2.7:2.2,1,"#ff9f43"),c.box(0,-.15,-2.05,.55,d?3.9:3.1,1,"#ffb04e"),c.box(0,-.4,-2.8,.5,d?3.7:2.8,.85,"#ffc45e"),c.box(0,-.75,-3.45,.46,d?2:1.4,.72,"#ffd77a"),d&&(u.box(.32,0,-2.25,.24,2.9,1.4,"#59e6dc"),u.box(-.32,0,-2.25,.24,2.9,1.4,"#59e6dc")),t("torpedo")&&(c.box(0,2.7,-2.55,.46,1.05,1.6,"#59e6dc"),c.box(0,-2.95,-2.55,.46,1.05,1.6,"#59e6dc"),u.box(0,.4,-3.85,.34,.8,1.2,"#b8fff4")),t("apex")&&u.box(0,0,-2.9,.3,1.5,1.6,"#fff1b8");const p=yt(a,.25,[0,0,-3.7],c,u);function h(T){const P=new W,I=new W;return t("fins")?(P.box(T*.8,-.15,-.15,1.4,.42,1.6,"#ff9f43"),P.box(T*1.6,-.42,-.55,1.5,.38,1.5,"#ffb454"),P.box(T*2.35,-.7,-1.05,1.25,.34,1.25,"#59e6dc"),t("torpedo")&&P.box(T*3.05,-.9,-1.55,.95,.3,.95,"#e9fffb")):(P.box(T*.55,-.35,-.2,1.1,.42,1.2,"#ff9f43"),P.box(T*1.15,-.75,-.55,.9,.36,.95,"#ffbe55")),yt(a,.25,[T*1.82,-.5,1.2],P,I)}const x=h(1),m=h(-1);let g=null;if(t("jaws")){const T=new W,P=t("fangs");r.box(0,.62,4.55,2.4,.85,1.5,"#0e8290"),r.box(0,1.12,4.2,1.35,.55,1.1,"#0c6f7e"),r.box(0,1.38,4.58,1,.22,.7,"#6ff3df");for(const I of[-1,1]){r.box(I*1.06,.12,4.5,.36,.5,1.75,"#0a6271");for(const B of[4.25,4.9])r.box(I*.78,.1,B,.3,P?.72:.42,.32,"#fffdf0")}for(const I of[-.38,0,.38])r.box(I,.1,5.18,.3,P?.8:.45,.32,"#fffdf0");T.box(0,-.2,.9,2.2,.75,2.3,"#0e8290"),T.box(0,-.56,.75,1.7,.32,1.9,"#ffe8b0");for(const I of[-1,1]){T.box(I*.95,.18,1,.36,.36,2.1,"#0a6271");for(const B of[.95,1.6])T.box(I*.68,.36,B,.3,P?.78:.46,.32,"#fffdf0")}for(const I of[-.36,.36])T.box(I,.36,1.92,.3,P?.86:.5,.32,"#fffdf0");g=yt(a,.25,[0,-.78,3.15],T)}const v=[];if(t("claws"))for(const T of[-1,1]){const P=new W,I=new W;P.box(T*.45,0,.35,1.1,.85,1.4,"#ff7a59"),P.box(T*.98,.15,1.25,1.45,1.25,1.3,"#e64f3d"),P.box(T*.55,.95,1.95,.6,.55,1.45,"#ff8a66"),P.box(T*1.36,-.5,2,.6,.55,1.5,"#c93b31"),P.box(T*.5,.95,2.82,.5,.45,.68,"#ffe0b2"),P.box(T*1.32,-.48,2.86,.5,.45,.68,"#ffe0b2"),I.box(T*.98,.55,1.25,.3,.3,.8,"#ffb26b"),v.push({side:T,node:yt(a,.25,[T*2.05,-.6,2.55],P,I)})}const w=[];t("tentacles")&&[{side:1,pivot:[1.3,-1.35,2]},{side:-1,pivot:[-1.3,-1.35,2]},{side:1,pivot:[1.5,-1.65,.6]},{side:-1,pivot:[-1.5,-1.65,.6]}].forEach((P,I)=>{const B=new W,G=new W;for(let Z=0;Z<5;Z++){const z=P.side*(.14*Z+.07*Z*Z),tt=-.05-.13*Z*Z,$=-.5-Z*.76,et=Z%2?"#c084fc":"#a855f7";Z>=3?G.box(z,tt,$,.42,.42,.7,Z===4?"#7df9ff":"#e9d5ff"):B.box(z,tt,$,.46,.46,.72,et)}w.push({side:P.side,index:I,node:yt(a,.25,P.pivot,B,G)})});let S=null;if(t("lure")){const T=new W,P=new W;T.box(0,.45,.25,.36,.95,.36,"#0c6b78"),T.box(0,1.2,.65,.34,.8,.34,"#128594"),T.box(0,1.82,1.15,.32,.55,.52,"#1eb5a8"),P.box(0,2.15,1.75,.92,.92,.92,"#ffe86b"),P.box(0,2.15,2.25,.48,.48,.48,"#ffffff"),S=yt(a,.25,[0,2,2.3],T,P),As(S,"#ffe86b",10,12,[0,2.15,2.1])}let A=null;if(t("apex")){const T=new gr(2.6,3,40,1);T.rotateX(-Math.PI/2);const P=new ms({color:"#ffd166",transparent:!0,opacity:.55,side:mn,depthWrite:!1,blending:us,toneMapped:!1});A=new sn(T,P),A.position.y=-2.2*.25,A.scale.set(1,1,1.25),a.add(A);const I=new sn(T.clone(),P.clone());I.material.opacity=.28,I.material.color.set("#7df9ff"),I.position.y=.2*.25,I.rotation.x=Math.PI/2,I.scale.set(.72,.72,1.5),I.name="halo",a.add(I)}s.scale.setScalar(n);let y=0,_=0;function E(T,P,I={}){const B=Math.min(1.6,I.speed??.3);y>0&&(y=Math.max(0,y-P*4.2)),_>0&&(_=Math.max(0,_-P*4.5));const G=Math.sin(Math.min(1,y)*Math.PI),Z=_;a.position.y=Math.sin(T*2.25)*.075+Math.sin(T*4.6)*.022*B,a.position.x=Z>0?Math.sin(T*68)*.07*Z:0,a.rotation.z=Math.sin(T*1.65)*.04,a.rotation.x=Math.sin(T*1.3)*.018;const z=5+B*6;p.rotation.y=Math.sin(T*z)*(.26+B*.3)+Math.sin(T*z*.5)*.07,p.rotation.x=Math.sin(T*2.4)*.025;const tt=Math.sin(T*(3.4+B*3.6))*(.28+B*.12);if(x.rotation.z=tt-G*.45,m.rotation.z=-tt+G*.45,x.rotation.y=-.15-B*.12,m.rotation.y=.15+B*.12,g&&(g.rotation.x=.05+Math.sin(T*1.7)*.025+G*.72),v.forEach(({side:$,node:et})=>{et.rotation.y=$*(.12-G*.42)+Math.sin(T*2.6+$)*.05,et.rotation.x=-.1+Math.sin(T*3.1+$*.6)*.06-G*.22}),w.forEach(({side:$,index:et,node:xt})=>{xt.rotation.y=Math.sin(T*3.1+et*1.35)*.2+$*(.05+G*.28),xt.rotation.x=Math.cos(T*2.5+et*.9)*.16-.05+G*.25}),S&&(S.rotation.z=Math.sin(T*2)*.13,S.rotation.x=Math.sin(T*1.6+.5)*.09),A){A.rotation.y=T*.8,A.material.opacity=.42+Math.sin(T*3)*.12;const $=A.parent?.getObjectByName("halo");$&&($.rotation.z=-T*.5)}}function F(){y=1}function C(){_=1}return{group:s,bob:a,unit:.25,size:n,radius:1*n,height:2.45*n,animate:E,playBite:F,playHurt:C}}const px=Math.PI*2,de=()=>Math.random()*px;function le(i,t,e,n,s={}){t&&$s(t).length&&i.add(Ae(t,n,s.regularMaterial||Se.regular)),e&&$s(e).length&&i.add(Ae(e,n,s.glowMaterial||Se.glow))}function Yi(i,t,e,n=.35){i.rotation.y=Math.sin(t*(4.8+e*5.5))*(n*(.65+e*.5))}function mx(){const t=new St,e=new St;t.add(e);const n=de(),s=new W,a=new W;return s.ellipsoid(0,0,0,1.25,.95,2.1,(r,o)=>o>=1?"#ff8f7a":o<=-1?"#ffd0a0":"#ffb36b"),s.box(0,.9,.1,1.6,.35,1.6,"#ff7f6e"),Vt(s,.95,.35,1.05,1,{s:.42,white:"#fff7ea"}),Vt(s,-.95,.35,1.05,-1,{s:.42,white:"#fff7ea"}),s.box(.45,1.2,1.25,.16,1,.16,"#ffd2a6"),s.box(.8,1.05,1.15,.14,.8,.14,"#ffd2a6"),s.box(0,.45,-2.3,.5,.5,.75,"#ff8f7a"),s.box(0,-.4,-2.3,.5,.5,.75,"#ffb36b"),a.box(0,.15,0,.55,.34,1.3,"#9ffcff"),a.box(0,.25,-1.65,.36,.3,.55,"#9ffcff"),le(e,s,a,.17),{group:t,unit:.17,radius:.5,height:.45,length:.8,animate(r,o,l={}){const f=l.speed??.4;e.position.y=Math.sin(r*3.1+n)*.06,e.rotation.z=Math.sin(r*4.2+n)*.16,e.rotation.y=Math.sin(r*(3.5+f*3)+n)*.2},playAttack(){},playHurt(){}}}function gx(){const t=new St,e=new St;t.add(e);const n=new W,s=new W,a=de();n.ellipsoid(0,0,0,1.4,1.45,2.7,(u,d,p)=>d<=-1?"#fff1cc":d>=1?"#f7a93b":d===0&&Math.abs(p)<=2?"#5ce6dc":"#ffd166"),Vt(n,1.12,.3,1.25,1,{s:.66,brow:"#9b5a17"}),Vt(n,-1.12,.3,1.25,-1,{s:.66,brow:"#9b5a17"}),n.box(0,.1,2.85,.75,.65,.45,"#f4a636"),n.box(0,1.85,-.15,.45,.85,1.3,"#ff8b4a"),n.box(0,2.4,-.45,.42,.55,.7,"#ffd166");const r=new W;r.box(0,0,-.3,.8,1,.9,"#f4a636"),r.box(0,0,-1.05,.5,2.1,.8,"#ff8b4a"),r.box(0,0,-1.75,.48,2.8,.7,"#ffb24d"),r.box(0,0,-2.35,.44,1.5,.6,"#ffd166");const o=yt(e,.18,[0,0,-2.45],r);function l(u){const d=new W;return d.box(u*.55,-.3,-.1,.9,.34,.9,"#ff8b4a"),d.box(u*1.1,-.62,-.4,.8,.3,.75,"#ffd166"),yt(e,.18,[u*1.2,-.25,1],d)}const f=l(1),c=l(-1);return le(e,n,s,.18),{group:t,unit:.18,radius:.62,height:.7,length:1.25,animate(u,d,p={}){const h=p.speed??.4;e.position.y=Math.sin(u*2.8+a)*.07,e.rotation.z=Math.sin(u*2.1+a)*.05,Yi(o,u,h,.45);const x=Math.sin(u*(4+h*3)+a)*.35;f.rotation.z=x,c.rotation.z=-x},playAttack(){},playHurt(){}}}function xx(){const t=new St,e=new St;t.add(e);const n=new W,s=new W,a=de();let r=0;n.ellipsoid(0,0,0,1.25,1.3,4.5,(h,x,m)=>x<=-1?"#eef9ff":x>=1?"#1d4b88":x===0&&Math.abs(m)<=3?"#ff5f6d":m>2?"#6fc3dc":"#97d5e9"),n.box(0,.05,4.9,.72,.62,1.1,"#8fd0e4"),n.box(0,.5,4.4,.4,.3,1.6,"#1d4b88"),Vt(n,.98,.5,3.3,1,{s:.7,brow:"#163a63"}),Vt(n,-.98,.5,3.3,-1,{s:.7,brow:"#163a63"}),n.box(0,1.7,.2,.45,.95,1.7,"#ff5f6d"),n.box(0,2.25,-.15,.42,.6,1,"#ffb04e"),n.box(0,1.45,-2.6,.42,.7,1,"#ff5f6d");const o=new W;o.box(0,-.25,.85,1.75,.6,2,"#2a6096"),o.box(0,-.5,.7,1.25,.3,1.6,"#eaf8ff");for(const h of[-.5,0,.5])o.box(h,.25,1.45,.25,.65,.26,"#fff8e6");for(const h of[-.5,.5])o.box(h,.2,.75,.25,.5,.26,"#fff8e6");const l=yt(e,.21,[0,-.7,3.15],o);for(const h of[-.45,0,.45])n.box(h,-.72,4.75,.25,.5,.24,"#fff8e6");const f=new W;f.box(0,0,-.35,.95,1.2,1,"#2a6096"),f.box(0,1,-1.15,.55,2,1,"#ff5f6d"),f.box(0,2.15,-1.75,.48,1.35,.8,"#ff8a5c"),f.box(0,-.95,-1.2,.55,2.1,1,"#ff5f6d"),f.box(0,-2.05,-1.8,.48,1.3,.8,"#ff8a5c");const c=yt(e,.21,[0,0,-4.2],f);function u(h){const x=new W;return x.box(h*.6,-.3,-.25,1.1,.36,1.5,"#ff5f6d"),x.box(h*1.35,-.6,-.85,.9,.32,1.1,"#ffb04e"),yt(e,.21,[h*1.15,-.25,1.3],x)}const d=u(1),p=u(-1);return le(e,n,s,.21),{group:t,unit:.21,radius:.85,height:1,length:2.2,animate(h,x,m={}){const g=m.speed??.5;r=Math.max(0,r-x*3.4);const v=Math.sin(Math.min(1,r)*Math.PI);e.position.y=Math.sin(h*2.6+a)*.06,e.rotation.z=Math.sin(h*1.9+a)*.04,c.rotation.y=Math.sin(h*(5.5+g*6)+a)*(.4+g*.25+v*.25),d.rotation.z=Math.sin(h*3.5+a)*.25-v*.3,p.rotation.z=-Math.sin(h*3.5+a)*.25+v*.3,l.rotation.x=.05+v*.6},playAttack(){r=1},playHurt(){}}}function _x(){const t=new St,e=new St;t.add(e);const n=new W,s=new W,a=de();let r=0;n.ellipsoid(0,0,0,3.2,1.35,2.7,(c,u,d)=>u<=-1?"#ffe0ad":u>=1?(c+d+20)%3===0?"#e8492f":"#ff8a5e":(c*2+d+30)%5===0?"#ff7a54":"#f25c3e");for(const[c,u]of[[-1.5,-.6],[0,.6],[1.5,-.7]])n.box(c,1.65,u,.6,.45,.6,"#c93b2c");n.box(0,-.5,2.72,1.25,.45,.35,"#ffe0ad");for(const c of[-1,1])n.box(c*1.2,1.6,1.5,.48,.95,.48,"#ff8a66"),il(n,c*1.2,2.3,1.75,{s:.62}),n.box(c*1.2,2.68,1.72,.7,.2,.3,"#9e2f2a");for(const c of[-1,1])for(const u of[-1.75,-.1,1.5])n.box(c*3.45,-.05,u,1.3,.55,.62,"#c9472f"),n.box(c*4.1,-1.1,u,.64,1.8,.56,"#ff815d"),n.box(c*4.4,-2.2,u+.15,.8,.5,1.05,"#ffd9a6");function o(c){const u=new W,d=new W;return u.box(c*.65,-.05,.5,1.4,1,1.4,"#ff7a59"),u.box(c*1,.3,1.5,1.9,1.5,1.65,"#e64f3d"),u.box(c*.6,1.28,2.35,.72,.68,1.65,"#ff9a6e"),u.box(c*1.58,-.5,2.35,.72,.68,1.75,"#c93b31"),u.box(c*.52,1.28,3.32,.58,.52,.75,"#ffe3b8"),u.box(c*1.52,-.5,3.36,.58,.52,.75,"#ffe3b8"),d.box(c*.95,.65,1.5,.3,.32,.75,"#ffb26b"),yt(e,.25,[c*3,.15,1.25],u,d)}const l=o(1),f=o(-1);return le(e,n,s,.25),{group:t,unit:.25,radius:1.15,height:1,length:2.7,animate(c,u,d={}){r=Math.max(0,r-u*2.8);const p=Math.sin(Math.min(1,r)*Math.PI),h=Math.pow(Math.max(0,Math.sin(c*1.3+a)),8),x=Math.max(p,h*.7);e.position.y=Math.sin(c*2.2+a)*.035,e.rotation.z=Math.sin(c*1.4+a)*.025,l.rotation.y=-.1-x*.35,f.rotation.y=.1+x*.35,l.rotation.x=-.08-x*.28,f.rotation.x=-.08-x*.28},playAttack(){r=1},playHurt(){}}}function vx(){const t=new St,e=new St;t.add(e);const n=new W,s=new W,a=de();let r=0,o=0;n.ellipsoid(0,0,0,2.7,2.5,2.7,(h,x,m)=>x<=-1?"#fff2cc":x>=1?Math.abs(h)===1&&Math.abs(m)===1||h===2&&m===0||h===0&&m===2?"#e8a12f":"#ffd166":(h+m+20)%4===0?"#f2b142":"#ffc957");const l=[0,1,0];ai(n,0,2.95,0,...l,"#ffe28a","#f8ffb0",s,.95);for(const h of[-1,1])ai(n,h*1.35,2.55,1.05,...l,"#ffe28a","#f8ffb0",s,.85),ai(n,h*1.35,2.55,-1.05,...l,"#ffe28a","#f8ffb0",s,.85),ai(n,h*2.95,.55,0,h,0,0,"#ffd166","#f6ff9a",s,.85),ai(n,h*2.7,-.65,1.25,h,0,0,"#ffd166","#f6ff9a",s,.8),ai(n,h*2.7,-.65,-1.25,h,0,0,"#ffd166","#f6ff9a",s,.8),ai(n,h*1.2,-2.35,-.9,0,-1,0,"#ffe28a","#f8ffb0",s,.75);ai(n,0,-2.8,.4,0,-1,0,"#ffe28a","#f8ffb0",s,.85),Vt(n,1.55,.95,2.05,1,{s:.86,brow:"#b06e1e"}),Vt(n,-1.55,.95,2.05,-1,{s:.86,brow:"#b06e1e"}),n.box(0,-.5,2.72,.8,.6,.5,"#ff8a5c"),n.box(0,-.82,2.76,1.2,.34,.42,"#fff0c2");const f=new W;f.box(0,0,-.3,.85,1,.85,"#f2a43a"),f.box(0,0,-1.05,.5,1.9,.8,"#ffb454"),f.box(0,0,-1.7,.46,2.5,.65,"#ffd166");const c=yt(e,.25,[0,0,-2.35],f);function u(h){const x=new W;return x.box(h*.45,-.15,-.25,.9,.36,.95,"#ff9f43"),x.box(h*.95,-.4,-.6,.7,.32,.75,"#ffd166"),yt(e,.25,[h*2.25,-.4,.35],x)}const d=u(1),p=u(-1);return le(e,n,s,.25),{group:t,unit:.25,radius:1.15,height:1.1,length:1.7,animate(h,x,m={}){r=Math.max(0,r-x*2.2),o>0&&(o=Math.max(0,o-x*1.5));const g=Math.sin(Math.min(1,r)*Math.PI)*.16+o*.1;e.scale.setScalar(1+g+Math.sin(h*2.1+a)*.025),e.position.y=Math.sin(h*1.8+a)*.08,e.rotation.z=Math.sin(h*1.3+a)*.05,Yi(c,h,m.speed??.25,.3);const v=Math.sin(h*3.2+a)*.3;d.rotation.z=v,p.rotation.z=-v},playAttack(){r=1,o=1},playHurt(){o=1}}}function Mx(){const t=new St,e=new St;t.add(e);const n=de(),s=new W;s.ellipsoid(0,.35,0,2.7,2,2.7,(c,u,d)=>u>=2?"#ffe0fd":(c+d+u+40)%5===0?"#8bfbff":u<=-1?"#9a5cff":c>0?"#ff7be5":"#c86bff",(c,u)=>u>=-1),le(e,null,s,.25,{glowMaterial:Se.glowSoft});const a=new W;a.ellipsoid(0,.25,0,.9,.8,.9,"#fff3a6"),le(e,null,a,.25);const r=[];[-2.1,-1.05,0,1.05,2.1].forEach((c,u)=>{const d=new W,p=new W,h=u===2?6:u%2===0?5:4;for(let x=0;x<h;x++){const m=x<2?"#ff7be5":x<h-1?"#c06bff":"#7df9ff",g=[c*.06*x,-.55-x*.72,.12*Math.sin(x*1.3+u),.42,.72,.42,m];x>=h-1?p.box(...g):d.box(...g)}r.push({i:u,node:yt(e,.25,[c,-.55,0],d,p),x:c})});const l=new W;for(const[c,u]of[[-2.5,.9],[2.5,.9],[-2.5,-.9],[2.5,-.9],[-1.6,2],[1.6,2]])l.box(c,-1.15,u,.38,1.1,.38,"#b46cff");le(e,l,null,.25);const f=As(e,"#ff7be5",11,12,[0,.2,0]);return{group:t,unit:.25,radius:1.15,height:1.35,length:1.6,animate(c,u,d={}){const p=Math.sin(c*2.2+n);e.position.y=Math.sin(c*1.45+n)*.2,e.scale.set(1+p*.035,1+p*.09,1+p*.035),e.rotation.z=Math.sin(c*.9+n)*.06,r.forEach(({i:h,node:x,x:m})=>{x.rotation.x=Math.sin(c*2.6+h*.9+n)*.2,x.rotation.z=Math.sin(c*1.9+h*1.1+n)*.12+m*.02}),f.intensity=9+p*4},playAttack(){},playHurt(){}}}function bx(){const t=new St,e=new St;t.add(e);const n=new W,s=de();let a=0;n.ellipsoid(0,.55,0,3.4,1.5,4.2,(x,m,g)=>m<=-1?"#d9b56b":(x+2*g+60)%3===0?"#2e744a":(x*g+40)%2===0?"#3f8f5d":"#63ad78",(x,m)=>m>=-1),n.ellipsoid(0,-.72,0,2.95,.85,3.75,(x,m,g)=>m<=-1?"#fff0c9":"#f2d9a0");for(const x of[-1,1])for(const m of[-2.6,-.9,.8,2.5])n.box(x*3.05,.2,m,.6,.72,1.3,"#d9b56b"),n.box(x*3.13,.2,m,.25,.36,.65,"#ffe4a6");n.box(0,-.25,3.75,1.8,1.25,1.25,"#4f9d6b"),n.ellipsoid(0,-.1,4.95,1.45,1.3,1.65,(x,m,g)=>m<=-1?"#f2d9a0":m>=1?"#3f8a5c":"#5aa877"),Vt(n,1.38,.3,5.95,1,{s:.66,brow:"#275a3e"}),Vt(n,-1.38,.3,5.95,-1,{s:.66,brow:"#275a3e"}),n.box(0,-.72,6.45,.85,.35,.4,"#2f6246"),n.box(1.7,1.95,.8,.55,.35,.55,"#d9b56b"),n.box(-1.2,2,-1.6,.5,.32,.5,"#d9b56b");function r(x,m){const g=new W;return m?(g.box(x*.9,-.05,-.1,2,.5,1.75,"#3f9b84"),g.box(x*2.25,-.15,-.55,1.8,.42,1.55,"#54b89a"),g.box(x*3.3,-.25,-.95,1.1,.34,1.05,"#7fd9b6")):(g.box(x*.7,-.05,-.25,2.2,.45,1.35,"#3f9b84"),g.box(x*1.9,-.15,-.85,1.45,.36,1.15,"#62c4a3"),g.box(x*2.65,-.22,-1.25,.8,.3,.85,"#8ce2c1")),yt(e,.27,[x*(m?2.9:2.45),-.35,m?2.45:-2.55],g)}const o=r(1,!0),l=r(-1,!0),f=r(1,!1),c=r(-1,!1),u=new W;u.box(0,0,-.4,.65,.55,1,"#4f9d6b");const d=yt(e,.27,[0,-.2,-4],u),p=new W;p.box(0,-.2,.55,1,.36,.95,"#4f9d6b"),p.box(0,.02,.6,.65,.18,.8,"#f2d9a0");const h=yt(e,.27,[0,-1.05,5.8],p);return le(e,n,null,.27),{group:t,unit:.27,radius:1.7,height:1.1,length:3.5,animate(x,m,g={}){const v=g.speed??.3;a=Math.max(0,a-m*2.6);const w=Math.sin(Math.min(1,a)*Math.PI),S=Math.sin(x*(2.2+v*2.2)+s);e.position.y=Math.sin(x*1.8+s)*.08,e.rotation.z=Math.sin(x*1.2+s)*.04,o.rotation.z=S*.3,l.rotation.z=-S*.3,f.rotation.z=-S*.24,c.rotation.z=S*.24,o.rotation.y=-.15+S*.18,l.rotation.y=.15-S*.18,d.rotation.y=Math.sin(x*2.6+s)*.25,h.rotation.x=.04+w*.55,e.position.z=w*.25},playAttack(){a=1},playHurt(){}}}function Sx(){const t=new St,e=new St;t.add(e);const n=new W,s=de();let a=0;n.ellipsoid(0,0,0,1.2,1.35,5.3,(p,h,x)=>h<=-1?"#f3fbff":h>=1?x<0?"#224965":"#2d5c7d":h===0&&Math.abs(x)<=4?"#ff5f6d":(x+20)%3===0?"#7fbdd6":"#a9d6e8"),n.box(0,.1,5.8,.8,.7,1,"#2d5c7d"),n.box(0,.55,4.95,.44,.3,1.5,"#224965"),Vt(n,1,.55,3.55,1,{s:.66,brow:"#16354c"}),Vt(n,-1,.55,3.55,-1,{s:.66,brow:"#16354c"}),n.box(0,2.15,.2,.5,1.15,1.65,"#2d5c7d"),n.box(0,2.95,-.2,.45,.9,.95,"#3f7a9c"),n.box(0,1.7,-2.55,.45,.85,.95,"#3f7a9c");for(const p of[-1,1])n.box(p*1.02,-.35,2.2,.32,.75,.18,"#3e7a9c"),n.box(p*.98,-.35,2.65,.32,.68,.18,"#3e7a9c");const r=new W;r.box(0,-.25,.85,1.55,.58,2.1,"#7fbdd6"),r.box(0,-.5,.75,1.1,.28,1.7,"#f3fbff");for(const p of[-.42,0,.42])r.box(p,.22,1.55,.25,.62,.26,"#fff8e6");for(const p of[-.42,.42])r.box(p,.2,.8,.25,.5,.26,"#fff8e6");const o=yt(e,.25,[0,-.72,3.65],r);for(const p of[-.38,0,.38])n.box(p,-.72,5.35,.25,.52,.24,"#fff8e6");const l=new W;l.box(0,0,-.45,1,1.3,1.15,"#25506e"),l.box(0,1,-1.25,.55,1.85,1.1,"#ff5f6d"),l.box(0,2.1,-1.8,.5,1.35,.8,"#ff8a6b"),l.box(0,-.95,-1.3,.55,2,1.1,"#ff5f6d"),l.box(0,-2.05,-1.85,.5,1.3,.8,"#ff8a6b");const f=yt(e,.25,[0,0,-4.8],l);function c(p){const h=new W;return h.box(p*.6,-.25,-.3,1.15,.34,1.35,"#ff5f6d"),h.box(p*1.35,-.5,-.85,.85,.3,1,"#ffb04e"),yt(e,.25,[p*1.1,-.35,1.45],h)}const u=c(1),d=c(-1);return le(e,n,null,.25),{group:t,unit:.25,radius:1.05,height:1.15,length:3.3,animate(p,h,x={}){const m=x.speed??.6;a=Math.max(0,a-h*3.8);const g=Math.sin(Math.min(1,a)*Math.PI);e.position.y=Math.sin(p*2.9+s)*.05,e.rotation.z=Math.sin(p*2.1+s)*.035,e.position.z=g*.3,f.rotation.y=Math.sin(p*(5.8+m*6.5)+s)*(.42+m*.25+g*.2),u.rotation.z=Math.sin(p*4+s)*.25-g*.35,d.rotation.z=-Math.sin(p*4+s)*.25+g*.35,o.rotation.x=.05+g*.62},playAttack(){a=1},playHurt(){}}}function yx(){const t=new St,e=new St;t.add(e);const n=new W,s=new W,a=de();let r=0;n.ellipsoid(0,0,0,1.55,1.45,2,(p,h,x)=>h<=-1?"#e8f5a2":h>=1?"#1e5c44":h===0?"#b9e05a":"#3f9a5c"),n.box(0,.75,.1,.6,.4,2.8,"#143f30"),Vt(n,1.32,.5,.65,1,{s:.7,brow:"#123a2b"}),Vt(n,-1.32,.5,.65,-1,{s:.7,brow:"#123a2b"}),s.box(0,1.58,.1,.44,.36,1.25,"#ffe45c"),s.box(0,1.22,1.3,.34,.28,.55,"#ffe45c");for(const p of[-.55,0,.55])n.box(p,-.65,1.9,.28,.55,.28,"#fffbe8");const o=new W;o.box(0,-.25,.9,2.3,.65,1.75,"#2a6b4c"),o.box(0,-.02,.85,1.7,.28,1.35,"#ff8fa8");for(const p of[-.65,0,.65])o.box(p,.3,1.45,.28,.5,.28,"#fffbe8");const l=yt(e,.23,[0,-.82,1.35],o);for(const p of[-1,1])n.box(p*1.95,-.35,.55,.9,.3,1.1,"#d5ee6b"),n.box(p*2.45,-.55,.1,.6,.26,.8,"#9fcf52");le(e,n,s,.23);const f=[];let c=t;for(let p=0;p<5;p++){const h=new St;h.position.set(0,0,-(p===0?1.8:2.05)*.23),c.add(h),c=h,f.push(h);const x=new W,m=new W,g=1-p*.09,v=p%2===0?"#2f7d54":"#3f9a5c";x.box(0,0,-.95,2*g,1.5*g,2.05,v),x.box(0,-.55*g,-.95,1.55*g,.42,2,"#d9ee8e"),x.box(0,.35*g,-.95,1.6*g,.45,1.9,p%2===0?"#256a48":"#2f7d54"),m.box(0,.96*g,-.95,.4,.32,.95,"#ffe45c"),p%2===1&&m.box(.85*g,.2,-.95,.28,.32,.55,"#ffe45c"),le(h,x,m,.23)}const u=f[f.length-1],d=new W;return d.box(0,0,-.55,1,.9,1,"#2f7d54"),d.box(0,.4,-1.3,.5,1.8,.9,"#ffd166"),d.box(0,-.4,-1.5,.5,2.2,.9,"#c6e85a"),d.box(0,0,-2.1,.45,1.2,.7,"#ffd166"),yt(u,.23,[0,0,-1.9],d),As(e,"#ffe45c",7,8,[0,.6,.5]),{group:t,unit:.23,radius:1,height:.95,length:3.5,animate(p,h,x={}){const m=x.speed??.5;r=Math.max(0,r-h*3.6);const g=Math.sin(Math.min(1,r)*Math.PI),v=4.6+m*3.5;e.position.y=Math.sin(p*2.2+a)*.05,e.rotation.z=Math.sin(p*2.8+a)*.05,l.rotation.x=.05+g*.65,f.forEach((w,S)=>{w.rotation.y=Math.sin(p*v-S*.72+a)*(.15+S*.035)*(.75+m*.45)})},playAttack(){r=1},playHurt(){}}}function Ex(){const t=new St,e=new St;t.add(e);const n=new W,s=new W,a=de();let r=0;n.ellipsoid(0,0,-.4,2.8,2.4,3.2,(v,w,S)=>w<=-1?"#a78bfa":w>=1?(v+S+30)%4===0?"#3c1c70":"#2c1852":(v+2*S+40)%5===0?"#6d36b8":"#5b2b9a"),Vt(n,1.82,.75,1.65,1,{s:.64,brow:"#1b0d36"}),Vt(n,-1.82,.75,1.65,-1,{s:.64,brow:"#1b0d36"});for(const v of[-1,1])for(const[w,S]of[[-2.5,.5],[-1.4,.9],[-.3,.4],[-2,-.3]]){const A=2.8*Math.sqrt(Math.max(.05,1-(S/2.4)**2-((w+.4)/3.2)**2));s.box(v*(A+.02),S,w,.36,.36,.52,"#7df9ff")}n.box(0,-.8,2.35,3.9,.7,1.35,"#1b0d36"),n.box(0,.1,2.55,3.1,.55,.9,"#3c1c70");for(const v of[-1.5,-.75,0,.75,1.5])n.box(v,-1.35,2.82,.38,1.05,.42,"#fff1d6");const o=new W;o.box(0,-.35,1.35,4.6,1,2.7,"#35205f"),o.box(0,-.65,.9,2.9,.42,1.75,"#8c6ad6"),o.box(0,.08,1.15,3.7,.34,2.25,"#ff7c9f");for(const v of[-1.5,-.75,0,.75,1.5])o.box(v,.6,2.25,.38,1.15,.42,"#fff1d6");for(const v of[-1,1])o.box(v*2.25,0,1.6,.4,.7,2.3,"#1b0d36");const l=yt(e,.27,[0,-1.7,1.25],o),f=new W,c=new W;f.box(0,.55,.2,.36,1.15,.36,"#2b3b8c"),f.box(0,1.4,.65,.34,.95,.34,"#3e59b5"),f.box(0,2.05,1.25,.32,.65,.55,"#5b7bdb"),c.box(0,2.25,2.05,1.15,1.15,1.15,"#7df9ff"),c.box(0,2.25,2.72,.6,.6,.6,"#ffffff");const u=yt(e,.27,[0,2.05,1.45],f,c),d=As(u,"#7df9ff",22,16,[0,2.25,2.2]),p=new W;p.box(0,0,-.35,1.05,1.4,1.05,"#35205f"),p.box(0,.4,-1.15,.55,2.2,1,"#5b2b9a"),p.box(0,0,-1.85,.5,2.8,.8,"#8c4fd6"),p.box(0,-.4,-2.45,.46,1.6,.65,"#c084fc");const h=yt(e,.27,[0,0,-3.25],p);function x(v){const w=new W;return w.box(v*.85,-.3,-.5,1.65,.42,1.85,"#4c2490"),w.box(v*1.95,-.55,-1.2,1.25,.36,1.25,"#7b3fc4"),w.box(v*2.65,-.7,-1.65,.65,.3,.7,"#7df9ff"),yt(e,.27,[v*2.45,-.85,-.6],w)}const m=x(1),g=x(-1);return le(e,n,s,.27),{group:t,unit:.27,radius:1.3,height:1.75,length:2.5,animate(v,w,S={}){r=Math.max(0,r-w*2.6);const A=Math.sin(Math.min(1,r)*Math.PI);e.position.y=Math.sin(v*1.9+a)*.07,e.rotation.z=Math.sin(v*1.5+a)*.035,e.position.z=A*.35,l.rotation.x=.08+Math.sin(v*1.4)*.03+A*.66,h.rotation.y=Math.sin(v*(4.4+(S.speed??.4)*4)+a)*(.34+A*.25),u.rotation.z=Math.sin(v*1.9+a)*.16,u.rotation.x=Math.sin(v*1.4+a)*.1,m.rotation.z=Math.sin(v*3+a)*.22-A*.25,g.rotation.z=-Math.sin(v*3+a)*.22+A*.25,d.intensity=20+Math.sin(v*3+a)*5},playAttack(){r=1},playHurt(){}}}function wx(){const t=new St,e=new St;t.add(e);const n=new W,s=de();let a=0;n.ellipsoid(0,0,0,2.2,2.25,5.2,(p,h,x)=>h<=-1?"#eef6fa":h>=1?x>2.5?"#2f6888":"#275775":h===0&&Math.abs(x)<=4?(x+20)%2===0?"#3f86a6":"#4d94b2":"#397c9c"),n.box(0,2.95,0,.78,1.25,2.8,"#2b5e7e"),n.box(0,3.85,-.45,.68,1.15,1.9,"#336d90"),n.box(0,4.65,-.85,.56,.95,1,"#3b7d9f"),n.box(0,1.85,-3,.5,.8,1,"#2f6484"),n.box(0,-1.9,-2.8,.5,.8,1,"#336d90"),Vt(n,1.72,.65,3.45,1,{s:.72,white:"#dcecf2",brow:"#17374d"}),Vt(n,-1.72,.65,3.45,-1,{s:.72,white:"#dcecf2",brow:"#17374d"});for(const p of[-1,1])for(const h of[1.15,1.65,2.15])n.box(p*2.08,-.4,h,.38,.9,.18,"#1c3e57");n.box(0,-1.3,3.95,2.9,.6,1.75,"#ff8fa3"),n.box(0,-1.02,4.45,2.5,.36,.9,"#1c3e57");for(const p of[-.95,-.48,0,.48,.95])n.box(p,-1.15,4.68,.3,.58,.3,"#fffdf2"),n.box(p*.86,-1.6,4.62,.28,.46,.3,"#fffdf2");n.box(.8,1.55,-.6,.3,.28,.8,"#8fc3d8"),n.box(-.55,1.85,-1.6,.28,.25,.6,"#8fc3d8");function r(p){const h=new W;return h.box(p*1.1,-.4,-.5,2.2,.46,2,"#356f8f"),h.box(p*2.45,-.7,-1.25,1.5,.38,1.5,"#3f82a4"),h.box(p*3.15,-.9,-1.75,.75,.32,.85,"#1c3e57"),yt(e,.31,[p*2,-.8,1.7],h)}const o=r(1),l=r(-1),f=new W;f.box(0,0,-.45,1.25,1.5,1.2,"#2b5e7e"),f.box(0,1.05,-1.35,.62,2.25,1.15,"#2f6889"),f.box(0,2.25,-1.95,.56,1.8,.9,"#3a7a9c"),f.box(0,-1.1,-1.5,.62,2.4,1.15,"#2c6182"),f.box(0,-2.25,-2,.56,1.55,.9,"#3a7a9c");const c=yt(e,.31,[0,0,-4.75],f),u=new W;u.box(0,-.2,.75,2.7,.55,1.8,"#3a7c9b"),u.box(0,.05,.95,2.2,.3,1.4,"#ff9eb0");for(const p of[-.95,-.48,0,.48,.95])u.box(p,.38,1.55,.28,.5,.3,"#fffdf2");const d=yt(e,.31,[0,-1.55,3.2],u);return le(e,n,null,.31),{group:t,unit:.31,radius:1.7,height:2,length:4.2,animate(p,h,x={}){const m=x.speed??.5;a=Math.max(0,a-h*3.2);const g=Math.sin(Math.min(1,a)*Math.PI);e.position.y=Math.sin(p*2.1+s)*.06,e.rotation.z=Math.sin(p*1.7+s)*.035,e.position.z=g*.45,c.rotation.y=Math.sin(p*(4.5+m*5)+s)*(.36+m*.24+g*.2),c.rotation.x=Math.sin(p*2.2+s)*.03,o.rotation.z=Math.sin(p*3+s)*.2-g*.3,l.rotation.z=-Math.sin(p*3+s)*.2+g*.3,d.rotation.x=.04+Math.sin(p*1.4)*.025+g*.68},playAttack(){a=1},playHurt(){}}}function Tx(){const t=new St,e=new St;t.add(e);const n=new W,s=new W,a=de();let r=0;n.ellipsoid(0,0,-2,1.9,1.8,3.2,(c,u,d)=>u<=-1?"#efc4ff":u>=1?(c+d+30)%3===0?"#ff8be8":"#8b3fe0":(c+d+30)%4===0?"#d98cff":"#b44cff"),n.ellipsoid(0,0,1.25,1.65,1.55,1.55,(c,u,d)=>u<=-1?"#ffd1f7":u>=1?"#a23bd8":"#d46bff");for(const c of[-1,1])n.box(c*1.65,0,-5.1,2.4,.52,1.5,"#ff7be5"),n.box(c*2.85,0,-5.55,.8,.44,.85,"#ffb0f0");n.box(0,0,-5.75,1.1,.5,1.35,"#ff7be5"),Vt(n,1.62,.4,1.9,1,{s:1,brow:"#5a1a9f"}),Vt(n,-1.62,.4,1.9,-1,{s:1,brow:"#5a1a9f"});for(const c of[-4.2,-2.9,-1.6,-.3,1]){const u=1.9*Math.sqrt(Math.max(.04,1-((c+2)/3.2)**2));for(const d of[-1,1])s.box(d*(u+.02),.85,c,.36,.4,.62,"#7df9ff")}n.box(0,1.9,-2.1,.5,.62,2.4,"#7a2bd6"),le(e,n,s,.28);const o=As(e,"#b86bff",13,13,[0,.3,.8]),l=[];return[-1.45,-.75,0,.75,1.45].forEach((c,u)=>{const d=new W,p=new W,h=c/1.45;for(let x=0;x<5;x++){const m=h*(.1*x+.06*x*x),g=-.18*x*x-Math.abs(h)*.12*x+(u===2?.15:0),v=.5+x*.86,w=x<2?"#e05cff":x<4?"#ff8be8":"#7df9ff";x>=3?p.box(m,g,v,.44,.44,.74,x===4?"#b8fdff":w):d.box(m,g,v,.48,.48,.76,w)}l.push({i:u,node:yt(e,.28,[c,u===2?.1:.3,2.75],d,p),outer:h})}),{group:t,unit:.28,radius:1.5,height:1.25,length:3.8,animate(c,u,d={}){d.speed,r=Math.max(0,r-u*3.2);const p=Math.sin(Math.min(1,r)*Math.PI);e.position.y=Math.sin(c*2.2+a)*.08,e.rotation.z=Math.sin(c*1.8+a)*.06,e.rotation.x=Math.sin(c*1.6+a)*.04+p*.12,e.position.z=p*.35,l.forEach(({i:h,node:x,outer:m})=>{x.rotation.x=-.04+Math.sin(c*2.8+h*.9+a)*.16-p*.42,x.rotation.y=Math.sin(c*2.2+h*1.2+a)*.18+m*(.12+p*.22)}),o.intensity=11+Math.sin(c*2.7+a)*3},playAttack(){r=1},playHurt(){}}}function Ax(){const t=new St,e=new St;t.add(e);const n=new W,s=new W,a=de();let r=0;n.ellipsoid(0,0,0,2.35,2.35,5.8,(h,x,m)=>x<=-1?"#f4fbff":x>=1?m<=-2?"#526a80":m>3.5?"#182f4d":"#0e1d33":m>3.5?"#152b48":"#0e1d33");for(const h of[-1,1])n.box(h*1.93,.95,2.25,.48,.86,1.8,"#f4fbff"),n.box(h*1.55,1.45,2.55,.46,.42,1.35,"#f4fbff"),n.box(h*2.2,-.55,2,.42,.42,1.3,"#7d9db5"),n.box(h*2.42,-1.4,1.5,.34,.7,2.2,"#d1e4ef");Vt(n,1.95,.1,3.05,1,{s:.6,white:"#f4fbff"}),Vt(n,-1.95,.1,3.05,-1,{s:.6,white:"#f4fbff"}),n.box(0,2.25,-2.15,1.35,.45,1.7,"#8fa6b8"),n.box(0,-1.2,4.6,2.2,.38,1.6,"#07111f"),n.box(0,-1.7,4.2,2.6,.55,2,"#f4fbff");for(const h of[-.7,-.25,.25,.7])n.box(h,-1.35,5.28,.26,.36,.26,"#fffdf2");n.box(0,3.1,-.3,.8,1.35,2.8,"#0e1d33"),n.box(0,4.15,-.65,.68,1.3,1.85,"#162b48"),n.box(0,5.05,-1.05,.56,1,.95,"#0e1d33"),n.box(0,2.05,-3.7,.5,.75,1.05,"#12233d");function o(h){const x=new W;return x.box(h*1.2,-.5,-.4,2.4,.52,2.25,"#12233d"),x.box(h*2.7,-.82,-1.1,1.75,.44,1.65,"#1a3150"),x.box(h*3.5,-1.03,-1.55,.9,.38,.95,"#dcecf5"),yt(e,.33,[h*2.1,-1,1.6],x)}const l=o(1),f=o(-1),c=new W;c.box(0,0,-.5,1.45,1.35,1.3,"#0e1d33"),c.box(1.35,0,-1.45,2.7,.5,2,"#0e1d33"),c.box(-1.35,0,-1.45,2.7,.5,2,"#12233d"),c.box(2.85,0,-1.95,1.25,.4,1.4,"#1a3150"),c.box(-2.85,0,-1.95,1.25,.4,1.4,"#1a3150"),c.box(0,-.02,-1.9,1.9,.46,2.1,"#e8f5fb");const u=yt(e,.33,[0,0,-5.45],c),d=new W;d.box(0,-.2,.75,2.9,.55,1.9,"#1b3452"),d.box(0,-.42,.6,2.2,.35,1.5,"#f4fbff"),d.box(0,.08,.85,2.3,.25,1.4,"#ff9eb0");for(const h of[-.7,-.25,.25,.7])d.box(h,.36,1.45,.26,.46,.28,"#fffdf2");const p=yt(e,.33,[0,-1.45,3.2],d);return le(e,n,s,.33),{group:t,unit:.33,radius:2.2,height:2.2,length:5.2,animate(h,x,m={}){const g=m.speed??.5;r=Math.max(0,r-x*3);const v=Math.sin(Math.min(1,r)*Math.PI);e.position.y=Math.sin(h*1.9+a)*.07,e.rotation.z=Math.sin(h*1.5+a)*.035,e.position.z=v*.55,u.rotation.y=Math.sin(h*(3.8+g*4.2)+a)*(.34+g*.2+v*.22),u.rotation.z=Math.sin(h*1.9+a)*.08,l.rotation.z=Math.sin(h*2.7+a)*.18-v*.25,f.rotation.z=-Math.sin(h*2.7+a)*.18+v*.25,p.rotation.x=.05+Math.sin(h*1.3)*.025+v*.66},playAttack(){r=1},playHurt(){}}}function Rx(){const t=new St,e=new St;t.add(e);const n=new W,s=new W,a=de();let r=0,o=0;const l=(C,T=.1)=>3.3*Math.sqrt(Math.max(.05,1-(T/3)**2-((C+1)/7.6)**2)),f=C=>3*Math.sqrt(Math.max(.04,1-((C+1)/7.6)**2));n.ellipsoid(0,0,-1,3.3,3,7.6,(C,T,P)=>T<=-2?"#2a1838":T>=2?"#0f1738":P>4?"#1b2757":(C+P+40)%3===0?"#2b3b78":"#1c2a5c");const c=["#ff7a2f","#ffd166"];[-6,-4.4,-2.8,-1.2,.4,2,3.6].forEach((C,T)=>{for(const P of[-1,1]){const I=l(C,.1);s.box(P*(I-.05),.1,C,.58,.52,1.15,c[T%2]),s.box(P*(I-.25),-.75,C+.55,.45,.38,.62,"#ff9d3d")}}),[-5.4,-3.9,-2.4,-.9,.6,2.1].forEach((C,T)=>{const P=f(C);n.box(0,P+.35,C,1.25,.78,1.25,"#0e1635"),s.box(0,P+.95,C,.5,.58,.82,T%2?"#ffd166":"#ff9d3d")});const u=f(-3.1);n.box(0,u+1,-3.3,.72,1.55,2.6,"#111a3f"),n.box(0,u+1.9,-3.75,.62,1.25,1.55,"#1b2a5c"),s.box(0,u+2.55,-4,.46,.5,.8,"#ff9d3d");for(const C of[-1,1])n.box(C*1.9,3,3.6,.86,1.4,1.1,"#5d6ea8"),n.box(C*2.2,4,3.2,.76,1.3,.88,"#8093cd"),n.box(C*2.5,4.95,2.8,.6,.86,.72,"#b2c1f0");for(const C of[-1,1]){const T=l(4,1);s.box(C*(T-.05),1.05,4,.5,.72,.92,"#ffb347"),n.box(C*(T+.18),1.05,4.22,.32,.44,.48,"#070b18"),n.box(C*(T-.08),1.58,3.92,.56,.3,1.2,"#0b1230");const P=l(3.2,.35);s.box(C*(P-.02),.35,3.2,.44,.48,.64,"#ff7a2f"),n.box(C*(P+.16),.35,3.38,.3,.32,.36,"#070b18")}n.box(0,-1.25,5.15,4.9,.74,2,"#11152f"),n.box(0,-.9,5.75,3.8,.45,.8,"#1b2757");for(const C of[-1.9,-1.15,-.4,.4,1.15,1.9])n.box(C,-1.68,5.78,.42,1.22,.44,"#fff1cf");for(const C of[-1,1])n.box(C*2.65,-.8,4.1,.55,1,1.9,"#0e1635"),s.box(C*2.95,-.8,4.25,.2,.5,1.1,"#ff9d3d");le(e,n,s,.38);const d=new W,p=new W;d.box(0,-.45,2,5.4,1.35,4.6,"#171d45"),d.box(0,-.75,1.4,3.6,.65,2.8,"#3d2255"),d.box(0,.25,1.7,4.6,.38,3.8,"#ff7a6b");for(const C of[-1,1])d.box(C*2.45,.2,1.9,.6,.72,3.6,"#0f1638");for(const C of[-2,-1.25,-.45,.45,1.25,2])d.box(C,.82,3.1,.45,1.25,.5,"#fff1cf");d.box(0,.86,3.6,.56,1.62,.56,"#fff1cf");for(const C of[-1.5,0,1.5])d.box(C,-.5,4.15,.5,.5,.45,"#ffd166"),p.box(C,-.5,4.42,.3,.3,.26,"#ff9d3d");const h=yt(e,.38,[0,-2.3,3],d,p),x=[];for(const C of[-1,1]){const T=new W,P=new W;T.box(C*.4,0,.55,1,1,1.6,"#1a2552"),T.box(C*.55,.25,1.65,.82,.82,1.55,"#2a3b78"),T.box(C*.5,.2,2.65,.58,.58,1.15,"#c9b38e"),P.box(C*.5,.2,3.3,.36,.38,.5,"#fff1cf"),x.push({side:C,node:yt(e,.38,[C*2.8,-1.1,3.6],T,P)})}const m=new W,g=new W;m.box(0,.7,.3,.46,1.4,.46,"#1a2552"),m.box(0,1.75,.85,.4,1,.4,"#24356e"),m.box(0,2.5,1.5,.36,.75,.6,"#2e4488"),g.box(0,2.78,2.2,1.42,1.42,1.42,"#ff9d3d"),g.box(0,2.78,2.92,.82,.82,.82,"#fff3b0");const v=yt(e,.38,[0,3.3,4.4],m,g),w=As(v,"#ff9d4d",34,28,[0,2.78,2.2]);function S(C){const T=new W,P=new W;return T.box(C*1.4,-.5,-.6,2.6,.56,2.6,"#1a2552"),T.box(C*3.1,-.85,-1.3,1.9,.46,1.9,"#24356e"),T.box(C*4.2,-1.02,-1.7,.85,.38,1.25,"#0e1635"),P.box(C*3.3,-1.1,-1,.75,.22,1.1,"#ff9d3d"),yt(e,.38,[C*3,-1.1,1.6],T,P)}const A=S(1),y=S(-1),_=new W,E=new W;_.box(0,0,-.6,1.65,1.75,1.45,"#141c42"),_.box(0,2.15,-1.8,.72,2.85,1.55,"#1a2552"),_.box(0,3.45,-2.4,.6,1.75,1.05,"#24356e"),_.box(0,-2.05,-1.8,.72,2.65,1.55,"#1a2552"),_.box(0,-3.3,-2.3,.6,1.55,1.05,"#24356e"),E.box(0,0,-2.35,.42,2.3,1.85,"#ff7a2f"),E.box(0,.8,-3.15,.3,.8,.8,"#ffd166");const F=yt(e,.38,[0,0,-7.45],_,E);return{group:t,unit:.38,radius:3.7,height:2.7,length:7.8,animate(C,T,P={}){const I=P.speed??.4;r=Math.max(0,r-T*1.9),o>0&&(o=Math.max(0,o-T*2.2));const B=Math.sin(Math.min(1,r)*Math.PI),G=o;e.position.y=Math.sin(C*1.5+a)*.1,e.position.x=G>0?Math.sin(C*58)*.12*G:0,e.rotation.z=Math.sin(C*1.2+a)*.035,e.position.z=B*.7,h.rotation.x=.07+Math.sin(C*1.1)*.03+B*.7,F.rotation.y=Math.sin(C*(3.4+I*4)+a)*(.32+I*.22+B*.22),F.rotation.z=Math.sin(C*1.7+a)*.07,A.rotation.z=Math.sin(C*2.3+a)*.18-B*.34,y.rotation.z=-Math.sin(C*2.3+a)*.18+B*.34,v.rotation.z=Math.sin(C*1.7+a)*.15,v.rotation.x=Math.sin(C*1.3+a)*.1,x.forEach(({side:Z,node:z})=>{z.rotation.y=-Z*(.15+B*.5+Math.sin(C*2.4+Z)*.08),z.rotation.x=-.08-B*.2}),w.intensity=30+Math.sin(C*3+a)*7+B*20},playAttack(){r=1},playHurt(){o=1}}}function Cx(){const t=new St,e=new St;t.add(e);const n=de(),s=new W,a=new W;s.ellipsoid(0,0,0,1,1.15,2.55,(c,u,d)=>u>=1?"#3f7fb5":u<=-1?"#eefbff":u===0&&Math.abs(d)<2?d%2===0?"#ffe08a":"#ffd166":d>0?"#a9daf0":"#c6e8f7"),Vt(s,.82,.42,1.55,1,{s:.56,brow:"#1f4a6b"}),Vt(s,-.82,.42,1.55,-1,{s:.56,brow:"#1f4a6b"}),s.box(0,1.18,-.25,.36,.68,1.15,"#356f9f"),s.box(0,.25,2.45,.55,.32,.4,"#d7f4ff");const r=new W;r.box(0,0,-.35,.6,.86,.8,"#4f8fc0"),r.box(0,.72,-1.05,.34,1.25,.8,"#7fbfe4"),r.box(0,-.72,-1.05,.34,1.25,.8,"#7fbfe4");const o=yt(e,.155,[0,0,-2.2],r),l=yt(e,.155,[.9,-.3,.8],(()=>{const c=new W;return c.box(.45,-.25,-.2,.9,.28,.75,"#ffd166"),c})()),f=yt(e,.155,[-.9,-.3,.8],(()=>{const c=new W;return c.box(-.45,-.25,-.2,.9,.28,.75,"#ffd166"),c})());return a.box(0,.2,-1.4,.3,.24,.5,"#bff6ff"),le(e,s,a,.155),{group:t,unit:.155,radius:.5,height:.5,length:1.1,animate(c,u,d={}){const p=d.speed??.5;e.position.y=Math.sin(c*3.6+n)*.05,e.rotation.z=Math.sin(c*2.7+n)*.1,Yi(o,c,p+.3,.5);const h=Math.sin(c*(6+p*4)+n)*.32;l.rotation.z=h,f.rotation.z=-h},playAttack(){},playHurt(){}}}function Lx(){const t=new St,e=new St;t.add(e);const n=de(),s=new W,a=new W;s.ellipsoid(0,0,0,3,2,4.3,(h,x,m)=>x<=-1?"#d9e6b4":x>=1?(h*2+m*3+70)%5===0?"#8fce6c":(h+m+70)%3===0?"#3f8f6a":"#57a979":m>1?"#6bb78c":"#4f9d7c");const r=[[-1.2,2,.6,.7,.5,1.3,"#7cc267"],[1,2.1,-1.4,.8,.5,1.4,"#93d474"],[.2,2.15,1.2,.6,.45,1,"#6bb85f"],[-.4,1.95,-2.4,.7,.45,1,"#86ca6a"]];for(const h of r)s.box(...h);s.ellipsoid(0,-.2,4,2,1.65,1.75,(h,x)=>x<=-1?"#d9e6b4":x>=1?"#4f9d7c":"#62b18a"),s.ellipsoid(0,-.55,5.25,1.45,1.1,1.05,(h,x)=>x<=-1?"#e6efc7":"#5fae86"),Vt(s,1.55,.35,4.75,1,{s:.66,brow:"#2e6b52"}),Vt(s,-1.55,.35,4.75,-1,{s:.66,brow:"#2e6b52"}),s.box(.62,-.9,6.05,.26,.5,.3,"#f5f0d8"),s.box(-.62,-.9,6.05,.26,.5,.3,"#f5f0d8"),s.box(.35,-.35,6.2,.3,.22,.2,"#2f6b53"),s.box(-.35,-.35,6.2,.3,.22,.2,"#2f6b53"),s.box(.9,2.6,.8,.3,1.1,.3,"#7bc96f"),s.box(.55,2.95,.95,.34,.5,.45,"#b4e284");function o(h,x){const m=new W;return m.box(h*.8,-.15,-.1,1.5,.5,1.5,"#4f9d7c"),m.box(h*1.9,-.28,-.45,1.25,.42,1.15,"#3f8a70"),m.box(h*2.7,-.34,-.75,.7,.34,.8,"#2f7563"),yt(e,.3,[h*(x?2.55:2.3),-.7,x?2.3:-2.6],m)}const l=o(1,!0),f=o(-1,!0),c=o(1,!1),u=o(-1,!1),d=new W;d.box(0,0,-.3,1.25,.5,1.2,"#3f8a70"),d.box(0,0,-1.1,2.1,.42,1,"#57a979"),d.box(0,0,-1.75,2.6,.36,.75,"#7cc267");const p=yt(e,.3,[0,0,-4],d);return le(e,s,a,.3),{group:t,unit:.3,radius:1.55,height:1.5,length:3.9,animate(h,x,m={}){const g=m.speed??.3,v=Math.sin(h*(1.6+g*2.2)+n);e.position.y=Math.sin(h*1.3+n)*.12,e.rotation.z=Math.sin(h*.9+n)*.05,e.rotation.x=Math.sin(h*.7+n*1.4)*.03,l.rotation.z=v*.24,f.rotation.z=-v*.24,c.rotation.z=-v*.2,u.rotation.z=v*.2,c.rotation.x=v*.16,u.rotation.x=v*.16,p.rotation.x=Math.sin(h*1.9+n)*.22,p.rotation.y=v*.15},playAttack(){},playHurt(){}}}function Px(){const t=new St,e=new St;t.add(e);const n=de();let s=0;const a=new W,r=new W;a.ellipsoid(0,0,-.2,1.15,1.35,3.3,(d,p,h)=>{const x=Math.floor((h+4)/.95);return p>=1?x%2===0?"#2c8a66":"#37a376":p<=-1?"#d7e9a8":x%2===0?"#4fbf7f":"#3aa66a"});for(let d=-2.7;d<=1.6;d+=.9)a.box(0,1.28,d,.42,.26,.55,"#ffb347");a.box(0,.35,2.95,1.9,1.25,1.1,"#2f946c"),a.box(0,.95,2.85,1.35,.45,.8,"#63d08f");for(const d of[-1,1])a.box(d*.62,1.75,2.9,.28,1.05,.28,"#3aa66a"),a.box(d*.62,2.4,2.95,.55,.55,.55,"#f4fff2"),a.box(d*.62+d*.14,2.4,3.22,.3,.34,.22,"#07111c");a.box(.5,1.35,3.7,.16,.16,1.3,"#ffb347"),a.box(-.5,1.45,3.6,.16,.16,1.2,"#ffb347");for(let d=0;d<3;d++)for(const p of[-1,1]){const h=.9-d*1.15;a.box(p*1.35,-1.15,h,.85,.3,.32,"#2c7f62"),a.box(p*1.85,-1.65,h+.1,.28,.85,.28,"#3a9470")}function o(d){const p=new W,h=new W;return p.box(d*.55,.1,.45,.85,.85,1.1,"#37a376"),p.box(d*.7,.15,1.25,1,1,1,"#4fbf7f"),p.box(d*.78,1,1.55,1.15,.62,1.15,"#ffd166"),p.box(d*.78,-.55,1.55,1.05,.5,1.05,"#ffb347"),h.box(d*.78,1.35,1.65,.5,.28,.6,"#fff6c2"),h.box(d*.78,-.84,1.65,.42,.24,.55,"#ffe08a"),yt(e,.22,[d*1.05,-.1,1.9],p,h)}const l=o(1),f=o(-1),c=new W;c.box(0,0,-.3,1.2,1,.9,"#2f946c"),c.box(0,.7,-.95,.6,.85,.9,"#ffb347"),c.box(0,-.7,-.95,.6,.85,.9,"#ffb347"),c.box(0,0,-1.1,.7,.6,.8,"#63d08f");const u=yt(e,.22,[0,0,-3.2],c);return r.box(0,.2,.2,.5,.45,.6,"#b9ffb0"),le(e,a,r,.22),{group:t,unit:.22,radius:1,height:1.2,length:3.1,animate(d,p,h={}){const x=h.speed??.4;s=Math.max(0,s-p*4.2);const m=Math.sin(Math.min(1,s)*Math.PI);e.position.y=Math.sin(d*3.2+n)*.06,e.rotation.z=Math.sin(d*2.3+n)*.05;const g=Math.sin(d*2.6+n)*.16;l.rotation.x=-.35-g-m*.9,f.rotation.x=-.35+g-m*.9,l.rotation.z=.12-m*.3,f.rotation.z=-.12+m*.3,e.position.z=m*.3,u.rotation.x=Math.sin(d*(2.4+x*2)+n)*.3-m*.4,u.rotation.y=Math.sin(d*1.7+n)*.2},playAttack(){s=1},playHurt(){}}}function Dx(){const t=new St,e=new St;t.add(e);const n=de(),s=new W,a=new W;s.ellipsoid(0,0,0,1.55,1.8,2.75,(u,d,p)=>d<=-1?"#ffe1b8":d>=1?(u+p+40)%3===0?"#5fe0cf":"#22b7ad":(u+p+40)%4===0?"#ffcf66":u>0?"#ff8f5c":"#ff6f91");for(let u=-1.8;u<=1.2;u+=1)s.box(0,1.85,u,.75,.35,.7,u%2?"#5fe0cf":"#9cf2e6");s.ellipsoid(0,.25,2.85,1.3,1.25,1.25,(u,d)=>d>=1?"#22b7ad":d<=-1?"#ffd9a8":"#ffb65c"),s.box(0,.1,4.05,1.15,.9,.65,"#f2fbff"),s.box(0,-.35,3.95,.95,.42,.7,"#bfe8f2"),Vt(s,1.15,.55,3.3,1,{s:.64,brow:"#146b70"}),Vt(s,-1.15,.55,3.3,-1,{s:.64,brow:"#146b70"}),a.box(1.25,.25,3.05,.24,.24,.3,"#fff3a8"),a.box(-1.25,.25,3.05,.24,.24,.3,"#fff3a8");const r=new W;r.box(0,0,-.35,.95,1,.85,"#ff8f5c"),r.box(0,.85,-1.15,.62,1.35,.9,"#ffcf66"),r.box(0,-.85,-1.15,.62,1.35,.9,"#ffcf66"),r.box(0,0,-1.2,.7,.8,.8,"#ff6f91");const o=yt(e,.2,[0,0,-2.55],r);function l(u){const d=new W;return d.box(u*.65,-.25,-.25,1.15,.32,1.25,"#22b7ad"),d.box(u*1.35,-.5,-.75,.9,.28,.95,"#5fe0cf"),yt(e,.2,[u*1.2,-.35,1.25],d)}const f=l(1),c=l(-1);return le(e,s,a,.2),{group:t,unit:.2,radius:.75,height:.9,length:1.6,animate(u,d,p={}){const h=p.speed??.4;e.position.y=Math.sin(u*3+n)*.06,e.rotation.z=Math.sin(u*2.2+n)*.05,Yi(o,u,h,.4);const x=Math.sin(u*(4.4+h*3.4)+n)*.34;f.rotation.z=x,c.rotation.z=-x},playAttack(){},playHurt(){}}}function Ix(){const t=new St,e=new St;t.add(e);const n=de();let s=0;const a=new W,r=new W;a.ellipsoid(0,.1,.15,1.15,1,1.65,(x,m,g)=>m<=-1?"#e9f2b5":m>=1?"#2f8f5b":g>.4?"#3aa66a":"#34995f"),a.box(0,.25,1.7,.95,.75,.7,"#2f8f5b"),Vt(a,.95,.55,.95,1,{s:.6,white:"#fff7b8",black:"#0b1a12",brow:"#1d5e3d"}),Vt(a,-.95,.55,.95,-1,{s:.6,white:"#fff7b8",black:"#0b1a12",brow:"#1d5e3d"});for(let x=-.9;x<=.5;x+=.7)a.box(0,1.1,x,.3,.55,.42,"#ffd166");r.box(.35,.85,-.4,.3,.26,.4,"#d4ffb0"),r.box(-.35,.85,-.7,.3,.26,.4,"#d4ffb0");const o=yt(e,.23,[0,0,2.3],a,r),l=new W;l.box(0,-.2,.55,.86,.36,1.35,"#e9f2b5");for(const x of[-.32,0,.32])l.box(x,.08,1,.2,.44,.2,"#fffde8");for(const x of[-.32,.32])l.box(x,.06,.35,.2,.38,.2,"#fffde8");const f=yt(o,.23,[0,-.55,.35],l),c=[];let u=e,d=1.05;const p=["#2f8f5b","#3aa66a","#2a8354","#41ad6e"];for(let x=0;x<7;x++){const m=new W,g=new W,v=1.02-x*.065;m.ellipsoid(0,0,0,v,v*.9,1,(S,A,y)=>A<=-1?"#e9f2b5":A>=1&&y>-.5?"#ffd166":(x+Math.round(y*2)+10)%3===0?"#4fbf7f":p[x%p.length]),x%2===0&&g.box(0,v*.9,0,.34,.3,.55,x%4===0?"#c6ffb0":"#8ff0c0");const w=yt(u,.23,[0,0,-d],m,g);c.push(w),u=w,d=1.05-x*.035}const h=new W;return h.box(0,0,-.3,.5,.5,.85,"#2f8f5b"),h.box(0,.42,-.85,.36,.95,.75,"#ffd166"),h.box(0,-.42,-.85,.36,.95,.75,"#ffd166"),yt(u,.23,[0,0,-1],h),{group:t,unit:.23,radius:1.15,height:1.1,length:4.2,animate(x,m,g={}){const v=g.speed??.4;s=Math.max(0,s-m*3.6);const w=Math.sin(Math.min(1,s)*Math.PI);e.position.y=Math.sin(x*2.4+n)*.06,e.rotation.z=Math.sin(x*1.8+n)*.05;for(let S=0;S<c.length;S++)c[S].rotation.y=Math.sin(x*(3.1+v*2.2)-S*.72+n)*(.24+w*.1);o.rotation.y=Math.sin(x*(3.1+v*2.2)+.5+n)*.16,o.position.z=(2.3+w*.4)*.23,f.rotation.x=.06+w*.68,f.position.y=(-.55+w*.08)*.23},playAttack(){s=1},playHurt(){}}}function Nx(){const t=new St,e=new St;t.add(e);const n=de(),s=new W,a=new W;s.ellipsoid(0,0,0,3.1,.85,3.7,(u,d,p)=>d<=-1?"#eef7ff":Math.abs(u)===1&&p>-1?"#bfe9ff":(u*2+p+60)%5===0?"#3f82c4":"#2a5f9e");for(const u of[-1,1])s.box(u*1.55,.75,1.1,.35,.28,1.5,"#d9f2ff"),s.box(u*1.8,.55,.1,.3,.26,1.1,"#bfe9ff");Vt(s,2.2,.1,2.6,1,{s:.55,white:"#eefcff",black:"#0a1c33"}),Vt(s,-2.2,.1,2.6,-1,{s:.55,white:"#eefcff",black:"#0a1c33"}),s.box(.85,-.2,3.95,.55,.5,1.25,"#2a5f9e"),s.box(-.85,-.2,3.95,.55,.5,1.25,"#2a5f9e"),s.box(.85,-.45,4.45,.4,.32,.45,"#bfe9ff"),s.box(-.85,-.45,4.45,.4,.32,.45,"#bfe9ff"),s.box(0,-.55,3.35,1.55,.28,.55,"#163c6b");function r(u){const d=new W,p=new W,h=7;for(let x=0;x<h;x++){const m=u*(.75+x*.92),g=2.75-x*.34,v=-.2-x*.28,w=x%2===0?"#2a5f9e":"#3573b5";d.box(m,0,v,1.05,.42-x*.03,g*2,w),x===h-1&&p.box(m+u*.25,.1,v-.2,.4,.28,.75,"#7df5e2")}return d.box(u*2.2,-.25,1.15,1.2,.26,1.4,"#d9f2ff"),d.box(u*4,-.25,.35,1.1,.24,1,"#bfe9ff"),yt(e,.3,[u*2.25,.05,.35],d,p)}const o=r(1),l=r(-1),f=new W;f.box(0,0,-.3,.55,.45,1,"#234f87"),f.box(0,0,-1.15,.34,.32,1.1,"#2a5f9e"),f.box(0,0,-2,.2,.22,1,"#7df5e2");const c=yt(e,.3,[0,0,-3.35],f);return le(e,s,a,.3),{group:t,unit:.3,radius:2.2,height:.8,length:3.8,animate(u,d,p={}){const h=p.speed??.3;e.position.y=Math.sin(u*1.15+n)*.16,e.rotation.z=Math.sin(u*.85+n)*.07,e.rotation.x=Math.sin(u*.6+n)*.05;const x=Math.sin(u*(1.7+h*1.4)+n);o.rotation.z=.12+x*.3,l.rotation.z=-.12-x*.3,o.rotation.x=x*.06,l.rotation.x=x*.06,c.rotation.x=Math.sin(u*1.3+n)*.22,c.rotation.y=Math.sin(u*1.6+n)*.12},playAttack(){},playHurt(){}}}function Ux(){const t=new St,e=new St;t.add(e);const n=de(),s=new W,a=new W;s.ellipsoid(0,0,0,.9,1,2.6,(l,f,c)=>f>=1?"#2f6f9e":f<=-1?"#f6fdff":f===0&&Math.abs(c)<2?"#2f6f9e":c%2===0?"#c9e6f5":"#e9f7ff"),Vt(s,.74,.34,1.65,1,{s:.52,brow:"#1a456b"}),Vt(s,-.74,.34,1.65,-1,{s:.52,brow:"#1a456b"}),s.box(0,1,-.25,.32,.6,1.1,"#2a628d"),a.box(0,.18,.9,.3,.24,.5,"#e6fbff");const r=new W;r.box(0,0,-.3,.52,.72,.8,"#4f8fc0"),r.box(0,.62,-.95,.3,1.05,.75,"#8cc4e6"),r.box(0,-.62,-.95,.3,1.05,.75,"#8cc4e6");const o=yt(e,.14,[0,0,-2.2],r);return le(e,s,a,.14),{group:t,unit:.14,radius:.45,height:.45,length:1.05,animate(l,f,c={}){const u=c.speed??.6;e.position.y=Math.sin(l*4.1+n)*.045,e.rotation.z=Math.sin(l*3+n)*.1,Yi(o,l,u+.35,.55)},playAttack(){},playHurt(){}}}function Fx(){const t=new St,e=new St;t.add(e);const n=de(),s=new W,a=new W,r=[[0,0,1.15,.95,.9,.85,"#ffe6da"],[0,.02,.4,1.05,1,.92,"#ffb7a2"],[0,.08,-.35,1.02,.98,.92,"#ffe6da"],[0,.22,-1.05,.9,.9,.88,"#ff9a82"],[0,.44,-1.7,.76,.78,.82,"#ffe6da"],[0,.7,-2.25,.64,.64,.76,"#ff9a82"]];for(const f of r)s.box(...f.slice(0,6),f[6]);s.box(0,.02,.02,1.06,1.02,.26,"#ff6b52"),s.box(0,.16,-.72,.94,.94,.24,"#ff6b52"),s.box(0,-.1,1.75,.5,.36,.7,"#ffd0bf"),s.box(.45,.35,1.35,.46,.46,.46,"#fff7ee"),s.box(-.45,.35,1.35,.46,.46,.46,"#fff7ee"),s.box(.45,.35,1.6,.26,.28,.24,"#0a1420"),s.box(-.45,.35,1.6,.26,.28,.24,"#0a1420"),s.box(.4,.55,2.65,.1,.1,2.4,"#ffd0bf"),s.box(-.4,.6,2.75,.1,.1,2.5,"#ffd0bf");for(let f=0;f<4;f++){const c=.75-f*.55;s.box(.55,-.7,c,.16,.75,.16,"#ff9a82"),s.box(-.55,-.7,c,.16,.75,.16,"#ff9a82")}a.box(0,-.45,.4,.42,.28,.8,"#ffb347"),a.box(0,.22,-2.5,.4,.3,.55,"#ffd166");const o=new W;o.box(0,.15,-.25,.55,.4,.6,"#ffd0bf"),o.box(.55,.3,-.8,.5,.28,.85,"#ffb7a2"),o.box(-.55,.3,-.8,.5,.28,.85,"#ffb7a2"),o.box(0,.5,-.85,.55,.28,.8,"#ffe6da");const l=yt(e,.15,[0,.7,-2.6],o);return le(e,s,a,.15),{group:t,unit:.15,radius:.45,height:.55,length:1,animate(f,c,u={}){const d=u.speed??.3;e.position.y=Math.sin(f*3.4+n)*.06,e.rotation.z=Math.sin(f*2.1+n)*.12,e.rotation.x=-.12+Math.sin(f*1.7+n)*.08,l.rotation.x=Math.sin(f*(5+d*4)+n)*.42,l.rotation.z=Math.sin(f*3.4+n)*.2},playAttack(){},playHurt(){}}}function Ox(){const t=new St,e=new St;t.add(e);const n=de();let s=0;const a=new W,r=new W;a.ellipsoid(0,.35,0,3,1.35,2.45,(c,u,d)=>u<=-1?"#1a1012":(c*2+d*3+50)%5===0?"#ff7a3c":(c+d+50)%3===0?"#3a2a2c":u>=1?"#2f2022":"#241718"),r.box(-1.4,1.35,.4,.5,.3,.34,"#ffb347"),r.box(1.1,1.45,-.5,.42,.3,.5,"#ff6b3a"),r.box(.2,1.5,.7,.36,.26,.36,"#ffd166"),r.box(-.6,1.42,-.9,.34,.26,.34,"#ff7a3c");for(const[c,u,d,p,h,x]of[[-2,.9,0,-1,.4,0],[2,.9,0,1,.4,0],[-1,1.4,-1.2,-.3,1,-.6],[.9,1.45,-1.25,.3,1,-.6]])ai(a,c,u,d,p,h,x,"#2a1c1e","#ff8a4c",r,.62);il(a,.95,.45,2.15,{s:.62,white:"#fff1c9",black:"#0c0a0a"}),il(a,-.95,.45,2.15,{s:.62,white:"#fff1c9",black:"#0c0a0a"}),a.box(0,-.35,2,1.05,.26,.45,"#140c0d"),r.box(.95,.85,2.3,.3,.24,.3,"#ffb347"),r.box(-.95,.85,2.3,.3,.24,.3,"#ffb347");for(let c=0;c<3;c++)for(const u of[-1,1]){const d=.95-c*.95;a.box(u*2.6,-.1,d,1.15,.46,.42,"#2a1c1e"),a.box(u*3.25,-.75,d+.1,.38,1.15,.38,"#1d1315"),a.box(u*3.25,-1.35,d+.1,.5,.3,.5,"#ff7a3c")}function o(c){const u=new W,d=new W;return u.box(c*.7,0,.35,1,.82,1.1,"#2f2022"),u.box(c*.95,.15,1.15,1.35,1.15,1.2,"#3a2628"),u.box(c*.95,.85,1.85,1.25,.56,1.25,"#241718"),u.box(c*.95,-.38,1.8,1.2,.46,1.15,"#241718"),d.box(c*.95,.52,2.35,.72,.28,.5,"#ffd166"),d.box(c*.95,-.08,2.3,.62,.24,.45,"#ff7a3c"),d.box(c*.95,.8,1.25,.88,.24,.36,"#ff8a4c"),yt(e,.26,[c*1.95,-.05,1.35],u,d)}const l=o(1),f=o(-1);return le(e,a,r,.26),{group:t,unit:.26,radius:1.2,height:1.15,length:1.95,animate(c,u,d={}){s=Math.max(0,s-u*3.4);const p=Math.sin(Math.min(1,s)*Math.PI);e.position.y=Math.sin(c*1.6+n)*.05,e.rotation.z=Math.sin(c*1.3+n)*.03;const h=Math.sin(c*2+n)*.08;l.rotation.x=-.15-h*.6-p*.5,f.rotation.x=-.15+h*.6-p*.5,l.rotation.z=.1+p*.35,f.rotation.z=-.1-p*.35,l.rotation.y=-.25-p*.3,f.rotation.y=.25+p*.3},playAttack(){s=1},playHurt(){}}}function Bx(){const t=new St,e=new St;t.add(e);const n=de();let s=0;const a=new W,r=new W;a.ellipsoid(0,0,0,1.35,1.4,4.7,(h,x,m)=>x<=-1?"#4a2a28":(m+30)%3===0?"#1e1318":x>=1?"#34222a":m>2?"#3a2428":"#2a1a20");for(let h=-3.6;h<=3.2;h+=1.1)a.box(0,1.38,h,.5,.55,.7,h%2===0?"#2a1a20":"#24161b"),r.box(0,1.72,h,.34,.34,.46,h%2===0?"#ff6b3a":"#ffb347"),r.box(1.25,.1,h-.3,.26,.34,.6,"#ff5a2a"),r.box(-1.25,.1,h-.3,.26,.34,.6,"#ff7a3c");a.box(0,.15,4.85,1.9,1.35,1.4,"#3a2428"),a.box(0,.55,5.55,1.25,.5,.7,"#2a1a20"),Vt(a,1.05,.55,4.95,1,{s:.66,white:"#ffe9b0",black:"#b3260a",brow:"#170c0e"}),Vt(a,-1.05,.55,4.95,-1,{s:.66,white:"#ffe9b0",black:"#b3260a",brow:"#170c0e"}),r.box(1.15,.95,5.25,.26,.24,.3,"#ffd166"),r.box(-1.15,.95,5.25,.26,.24,.3,"#ffd166");for(const h of[-.45,0,.45])a.box(h,-.62,5.55,.26,.56,.28,"#fff4d6");const o=new W;o.box(0,-.2,.65,1.5,.52,1.75,"#4a2a28"),o.box(0,-.45,.7,.95,.25,1.4,"#ffcf9c");for(const h of[-.42,.42])o.box(h,.14,1.25,.24,.45,.26,"#fff4d6");const l=yt(e,.24,[0,-.78,4.55],o),f=new W;f.box(0,0,-.4,.95,1.05,1.15,"#2a1a20"),f.box(0,1.05,-1.1,.5,1.65,1,"#ff6b3a"),f.box(0,-1.05,-1.1,.5,1.65,1,"#ff6b3a"),f.box(0,0,-1.35,.55,.72,.85,"#ffb347");const c=yt(e,.24,[0,0,-4.65],f);function u(h){const x=new W,m=new W;return x.box(h*.6,-.2,-.35,1.2,.36,1.35,"#3a2428"),x.box(h*1.3,-.45,-.85,.9,.3,1,"#ff6b3a"),m.box(h*1.82,-.5,-1.1,.3,.24,.45,"#ffd166"),yt(e,.24,[h*1.2,-.35,2.15],x,m)}const d=u(1),p=u(-1);return le(e,a,r,.24),{group:t,unit:.24,radius:1.3,height:1.45,length:3.9,animate(h,x,m={}){const g=m.speed??.5;s=Math.max(0,s-x*3.4);const v=Math.sin(Math.min(1,s)*Math.PI);e.position.y=Math.sin(h*2.7+n)*.06,e.rotation.z=Math.sin(h*2+n)*.04,e.position.z=v*.3,c.rotation.y=Math.sin(h*(5.2+g*5.5)+n)*(.4+g*.22+v*.15),d.rotation.z=Math.sin(h*3.8+n)*.24-v*.3,p.rotation.z=-Math.sin(h*3.8+n)*.24+v*.3,l.rotation.x=.06+v*.64},playAttack(){s=1},playHurt(){}}}function zx(){const t=new St,e=new St;t.add(e);const n=de(),s=new W,a=new W;s.ellipsoid(0,0,0,.92,1.05,2.35,(c,u,d)=>u>=1?"#1f3e73":u<=-1?"#6f9fd8":u===0&&Math.abs(d)<2?"#2a5390":d>0?"#355f9e":"#274a82"),Vt(s,.78,.35,1.5,1,{s:.7,white:"#b9e9ff",black:"#04101f",brow:"#122a52"}),Vt(s,-.78,.35,1.5,-1,{s:.7,white:"#b9e9ff",black:"#04101f",brow:"#122a52"}),s.box(0,1.05,-.35,.3,.62,1.05,"#315a97"),s.box(.3,-.38,2.05,.14,.22,.3,"#e6f7ff"),s.box(-.3,-.38,2.05,.14,.22,.3,"#e6f7ff");for(let c=0;c<5;c++){const u=1.1-c*.62,d=.55-c*.05,p=c%2===0?"#8ff4ff":"#c6fbff";a.box(.98,-.25-c*.1,u,.22,.22,.3,p),a.box(-.98,-.25-c*.1,u,.22,.22,.3,p),a.box(0,d,u,.24,.2,.3,"#5fd2ff"),a.box(0,-.9-c*.05,u,.26,.2,.3,"#9ff7ff")}a.box(0,.55,2.2,.3,.24,.35,"#e6ffff");const r=new W;r.box(0,0,-.3,.54,.78,.78,"#2a5390"),r.box(0,.7,-1,.28,1.15,.78,"#6796d4"),r.box(0,-.7,-1,.28,1.15,.78,"#6796d4");const o=yt(e,.155,[0,0,-2.15],r),l=yt(e,.155,[.82,-.42,.55],(()=>{const c=new W;return c.box(.4,-.2,-.15,.85,.24,.7,"#4f7fbe"),c})()),f=yt(e,.155,[-.82,-.42,.55],(()=>{const c=new W;return c.box(-.4,-.2,-.15,.85,.24,.7,"#4f7fbe"),c})());return le(e,s,a,.155),{group:t,unit:.155,radius:.55,height:.55,length:1.15,animate(c,u,d={}){const p=d.speed??.5;e.position.y=Math.sin(c*3.2+n)*.06,e.rotation.z=Math.sin(c*2.4+n)*.09,Yi(o,c,p+.3,.5);const h=Math.sin(c*(5.5+p*4)+n)*.3;l.rotation.z=h,f.rotation.z=-h},playAttack(){},playHurt(){}}}function kx(){const t=new St,e=new St;t.add(e);const n=de(),s=new W,a=new W;s.ellipsoid(0,.2,-.4,2,1.75,3.2,(h,x,m)=>x<=-1?"#d7d2f2":x>=1?"#9c97cf":(h+m+40)%4===0?"#b8b2e6":"#e8e5ff"),s.ellipsoid(0,.55,2.6,1.8,1.4,1.75,(h,x)=>x<=-1?"#f1eeff":x>=1?"#8f8ac6":"#d7d2f2"),Vt(s,1.45,.9,3.15,1,{s:.72,white:"#d9f7ff",black:"#081226",brow:"#6e69a8"}),Vt(s,-1.45,.9,3.15,-1,{s:.72,white:"#d9f7ff",black:"#081226",brow:"#6e69a8"}),a.box(.55,1.35,3.5,.28,.22,.28,"#9fe8ff"),a.box(-.55,1.35,3.5,.28,.22,.28,"#9fe8ff");for(let h=0;h<5;h++){const x=-1+h*.5;s.box(x,-.5,3.55,.16,.42,.2,"#f6fbff")}for(let h=0;h<4;h++){const x=.9-h*.95;a.box(2.02,-.15,x,.2,.24,.4,h%2?"#8fd7ff":"#c7b8ff"),a.box(-2.02,-.15,x,.2,.24,.4,h%2?"#8fd7ff":"#c7b8ff")}for(let h=0;h<3;h++)s.box(1.85,.05,1.5-h*.35,.2,1,.14,"#7772ad"),s.box(-1.85,.05,1.5-h*.35,.2,1,.14,"#7772ad");const r=new W;r.box(0,.1,.1,2.7,.85,2.1,"#d7d2f2"),r.box(0,-.35,.2,2.2,.35,3,"#f1eeff");for(let h=0;h<5;h++){const x=-.95+h*.475;r.box(x,.62,1.7,.15,.4,.2,"#e6f9ff")}r.box(0,-.25,1.9,1,.3,.5,"#8f8ac6");const o=yt(e,.26,[0,-.8,1.9],r),l=new W;l.box(0,0,-.35,.85,1,1.1,"#a9a4d9"),l.box(0,1,-1.15,.4,1.55,.95,"#d7d2f2"),l.box(0,-1,-1.15,.4,1.55,.95,"#d7d2f2"),l.box(0,0,-1.65,.35,.55,.9,"#9fe8ff");const f=yt(e,.26,[0,.15,-3.35],l);function c(h){const x=new W;return x.box(h*.8,-.15,-.25,1.6,.32,1.2,"#bdb8ea"),x.box(h*1.75,-.35,-.7,1.05,.28,.95,"#9c97cf"),yt(e,.26,[h*1.75,-.55,.85],x)}const u=c(1),d=c(-1);le(e,s,a,.26);let p=0;return{group:t,unit:.26,radius:1,height:1.5,length:2.6,animate(h,x,m={}){const g=m.speed??.35;p=Math.max(0,p-x*3);const v=Math.sin(Math.min(1,p)*Math.PI);e.position.y=Math.sin(h*1.9+n)*.12,e.rotation.z=Math.sin(h*1.5+n)*.06,Yi(f,h,g+.2,.42),o.rotation.x=.08+Math.sin(h*1.2+n)*.06+v*.55;const w=Math.sin(h*(2.4+g*2.5)+n);u.rotation.z=w*.32,d.rotation.z=-w*.32},playAttack(){p=1},playHurt(){}}}const Hx={krill:mx,fry:gx,needle:xx,crab:_x,puffer:vx,jelly:Mx,turtle:bx,barracuda:Sx,eel:yx,angler:Ex,shark:wx,squid:Tx,orca:Ax,leviathan:Rx,minnow:Cx,grazer:Lx,mantis:Px,parrot:Dx,moray:Ix,sardine:Ux,manta:Nx,shrimp:Fx,embercrab:Ox,cinder:Bx,lantern:zx,gulper:kx};function Gx(i){const t=Hx[i];if(!t)throw new Error(`Unknown fauna type: ${i}`);return t()}class Vx{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.ambientStarted=!1,this.ambientNodes=[]}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.55,this.master.connect(this.ctx.destination),this.startAmbient()}catch{this.ctx=null}}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.55,this.ctx.currentTime,.08)}noiseBuffer(t=2){const e=this.ctx,n=Math.floor(e.sampleRate*t),s=e.createBuffer(1,n,e.sampleRate),a=s.getChannelData(0);let r=0;for(let o=0;o<n;o++){const l=Math.random()*2-1;r=(r+.03*l)/1.03,a[o]=r*3.2}return s}startAmbient(){if(!this.ctx||this.ambientStarted)return;this.ambientStarted=!0;const t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuffer(4),e.loop=!0;const n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=260;const s=t.createGain();s.gain.value=.55,e.connect(n).connect(s).connect(this.master),e.start(),this.ambientNodes.push(e);const a=t.createGain();a.gain.value=.055,a.connect(this.master),[55,82.4,110.2].forEach((r,o)=>{const l=t.createOscillator();l.type=o===2?"triangle":"sine",l.frequency.value=r;const f=t.createGain();f.gain.value=o===2?.22:.5;const c=t.createOscillator();c.frequency.value=.05+o*.023;const u=t.createGain();u.gain.value=.18,c.connect(u).connect(f.gain),l.connect(f).connect(a),l.start(),c.start(),this.ambientNodes.push(l,c)})}tone({freq:t=440,endFreq:e=null,type:n="sine",dur:s=.2,vol:a=.2,delay:r=0,attack:o=.008}){if(!this.ctx||this.muted)return;const l=this.ctx,f=l.currentTime+r,c=l.createOscillator(),u=l.createGain();c.type=n,c.frequency.setValueAtTime(t,f),e&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e),f+s),u.gain.setValueAtTime(1e-4,f),u.gain.exponentialRampToValueAtTime(a,f+o),u.gain.exponentialRampToValueAtTime(1e-4,f+s),c.connect(u).connect(this.master),c.start(f),c.stop(f+s+.03)}noise({dur:t=.2,vol:e=.2,freq:n=800,q:s=.8,type:a="lowpass",delay:r=0,endFreq:o=null}){if(!this.ctx||this.muted)return;const l=this.ctx,f=l.currentTime+r,c=l.createBufferSource();c.buffer=this.noiseBuffer(Math.max(.25,t+.1));const u=l.createBiquadFilter();u.type=a,u.frequency.setValueAtTime(n,f),o&&u.frequency.exponentialRampToValueAtTime(Math.max(30,o),f+t),u.Q.value=s;const d=l.createGain();d.gain.setValueAtTime(1e-4,f),d.gain.exponentialRampToValueAtTime(e,f+.012),d.gain.exponentialRampToValueAtTime(1e-4,f+t),c.connect(u).connect(d).connect(this.master),c.start(f),c.stop(f+t+.05)}play(t){if(this.ctx)switch(t){case"bite":this.noise({dur:.12,vol:.28,freq:900,endFreq:200,type:"bandpass",q:.9}),this.tone({freq:190,endFreq:80,type:"square",dur:.1,vol:.1});break;case"miss":this.noise({dur:.14,vol:.12,freq:700,endFreq:250,type:"bandpass"});break;case"hit":this.noise({dur:.1,vol:.26,freq:1400,endFreq:400,type:"bandpass",q:1.2}),this.tone({freq:150,endFreq:70,type:"triangle",dur:.14,vol:.16});break;case"eat":[523,659,784].forEach((e,n)=>this.tone({freq:e,type:"sine",dur:.16,vol:.16,delay:n*.055})),this.noise({dur:.14,vol:.12,freq:600,endFreq:1500,type:"bandpass"});break;case"dna":[392,523,659,880,1046].forEach((e,n)=>this.tone({freq:e,type:"triangle",dur:.3,vol:.13,delay:n*.065}));break;case"unlock":[523,659,784,1046].forEach((e,n)=>this.tone({freq:e,type:"triangle",dur:.42,vol:.15,delay:n*.075})),this.noise({dur:.45,vol:.08,freq:500,endFreq:4e3,type:"bandpass"});break;case"hurt":this.tone({freq:220,endFreq:70,type:"sawtooth",dur:.26,vol:.16}),this.noise({dur:.18,vol:.24,freq:500,endFreq:120,type:"lowpass"});break;case"dash":this.noise({dur:.32,vol:.22,freq:250,endFreq:2200,type:"bandpass",q:1.4}),this.tone({freq:180,endFreq:380,type:"sine",dur:.24,vol:.08});break;case"roar":this.tone({freq:68,endFreq:42,type:"sawtooth",dur:1,vol:.22,attack:.08}),this.tone({freq:96,endFreq:54,type:"square",dur:.85,vol:.09,attack:.1}),this.noise({dur:1.1,vol:.3,freq:180,endFreq:70,type:"lowpass"});break;case"charge":this.noise({dur:.7,vol:.16,freq:120,endFreq:900,type:"bandpass",q:1.1});break;case"die":[330,262,196,131].forEach((e,n)=>this.tone({freq:e,endFreq:e*.7,type:"triangle",dur:.4,vol:.15,delay:n*.12}));break;case"zone":this.tone({freq:196,endFreq:262,type:"sine",dur:.6,vol:.08}),this.tone({freq:392,type:"sine",dur:.8,vol:.05,delay:.1});break;case"victory":[523,659,784,1046,1318,1568].forEach((e,n)=>this.tone({freq:e,type:"triangle",dur:.7,vol:.15,delay:n*.12})),this.tone({freq:131,type:"sine",dur:2.2,vol:.16,delay:.3}),this.noise({dur:1.6,vol:.07,freq:800,endFreq:5e3,type:"bandpass"});break;case"ui":this.tone({freq:660,endFreq:760,type:"sine",dur:.07,vol:.07});break;case"error":this.tone({freq:170,endFreq:140,type:"triangle",dur:.16,vol:.12});break}}}const En=(i,t,e)=>Math.max(t,Math.min(e,i)),Wx=(i,t)=>i+Math.random()*(t-i),sl={},al={};for(const[i,t]of Object.entries(Fn))for(const[e,n]of Object.entries(t.diet))!Ke[e]||n<=0||((sl[i]||(sl[i]=[])).push(e),(al[e]||(al[e]=[])).push(i));const rl=Object.keys(br),oo=[{min:1.12,key:"thriving",label:"THRIVING"},{min:.85,key:"balanced",label:"BALANCED"},{min:.55,key:"strained",label:"STRAINED"},{min:0,key:"scarce",label:"SCARCE"}];function Xx(i){return oo.find(t=>i>=t.min)||oo[oo.length-1]}function qx(i){return i>=88?{key:"thriving",label:"THRIVING"}:i>=68?{key:"balanced",label:"BALANCED"}:i>=50?{key:"strained",label:"STRAINED"}:{key:"fragile",label:"FRAGILE"}}class $x{constructor(){this.onEvent=null,this.reset()}reset(){this.time=0,this.resources={},this.stocks={},this._slow={},this.trend={},this.health={},this.zoneSpeciesCount={},this.globalHealth=100,this.event=null,this.eventT=20+Math.random()*10,this.lastEventId=null,this.playerKills={},this.predationKills={},this.totalPlayerKills=0,this.totalPredation=0,this.bossAlive=!0,this._healthT=0,this.history=[];for(const t of rl)this.resources[t]=1;for(const t of Object.keys(Ke))this.stocks[t]=1,this._slow[t]=1,this.trend[t]=0;this.recalcHealth()}update(t,e=null){if(t<=0)return;this.time+=t;const s=this.event?.def||null,a=s?.growth||1,r={plankton:0,kelp:0,algae:0,vent:0,snow:0};for(const[l,f]of Object.entries(Fn)){const c=this.stocks[l]??1;for(const[u,d]of Object.entries(f.diet))r[u]!==void 0&&(r[u]+=d*c)}for(const l of rl){const f=s?.resources?.[l]||0,c=En(1.26-.15*r[l]+f*.55,.42,1.52);this.resources[l]+=(c-this.resources[l])*Math.min(1,.055*t),this.resources[l]=En(this.resources[l],.3,1.6)}const o={};for(const l of Object.keys(Ke))o[l]=0;for(const[l,f]of Object.entries(Fn)){const c=this.stocks[l]??1;for(const[u,d]of Object.entries(f.diet))Fn[u]&&(o[u]+=d*c)}for(const[l,f]of Object.entries(Fn)){const c=Ke[l];if(!c)continue;if(c.boss){this.stocks[l]=this.bossAlive===!1?.2:1,this.trend[l]=0;continue}let u=0,d=0;for(const[A,y]of Object.entries(f.diet)){const _=br[A]?this.resources[A]:this.stocks[A]??1;u+=_*y,d+=y}u=d>0?u/d:1;let p=.68+.5*u-.13*(o[l]||0);s?.predatorBoost&&c.role==="predator"&&(p+=s.predatorBoost),p=En(p,.3,1.45);const h=!s?.zones||s.zones.includes(c.zone),x=f.growth*(h?a:1),m=this.stocks[l],g=En(m+(p-m)*Math.min(1,x*t),.12,1.45);this.stocks[l]=g;const v=this._slow[l]??m,w=v+(g-v)*Math.min(1,t*.08);this._slow[l]=w;const S=g-w;this.trend[l]=S>.008?1:S<-.008?-1:0}this.event?(this.event.t-=t,this.event.t<=0&&(this.history.push({id:this.event.def.id,name:this.event.def.name,endedAt:Math.round(this.time)}),this.history.length>8&&this.history.shift(),this.event=null,this.eventT=Wx(42,68))):(this.eventT-=t,this.eventT<=0&&this.triggerRandomEvent(e)),this._healthT-=t,this._healthT<=0&&(this._healthT=.4,this.recalcHealth())}recalcHealth(){let t=0,e=0;for(const n of vs){const s=Object.values(Ke).filter(o=>o.zone===n.id&&!o.boss).map(o=>o.id);this.zoneSpeciesCount[n.id]=s.length;let a=1;s.length&&(a=s.reduce((o,l)=>o+(this.stocks[l]??1),0)/s.length);const r=Math.round(En(a/1.3,0,1)*100);this.health[n.id]=r,t+=r,e++}this.globalHealth=e?Math.round(t/e):100}biomeHealth(t){return this.health[t]??75}biomeStatus(t){return qx(this.biomeHealth(t))}speciesInZone(t){return Object.values(Ke).filter(e=>e.zone===t).sort((e,n)=>e.tier-n.tier||e.name.localeCompare(n.name))}statusOf(t){return Xx(this.stocks[t]??1)}targetCount(t){const e=Ke[t];if(!e)return 0;if(e.boss)return this.bossAlive===!1?0:1;const n=this.stocks[t]??1;return Math.max(1,Math.round(e.count*En(n,.25,1.35)))}onPlayerKill(t){const e=Fn[t];if(!e)return;const n=Ke[t];if(this.playerKills[t]=(this.playerKills[t]||0)+1,this.totalPlayerKills++,n?.boss){this.bossAlive=!1;return}this.stocks[t]=En(this.stocks[t]-e.hit,.12,1.45)}onPredation(t,e){Fn[t]&&(this.stocks[t]=En(this.stocks[t]+.006,.12,1.45)),Fn[e]&&(this.stocks[e]=En(this.stocks[e]-.009,.12,1.45)),this.predationKills[e]=(this.predationKills[e]||0)+1,this.totalPredation++}triggerRandomEvent(t=null){const e=rx.filter(a=>a.id!==this.lastEventId),n=[];for(const a of e){const o=!a.zones||a.zones.includes(t)?3:1;for(let l=0;l<o;l++)n.push(a)}const s=n[Math.floor(Math.random()*n.length)];return s?this.triggerEvent(s):null}triggerEvent(t){if(!t)return null;this.lastEventId=t.id,this.event={def:t,t:t.duration,total:t.duration};for(const[e,n]of Object.entries(t.resources||{}))this.resources[e]=En((this.resources[e]??1)+n*.6,.3,1.6);if(t.predatorBoost)for(const[e,n]of Object.entries(Fn)){const s=Ke[e];!s||s.role!=="predator"||(this.stocks[e]=En(this.stocks[e]+t.predatorBoost*.7,.12,1.45))}for(const[e,n]of Object.entries(t.spawn||{}))this.stocks[e]!==void 0&&(this.stocks[e]=En(this.stocks[e]+n*.045,.12,1.45));return this.onEvent&&this.onEvent(t),t}summaryFor(t){const e=this.biomeStatus(t),n=this.speciesInZone(t),s=n.filter(r=>r.role==="prey"||r.role==="drift").length,a=n.filter(r=>r.role==="predator"||r.role==="boss").length;return{health:this.biomeHealth(t),status:e,species:n.length,prey:s,predators:a}}}const on=Math.PI*2,ot=i=>document.getElementById(i),od=i=>{const t=i.toFixed(2);return t.endsWith("0")?i.toFixed(1):t},ld=i=>{const t=Math.max(0,Math.floor(i));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Ai={shallows:[-25,-4],kelp:[-25,-4],coral:[-25,-4],open:[-29.5,-4],reef:[-58,-34],twilight:[-88,-62],abyss:[-114,-95],ember:[-118.5,-108.2]},cd={shallows:"sun",kelp:"kelp",coral:"coral",open:"current",reef:"wave",twilight:"moon",abyss:"crown",ember:"flame"},Sr={krill:"#9ffcff",fry:"#ffd166",needle:"#ff5f6d",crab:"#ff8a66",puffer:"#ffd166",jelly:"#ff8be8",turtle:"#8be08a",barracuda:"#9ff0ff",eel:"#ffe45c",angler:"#7df9ff",shark:"#8fd8ff",squid:"#e08cff",orca:"#dfe9ff",leviathan:"#ff9d5c",minnow:"#c6f2ff",grazer:"#8fd76b",mantis:"#4fbf7f",parrot:"#ff9d6b",moray:"#4fd18a",sardine:"#e3f6ff",manta:"#7fb2ee",shrimp:"#ffb7a2",embercrab:"#ff7a3c",cinder:"#ff8a4c",lantern:"#8fd7ff",gulper:"#d7d2f2"},lo={jaw:'<path d="M4 9c2.5-2 5-2 8 0s5.5 2 8 0"/><path d="M4 9c0 4.5 2.2 7.5 5.2 8.6l.9-3 1.9 2.7 1.9-2.7.9 3C17.8 16.5 20 13.5 20 9"/>',fangs:'<path d="M4 5h16"/><path d="M6 5l1.5 9L10 9l2 9 2-9 2.5 5L18 5"/>',claw:'<path d="M12 3C7 3 4 7 4 11c0 3 2 5 4.5 5.5L9 11l3-2"/><path d="M12 3c5 0 8 4 8 8 0 3-2 5-4.5 5.5L15 11l-3-2"/><path d="M9 11c1.5 1 4.5 1 6 0"/>',bolt:'<path d="M13 2 5 13h6l-1 9 9-12h-6z"/>',fin:'<path d="M4 19c6-1 11-6 13-14 3 6 2 13-3 16-3 1.5-7 1-10-2z"/><path d="M7 17c3-2 5-5 7-9"/>',torpedo:'<path d="M3 12h11"/><path d="M10 6l8 6-8 6z"/><path d="M5 8l3 4-3 4"/>',tentacle:'<path d="M7 3c0 4-2 5-2 8s3 4 3 7 2 3 2 3"/><path d="M12 3c0 4 2 5 2 8s-3 4-3 7"/><path d="M17 3c0 4 2 5 2 8s-3 4-3 7"/>',lure:'<path d="M12 8V6c0-2.5 3-3 4.5-1"/><circle cx="12" cy="14" r="5"/><path d="M10 14h4M12 12v4"/>',scale:'<path d="M12 3 4 8l8 5 8-5z"/><path d="M4 13l8 5 8-5"/><path d="M12 8v10"/>',shell:'<path d="M4 18a8 8 0 0 1 16 0z"/><path d="M12 10v8M8 11l1 7M16 11l-1 7"/>',spine:'<path d="M12 21V9"/><path d="M12 9 8 5M12 9l4-4M7 14l-3-2M17 14l3-2"/>',core:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',titan:'<path d="M12 3l4 4H8z"/><path d="M5 21v-9M12 21V9M19 21v-9"/><path d="M5 14l-2-2M19 14l2-2"/>',crown:'<path d="M3 18h18l1-10-5 4-5-8-5 8-5-4z"/><path d="M4 21h16"/>',dna:'<path d="M7 3c0 5 10 5 10 9s-10 4-10 9"/><path d="M17 3c0 5-10 5-10 9s10 4 10 9"/><path d="M8 7h8M8 17h8"/>',soundOn:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9c1.5 1.5 1.5 4.5 0 6M19 6c3 3 3 9 0 12"/>',soundOff:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',pause:'<path d="M8 5v14M16 5v14"/>',rise:'<path d="M12 20V5M6 11l6-6 6 6"/>',dive:'<path d="M12 4v15M6 13l6 6 6-6"/>',dash:'<path d="M4 12h12"/><path d="M11 6l6 6-6 6"/><path d="M20 5v14"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',wave:'<path d="M2 9c3-3 5-3 8 0s5 3 8 0 3-2 4-1"/><path d="M2 15c3-3 5-3 8 0s5 3 8 0 3-2 4-1"/>',kelp:'<path d="M12 21c-2-4 1-7 1-11 0-3-2-5-2-7"/><path d="M12 21c2-4 4-6 4-10 0-2-1-4-1-6"/><path d="M12 21c-3-3-6-4-7-7"/><path d="M8 19c-2-1-3-3-3-5"/>',coral:'<path d="M12 21v-8"/><path d="M12 13c0-3 2-5 2-8"/><path d="M12 15c0-3-2-4-3-7"/><path d="M14 9c2 0 3-1 4-3"/><path d="M9 10c-2 0-3-1-4-3"/><path d="M5 21h14"/>',current:'<path d="M3 8c3-3 5 3 8 0s5 3 8 0"/><path d="M3 13c3-3 5 3 8 0s5 3 8 0"/><path d="M6 18h11M14 15l3 3-3 3"/>',flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4 0-6 1-9z"/>',school:'<path d="M2 8c2-2 5-2 7 0s5 2 7 0"/><path d="M16 8l4-2v4z"/><path d="M2 15c2-2 5-2 7 0s5 2 7 0"/><path d="M16 15l4-2v4z"/>',moon:'<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>',skull:'<path d="M12 3a8 8 0 0 0-8 8c0 3 1.5 5 4 6v3h8v-3c2.5-1 4-3 4-6a8 8 0 0 0-8-8z"/><circle cx="9" cy="11" r="1.5"/><circle cx="15" cy="11" r="1.5"/><path d="M10 20v-2M14 20v-2"/>',warning:'<path d="M12 3 2 20h20z"/><path d="M12 9v5M12 17h.01"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H4v2a4 4 0 0 0 4 4M16 5h4v2a4 4 0 0 1-4 4M12 13v4M8 21h8M9 17h6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'};function Ie(i,t=18){const e=lo[i]?i:"eye",n=i==="bite"?lo.jaw:lo[e];return`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`}const X={state:"title",organs:[],ep:2,dna:new Set,kills:0,elapsed:0,totalEpEarned:0,deepest:0,bossKilled:!1,selectedSkill:"jaws"},L={pos:new O(Je.x,Je.y,Je.z),vel:new O,yaw:Math.atan2(44,-4),hp:60,alive:!0,model:null,radius:1,stats:null,biteCd:0,biteCdMax:.52,dashCd:0,dashCdMax:2.4,dashT:0,dashDir:new O(0,0,1),invuln:0,biteLunge:0,speedNorm:0},Bt={yaw:L.yaw+Math.PI,pitch:.2,dist:12.5,targetDist:12.5,shake:0};function Yx(i){const t=v=>i.includes(v);let e=60,n=10,s=0,a=1,r=0,o=1,l=2,f=0,c=0,u=0,d=0,p=0,h=0,x=0,m=0,g=1;return t("jaws")&&(n+=7,l+=.45),t("fangs")&&(n+=10,f=5),t("claws")&&(n+=8,r+=.05,c=.6),t("voltaic")&&(n+=6,u=.5),t("fins")&&(a+=.14),t("torpedo")&&(a+=.24,g*=.65),t("tentacles")&&(l+=.6,d=.4,o+=.15),t("lure")&&(o+=.3,p+=.1),t("scales")&&(e+=30,r+=.08),t("carapace")&&(r+=.3,e+=15),t("spines")&&(e+=20,h=12),t("regen")&&(e+=15,m=10,x=1.2),t("titan")&&(e+=70,s+=.3,a+=.15),t("apex")&&(e+=80,s+=.4,a+=.2,r+=.15),r=Math.min(.8,r),{maxHp:Math.round(e),bite:Math.round(n*(1+s)),speedMult:a,dr:r,epMult:o,reach:l,bleed:f,stun:c,shock:u,slow:d,crit:p,thorns:h,regen:x,killHeal:m,dashCdMax:2.4*g}}function Ll(i=!1){const t=L.stats?L.stats.maxHp:60;if(L.stats=Yx(X.organs),L.dashCdMax=L.stats.dashCdMax,L.biteCdMax=.52,i){const e=Math.max(0,L.stats.maxHp-t);L.hp=Math.min(L.stats.maxHp,L.hp+e)}L.hp=Math.min(L.hp,L.stats.maxHp)}const ri=ot("game-canvas"),Kx=ot("hud"),Zx=ot("title-screen"),Ys=ot("lab-overlay"),bs=ot("eco-overlay"),yr=ot("pause-overlay"),ir=ot("end-overlay"),nf=ot("damage-flash"),fd=ot("float-layer"),Bs=ot("toasts"),rn=ot("target-reticle"),Bn=ot("waypoint"),mi=ot("boss-bar"),Hi=ot("zone-banner"),sf=ot("radar"),nt={zoneName:ot("zone-name"),zoneSigil:ot("zone-sigil"),depthValue:ot("depth-value"),depthMarker:ot("depth-marker"),missionCount:ot("mission-count"),missionText:ot("mission-text"),epValue:ot("ep-value"),epChip:document.querySelector(".ep-chip"),labButton:ot("lab-button"),labButtonIcon:ot("lab-button-icon"),labBadge:ot("lab-badge"),soundButton:ot("sound-button"),pauseButton:ot("pause-button"),bossFill:ot("boss-fill"),bossStatus:ot("boss-status"),zoneBannerTitle:ot("zone-banner-title"),zoneBannerKicker:ot("zone-banner-kicker"),zoneBannerSub:ot("zone-banner-sub"),targetName:ot("target-name"),targetTier:ot("target-tier"),targetSub:ot("target-sub"),targetHpFill:ot("target-hp-fill"),wpTitle:ot("wp-title"),wpDist:ot("wp-dist"),phaseLabel:ot("phase-label"),organCount:ot("organ-count"),hpFill:ot("hp-fill"),hpText:ot("hp-text"),hpBar:document.querySelector(".hp-bar"),statDmg:ot("stat-dmg"),statSpd:ot("stat-spd"),statArm:ot("stat-arm"),statEp:ot("stat-ep"),actionBite:ot("action-bite"),actionDash:ot("action-dash"),cdBite:ot("cd-bite"),cdDash:ot("cd-dash"),radarZone:ot("radar-zone"),labEp:ot("lab-ep"),labTree:ot("lab-tree"),labPreview:ot("lab-preview"),previewName:ot("preview-name"),nodeDetail:ot("node-detail"),labStats:ot("lab-stats"),dnaCodex:ot("dna-codex"),endShell:ot("end-shell"),titleSoundNote:ot("title-sound-note"),ecoStrip:ot("eco-strip"),ecoHealthFill:ot("eco-health-fill"),ecoHealthStatus:ot("eco-health-status"),ecoSpeciesCount:ot("eco-species-count"),ecoEventShort:ot("eco-event-short"),ecoButton:ot("eco-button"),ecoButtonIcon:ot("eco-button-icon"),ecoEventChip:ot("eco-event-chip"),ecoGlobalPct:ot("eco-global-pct"),ecoGlobalRing:ot("eco-global-ring"),ecoResources:ot("eco-resources"),ecoEventCard:ot("eco-event-card"),ecoHistory:ot("eco-history"),ecoZoneTabs:ot("eco-zone-tabs"),ecoZoneDetail:ot("eco-zone-detail"),ecoSpeciesList:ot("eco-species-list")};function he(i,t){i&&i.textContent!==t&&(i.textContent=t)}let oi=null,Ti=null,ds=null,On=null,sr="",co=0;function dd(i){i.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&!t.material.userData?.shared&&(t.material.userData||(t.material.userData={}))})}function ud(){if(oi)return;oi=new id({canvas:nt.labPreview,alpha:!0,antialias:!0}),oi.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),oi.toneMapping=mr,oi.toneMappingExposure=1.08,oi.outputColorSpace=en,Ti=new Df,ds=new pn(32,2,.1,60),ds.position.set(3.7,1.35,5.6),ds.lookAt(0,.1,-.15),Ti.add(new Hf("#e4fcff","#163a4a",2.1));const i=new el("#ffffff",2.3);i.position.set(3,6,5),Ti.add(i);const t=new el("#6fe9ff",1.5);t.position.set(-5,2,-4),Ti.add(t);const e=new Gs("#ffc857",6,14,2);e.position.set(1.5,.5,3),Ti.add(e)}function Jx(){ud();const i=X.organs.join(",");On&&i===sr||(sr=i,On&&(Ti.remove(On.group),dd(On.group)),On=rd(X.organs),On.group.rotation.y=.35,On.group.position.y=-.05,Ti.add(On.group))}function Pl(){ud();const i=nt.labPreview.clientWidth||340,t=nt.labPreview.clientHeight||160;oi.setSize(i,t,!1),ds.aspect=i/t,ds.updateProjectionMatrix()}function Qx(i){!oi||!On||(co+=i,On.group.rotation.y=.35+Math.sin(co*.55)*.55,On.animate(co,i,{speed:.4}),oi.render(Ti,ds))}const me=new hx(ri),ee=new Vx,se=new $x;se.onEvent=Sd;let Gi="shallows";const Te=[],wn={};let jx=1;const Ri=[],Ze=new O,Ci=new O,De=new O,fo=new O,Us=new O,t_=new O,ar=new O,af=new O,e_=new Es(.24,.24,.24),n_=new gr(.82,1,36),Li=(i,t)=>i+Math.random()*(t-i);function rf(i,t=36.5,e=58.5,n=.85){const a=js+(Mr[i]||0)+(Math.random()*2-1)*di*n,r=t+Math.random()*(e-t);return{x:Math.cos(a)*r,z:Math.sin(a)*r}}function i_(i,t,e){const n=Ke[i];if(e)return e.clone();if(n.habitat==="boss")return new O(Yn.x,Yn.y,Yn.z);if(n.zone==="shallows"&&n.habitat==="shelfWater"&&n.role==="prey"&&t>=0&&t<4)for(let c=0;c<30;c++){const u=Math.random()*on,d=6+Math.random()*11,p=Je.x+Math.cos(u)*d,h=Je.z+Math.sin(u)*d,x=Math.hypot(p,h);if(x<37||x>59)continue;const m=$t(-13+Li(-5,5),Ai.shallows[0],Ai.shallows[1]);return new O(p,Math.max(m,be(p,h)+2.5),h)}if(n.habitat==="shelfFloor")for(let c=0;c<40;c++){const{x:u,z:d}=rf(n.zone,37,58.5,.82);if(!(n.zone==="shallows"&&Math.hypot(u-Je.x,d-Je.z)<12))return new O(u,be(u,d)+n.radius*.5+.65,d)}if(n.habitat==="shelfWater")for(let c=0;c<40;c++){const{x:u,z:d}=rf(n.zone,36.5,58.5,.85);if(n.zone==="shallows"&&n.role!=="prey"&&Math.hypot(u-Je.x,d-Je.z)<22)continue;const p=Ai[n.zone]||[-23,-4],h=p[0]+Math.random()*(p[1]-p[0]);return new O(u,Math.max(h,be(u,d)+n.radius+1.2),d)}if(n.habitat==="openWater")for(let c=0;c<30;c++){const u=Math.random()*on,d=3.5+Math.random()*19,p=Math.cos(u)*d,h=Math.sin(u)*d,x=Li(-29,-4.5);return new O(p,x,h)}if(n.habitat==="emberWater")for(let c=0;c<30;c++){const u=Math.random()*on,d=3+Math.random()*20,p=Math.cos(u)*d,h=Math.sin(u)*d,x=be(p,h),m=Math.max(Li(-119,-108.6),x+n.radius*.6+1);return new O(p,Math.min(m,-108.3),h)}if(n.habitat==="emberFloor")for(let c=0;c<30;c++){const u=Math.random()*on,d=3.5+Math.random()*19,p=Math.cos(u)*d,h=Math.sin(u)*d;return new O(p,be(p,h)+n.radius*.5+.65,h)}const s=Ai[n.zone]||[-30,-8],a=Math.random()*on,r=4+Math.random()*18,o=Math.cos(a)*r,l=Math.sin(a)*r,f=s[0]+Math.random()*(s[1]-s[0]);return new O(o,f,l)}function hd(i){const t=i.def,e=Math.random()*on;let n,s;if(t.habitat==="pitWater"||t.habitat==="boss"){const o=4+Math.random()*8;n=i.home.x+Math.cos(e)*o,s=i.home.z+Math.sin(e)*o;const l=Math.hypot(n,s);l>23&&(n*=23/l,s*=23/l)}else if(t.habitat==="openWater"||t.habitat==="emberWater"||t.habitat==="emberFloor"){const o=3.5+Math.random()*19;n=Math.cos(e)*o,s=Math.sin(e)*o}else{const l=js+(Mr[t.zone]||0)+(Math.random()*2-1)*di*.78,f=37+Math.random()*19;n=Math.cos(l)*f,s=Math.sin(l)*f}const a=Ai[t.zone]||[-24,-5];let r;if(t.habitat==="shelfFloor"||t.habitat==="emberFloor")r=be(n,s)+t.radius*.5+.65;else{const o=be(n,s),l=Math.max(a[0],o+t.radius*.6+.9);r=$t(i.home.y+(Math.random()*2-1)*2.5,Math.min(l,a[1]),a[1])}i.wanderTarget.set(n,r,s),i.wanderT=3+Math.random()*4}function rr(i,t=-1,e=null){const n=Ke[i];if(!n||i==="leviathan"&&X.bossKilled)return null;const s=Gx(i),a=i_(i,t,e),r={id:jx++,type:i,def:n,model:s,group:s.group,pos:a,home:a.clone(),vel:new O,yaw:Math.random()*on,hp:n.hp,maxHp:n.hp,alive:!0,windup:0,attackCd:0,huntCd:n.role==="predator"?Li(2,7):0,stunT:0,slowT:0,bleedT:0,bleedDps:0,bleedTick:0,auraCd:0,wanderTarget:new O,wanderT:0,bobSeed:Math.random()*10,animSpeed:.2,engaged:!1,engagedPrev:!1,chargeCd:5.5,chargeT:0,chargeHit:!1,chargeDir:new O(0,0,1),enraged:!1};return s.group.position.copy(a),s.group.rotation.order="YXZ",s.group.rotation.y=r.yaw,me.scene.add(s.group),Te.push(r),hd(r),r}function pd(){for(const i of Object.values(Ke)){const t=i.boss?1:se.targetCount(i.id);for(let e=0;e<t;e++)i.id==="leviathan"?rr(i.id,0,new O(Yn.x,Yn.y,Yn.z)):rr(i.id,e)}}function md(i){const t=i.def;if(t.habitat==="boss"){zs(i);return}const e=Math.hypot(i.pos.x,i.pos.z);if(t.habitat==="shelfWater"||t.habitat==="shelfFloor"){const s=js+(Mr[t.zone]||0);let a=Math.atan2(i.pos.z,i.pos.x),r=sd(a-s);const o=di-.035;r>o?a=s+o:r<-o&&(a=s-o);const l=$t(e,35.5,Al-4);i.pos.x=Math.cos(a)*l,i.pos.z=Math.sin(a)*l;const f=Ai[t.zone]||[-25,-3],c=be(i.pos.x,i.pos.z);if(t.habitat==="shelfFloor")i.pos.y=c+t.radius*.5+.65,i.vel.y=0;else{const u=Math.min(c+t.radius*.6+1,f[1]);i.pos.y=$t(i.pos.y,u,f[1])}return}if(t.habitat==="openWater"){if(e>23.5){const s=23.5/Math.max(.001,e);i.pos.x*=s,i.pos.z*=s}i.pos.y=$t(i.pos.y,-29.5,-4);return}if(t.habitat==="emberWater"||t.habitat==="emberFloor"){if(e>23.5){const r=23.5/Math.max(.001,e);i.pos.x*=r,i.pos.z*=r}const s=Ai.ember,a=be(i.pos.x,i.pos.z);if(t.habitat==="emberFloor")i.pos.y=a+t.radius*.5+.65,i.vel.y=0;else{const r=Math.min(Math.max(s[0],a+t.radius*.6+1),s[1]);i.pos.y=$t(i.pos.y,r,s[1])}return}if(e>24){const s=24/Math.max(.001,e);i.pos.x*=s,i.pos.z*=s}const n=Ai[t.zone]||[-90,-34];i.pos.y=$t(i.pos.y,n[0],n[1])}function zs(i){const t=Math.hypot(i.pos.x,i.pos.z);if(t>23.5){const e=23.5/t;i.pos.x*=e,i.pos.z*=e}i.pos.y=$t(i.pos.y,-114,-95),i.pos.y=Math.max(i.pos.y,be(i.pos.x,i.pos.z)+i.def.radius*.6+1)}function Tn(i,t,e,n,s,a,r=!0){const o=1-Math.exp(-3*a);i.vel.x+=(t*s-i.vel.x)*o,i.vel.y+=(e*s-i.vel.y)*o,i.vel.z+=(n*s-i.vel.z)*o,i.pos.addScaledVector(i.vel,a),md(i),r&&Math.hypot(i.vel.x,i.vel.z)>.3&&(i.yaw=pi(i.yaw,Math.atan2(i.vel.x,i.vel.z),6.5,a))}function or(i,t,e=.32,n=!0){i.wanderT-=t;const s=i.wanderTarget,a=s.x-i.pos.x,r=s.y-i.pos.y,o=s.z-i.pos.z,l=Math.hypot(a,r,o);if(i.wanderT<=0||l<1.2){hd(i);return}Tn(i,a/l,r/l,o/l,i.def.speed*e,t,n)}function gd(i,t,e,n){const s=Math.sin(ln*1.7+i.bobSeed);let a=-n.x+s*.45,r=-n.y*.45+Math.sin(ln*2.1+i.bobSeed)*.2,o=-n.z+Math.cos(ln*1.3+i.bobSeed)*.45;const l=Math.hypot(a,r,o)||1;a/=l,r/=l,o/=l,Tn(i,a,r,o,t,e)}function s_(i,t,e,n){let s=i.pos.x-t.pos.x,a=(i.pos.y-t.pos.y)*.5,r=i.pos.z-t.pos.z;const o=Math.hypot(s,a,r)||1,l=Math.sin(ln*1.9+i.bobSeed)*.35;s=s/o+l,a=a/o+Math.sin(ln*2.3+i.bobSeed)*.2,r=r/o+Math.cos(ln*1.4+i.bobSeed)*.35;const f=Math.hypot(s,a,r)||1;Tn(i,s/f,a/f,r/f,e,n)}function a_(i){const t=al[i.type];if(!t||!t.length)return null;let e=null,n=i.def.detect*1.05;for(const s of Te){if(!s.alive||s===i||!t.includes(s.type)||s.def.zone!==i.def.zone)continue;const a=s.pos.distanceTo(i.pos);a<n&&(n=a,e=s)}return e}function r_(i,t){const e=sl[i.type];if(!e||!e.length)return null;let n=null,s=t;for(const a of Te){if(!a.alive||a===i||a.def.boss||!e.includes(a.type)||a.def.zone!==i.def.zone||a.def.role!=="prey"&&a.def.role!=="drift")continue;const r=a.pos.distanceTo(i.pos);r<s&&(s=r,n=a)}return n}function o_(i,t){if(t.alive){if(t.alive=!1,t.hp=0,me.scene.remove(t.group),ea(t.pos,Sr[t.type]||"#9ffcff",7,3.6),t.def.respawn){const[e,n]=t.def.respawn;(wn[t.type]||(wn[t.type]=[])).push(Li(e*.6,n*.8))}se.onPredation(i.type,t.type)}}function l_(i,t,e,n,s){const a=i.def,r=a.speed*(i.slowT>0?.6:1);if(s&&e<a.detect*2.4){i.windup=0,gd(i,a.speed*1.4,t,n);return}if(i.windup>0){i.windup-=t,Tn(i,n.x,n.y*.4,n.z,a.speed*.32,t,!1),i.yaw=pi(i.yaw,Math.atan2(n.x,n.z),9,t),i.windup<=0&&(i.windup=0,i.alive&&L.alive&&e<=a.range+L.radius+1.6&&cr(a.damage,i));return}if(e<a.detect&&L.alive){const f=a.range*.82+L.radius*.5;e>f?Tn(i,n.x,n.y*.6,n.z,r,t,!1):Tn(i,0,0,0,0,t,!1),i.yaw=pi(i.yaw,Math.atan2(n.x,n.z),7.5,t),e<=a.range+L.radius&&i.attackCd<=0&&(i.windup=a.windup||.32,i.attackCd=a.attackCd||1.5,i.model.playAttack&&i.model.playAttack());return}const l=i.huntCd<=0?r_(i,a.detect*1.08):null;if(l){const f=l.pos.x-i.pos.x,c=l.pos.y-i.pos.y,u=l.pos.z-i.pos.z,d=Math.hypot(f,c,u)||.001,p=f/d,h=c/d,x=u/d,m=a.range*.62+l.def.radius+.55;d>m?Tn(i,p,h*.6,x,r*1.18,t,!1):(Tn(i,0,0,0,0,t,!1),i.attackCd<=0&&(i.attackCd=a.attackCd||1.5,i.huntCd=a.huntCd||Li(8,13),i.model.playAttack&&i.model.playAttack(),o_(i,l),Rn(i.pos,"caught prey","info"))),i.yaw=pi(i.yaw,Math.atan2(p,x),7.5,t);return}or(i,t,.3)}function c_(i,t,e,n){const s=i.def,a=L.pos.y<-84;if(!(L.alive&&(a||e<34))){i.engaged=!1,i.engagedPrev=!1,i.windup=0,i.chargeT=0,i.chargeCd=5.5,i.enraged=!1,i.hp=Math.min(i.maxHp,i.hp+i.maxHp*.04*t);const f=i.home.x-i.pos.x,c=i.home.y-i.pos.y,u=i.home.z-i.pos.z,d=Math.hypot(f,c,u);d>2?Tn(i,f/d,c/d,u/d,s.speed*.55,t):or(i,t,.28),zs(i);return}i.engagedPrev||(i.engagedPrev=!0,i.engaged=!0,i.chargeCd=5,ee.play("roar"),Bt.shake=Math.max(Bt.shake,.55),jn("warn","warning","THE ABYSS STIRS","Dreadmaw Leviathan has noticed you. Devour it to claim the Apex Crown.",4600)),i.engaged=!0,!i.enraged&&i.hp<i.maxHp*.4&&(i.enraged=!0,ee.play("roar"),Bt.shake=Math.max(Bt.shake,.6),jn("warn","warning","LEVIATHAN ENRAGED","Its lure burns white-hot. Keep moving and strike between charges.",4200));const o=s.speed*(i.enraged?1.22:1)*(i.slowT>0?.75:1);if(i.chargeCd-=t,i.chargeT>0){i.chargeT-=t,i.vel.copy(i.chargeDir).multiplyScalar(i.enraged?27:23),i.pos.addScaledVector(i.vel,t),i.yaw=pi(i.yaw,Math.atan2(i.chargeDir.x,i.chargeDir.z),9,t),!i.chargeHit&&e<s.radius+L.radius+1.2&&(i.chargeHit=!0,cr(16,i)>0&&Rn(L.pos,"RAMMED","big")),zs(i),i.chargeT<=0&&(i.chargeCd=i.enraged?6:8.5,i.windup=0);return}if(i.windup>0){i.windup-=t,Tn(i,n.x,n.y*.4,n.z,s.speed*.35,t,!1),i.yaw=pi(i.yaw,Math.atan2(n.x,n.z),8,t),i.windup<=0&&(i.windup=0,L.alive&&e<=s.range+L.radius+2.2&&cr(s.damage,i)),zs(i);return}const l=s.range*.82+L.radius*.5;e>l?Tn(i,n.x,n.y*.5,n.z,o,t,!1):Tn(i,0,0,0,0,t,!1),i.yaw=pi(i.yaw,Math.atan2(n.x,n.z),6.5,t),zs(i),e<=s.range+L.radius&&i.attackCd<=0&&(i.windup=s.windup,i.attackCd=s.attackCd,i.model.playAttack&&i.model.playAttack()),i.chargeCd<=0&&e<36&&e>6.5&&(i.chargeCd=999,i.chargeT=1.35,i.chargeHit=!1,i.chargeDir.copy(n),i.model.playAttack&&i.model.playAttack(),ee.play("roar"),Bt.shake=Math.max(Bt.shake,.45),Rn(i.pos,"CHARGE — DODGE!","big"))}function f_(i){const t=X.organs.includes("apex");for(const e of Te){if(!e.alive)continue;const n=e.def;if(e.attackCd>0&&(e.attackCd-=i),e.huntCd>0&&(e.huntCd-=i),e.slowT>0&&(e.slowT-=i),e.bleedT>0&&(e.bleedT-=i,e.bleedTick+=i,lr(e,e.bleedDps*i,{armor:!1,fx:!1}),e.bleedTick>=.6&&(e.bleedTick=0,Rn(e.pos,`${Math.round(e.bleedDps*.6)} bleed`,"dmg")),!e.alive))continue;if(e.stunT>0){e.stunT-=i,e.vel.multiplyScalar(Math.exp(-7*i)),e.pos.addScaledVector(e.vel,i),md(e);continue}fo.set(L.pos.x-e.pos.x,L.pos.y-e.pos.y,L.pos.z-e.pos.z);const s=fo.length();if(s>1e-4?Us.copy(fo).multiplyScalar(1/s):Us.set(0,0,1),n.habitat==="boss"){c_(e,i,s,Us),e.animSpeed=$t(e.vel.length()/n.speed,0,1.6);continue}if(n.role==="prey"){const a=n.speed*(e.slowT>0?.6:1);if(s<n.detect&&L.alive)gd(e,a*1.7,i,Us);else{const r=a_(e);r?s_(e,r,a*1.45,i):or(e,i,.34)}}else n.role==="drift"?(or(e,i,.45,!1),e.auraCd-=i,e.auraCd<=0&&L.alive&&s<n.range+L.radius&&(e.auraCd=1.15,cr(n.damage,e))):(n.role==="predator"||n.role==="defensive")&&l_(e,i,s,Us,t);e.animSpeed=$t(e.vel.length()/n.speed,0,1.65)}for(let e=Te.length-1;e>=0;e--)Te[e].alive||Te.splice(e,1)}let qa=0;function d_(i){for(const t of Object.keys(wn)){const e=wn[t];if(!Ke[t]){e.length=0;continue}for(let s=e.length-1;s>=0;s--)e[s]-=i,e[s]<=0&&(e.splice(s,1),Te.reduce((r,o)=>r+(o.alive&&o.type===t?1:0),0)<se.targetCount(t)&&rr(t,-1))}if(qa-=i,qa<=0){qa=2.5;for(const t of Object.values(Ke)){if(t.boss)continue;const e=se.targetCount(t.id),n=Te.reduce((a,r)=>a+(r.alive&&r.type===t.id?1:0),0),s=wn[t.id]?wn[t.id].length:0;if(n+s<e){const[a,r]=t.respawn||[8,14];(wn[t.id]||(wn[t.id]=[])).push(Li(a*.5,r*.75))}}}}function lr(i,t,e={}){if(!i.alive)return 0;const n=i.def;let s=t;return e.armor!==!1&&n.armor&&(s*=1-n.armor),s=Math.max(.5,s),i.hp-=s,e.fx!==!1&&i.model.playHurt&&i.model.playHurt(),i.hp<=0&&(i.hp=0,p_(i)),s}function u_(i){if(!L.alive)return;const t=L.hp;L.hp=Math.min(L.stats.maxHp,L.hp+i),L.hp-t>=1&&Rn(L.pos,`+${Math.round(L.hp-t)}`,"heal")}function cr(i,t=null){if(X.state!=="playing"||!L.alive)return 0;if(L.invuln>0||L.dashT>0)return Rn(L.pos,"DODGE","dodge"),0;let e=i*(1-L.stats.dr);if(e=Math.max(1,Math.round(e)),L.hp-=e,Bt.shake=Math.max(Bt.shake,.42+Math.min(.3,e/60)),L.model.playHurt&&L.model.playHurt(),ee.play("hurt"),y_(),Rn(L.pos,`-${e}`,"hurt"),t&&t.alive&&L.stats.thorns>0){const n=lr(t,L.stats.thorns,{armor:!1});n>0&&Rn(t.pos,`${Math.round(n)} thorns`,"info")}return L.hp<=0&&(L.hp=0,V_()),e}function h_(i){if(!i.alive)return;const t=L.stats,e=Math.random()<t.crit,n=t.bite*(e?1.7:1),s=lr(i,n,{armor:!0});if(Rn(i.pos,e?`${Math.round(s)}!`:`${Math.round(s)}`,e?"crit":"dmg"),ee.play("hit"),Bt.shake=Math.max(Bt.shake,e?.24:.13),ea(i.pos,Sr[i.type]||"#7df5e2",e?10:6,5.5),!!i.alive&&(t.bleed>0&&(i.bleedT=3,i.bleedDps=t.bleed),t.stun>0&&!i.def.boss&&(i.stunT=Math.max(i.stunT,t.stun),i.windup=0),t.slow>0&&(i.slowT=2.6),t.shock>0)){const a=Te.filter(r=>r.alive&&r!==i&&r.pos.distanceTo(i.pos)<=9).sort((r,o)=>r.pos.distanceTo(i.pos)-o.pos.distanceTo(i.pos)).slice(0,2);for(const r of a){const o=n*t.shock,l=lr(r,o,{armor:!0});M_(i.pos,r.pos),Rn(r.pos,`${Math.round(l)} arc`,"dmg")}}}function p_(i){if(!i.alive)return;i.alive=!1,i.hp=0;const t=i.def,e=Math.max(1,Math.round(t.ep*L.stats.epMult));X.ep+=e,X.totalEpEarned+=e,X.kills++,se.onPlayerKill(t.id),Rn(i.pos,`+${e} EP`,"ep"),ee.play("eat"),ea(i.pos,Sr[i.type]||"#ffd166",t.boss?42:16,t.boss?11:7);let n=null;if(t.dna&&!X.dna.has(t.dna)&&(X.dna.add(t.dna),n=t.dna,ee.play("dna")),L.stats.killHeal>0&&u_(L.stats.killHeal),me.scene.remove(i.group),t.boss)m_(i,e);else if(n?jn("dna","dna",`DNA HARVESTED · ${Hn[n].name.toUpperCase()}`,g_(n),4200):jn("eat","jaw",`${t.name.toUpperCase()} DEVOURED`,`+${e} EP`,2600),t.respawn){const[s,a]=t.respawn;(wn[i.type]||(wn[i.type]=[])).push(Li(s,a))}w_(),vd()}function m_(i,t){X.bossKilled=!0,Bt.shake=Math.max(Bt.shake,.8),Rn(i.pos,"APEX SEQUENCE","big"),jn("gold","crown","DREADMAW DEVOURED",`+${t} EP · Leviathan DNA archived. Splice the Apex Crown in the Evolution Lab (E).`,6e3),mi&&mi.classList.add("hidden")}function g_(i){const t=xn.filter(e=>e.dna===i&&!X.organs.includes(e.id)).map(e=>e.name);return t.length?`Unlocks ${t.join(" & ")} in the Evolution Lab.`:"Sequence archived in your DNA codex."}let ln=0,Ss=null,ol=!1,of=null,lf=null;const Ve=new Set,Fe={active:!1,x:0,y:0,rise:!1,dive:!1};function Dl(){const i=L.model,t=rd(X.organs);t.group.position.copy(L.pos),t.group.rotation.order="YXZ",t.group.rotation.y=L.yaw,i&&(me.scene.remove(i.group),dd(i.group)),L.model=t,me.scene.add(t.group),L.radius=t.radius}function xd(i){const t=(Ve.has("KeyW")||Ve.has("ArrowUp")?1:0)-(Ve.has("KeyS")||Ve.has("ArrowDown")?1:0)-Fe.y,e=(Ve.has("KeyD")||Ve.has("ArrowRight")?1:0)-(Ve.has("KeyA")||Ve.has("ArrowLeft")?1:0)+Fe.x,n=(Ve.has("Space")||Fe.rise?1:0)-(Ve.has("KeyC")||Fe.dive?1:0);let s=$t(e,-1,1),a=$t(t,-1,1);const r=Math.hypot(s,a);r>1&&(s/=r,a/=r);const o=-Math.sin(Bt.yaw),l=-Math.cos(Bt.yaw),f=Math.cos(Bt.yaw),c=-Math.sin(Bt.yaw);return i.set(o*a+f*s,$t(n,-1,1),l*a+c*s),i}function x_(i){const t=xd(Ze),e=11.5*L.stats.speedMult,n=Math.hypot(t.x,t.z),s=t.y;if(L.dashT>0)L.dashT-=i,L.vel.copy(L.dashDir).multiplyScalar(e*2.7),L.pos.addScaledVector(L.vel,i),Math.hypot(L.dashDir.x,L.dashDir.z)>.12&&(L.yaw=pi(L.yaw,Math.atan2(L.dashDir.x,L.dashDir.z),14,i)),L.speedNorm=1.6;else{const c=1-Math.exp(-4.8*i);L.vel.x+=(t.x*e-L.vel.x)*c,L.vel.y+=(s*e*.78-L.vel.y)*(1-Math.exp(-5.4*i)),L.vel.z+=(t.z*e-L.vel.z)*c,L.pos.addScaledVector(L.vel,i),n>.05&&(L.yaw=pi(L.yaw,Math.atan2(t.x,t.z),9,i)),L.biteLunge>0&&(L.pos.x+=Math.sin(L.yaw)*L.biteLunge*9*i,L.pos.z+=Math.cos(L.yaw)*L.biteLunge*9*i),L.speedNorm=$t(L.vel.length()/e,0,1.6)}L.biteLunge=Math.max(0,L.biteLunge-i*5.5);const a=Math.hypot(L.pos.x,L.pos.z),r=Al-2.5;if(a>r){const c=r/a;L.pos.x*=c,L.pos.z*=c,L.vel.x*=.4,L.vel.z*=.4}const o=L.model?.size||1,l=be(L.pos.x,L.pos.z)+1.55*o;L.pos.y>-1.25&&(L.pos.y=-1.25,L.vel.y>0&&(L.vel.y=0)),L.pos.y<l&&(L.pos.y=l,L.vel.y<0&&(L.vel.y=0));const f=L.model.group;f.position.copy(L.pos),f.rotation.y=L.yaw,f.rotation.x=-$t(Math.atan2(L.vel.y,Math.hypot(L.vel.x,L.vel.z)+.1),-.6,.6)*.55,f.visible=!0}function _d(){if(X.state!=="playing"||!L.alive||L.dashCd>0||L.dashT>0)return;const i=xd(Ci).clone();Math.hypot(i.x,i.z)>.1?(i.y*=.7,i.normalize()):i.set(Math.sin(L.yaw),i.y*.7,Math.cos(L.yaw)).normalize(),L.dashDir.copy(i),L.dashT=.32,L.dashCd=L.stats.dashCdMax,L.invuln=Math.max(L.invuln,.35),ee.play("dash"),Il(L.pos,"#7df5e2",1.4),Md("dash"),Bt.shake=Math.max(Bt.shake,.14)}function ll(){if(X.state!=="playing"||!L.alive||L.biteCd>0)return;L.biteCd=L.biteCdMax,L.biteLunge=1,L.model.playBite&&L.model.playBite(),ee.play("bite"),Md("bite");const i=Ze.set(Math.sin(L.yaw),0,Math.cos(L.yaw)),t=L.stats.reach+L.radius;let e=null,n=1/0;for(const s of Te){if(!s.alive)continue;Ci.subVectors(s.pos,L.pos);const a=Ci.length();if(a>t+s.def.radius)continue;if(a>.02){const o=Ci.dot(i)/a,l=a<L.radius+s.def.radius+.7;if(o<(l?-.15:.22))continue}const r=a-s.def.radius*.6;r<n&&(n=r,e=s)}e&&h_(e)}function __(i){const t=me.camera;if(X.state==="title"){const p=ln*.055+.5,h=-43.5,x=-12.5,m=15.5,g=18.5;t.position.set(h+Math.cos(p)*g,-8.1+Math.sin(ln*.12)*1.3,m+Math.sin(p)*g),t.lookAt(h-1.2,x+1.2,m-1.5);return}const e=L.model?.size||1,n=t_.set(L.pos.x,L.pos.y+.85*e,L.pos.z);Bt.dist=sx(Bt.dist,Bt.targetDist*e,7,i);const s=Math.cos(Bt.pitch),a=Math.sin(Bt.pitch),r=Math.sin(Bt.yaw)*s,o=a,l=Math.cos(Bt.yaw)*s;let f=Bt.dist,c=n.x+r*f,u=n.y+o*f,d=n.z+l*f;for(let p=0;p<8;p++){c=n.x+r*f,u=n.y+o*f,d=n.z+l*f;const h=be(c,d)+1.25;if(u>=h&&u<=1.9)break;if(f*=.82,f<3.2){f=3.2,c=n.x+r*f,u=n.y+o*f,d=n.z+l*f,u=$t(u,be(c,d)+1.25,1.9);break}}if(u=$t(u,be(c,d)+1.25,1.9),Bt.shake>.001){const p=Bt.shake*.5;c+=(Math.random()-.5)*p,u+=(Math.random()-.5)*p,d+=(Math.random()-.5)*p}t.position.set(c,u,d),t.lookAt(n)}function v_(i,t){for(const e of Te){if(!e.alive)continue;const n=e.group;n.rotation.y=e.yaw;const s=Math.hypot(e.vel.x,e.vel.z);n.rotation.x=-$t(Math.atan2(e.vel.y,s+.2)*.55,-.55,.55),e.model.animate&&e.model.animate(i,t,{speed:e.animSpeed})}}function ea(i,t,e=10,n=6){const s=new Ct(t);for(let a=0;a<e;a++){const r=s.clone();r.offsetHSL((Math.random()-.5)*.08,0,(Math.random()-.5)*.18);const o=new ms({color:r,transparent:!0,opacity:1,toneMapped:!1}),l=new sn(e_,o);l.position.copy(i),l.position.x+=(Math.random()-.5)*.6,l.position.y+=(Math.random()-.5)*.6,l.position.z+=(Math.random()-.5)*.6;const f=.5+Math.random()*.9;l.scale.setScalar(f),me.scene.add(l);const c=new O(Math.random()-.5,Math.random()-.3,Math.random()-.5).normalize(),u=.42+Math.random()*.38;Ri.push({type:"particle",mesh:l,vel:c.multiplyScalar(n*(.45+Math.random()*.8)),life:u,maxLife:u,baseScale:f,spin:(Math.random()-.5)*10})}}function M_(i,t){const e=[];for(let o=0;o<=6;o++){const l=o/6;Ze.lerpVectors(i,t,l),o>0&&o<6&&(Ze.x+=(Math.random()-.5)*.55,Ze.y+=(Math.random()-.5)*.55,Ze.z+=(Math.random()-.5)*.55),e.push(Ze.x,Ze.y,Ze.z)}const s=new fn;s.setAttribute("position",new We(e,3));const a=new Uf({color:"#9ffcff",transparent:!0,opacity:1,toneMapped:!1}),r=new Xu(s,a);me.scene.add(r),Ri.push({type:"bolt",line:r,life:.22,maxLife:.22})}function Il(i,t="#ffd166",e=1){const n=new ms({color:t,transparent:!0,opacity:.85,side:mn,depthWrite:!1,blending:us,toneMapped:!1}),s=new sn(n_,n);s.position.copy(i),s.scale.setScalar(1.6*e),me.scene.add(s),Ri.push({type:"ring",mesh:s,life:.45,maxLife:.45,baseScale:1.6*e})}function b_(i){for(let t=Ri.length-1;t>=0;t--){const e=Ri[t];if(e.life-=i,e.type==="particle"){e.vel.multiplyScalar(Math.exp(-2.4*i)),e.mesh.position.addScaledVector(e.vel,i),e.mesh.rotation.x+=e.spin*i,e.mesh.rotation.y+=e.spin*.7*i;const n=$t(e.life/e.maxLife,0,1);e.mesh.material.opacity=Math.min(1,n*1.6),e.mesh.scale.setScalar(e.baseScale*(.4+.6*n))}else if(e.type==="bolt")e.line.material.opacity=$t(e.life/e.maxLife,0,1);else if(e.type==="ring"){const n=1-$t(e.life/e.maxLife,0,1);e.mesh.scale.setScalar(e.baseScale*(1+n*2.2)),e.mesh.lookAt(me.camera.position),e.mesh.material.opacity=.85*(1-n)}e.life<=0&&(e.type==="particle"?(me.scene.remove(e.mesh),e.mesh.material.dispose()):e.type==="bolt"?(me.scene.remove(e.line),e.line.geometry.dispose(),e.line.material.dispose()):e.type==="ring"&&(me.scene.remove(e.mesh),e.mesh.material.dispose()),Ri.splice(t,1))}}function S_(){for(const i of Ri){const t=i.mesh||i.line;t&&me.scene.remove(t),i.type==="bolt"&&(t.geometry.dispose(),t.material.dispose()),(i.type==="particle"||i.type==="ring")&&t.material.dispose()}Ri.length=0}function Rn(i,t,e=""){if(X.state==="title"||!i)return;const n=me.camera;if(De.copy(i).project(n),De.z>1||De.z<-1)return;const s=(De.x*.5+.5)*window.innerWidth,a=(-De.y*.5+.5)*window.innerHeight,r=document.createElement("div");r.className=`float-text ${e}`,r.textContent=t,r.style.left=`${s+(Math.random()-.5)*26}px`,r.style.top=`${a+(Math.random()-.5)*16}px`,fd.appendChild(r),window.setTimeout(()=>r.remove(),1e3)}function y_(){nf.classList.add("show"),window.clearTimeout(lf),lf=window.setTimeout(()=>nf.classList.remove("show"),95)}function vd(){nt.epChip&&(nt.epChip.classList.remove("pulse"),nt.epChip.offsetWidth,nt.epChip.classList.add("pulse"))}function Md(i){const t=i==="dash"?nt.actionDash:nt.actionBite;t&&(t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash"))}function jn(i,t,e,n,s=3200){if(!Bs)return;for(;Bs.children.length>=4;)Bs.firstElementChild.remove();const a=document.createElement("div");a.className=`toast ${i||""}`.trim(),a.innerHTML=`<div class="toast-icon">${Ie(t,16)}</div><div class="toast-body"><strong>${e}</strong><span>${n}</span></div>`,Bs.appendChild(a),window.setTimeout(()=>{a.classList.add("out"),window.setTimeout(()=>a.remove(),320)},s)}function bd(i,t="ENTERING"){Hi&&(nt.zoneBannerKicker.textContent=t,nt.zoneBannerTitle.textContent=i.name.toUpperCase(),nt.zoneBannerSub.textContent=i.range,Hi.classList.remove("hidden"),Hi.classList.remove("show"),Hi.offsetWidth,Hi.classList.add("show"),window.clearTimeout(of),of=window.setTimeout(()=>{Hi.classList.add("hidden"),Hi.classList.remove("show")},3400))}let cl="shallows";function Ks(i){return!X.organs.includes(i.id)&&i.requires.every(t=>X.organs.includes(t))&&(!i.organCount||X.organs.length>=i.organCount)&&(!i.dna||X.dna.has(i.dna))&&X.ep>=i.cost}function E_(){const i=X.organs.length,t=o=>X.organs.includes(o),e=`${i} / ${xn.length} ORGANS`;if(t("apex"))return{count:"APEX PREDATOR",text:"You are the apex predator. The ocean is yours — keep hunting for sport."};const n=xn.filter(o=>!t(o.id)),s=n.find(Ks);if(i===0)return{count:e,text:"Open the Evolution Lab (E) and splice your first organ. Your first 2 EP are ready."};if(s)return{count:e,text:`Splice ${s.name} in the Evolution Lab (E).`};const a=n.filter(o=>o.dna&&!X.dna.has(o.dna)&&o.requires.every(t)&&(!o.organCount||i>=o.organCount)).sort((o,l)=>o.tier-l.tier||o.cost-l.cost)[0];if(a)return{count:e,text:`Devour a ${Hn[a.dna].name} to harvest ${Hn[a.dna].short} DNA for ${a.name}.`};const r=n.filter(o=>o.requires.every(t)).sort((o,l)=>o.tier-l.tier||o.cost-l.cost);for(const o of r){if(o.organCount&&i<o.organCount)return{count:e,text:`Grow to ${o.organCount} organs to unlock ${o.name} (${i}/${o.organCount}).`};if(o.dna&&!X.dna.has(o.dna))return{count:e,text:`Devour a ${Hn[o.dna].name} to harvest ${Hn[o.dna].short} DNA for ${o.name}.`};if(X.ep<o.cost)return{count:e,text:`Earn ${o.cost-X.ep} more EP, then splice ${o.name} in the Evolution Lab (E).`}}return{count:e,text:"Hunt deeper, harvest more DNA, and keep evolving."}}function Er(){if(!nt.labBadge)return;const i=xn.some(Ks);nt.labBadge.classList.toggle("hidden",!i)}function w_(){Er(),X.state==="lab"&&wr()}function Sd(i){if(i&&X.state==="playing"){ee.play("zone"),jn("event",i.icon||"wave",i.name.toUpperCase(),i.desc,5200);for(const[t,e]of Object.entries(i.spawn||{})){const n=Ke[t];if(!n||n.boss)continue;const s=Te.reduce((o,l)=>o+(l.alive&&l.type===t?1:0),0),a=n.count+e+4,r=Math.min(e,Math.max(0,a-s));for(let o=0;o<r;o++)rr(t,-1)}}}function T_(i){return Te.reduce((t,e)=>t+(e.alive&&e.type===i?1:0),0)}function A_(i){return i==="boss"?"ABYSSAL BOSS":i==="prey"?"PREY":i==="predator"?"PREDATOR":i==="defensive"?"DEFENSIVE":i==="drift"?"DRIFTER":String(i||"CREATURE").toUpperCase()}function R_(i){const t=Fn[i];if(!t)return"—";const e=Object.keys(t.diet).map(n=>br[n]?.short||Ke[n]?.name||n);return e.length>4?`${e.slice(0,4).join(" · ")} · …`:e.join(" · ")}function C_(){const i=Ss||"shallows",t=se.summaryFor(i),e=Pe[i]||vs[0];if(nt.ecoHealthFill){const s=`${t.health.toFixed(0)}%`;nt.ecoHealthFill.style.width!==s&&(nt.ecoHealthFill.style.width=s),nt.ecoHealthFill.style.setProperty("--hc",e.color)}nt.ecoHealthStatus&&(he(nt.ecoHealthStatus,`${t.status.label} · ${t.health}%`),nt.ecoHealthStatus.dataset.status=t.status.key),he(nt.ecoSpeciesCount,`${t.species} SPECIES · ${t.predators} HUNTERS`);const n=se.event?`${se.event.def.short} · ${Math.ceil(se.event.t)}s`:"Ecosystem stable";he(nt.ecoEventShort,n),nt.ecoStrip&&nt.ecoStrip.classList.toggle("has-event",!!se.event)}function yd(){if(!bs)return;const i=se.event;if(nt.ecoEventChip&&(nt.ecoEventChip.className=`eco-event-chip${i?" active":""}`,nt.ecoEventChip.innerHTML=i?`<span class="pulse-dot"></span><span>${i.def.name.toUpperCase()} · ${Math.ceil(i.t)}s</span>`:'<span class="pulse-dot calm"></span><span>WATERS STABLE</span>'),nt.ecoGlobalPct&&he(nt.ecoGlobalPct,`${se.globalHealth}%`),nt.ecoGlobalRing){const s=se.globalHealth>=88?"#7df5e2":se.globalHealth>=68?"#ffd166":"#ff8564";nt.ecoGlobalRing.style.setProperty("--pct",String(se.globalHealth)),nt.ecoGlobalRing.style.setProperty("--hc",s)}if(nt.ecoResources&&(nt.ecoResources.innerHTML=rl.map(s=>{const a=br[s],r=se.resources[s]??1,o=$t(r/1.6,0,1)*100;return`<div class="eco-resource" style="--rc:${a.color}">
        <div class="eco-resource-head"><span>${a.name}</span><b>${Math.round(r*100)}%</b></div>
        <div class="eco-resource-bar"><i style="width:${o.toFixed(0)}%"></i></div>
      </div>`}).join("")),nt.ecoEventCard)if(i){const s=$t(i.t/i.total,0,1)*100;nt.ecoEventCard.innerHTML=`<div class="eco-card-head"><span class="eyebrow">ACTIVE ECOLOGICAL EVENT</span><b>${Math.ceil(i.t)}s</b></div>
        <div class="eco-event-title"><span class="eco-event-icon">${Ie(i.def.icon||"wave",16)}</span><strong>${i.def.name}</strong></div>
        <p>${i.def.desc}</p>
        <div class="eco-event-bar"><i style="width:${s.toFixed(0)}%"></i></div>`}else{const s=Math.max(0,Math.ceil(se.eventT));nt.ecoEventCard.innerHTML=`<div class="eco-card-head"><span class="eyebrow">ACTIVE ECOLOGICAL EVENT</span><b>CALM</b></div>
        <div class="eco-event-title"><span class="eco-event-icon">${Ie("wave",16)}</span><strong>Stable Currents</strong></div>
        <p>Producer stocks and predator-prey balances are drifting naturally. The next ecological shift arrives in roughly ${s}s.</p>
        <div class="eco-event-bar"><i style="width:100%"></i></div>`}if(nt.ecoHistory){const s=[...se.history].reverse().slice(0,4);nt.ecoHistory.innerHTML=s.length?s.map(a=>`<div class="eco-history-row"><span>${a.name}</span><b>${ld(a.endedAt)}</b></div>`).join(""):'<div class="eco-history-empty">No ecological shifts recorded yet.</div>'}Pe[Gi]||(Gi=Ss||"shallows"),nt.ecoZoneTabs&&(nt.ecoZoneTabs.innerHTML=vs.map(s=>{const a=se.summaryFor(s.id),r=s.id===Gi;return`<button class="eco-zone-tab${r?" selected":""} status-${a.status.key}" data-eco-zone="${s.id}" style="--zc:${s.color}" type="button" aria-pressed="${r}">
        <span class="eco-tab-icon">${Ie(s.icon||"wave",15)}</span>
        <span class="eco-tab-copy"><b>${s.short}</b><small>${s.range} · ${a.health}%</small></span>
        <i class="eco-tab-dot"></i>
      </button>`}).join(""));const t=Pe[Gi]||vs[0],e=se.summaryFor(t.id),n=se.speciesInZone(t.id);nt.ecoZoneDetail&&(nt.ecoZoneDetail.innerHTML=`<div class="eco-zone-head">
        <div class="eco-zone-title">
          <span class="eco-zone-sigil" style="--zc:${t.color}">${Ie(t.icon||"wave",20)}</span>
          <div><span class="eyebrow">${t.range} · ${e.species} SPECIES</span><h3>${t.name}</h3></div>
        </div>
        <div class="eco-zone-status status-${e.status.key}"><strong>${e.health}%</strong><span>${e.status.label}</span></div>
      </div>
      <p class="eco-zone-hint">${t.hint}</p>
      <div class="eco-health-track large"><i style="width:${e.health}%; --hc:${t.color}"></i></div>
      <div class="eco-zone-meta">
        <span>PREY / DRIFTERS <b>${e.prey}</b></span>
        <span>HUNTERS / BOSSES <b>${e.predators}</b></span>
        <span>SPECIES RECORDED <b>${e.species}</b></span>
      </div>`),nt.ecoSpeciesList&&(nt.ecoSpeciesList.innerHTML=n.length?n.map(s=>{const a=Fn[s.id],r=T_(s.id),o=se.targetCount(s.id);let l,f,c,u="•";if(s.boss){const d=X.bossKilled||se.bossAlive===!1;l=d?0:1,f={key:d?"scarce":"balanced",label:d?"SLAIN":"APEX"},c=d?0:100}else l=se.stocks[s.id]??1,f=se.statusOf(s.id),c=$t(l/1.45,0,1)*100,u=se.trend[s.id]>0?"▲":se.trend[s.id]<0?"▼":"•";return`<div class="eco-species-row role-${s.role}" style="--sc:${Sr[s.id]||"#7df5e2"}">
          <div class="eco-species-id">
            <i class="eco-species-dot"></i>
            <div><b>${s.name}</b><small>${A_(s.role)} · TIER ${s.tier}${a?` · HIT ${Math.round((a.hit||0)*100)}%`:""}</small></div>
          </div>
          <div class="eco-species-pop">
            <div class="eco-pop-head"><span class="eco-status status-${f.key}">${f.label}</span><small>${r}/${o} alive · ${u}</small></div>
            <div class="eco-pop-bar"><i style="width:${c.toFixed(0)}%"></i></div>
          </div>
          <div class="eco-species-diet"><small>FEEDS ON</small><span>${R_(s.id)}</span></div>
        </div>`}).join(""):'<div class="eco-empty">No species recorded in this biome.</div>')}function fl(){X.state!=="playing"||!L.alive||(X.state="eco",Ve.clear(),na(),ee.play("ui"),Gi=ta(L.pos.x,L.pos.y,L.pos.z).id,bs.classList.remove("hidden"),yd())}function fr(){X.state==="eco"&&(bs.classList.add("hidden"),X.state="playing",ee.play("ui"),xi=performance.now())}function L_(i){return i<=32?i/32*25:i<=60?25+(i-32)/28*25:i<=90?50+(i-60)/30*25:75+$t((i-90)/18,0,1)*25}function Nl(){const i=L.stats,t=$t(L.hp/i.maxHp,0,1),e=`${(t*100).toFixed(1)}%`;nt.hpFill.style.width!==e&&(nt.hpFill.style.width=e),nt.hpBar.classList.toggle("mid",t<=.55&&t>.25),nt.hpBar.classList.toggle("low",t<=.25),he(nt.hpText,`${Math.max(0,Math.ceil(L.hp))} / ${i.maxHp}`),he(nt.epValue,String(X.ep)),he(nt.organCount,`${X.organs.length} ${X.organs.length===1?"ORGAN":"ORGANS"}`),he(nt.phaseLabel,Cl(X.organs)),he(nt.statDmg,String(i.bite)),he(nt.statSpd,`${Math.round(i.speedMult*100)}%`),he(nt.statArm,`${Math.round(i.dr*100)}%`),he(nt.statEp,`x${od(i.epMult)}`);const n=Math.max(0,-L.pos.y);he(nt.depthValue,String(Math.floor(n)));const s=L_(n),a=`${$t(s,1.5,98.5).toFixed(1)}%`;nt.depthMarker.style.left!==a&&(nt.depthMarker.style.left=a);const r=ta(L.pos.x,L.pos.y,L.pos.z);r.id!==Ss&&(Ss=r.id,he(nt.zoneName,r.name),nt.zoneSigil.innerHTML=Ie(cd[r.id]||r.icon||"wave",20),nt.zoneSigil.style.setProperty("--zone-color",r.color)),C_();const o=E_();he(nt.missionCount,o.count),he(nt.missionText,o.text);const f=`${(L.biteCd>0?$t(L.biteCd/L.biteCdMax,0,1)*100:0).toFixed(0)}%`;nt.cdBite.style.width!==f&&(nt.cdBite.style.width=f),nt.actionBite.classList.toggle("cooling",L.biteCd>0);const u=`${(L.dashCd>0?$t(L.dashCd/L.dashCdMax,0,1)*100:0).toFixed(0)}%`;nt.cdDash.style.width!==u&&(nt.cdDash.style.width=u),nt.actionDash.classList.toggle("cooling",L.dashCd>0);const d=Te.find(h=>h.alive&&h.def.boss),p=!!d&&(d.engaged||L.pos.y<-86);if(p){mi.classList.remove("hidden");const h=`${($t(d.hp/d.maxHp,0,1)*100).toFixed(1)}%`;nt.bossFill.style.width!==h&&(nt.bossFill.style.width=h),d.enraged&&(nt.bossStatus.textContent="ENRAGED — DODGE THE CHARGES")}else ol||mi.classList.add("hidden");p||mi.classList.add("hidden"),ol=p}function P_(i){const t=me.camera;De.copy(i.pos).project(t);const e=(De.x*.5+.5)*window.innerWidth,n=(-De.y*.5+.5)*window.innerHeight;af.setFromMatrixColumn(t.matrixWorld,0),Ze.copy(i.pos).addScaledVector(af,i.def.radius),Ze.project(t);const s=(Ze.x*.5+.5)*window.innerWidth;Ze.copy(i.pos),Ze.y+=i.def.radius*1.15,Ze.project(t);const a=(-Ze.y*.5+.5)*window.innerHeight;return{x:e,y:n,w:$t(Math.abs(s-e)*2.05,54,460),h:$t(Math.abs(a-n)*2.05,48,420)}}function D_(){const i=me.camera;i.getWorldDirection(ar);let t=null,e=1/0;for(const f of Te){if(!f.alive||(Ci.copy(f.pos).sub(i.position),Ci.dot(ar)<=.5)||(De.copy(f.pos).project(i),De.z>1||De.z<-1)||Math.abs(De.x)>.97||Math.abs(De.y)>.94)continue;const u=Math.hypot(De.x,De.y*.85),d=f.pos.distanceTo(L.pos),p=$t(1-d/55,0,1),h=Math.min(.45,f.def.radius*.055),x=u-h-p*.22;x<e&&(e=x,t=f)}if(!t||e>.72){rn.classList.add("hidden");return}const n=P_(t);rn.classList.remove("hidden"),rn.style.setProperty("--x",`${n.x}px`),rn.style.setProperty("--y",`${n.y}px`),rn.style.setProperty("--w",`${n.w}px`),rn.style.setProperty("--h",`${n.h}px`);const s=t.def,a=s.dna&&!X.dna.has(s.dna),r=t.pos.distanceTo(L.pos)<=L.stats.reach+L.radius+s.radius+.35;rn.classList.toggle("gold",!!s.boss||!!a),rn.classList.toggle("prey",!s.boss&&!a&&(s.role==="prey"||s.role==="drift")),rn.classList.toggle("danger",!s.boss&&!a&&!(s.role==="prey"||s.role==="drift")),rn.classList.toggle("in-range",r),he(nt.targetName,s.name),he(nt.targetTier,s.boss?"BOSS":`TIER ${s.tier}`),he(nt.targetHpFill,""),nt.targetHpFill.style.width=`${$t(t.hp/t.maxHp,0,1)*100}%`;let o="",l="target-sub";r?(o="IN RANGE · CLICK / F",l+=" inrange"):a?o=`NEW DNA · ${Hn[s.dna].name.toUpperCase()}`:s.dna?(o="DNA ARCHIVED",l+=" known"):(o=s.role.toUpperCase(),l+=" known"),nt.targetSub.className=l,he(nt.targetSub,o)}function I_(){const i=new Set(xn.filter(s=>!X.organs.includes(s.id)&&s.dna&&!X.dna.has(s.dna)).map(s=>s.dna));let t=null,e=1/0;if(i.size)for(const s of Te){if(!s.alive||!s.def.dna||!i.has(s.def.dna))continue;const a=s.pos.distanceTo(L.pos);a<e&&(e=a,t=s)}if(t)return{pos:t.pos,title:`HUNT · ${t.def.name.toUpperCase()}`,dist:e};const n=Te.find(s=>s.alive&&s.def.boss);return n?{pos:n.pos,title:"DREADMAW LEVIATHAN",dist:n.pos.distanceTo(L.pos)}:null}function N_(){const i=I_();if(!i){Bn.classList.add("hidden");return}const t=me.camera;if(t.getWorldDirection(ar),Ci.copy(i.pos).sub(t.position),Ci.dot(ar)<=.2){Bn.classList.add("hidden");return}if(De.copy(i.pos).project(t),De.z>1||De.z<-1){Bn.classList.add("hidden");return}const e=(De.x*.5+.5)*window.innerWidth,n=(-De.y*.5+.5)*window.innerHeight;if(e<30||e>window.innerWidth-30||n<30||n>window.innerHeight-30){Bn.classList.add("hidden");return}Bn.classList.remove("hidden"),Bn.style.left=`${e}px`,Bn.style.top=`${n}px`,he(nt.wpTitle,i.title),he(nt.wpDist,`${Math.max(0,Math.round(i.dist))}m`)}function U_(i){const t=sf.getContext("2d");if(!t)return;const e=sf.width,n=e/2,s=e/2,a=e/2-3,r=38,o=(a-7)/r;t.clearRect(0,0,e,e);const l=t.createRadialGradient(n,s,4,n,s,a);l.addColorStop(0,"rgba(12, 58, 70, 0.85)"),l.addColorStop(.7,"rgba(4, 26, 38, 0.82)"),l.addColorStop(1,"rgba(2, 14, 22, 0.9)"),t.save(),t.beginPath(),t.arc(n,s,a,0,on),t.fillStyle=l,t.fill(),t.clip(),t.strokeStyle="rgba(125, 245, 226, 0.16)",t.lineWidth=1;for(const S of[.33,.66,1])t.beginPath(),t.arc(n,s,(a-7)*S,0,on),t.stroke();t.beginPath(),t.moveTo(n-a,s),t.lineTo(n+a,s),t.moveTo(n,s-a),t.lineTo(n,s+a),t.stroke();const f=i*.7%on,c=t.createConicGradient?t.createConicGradient(f,n,s):null;c&&(c.addColorStop(0,"rgba(125, 245, 226, 0.22)"),c.addColorStop(.12,"rgba(125, 245, 226, 0)"),c.addColorStop(1,"rgba(125, 245, 226, 0)"),t.fillStyle=c,t.beginPath(),t.arc(n,s,a,0,on),t.fill()),t.strokeStyle="rgba(160, 255, 242, 0.35)",t.beginPath(),t.moveTo(n,s),t.lineTo(n+Math.cos(f)*(a-4),s+Math.sin(f)*(a-4)),t.stroke();const u=-Math.sin(Bt.yaw),d=-Math.cos(Bt.yaw),p=Math.cos(Bt.yaw),h=-Math.sin(Bt.yaw);for(const S of Te){if(!S.alive)continue;const A=S.pos.x-L.pos.x,y=S.pos.z-L.pos.z,_=A*p+y*h,E=A*u+y*d,F=n+_*o,C=s-E*o;if(Math.hypot(_,E)>r)continue;const T=S.def.role,P=S.def.dna&&!X.dna.has(S.def.dna);let I="#ff7b66",B=3;T==="prey"||T==="drift"?(I="#9df7c8",B=2.6):T==="defensive"?(I="#ffc857",B=3):T==="boss"?(I="#ff9d5c",B=6.5):P&&(I="#ffd166",B=3.4);const G=S.pos.y-L.pos.y;t.globalAlpha=$t(.95-Math.max(0,Math.abs(G)-10)*.025,.35,.95),t.fillStyle=I,t.beginPath(),t.arc(F,C,B,0,on),t.fill(),(T==="boss"||P)&&(t.strokeStyle=T==="boss"?"#ffe0a8":"rgba(255, 220, 130, 0.7)",t.lineWidth=1.2,t.beginPath(),t.arc(F,C,B+3,0,on),t.stroke()),t.globalAlpha=1}t.restore(),t.strokeStyle="rgba(125, 245, 226, 0.34)",t.lineWidth=1.5,t.beginPath(),t.arc(n,s,a,0,on),t.stroke();const x=Math.sin(L.yaw),m=Math.cos(L.yaw),g=x*p+m*h,v=x*u+m*d,w=Math.atan2(g,v);t.save(),t.translate(n,s),t.rotate(w),t.fillStyle="#ffd166",t.strokeStyle="#08202b",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,-7.5),t.lineTo(5.2,5.5),t.lineTo(0,2.8),t.lineTo(-5.2,5.5),t.closePath(),t.fill(),t.stroke(),t.restore(),he(nt.radarZone,`RANGE ${r}m`)}function Ed(i){if(X.organs.includes(i.id))return"owned";const t=i.requires.every(n=>X.organs.includes(n)),e=!i.organCount||X.organs.length>=i.organCount;return!t||!e?"locked":i.dna&&!X.dna.has(i.dna)?"dna":X.ep<i.cost?"ep":"ready"}function F_(i,t){if(t==="owned")return"Spliced · active";if(t==="ready")return"Ready to splice";if(t==="dna")return`Needs ${Hn[i.dna].short} DNA`;if(t==="ep")return`Needs ${i.cost-X.ep} more EP`;const e=i.requires.filter(n=>!X.organs.includes(n));return e.length?`Requires ${Ms[e[0]].name}`:i.organCount&&X.organs.length<i.organCount?`Requires ${i.organCount} organs`:"Locked"}function O_(){const i=nt.labTree.scrollTop;nt.labTree.innerHTML=Object.values(Rl).map(t=>{const e=xn.filter(a=>a.branch===t.id).sort((a,r)=>a.tier-r.tier),n=e.filter(a=>X.organs.includes(a.id)).length,s=e.map(a=>{const r=Ed(a),o=X.selectedSkill===a.id,l=r==="owned"?"✓":`◆${a.cost}`;return`<button class="skill-node is-${r}${o?" selected":""}" data-skill="${a.id}" type="button" aria-pressed="${o}">
            <span class="node-icon">${Ie(a.icon,17)}</span>
            <span class="node-copy"><b>${a.name}</b><small>${F_(a,r)}</small></span>
            <span class="node-cost">${l}</span>
          </button>`}).join("");return`<div class="skill-branch" style="--bc:${t.color}">
        <div class="branch-head">
          <span class="branch-icon">${Ie(t.icon,16)}</span>
          <div class="branch-title"><b>${t.name}</b><small>${t.tag}</small></div>
          <span class="branch-count">${n}/${e.length}</span>
        </div>
        <div class="branch-nodes">${s}</div>
      </div>`}).join(""),nt.labTree.scrollTop=i}function B_(){const i=Ms[X.selectedSkill]||xn[0],t=Rl[i.branch],e=Ed(i),n=o=>X.organs.includes(o),s=[];for(const o of i.requires){const l=n(o);s.push(`<span class="req-chip ${l?"is-ok":"is-bad"}">${l?"✓":"•"} ${Ms[o].name}</span>`)}if(i.organCount){const o=X.organs.length>=i.organCount;s.push(`<span class="req-chip ${o?"is-ok":"is-bad"}">${o?"✓":"•"} ${i.organCount} organs (${X.organs.length}/${i.organCount})</span>`)}if(i.dna){const o=Hn[i.dna],l=X.dna.has(i.dna);s.push(`<span class="req-chip dna ${l?"is-ok":"is-bad"}" style="--dc:${o.color}">${Ie(o.icon,12)} ${o.name} DNA ${l?"✓":"· not harvested"}</span>`)}s.length||s.push('<span class="req-chip is-ok">✓ No prerequisites</span>');let a,r="";e==="owned"?a="SPLICED · ACTIVE IN GENOME":e==="ready"?(a=`SPLICE INTO GENOME — ◆ ${i.cost} EP`,r=" ready"):e==="dna"?a=`HARVEST ${Hn[i.dna].name.toUpperCase()} DNA FIRST`:e==="ep"?a=`NEED ${i.cost-X.ep} MORE EP`:a="REQUIREMENTS NOT MET",nt.nodeDetail.innerHTML=`
    <div class="detail-head" style="--bc:${t.color}">
      <span class="detail-icon">${Ie(i.icon,22)}</span>
      <div class="detail-title">
        <span class="eyebrow">${t.name} · TIER ${i.tier}</span>
        <h3>${i.name}</h3>
      </div>
      <span class="detail-cost ${e==="owned"?"is-owned":""}">${e==="owned"?"ACTIVE":`◆ ${i.cost} EP`}</span>
    </div>
    <p class="detail-desc">${i.desc}</p>
    <ul class="detail-perks">${i.perks.map(o=>`<li>${Ie("arrow",11)}<span>${o}</span></li>`).join("")}</ul>
    <div class="detail-reqs">${s.join("")}</div>
    <button id="splice-button" class="btn-splice${r}" type="button" data-splice="${i.id}" ${e==="ready"?"":"disabled"}>
      ${e==="ready"?Ie("dna",15):""}<span>${a}</span>
    </button>`}function z_(){const i=L.stats,t=[["Max Health",String(i.maxHp)],["Bite Damage",String(i.bite)],["Swim Speed",`${Math.round(i.speedMult*100)}%`],["Armor",`${Math.round(i.dr*100)}%`],["Bite Reach",`${i.reach.toFixed(2)}m`],["EP Gain",`x${od(i.epMult)}`],["Critical Bite",`${Math.round(i.crit*100)}%`],["Bleed",i.bleed?`${i.bleed}/s`:"—"],["Thorns",i.thorns?String(i.thorns):"—"],["Regen",i.regen?`${i.regen}/s`:i.killHeal?`+${i.killHeal} / kill`:"—"]];nt.labStats.innerHTML=t.map(([e,n])=>`<div class="stat-row"><span>${e}</span><b>${n}</b></div>`).join("")}function k_(){nt.dnaCodex.innerHTML=Object.entries(Hn).map(([i,t])=>{const e=X.dna.has(i);return`<div class="codex-item ${e?"is-owned":"is-locked"}" style="--dc:${t.color}" title="${e?t.name:"Sequence not yet harvested"}">
        <span class="codex-icon">${Ie(t.icon,13)}</span>
        <span class="codex-name">${e?t.short:"???"}</span>
        <span class="codex-state">${e?"✓":"—"}</span>
      </div>`}).join("")}function wr(){he(nt.labEp,String(X.ep)),he(nt.previewName,`${Cl(X.organs)} · ${X.organs.length}/${xn.length} ORGANS`),O_(),B_(),z_(),k_(),Jx(),Ys&&!Ys.classList.contains("hidden")&&Pl()}function wd(){if(!(X.state!=="playing"||!L.alive)){if(X.state="lab",Ve.clear(),na(),ee.play("ui"),!Ms[X.selectedSkill]||X.organs.includes(X.selectedSkill)){const i=xn.find(Ks)||xn.find(t=>!X.organs.includes(t.id));i&&(X.selectedSkill=i.id)}Ys.classList.remove("hidden"),wr(),requestAnimationFrame(()=>{X.state==="lab"&&Pl()})}}function dr(){X.state==="lab"&&(Ys.classList.add("hidden"),X.state="playing",ee.play("ui"))}function H_(i){const t=Ms[i];if(!t||!Ks(t))return ee.play("error"),!1;X.ep-=t.cost,X.organs.push(i),Ll(!0),Dl(),ee.play("unlock"),Bt.shake=Math.max(Bt.shake,.25);const e=Rl[t.branch].color;if(ea(L.pos,e,20,6.5),Il(L.pos,e,1.8*(L.model.size||1)),jn("gold",t.icon,`${t.name.toUpperCase()} SPLICED`,t.perks.slice(0,3).join(" · "),3800),X.selectedSkill===i||X.organs.includes(X.selectedSkill)){const n=xn.find(Ks);n&&(X.selectedSkill=n.id)}return vd(),Er(),wr(),i==="apex"&&(dr(),W_()),!0}function Tr(){nt.soundButton&&(nt.soundButton.innerHTML=Ie(ee.muted?"soundOff":"soundOn",20),nt.soundButton.setAttribute("aria-pressed",String(!ee.muted)),nt.soundButton.setAttribute("aria-label",ee.muted?"Enable sound":"Mute sound")),nt.titleSoundNote&&(nt.titleSoundNote.textContent=ee.muted?"Sound off":"Sound on")}function G_(){ee.setMuted(!ee.muted),Tr(),ee.play("ui")}function ur(){X.state==="playing"&&(X.state="paused",Ve.clear(),na(),yr.classList.remove("hidden"),ee.play("ui"))}function hr(){X.state==="paused"&&(yr.classList.add("hidden"),X.state="playing",ee.play("ui"),xi=performance.now())}function Td(i){const t=X.dna.size,e=[["clock","TIME AFLOAT",ld(X.elapsed)],["jaw","DEVOURED",String(X.kills)],["dive","DEEPEST DIVE",`${Math.round(X.deepest)}m`],[i?"crown":"dna","ORGANS SPLICED",`${X.organs.length} / ${xn.length}`]];nt.endShell.className=`end-shell ${i?"victory":"defeat"}`,nt.endShell.innerHTML=`
    <div class="end-kicker">${i?"THE OCEAN BENDS TO YOU":"THE TIDE CLAIMS ANOTHER"}</div>
    <div class="end-crest">${Ie(i?"crown":"skull",46)}</div>
    <h2 class="end-title">${i?"APEX <span>ACHIEVED</span>":"DEVOURED"}</h2>
    <p class="end-lead">${i?"The Dreadmaw is gone, the Apex Crown is yours, and every creature in the ocean flees your shadow. You began as prey — now you are the tide itself.":`You reached ${Math.round(X.deepest)}m and spliced ${X.organs.length} organ${X.organs.length===1?"":"s"}. Every apex predator starts as prey — learn the reef and rise again.`}</p>
    <div class="end-stats">
      ${e.map(([a,r,o])=>`<div class="end-stat"><span class="end-stat-icon">${Ie(a,18)}</span><span class="eyebrow">${r}</span><strong>${o}</strong></div>`).join("")}
    </div>
    <div class="end-codex-line">DNA CODEX <b>${t} / ${Object.keys(Hn).length}</b> · EP EARNED <b>${X.totalEpEarned}</b> · PHASE <b>${Cl(X.organs)}</b></div>
    <div class="end-actions">
      ${i?'<button id="end-continue" class="btn-ghost" type="button">Keep Swimming</button>':""}
      <button id="end-restart" class="btn-primary" type="button"><span>${i?"Evolve Again":"Hunt Again"}</span><span class="btn-arrow">→</span></button>
    </div>`,ir.classList.remove("hidden");const n=ot("end-continue");n&&n.addEventListener("click",X_);const s=ot("end-restart");s&&s.addEventListener("click",()=>{ir.classList.add("hidden"),Ul(),X.state="playing",ee.play("ui"),xi=performance.now()})}function V_(){L.alive&&(L.alive=!1,X.state="dead",Ve.clear(),na(),ee.play("die"),rn.classList.add("hidden"),Bn.classList.add("hidden"),mi.classList.add("hidden"),Td(!1))}function W_(){X.state="victory",Bt.shake=Math.max(Bt.shake,.6),Il(L.pos,"#ffd166",3.2),ea(L.pos,"#ffd166",44,9),ee.play("victory"),rn.classList.add("hidden"),Bn.classList.add("hidden"),mi.classList.add("hidden"),Td(!0)}function X_(){ir.classList.add("hidden"),X.state="playing",L.hp=L.stats.maxHp,ee.play("ui"),xi=performance.now(),jn("gold","crown","APEX PREDATOR","The ocean is yours. Every living creature now flees your shadow — hunt for sport.",4600)}let xi=performance.now();const ks={id:null};function Ul(){for(const t of Te)me.scene.remove(t.group);Te.length=0;for(const t of Object.keys(wn))delete wn[t];S_(),Bs.innerHTML="",fd.innerHTML="",X.organs=[],X.ep=2,X.dna=new Set,X.kills=0,X.elapsed=0,X.totalEpEarned=0,X.deepest=0,X.bossKilled=!1,X.selectedSkill="jaws",se.reset(),se.onEvent=Sd,qa=0,L.pos.set(Je.x,Je.y,Je.z),L.vel.set(0,0,0),L.yaw=Math.atan2(44,-4),L.alive=!0,L.hp=60,L.biteCd=0,L.dashCd=0,L.dashT=0,L.invuln=0,L.biteLunge=0,L.speedNorm=0,Ll(!1),L.hp=L.stats.maxHp,Dl(),L.model.group.visible=!0,Bt.yaw=L.yaw+Math.PI,Bt.pitch=.2,Bt.dist=12.5,Bt.targetDist=12.5,Bt.shake=0,pd(),Ys.classList.add("hidden"),bs.classList.add("hidden"),yr.classList.add("hidden"),ir.classList.add("hidden"),mi.classList.add("hidden"),rn.classList.add("hidden"),Bn.classList.add("hidden"),ol=!1,sr="",Ss=null;const i=ta(L.pos.x,L.pos.y,L.pos.z);cl=i.id,Gi=i.id,Nl(),Er(),Tr(),bd(i,"ENTERING")}function Ad(){X.state==="title"&&(ee.init(),ee.play("ui"),Ul(),X.state="playing",Zx.classList.add("hidden"),Kx.classList.remove("hidden"),xi=performance.now(),window.setTimeout(()=>{X.state==="playing"&&X.elapsed<4&&jn("","wave","SUNLIT SHALLOWS","You are prey here. Devour krill and reef fry, then open the Evolution Lab (E) to splice your first organ.",5600)},900))}function q_(i){X.elapsed+=i,L.biteCd>0&&(L.biteCd=Math.max(0,L.biteCd-i)),L.dashCd>0&&(L.dashCd=Math.max(0,L.dashCd-i)),L.invuln>0&&(L.invuln=Math.max(0,L.invuln-i)),Bt.shake=Math.max(0,Bt.shake-i*2.4),L.stats.regen>0&&L.alive&&L.hp<L.stats.maxHp&&(L.hp=Math.min(L.stats.maxHp,L.hp+L.stats.regen*i)),x_(i);const t=Math.max(0,-L.pos.y);X.deepest=Math.max(X.deepest,t);const e=ta(L.pos.x,L.pos.y,L.pos.z);se.update(i,e.id),f_(i),d_(i),e.id!==cl&&(cl=e.id,bd(e),ee.play("zone"),e.id!=="shallows"&&jn("gold",cd[e.id]||e.icon||"wave",e.name.toUpperCase(),e.hint,4400))}function na(){Fe.active=!1,Fe.x=0,Fe.y=0,Fe.rise=!1,Fe.dive=!1,ks.id=null;const i=ot("joystick-knob");i&&(i.style.transform="translate(-50%, -50%)"),document.querySelectorAll(".touch-btn.pressed").forEach(t=>t.classList.remove("pressed"))}function Rd(){const i=window.innerWidth||1280,t=window.innerHeight||720;me.resize(i,t),X.state==="lab"&&Pl()}function $_(i){const t=i.code;if(t==="Escape"){X.state==="lab"?(i.preventDefault(),dr()):X.state==="eco"?(i.preventDefault(),fr()):X.state==="paused"?(i.preventDefault(),hr()):X.state==="playing"&&(i.preventDefault(),ur());return}if(t==="KeyV"&&!i.repeat){X.state==="playing"?(i.preventDefault(),fl()):X.state==="eco"&&(i.preventDefault(),fr());return}if(t==="KeyP"&&!i.repeat){X.state==="playing"?(i.preventDefault(),ur()):X.state==="paused"&&(i.preventDefault(),hr());return}if(t==="KeyE"&&!i.repeat){X.state==="playing"&&(i.preventDefault(),wd());return}if(X.state==="title"&&(t==="Enter"||t==="Space")&&!i.repeat){i.preventDefault(),Ad();return}X.state!=="playing"||!["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyC","ShiftLeft","ShiftRight","KeyF"].includes(t)||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t)&&i.preventDefault(),Ve.add(t),!i.repeat&&(t==="KeyF"?ll():(t==="ShiftLeft"||t==="ShiftRight")&&_d()))}function Y_(i){Ve.delete(i.code)}function K_(){ot("start-button").addEventListener("click",Ad),nt.labButton.addEventListener("click",()=>{X.state==="playing"?wd():X.state==="lab"&&dr()}),nt.ecoButton&&nt.ecoButton.addEventListener("click",()=>{X.state==="playing"?fl():X.state==="eco"&&fr()}),nt.ecoStrip&&nt.ecoStrip.addEventListener("click",()=>{X.state==="playing"&&fl()}),bs&&bs.addEventListener("click",s=>{if(s.target.closest&&s.target.closest("#eco-close")){fr();return}const a=s.target.closest?s.target.closest(".eco-zone-tab"):null;a&&a.dataset.ecoZone&&(Gi=a.dataset.ecoZone,ee.play("ui"),yd())}),nt.soundButton.addEventListener("click",G_),nt.pauseButton.addEventListener("click",()=>{X.state==="playing"?ur():X.state==="paused"&&hr()}),ot("lab-close").addEventListener("click",dr),ot("resume-button").addEventListener("click",hr),ot("restart-button").addEventListener("click",()=>{yr.classList.add("hidden"),Ul(),X.state="playing",ee.play("ui"),xi=performance.now()}),nt.labTree.addEventListener("click",s=>{const a=s.target.closest?s.target.closest(".skill-node"):null;if(!a)return;const r=a.dataset.skill;Ms[r]&&(X.selectedSkill=r,ee.play("ui"),wr())}),nt.nodeDetail.addEventListener("click",s=>{const a=s.target.closest?s.target.closest("#splice-button"):null;!a||a.disabled||H_(a.dataset.splice||X.selectedSkill)}),window.addEventListener("keydown",$_),window.addEventListener("keyup",Y_),window.addEventListener("blur",()=>{Ve.clear(),na()}),document.addEventListener("visibilitychange",()=>{document.hidden&&X.state==="playing"&&ur()}),window.addEventListener("resize",Rd);let i=null;ri.addEventListener("pointerdown",s=>{if(X.state==="playing"&&!(s.pointerType==="mouse"&&s.button!==0)){i={id:s.pointerId,x:s.clientX,y:s.clientY,sx:s.clientX,sy:s.clientY,moved:!1,button:s.button};try{ri.setPointerCapture(s.pointerId)}catch{}}}),ri.addEventListener("pointermove",s=>{if(!i||s.pointerId!==i.id)return;const a=s.clientX-i.x,r=s.clientY-i.y;i.x=s.clientX,i.y=s.clientY,Math.hypot(s.clientX-i.sx,s.clientY-i.sy)>5&&(i.moved=!0),i.moved&&(Bt.yaw-=a*.0055,Bt.pitch=$t(Bt.pitch+r*.0045,-.2,1.12))});const t=s=>{if(!i||s.pointerId!==i.id)return;try{ri.releasePointerCapture(s.pointerId)}catch{}const a=i.moved;i=null,!a&&X.state==="playing"&&ll()};ri.addEventListener("pointerup",t),ri.addEventListener("pointercancel",s=>{i&&s.pointerId===i.id&&(i=null)}),ri.addEventListener("wheel",s=>{X.state==="playing"&&(s.preventDefault(),Bt.targetDist=$t(Bt.targetDist+s.deltaY*.012,7,21))},{passive:!1}),ri.addEventListener("contextmenu",s=>s.preventDefault());const e=ot("joystick"),n=ot("joystick-knob");if(e&&n){const s=r=>{const o=e.getBoundingClientRect(),l=o.left+o.width/2,f=o.top+o.height/2;let c=r.clientX-l,u=r.clientY-f;const d=o.width*.3,p=Math.hypot(c,u);p>d&&(c*=d/p,u*=d/p),Fe.x=$t(c/d,-1,1),Fe.y=$t(u/d,-1,1),Fe.active=!0,n.style.transform=`translate(calc(-50% + ${c}px), calc(-50% + ${u}px))`};e.addEventListener("pointerdown",r=>{if(X.state==="playing"){r.preventDefault(),ks.id=r.pointerId;try{e.setPointerCapture(r.pointerId)}catch{}s(r)}}),e.addEventListener("pointermove",r=>{ks.id===r.pointerId&&(r.preventDefault(),s(r))});const a=r=>{ks.id===r.pointerId&&(ks.id=null,Fe.active=!1,Fe.x=0,Fe.y=0,n.style.transform="translate(-50%, -50%)")};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a)}document.querySelectorAll(".touch-btn").forEach(s=>{const a=s.dataset.touch,r=()=>{s.classList.remove("pressed"),a==="rise"&&(Fe.rise=!1),a==="dive"&&(Fe.dive=!1)};s.addEventListener("pointerdown",o=>{if(X.state==="playing"){o.preventDefault(),s.classList.add("pressed");try{s.setPointerCapture(o.pointerId)}catch{}a==="rise"?Fe.rise=!0:a==="dive"?Fe.dive=!0:a==="dash"?_d():a==="bite"&&ll()}}),s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("lostpointercapture",r)})}function Z_(){nt.labButtonIcon&&(nt.labButtonIcon.innerHTML=Ie("dna",18)),nt.ecoButtonIcon&&(nt.ecoButtonIcon.innerHTML=Ie("school",20)),nt.pauseButton&&(nt.pauseButton.innerHTML=Ie("pause",20));const i=[["action-icon-bite","jaw",18],["action-icon-dash","dash",18],["action-icon-rise","rise",18],["action-icon-dive","dive",18]];for(const[t,e,n]of i){const s=ot(t);s&&(s.innerHTML=Ie(e,n))}Tr()}function Cd(i){requestAnimationFrame(Cd);const t=(i-xi)/1e3;xi=i;const e=$t(Number.isFinite(t)&&t>0?t:.016,5e-4,.05),s=X.state==="playing"||X.state==="title"?e:0;s>0&&(ln+=s),X.state==="playing"&&q_(e),__(s),X.state==="playing"&&L.model&&L.model.animate(ln,s,{speed:L.speedNorm}),v_(ln,s),b_(s);const a=X.state==="title"?12:Math.max(0,-L.pos.y),r=X.state==="title"?Pe.shallows:ta(L.pos.x,L.pos.y,L.pos.z);me.updateAmbient(ln,s,me.camera,a),me.updateEnvironment(a,ln,me.camera,r),me.render(),X.state==="playing"?(Nl(),D_(),N_(),U_(ln)):(rn.classList.add("hidden"),Bn.classList.add("hidden"),X.state!=="paused"&&mi.classList.add("hidden")),X.state==="lab"&&Qx(e)}function J_(){Z_(),K_(),Rd(),Ll(!1),L.hp=L.stats.maxHp,Dl(),L.model.group.visible=!1,L.radius=L.model.radius,pd(),Ss=null,Nl(),Er(),Tr(),sr="",xi=performance.now(),requestAnimationFrame(Cd)}J_();
