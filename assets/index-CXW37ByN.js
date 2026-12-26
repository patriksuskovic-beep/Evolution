(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const Ho="188",cd=0,wl=1,fd=2,xa=1,dd=2,Ts=3,Ii=0,Zt=1,cn=2,ji=0,Ls=1,is=2,Al=3,Rl=4,ud=5,Qi=100,hd=101,pd=102,md=103,gd=104,_d=200,xd=201,vd=202,Md=203,zc=204,kc=205,Sd=206,bd=207,yd=208,Ed=209,Td=210,wd=211,Ad=212,Rd=213,Cd=214,Wr=0,Xr=1,qr=2,Ps=3,$r=4,Yr=5,Kr=6,Zr=7,Go=0,Ld=1,Pd=2,ni=0,Hc=1,Gc=2,Vc=3,Za=4,Wc=5,Xc=6,qc=7,$c=300,Si=301,Ni=302,va=303,Ma=304,Jr=1e3,jn=1001,Qr=1002,vt=1003,fr=1004,Cl=1005,en=1006,Dd=1007,ss=1008,fn=1009,Yc=1010,Kc=1011,Ds=1012,Vo=1013,Vn=1014,Pn=1015,Wn=1016,Wo=1017,Xo=1018,as=1020,Zc=35902,Jc=35899,Qc=1021,jc=1022,kn=1023,ai=1026,Qn=1027,ef=1028,qo=1029,Ui=1030,$o=1031,Yo=1033,Sa=33776,ba=33777,ya=33778,Ea=33779,jr=35840,eo=35841,to=35842,no=35843,io=36196,so=37492,ao=37496,ro=37488,oo=37489,Aa=37490,lo=37491,co=37808,fo=37809,uo=37810,ho=37811,po=37812,mo=37813,go=37814,_o=37815,xo=37816,vo=37817,Mo=37818,So=37819,bo=37820,yo=37821,Eo=36492,To=36494,wo=36495,Ao=36283,Ro=36284,Ra=36285,Co=36286,Id=3200,Lo=0,Nd=1,pi="",Yt="srgb",Ca="srgb-linear",La="linear",at="srgb",dr=7680,Ud=519,Fd=512,Od=513,Bd=514,tf=515,zd=516,kd=517,nf=518,sf=519,Hd=35044,Ll="300 es",Dn=2e3,Is=2001;function Gd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vd(){const i=Pa("canvas");return i.style.display="block",i}const Pl={};function Dl(...i){const e="THREE."+i.shift();console.log(e,...i)}function af(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=af(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=af(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ei(...i){const e=i.join(" ");e in Pl||(Pl[e]=!0,Oe(...i))}function Wd(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Xd={[Wr]:Wr,[qr]:Kr,[$r]:$r,[Ps]:Yr,[Xr]:Xr,[Kr]:qr,[Zr]:Zr,[Yr]:Ps};class Fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ur=Math.PI/180,Po=180/Math.PI;function Bs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function qd(i,e){return(i%e+e)%e}function hr(i,e,t){return(1-t)*i+t*e}function Do(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ko(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Ko(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=Ko(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Kd={clamp:Ke},dl=class dl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dl.prototype.isVector2=!0;let $e=dl;class us{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],d=a[r+0],h=a[r+1],m=a[r+2],x=a[r+3];if(u!==x||l!==d||c!==h||f!==m){let p=l*d+c*h+f*m+u*x;p<0&&(d=-d,h=-h,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){const v=Math.acos(p),A=Math.sin(v);g=Math.sin(g*v)/A,o=Math.sin(o*v)/A,l=l*g+d*o,c=c*g+h*o,f=f*g+m*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+h*o,f=f*g+m*o,u=u*g+x*o;const v=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=v,c*=v,f*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,a,r){const o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],u=a[r],d=a[r+1],h=a[r+2],m=a[r+3];return e[t]=o*m+f*u+l*h-c*d,e[t+1]=l*m+f*d+c*u-o*h,e[t+2]=c*m+f*h+o*d-l*u,e[t+3]=f*m-o*u-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),u=o(a/2),d=l(n/2),h=l(s/2),m=l(a/2);switch(r){case"XYZ":this._x=d*f*u+c*h*m,this._y=c*h*u-d*f*m,this._z=c*f*m+d*h*u,this._w=c*f*u-d*h*m;break;case"YXZ":this._x=d*f*u+c*h*m,this._y=c*h*u-d*f*m,this._z=c*f*m-d*h*u,this._w=c*f*u+d*h*m;break;case"ZXY":this._x=d*f*u-c*h*m,this._y=c*h*u+d*f*m,this._z=c*f*m+d*h*u,this._w=c*f*u-d*h*m;break;case"ZYX":this._x=d*f*u-c*h*m,this._y=c*h*u+d*f*m,this._z=c*f*m-d*h*u,this._w=c*f*u+d*h*m;break;case"YZX":this._x=d*f*u+c*h*m,this._y=c*h*u+d*f*m,this._z=c*f*m-d*h*u,this._w=c*f*u-d*h*m;break;case"XZY":this._x=d*f*u-c*h*m,this._y=c*h*u-d*f*m,this._z=c*f*m+d*h*u,this._w=c*f*u+d*h*m;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],d=n+o+u;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(a-c)*h,this._z=(r-s)*h}else if(n>o&&n>u){const h=2*Math.sqrt(1+n-o-u);this._w=(f-l)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(a+c)/h}else if(o>u){const h=2*Math.sqrt(1+o-n-u);this._w=(a-c)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(l+f)/h}else{const h=2*Math.sqrt(1+u-n-o);this._w=(r-s)/h,this._x=(a+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=n*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-n*c,this._z=a*f+r*c+n*l-s*o,this._w=r*f-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ul=class ul{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Il.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Il.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),f=2*(o*t-a*s),u=2*(a*n-r*t);return this.x=t+l*c+r*u-o*f,this.y=n+l*f+o*c-a*u,this.z=s+l*u+a*f-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pr.copy(this).projectOnVector(e),this.sub(pr)}reflect(e){return this.sub(pr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ul.prototype.isVector3=!0;let B=ul;const pr=new B,Il=new us,hl=class hl{constructor(e,t,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){const f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=a,f[5]=l,f[6]=n,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],d=n[2],h=n[5],m=n[8],x=s[0],p=s[3],g=s[6],v=s[1],A=s[4],b=s[7],C=s[2],T=s[5],_=s[8];return a[0]=r*x+o*v+l*C,a[3]=r*p+o*A+l*T,a[6]=r*g+o*b+l*_,a[1]=c*x+f*v+u*C,a[4]=c*p+f*A+u*T,a[7]=c*g+f*b+u*_,a[2]=d*x+h*v+m*C,a[5]=d*p+h*A+m*T,a[8]=d*g+h*b+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*r*f-t*o*c-n*a*f+n*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*r-o*c,d=o*l-f*a,h=c*a-r*l,m=t*u+n*d+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=u*x,e[1]=(s*c-f*n)*x,e[2]=(o*n-s*r)*x,e[3]=d*x,e[4]=(f*t-s*l)*x,e[5]=(s*a-o*t)*x,e[6]=h*x,e[7]=(n*l-c*t)*x,e[8]=(r*t-n*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mr.makeScale(e,t)),this}rotate(e){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mr.makeRotation(-e)),this}translate(e,t){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hl.prototype.isMatrix3=!0;let ze=hl;const mr=new ze,Nl=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){const i={enabled:!0,workingColorSpace:Ca,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===at&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===at&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ca]:{primaries:e,whitePoint:n,transfer:La,toXYZ:Nl,fromXYZ:Ul,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:Nl,fromXYZ:Ul,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}const Qe=Zd();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bi;class Jd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=Pa("canvas")),Bi.width=e.width,Bi.height=e.height;const s=Bi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ii(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qd=0;class Zo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(gr(s[r].image)):a.push(gr(s[r]))}else a=gr(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function gr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}let jd=0;const _r=new B;class Xt extends Fi{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,n=jn,s=jn,a=en,r=ss,o=kn,l=fn,c=Xt.DEFAULT_ANISOTROPY,f=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Bs(),this.name="",this.source=new Zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_r).x}get height(){return this.source.getSize(_r).y}get depth(){return this.source.getSize(_r).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jr:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jr:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=$c;Xt.DEFAULT_ANISOTROPY=1;const pl=class pl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ke(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],h=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(c+1)/2,b=(h+1)/2,C=(g+1)/2,T=(f+d)/4,_=(u+x)/4,y=(m+p)/4;return A>b&&A>C?A<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(A),s=T/n,a=_/n):b>C?b<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(b),n=T/s,a=y/s):C<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(C),n=_/a,s=y/a),this.set(n,s,a,t),this}let v=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-x)/v,this.z=(d-f)/v,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pl.prototype.isVector4=!0;let ct=pl;class eu extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new Xt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends eu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class rf extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class tu extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ka=class Ka{constructor(e,t,n,s,a,r,o,l,c,f,u,d,h,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,f,u,d,h,m,x,p)}set(e,t,n,s,a,r,o,l,c,f,u,d,h,m,x,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=u,g[14]=d,g[3]=h,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ka().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/zi.setFromMatrixColumn(e,0).length(),a=1/zi.setFromMatrixColumn(e,1).length(),r=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const d=r*f,h=r*u,m=o*f,x=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=h+m*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=m+h*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*f,h=l*u,m=c*f,x=c*u;t[0]=d+x*o,t[4]=m*o-h,t[8]=r*c,t[1]=r*u,t[5]=r*f,t[9]=-o,t[2]=h*o-m,t[6]=x+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*f,h=l*u,m=c*f,x=c*u;t[0]=d-x*o,t[4]=-r*u,t[8]=m+h*o,t[1]=h+m*o,t[5]=r*f,t[9]=x-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*f,h=r*u,m=o*f,x=o*u;t[0]=l*f,t[4]=m*c-h,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=h*c-m,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,h=r*c,m=o*l,x=o*c;t[0]=l*f,t[4]=x-d*u,t[8]=m*u+h,t[1]=u,t[5]=r*f,t[9]=-o*f,t[2]=-c*f,t[6]=h*u+m,t[10]=d-x*u}else if(e.order==="XZY"){const d=r*l,h=r*c,m=o*l,x=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=d*u+x,t[5]=r*f,t[9]=h*u-m,t[2]=m*u-h,t[6]=o*f,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nu,e,iu)}lookAt(e,t,n){const s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),li.crossVectors(n,an),li.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),li.crossVectors(n,an)),li.normalize(),Vs.crossVectors(an,li),s[0]=li.x,s[4]=Vs.x,s[8]=an.x,s[1]=li.y,s[5]=Vs.y,s[9]=an.y,s[2]=li.z,s[6]=Vs.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],d=n[9],h=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],A=n[7],b=n[11],C=n[15],T=s[0],_=s[4],y=s[8],F=s[12],R=s[1],E=s[5],P=s[9],D=s[13],O=s[2],G=s[6],K=s[10],z=s[14],j=s[3],X=s[7],ee=s[11],ge=s[15];return a[0]=r*T+o*R+l*O+c*j,a[4]=r*_+o*E+l*G+c*X,a[8]=r*y+o*P+l*K+c*ee,a[12]=r*F+o*D+l*z+c*ge,a[1]=f*T+u*R+d*O+h*j,a[5]=f*_+u*E+d*G+h*X,a[9]=f*y+u*P+d*K+h*ee,a[13]=f*F+u*D+d*z+h*ge,a[2]=m*T+x*R+p*O+g*j,a[6]=m*_+x*E+p*G+g*X,a[10]=m*y+x*P+p*K+g*ee,a[14]=m*F+x*D+p*z+g*ge,a[3]=v*T+A*R+b*O+C*j,a[7]=v*_+A*E+b*G+C*X,a[11]=v*y+A*P+b*K+C*ee,a[15]=v*F+A*D+b*z+C*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],h=e[14],m=e[3],x=e[7],p=e[11],g=e[15],v=l*h-c*d,A=o*h-c*u,b=o*d-l*u,C=r*h-c*f,T=r*d-l*f,_=r*u-o*f;return t*(x*v-p*A+g*b)-n*(m*v-p*C+g*T)+s*(m*A-x*C+g*_)-a*(m*b-x*T+p*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(r*f-o*c)-n*(a*f-o*l)+s*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],h=e[11],m=e[12],x=e[13],p=e[14],g=e[15],v=t*o-n*r,A=t*l-s*r,b=t*c-a*r,C=n*l-s*o,T=n*c-a*o,_=s*c-a*l,y=f*x-u*m,F=f*p-d*m,R=f*g-h*m,E=u*p-d*x,P=u*g-h*x,D=d*g-h*p,O=v*D-A*P+b*E+C*R-T*F+_*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/O;return e[0]=(o*D-l*P+c*E)*G,e[1]=(s*P-n*D-a*E)*G,e[2]=(x*_-p*T+g*C)*G,e[3]=(d*T-u*_-h*C)*G,e[4]=(l*R-r*D-c*F)*G,e[5]=(t*D-s*R+a*F)*G,e[6]=(p*b-m*_-g*A)*G,e[7]=(f*_-d*b+h*A)*G,e[8]=(r*P-o*R+c*y)*G,e[9]=(n*R-t*P-a*y)*G,e[10]=(m*T-x*b+g*v)*G,e[11]=(u*b-f*T-h*v)*G,e[12]=(o*F-r*E-l*y)*G,e[13]=(t*E-n*F+s*y)*G,e[14]=(x*A-m*C-p*v)*G,e[15]=(f*C-u*A+d*v)*G,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,f=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,f=r+r,u=o+o,d=a*c,h=a*f,m=a*u,x=r*f,p=r*u,g=o*u,v=l*c,A=l*f,b=l*u,C=n.x,T=n.y,_=n.z;return s[0]=(1-(x+g))*C,s[1]=(h+b)*C,s[2]=(m-A)*C,s[3]=0,s[4]=(h-b)*T,s[5]=(1-(d+g))*T,s[6]=(p+v)*T,s[7]=0,s[8]=(m+A)*_,s[9]=(p-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=zi.set(s[0],s[1],s[2]).length();const o=zi.set(s[4],s[5],s[6]).length(),l=zi.set(s[8],s[9],s[10]).length();a<0&&(r=-r),En.copy(this);const c=1/r,f=1/o,u=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=f,En.elements[5]*=f,En.elements[6]*=f,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,t.setFromRotationMatrix(En),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,a,r,o=Dn,l=!1){const c=this.elements,f=2*a/(t-e),u=2*a/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s);let m,x;if(l)m=a/(r-a),x=r*a/(r-a);else if(o===Dn)m=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Is)m=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=Dn,l=!1){const c=this.elements,f=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),h=-(n+s)/(n-s);let m,x;if(l)m=1/(r-a),x=r/(r-a);else if(o===Dn)m=-2/(r-a),x=-(r+a)/(r-a);else if(o===Is)m=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ka.prototype.isMatrix4=!0;let ft=Ka;const zi=new B,En=new ft,nu=new B(0,0,0),iu=new B(1,1,1),li=new B,Vs=new B,an=new B,Fl=new ft,Ol=new us;class bi{constructor(e=0,t=0,n=0,s=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],d=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ol.setFromEuler(this),this.setFromQuaternion(Ol,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class of{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let su=0;const Bl=new B,ki=new us,Xn=new ft,Ws=new B,xs=new B,au=new B,ru=new us,zl=new B(1,0,0),kl=new B(0,1,0),Hl=new B(0,0,1),Gl={type:"added"},ou={type:"removed"},Hi={type:"childadded",child:null},xr={type:"childremoved",child:null};let vr=!0,Mr=!0;class Qt extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new B,t=new bi,n=new us,s=new B(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new ze}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=vr,this.matrixWorldAutoUpdate=Mr,this.matrixWorldNeedsUpdate=!1,this.layers=new of,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(zl,e)}rotateY(e){return this.rotateOnAxis(kl,e)}rotateZ(e){return this.rotateOnAxis(Hl,e)}translateOnAxis(e,t){return Bl.copy(e).applyQuaternion(this.quaternion),this.position.add(Bl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zl,e)}translateY(e){return this.translateOnAxis(kl,e)}translateZ(e){return this.translateOnAxis(Hl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ws.copy(e):Ws.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(xs,Ws,this.up):Xn.lookAt(Ws,xs,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Xn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gl),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ou),xr.child=e,this.dispatchEvent(xr),xr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gl),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,au),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,ru,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),f=r(e.images),u=r(e.shapes),d=r(e.skeletons),h=r(e.animations),m=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vr}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vr=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mr=e}}Qt.DEFAULT_UP=new B(0,1,0);class He extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lu={type:"move"};class Sr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),h=.02,m=.005;c.inputState.pinching&&d>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new He;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Ai={h:0,s:0,l:0};function br(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ce{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=qd(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=br(r,a,e+1/3),this.g=br(r,a,e),this.b=br(r,a,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(a){a!==void 0&&parseFloat(a)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const n=lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Qe.workingToColorSpace(kt.copy(this),e),Math.round(Ke(kt.r*255,0,255))*65536+Math.round(Ke(kt.g*255,0,255))*256+Math.round(Ke(kt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(kt.copy(this),t);const n=kt.r,s=kt.g,a=kt.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let l,c;const f=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=f<=.5?u/(r+o):u/(2-r-o),r){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=Yt){Qe.workingToColorSpace(kt.copy(this),e);const t=kt.r,n=kt.g,s=kt.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(Ai),Tn.s===0&&(Tn.h=Ai.h),Ai.s===0&&(Ai.h=Tn.h);const n=hr(Tn.h,Ai.h,t),s=hr(Tn.s,Ai.s,t),a=hr(Tn.l,Ai.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new Ce;Ce.NAMES=lf;class Jo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new Jo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class cf extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wn=new B,qn=new B,yr=new B,$n=new B,Gi=new B,Vi=new B,Vl=new B,Er=new B,Tr=new B,wr=new B,Ar=new ct,Rr=new ct,Cr=new ct;class mi{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wn.subVectors(e,t),s.cross(wn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){wn.subVectors(s,t),qn.subVectors(n,t),yr.subVectors(e,t);const r=wn.dot(wn),o=wn.dot(qn),l=wn.dot(yr),c=qn.dot(qn),f=qn.dot(yr),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,h=(c*l-o*f)*d,m=(r*f-o*l)*d;return a.set(1-h-m,m,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,$n.x),l.addScaledVector(r,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return Ar.setScalar(0),Rr.setScalar(0),Cr.setScalar(0),Ar.fromBufferAttribute(e,t),Rr.fromBufferAttribute(e,n),Cr.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Ar,a.x),r.addScaledVector(Rr,a.y),r.addScaledVector(Cr,a.z),r}static isFrontFacing(e,t,n,s){return wn.subVectors(n,t),qn.subVectors(e,t),wn.cross(qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),wn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return mi.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let r,o;Gi.subVectors(s,n),Vi.subVectors(a,n),Er.subVectors(e,n);const l=Gi.dot(Er),c=Vi.dot(Er);if(l<=0&&c<=0)return t.copy(n);Tr.subVectors(e,s);const f=Gi.dot(Tr),u=Vi.dot(Tr);if(f>=0&&u<=f)return t.copy(s);const d=l*u-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),t.copy(n).addScaledVector(Gi,r);wr.subVectors(e,a);const h=Gi.dot(wr),m=Vi.dot(wr);if(m>=0&&h<=m)return t.copy(a);const x=h*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Vi,o);const p=f*m-h*u;if(p<=0&&u-f>=0&&h-m>=0)return Vl.subVectors(a,s),o=(u-f)/(u-f+(h-m)),t.copy(s).addScaledVector(Vl,o);const g=1/(p+x+d);return r=x*g,o=d*g,t.copy(n).addScaledVector(Gi,r).addScaledVector(Vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class zs{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,An):An.fromBufferAttribute(a,r),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xs.copy(n.boundingBox)),Xs.applyMatrix4(e.matrixWorld),this.union(Xs)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(vs),qs.subVectors(this.max,vs),Wi.subVectors(e.a,vs),Xi.subVectors(e.b,vs),qi.subVectors(e.c,vs),!Lr(cu,Wi,Xi,qi,qs)))return!1;ci.subVectors(Xi,Wi),fi.subVectors(qi,Xi),Ri.subVectors(Wi,qi);let t=[0,-ci.z,ci.y,0,-fi.z,fi.y,0,-Ri.z,Ri.y,ci.z,0,-ci.x,fi.z,0,-fi.x,Ri.z,0,-Ri.x,-ci.y,ci.x,0,-fi.y,fi.x,0,-Ri.y,Ri.x,0];return Lr(t,Wi,Xi,qi,qs)?($s.crossVectors(ci,fi),t=[$s.x,$s.y,$s.z],Lr(t,Wi,Xi,qi,qs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yn=[new B,new B,new B,new B,new B,new B,new B,new B],An=new B,Xs=new zs,Wi=new B,Xi=new B,qi=new B,ci=new B,fi=new B,Ri=new B,vs=new B,qs=new B,$s=new B,Ci=new B,cu=[1,0,0,0,1,0,0,0,1];function Lr(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Ci.fromArray(i,a);const o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=e.dot(Ci),c=t.dot(Ci),f=n.dot(Ci);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const Et=new B,Ys=new $e;let fu=0;class Mn extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hd,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?Ko(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ys.fromBufferAttribute(this,t),Ys.applyMatrix3(e),this.setXY(t,Ys.x,Ys.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$d(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yd(e,this.array)}}class ff extends Mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class df extends Mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ut extends Mn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const du=new zs,Ms=new B,Pr=new B;class ks{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):du.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);const t=Ms.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(Pr)),this.expandByPoint(Ms.copy(e.center).sub(Pr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let uu=0;const gn=new ft,Dr=new Qt,$i=new B,rn=new zs,Ss=new zs,Fn=new B,Ks=new B,Zs=new B;class tn extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gd(e)?df:ff)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new ze().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return Dr.lookAt(e),Dr.updateMatrix(),this.applyMatrix4(Dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ut(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];rn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ks.addVectors(this.boundingBox.min,rn.min),Zs.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ks),this.boundingBox.expandByPoint(Zs)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];Ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Ks.addVectors(rn.min,Ss.min),Zs.addVectors(rn.max,Ss.max),rn.expandByPoint(Ks),rn.expandByPoint(Zs)):(rn.expandByPoint(Ss.min),rn.expandByPoint(Ss.max))}rn.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Fn.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Fn));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Fn.fromBufferAttribute(o,c),l&&($i.fromBufferAttribute(e,c),Fn.add($i)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new B,l[F]=new B;const f=new B,u=new B,d=new B,h=new $e,m=new $e,x=new $e,p=new B,g=new B;function v(F,R,E){c[F]=c[R]=c[E]=1,f.fromBufferAttribute(n,F),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,E),h.fromBufferAttribute(a,F),m.fromBufferAttribute(a,R),x.fromBufferAttribute(a,E),u.sub(f),d.sub(f),m.sub(h),x.sub(h);const P=1/(m.x*x.y-x.x*m.y);isFinite(P)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(P),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(P),o[F].add(p),o[R].add(p),o[E].add(p),l[F].add(g),l[R].add(g),l[E].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let F=0,R=A.length;F<R;++F){const E=A[F],P=E.start,D=E.count;for(let O=P,G=Math.min(e.count,P+D);O<G;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const b=new B,C=new B,T=new B,_=new B;function y(F){T.fromBufferAttribute(s,F),_.copy(T);const R=o[F];b.copy(R),b.sub(T.multiplyScalar(T.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),C.crossVectors(_,R);const P=C.dot(l[F])<0?-1:1;r.setXYZW(F,b.x,b.y,b.z,P)}for(let F=0,R=n.count;F<R;++F)c[F]&&y(F);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const s=new B,a=new B,r=new B,o=new B,l=new B,c=new B,f=new B,u=new B;if(e)for(let d=0,h=e.count;d<h;d+=3){const m=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),f.subVectors(r,a),u.subVectors(s,a),f.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(f),l.add(f),c.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),f.subVectors(r,a),u.subVectors(s,a),f.cross(u),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(o,l){const c=o.array,f=o.itemSize,u=o.normalized,d=new c.constructor(l.length*f);let h=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*f;for(let g=0;g<f;g++)d[m++]=c[h++]}return new Mn(d,f,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let f=0,u=c.length;f<u;f++){const d=c[f],h=e(d,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){const h=c[u];f.push(h.toJSON(e.data))}f.length>0&&(s[l]=f,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(t))}const a=e.morphAttributes;for(const c in a){const f=[],u=a[c];for(let d=0,h=u.length;d<h;d++)f.push(u[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,f=r.length;c<f;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ir=new B,hu=new B,pu=new ze;class hi{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ir.subVectors(n,t).cross(hu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ir),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||pu.getNormalMatrix(e),s=this.coplanarPoint(Ir).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let mu=0;class Oi extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=Ls,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=kc,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new hi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Kn=new B,Nr=new B,Js=new B,Qs=new B;class Qo{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nr.copy(e).add(t).multiplyScalar(.5),Js.copy(t).sub(e).normalize(),Qs.copy(this.origin).sub(Nr);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Js),o=Qs.dot(this.direction),l=-Qs.dot(Js),c=Qs.lengthSq(),f=Math.abs(1-r*r);let u,d,h,m;if(f>0)if(u=r*l-o,d=r*o-l,m=a*f,u>=0)if(d>=-m)if(d<=m){const x=1/f;u*=x,d*=x,h=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),h=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),h=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),h=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-a,-l),a),h=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),h=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),h=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nr).addScaledVector(Js,d),h}intersectSphere(e,t){if(e.radius<0)return null;Kn.subVectors(e.center,this.origin);const n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(a=(e.min.y-d.y)*f,r=(e.max.y-d.y)*f):(a=(e.max.y-d.y)*f,r=(e.min.y-d.y)*f),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=e.x-r.x,d=e.y-r.y,h=e.z-r.z,m=t.x-r.x,x=t.y-r.y,p=t.z-r.z,g=n.x-r.x,v=n.y-r.y,A=n.z-r.z,b=Math.abs(l),C=Math.abs(c),T=Math.abs(f);let _,y,F,R,E,P,D,O,G,K,z,j;if(b>=C&&b>=T?(F=l,P=u,G=m,j=g,l>=0?(_=c,y=f,R=d,E=h,D=x,O=p,K=v,z=A):(_=f,y=c,R=h,E=d,D=p,O=x,K=A,z=v)):C>=T?(F=c,P=d,G=x,j=v,c>=0?(_=f,y=l,R=h,E=u,D=p,O=m,K=A,z=g):(_=l,y=f,R=u,E=h,D=m,O=p,K=g,z=A)):(F=f,P=h,G=p,j=A,f>=0?(_=l,y=c,R=u,E=d,D=m,O=x,K=g,z=v):(_=c,y=l,R=d,E=u,D=x,O=m,K=v,z=g)),F===0)return null;const X=_/F,ee=y/F,ge=1/F,be=R-X*P,Ye=E-ee*P,J=D-X*G,xe=O-ee*G,Ee=K-X*j,Pe=z-ee*j,ve=Ee*xe-Pe*J,ke=be*Pe-Ye*Ee,bt=J*Ye-xe*be;if(s){if(ve<0||ke<0||bt<0)return null}else if((ve<0||ke<0||bt<0)&&(ve>0||ke>0||bt>0))return null;const De=ve+ke+bt;if(De===0)return null;const st=ge*(ve*P+ke*G+bt*j);return(De>0?st<0:st>0)?null:this.at(st/De,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rs extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wl=new ft,Li=new Qo,js=new ks,Xl=new B,ea=new B,ta=new B,na=new B,ql=new B,$l=new B,Yl=new B,ia=new $e,sa=new $e,aa=new $e,Ur=new ct,ra=new ct,Kl=new B,oa=new B;class Jt extends Qt{constructor(e=new tn,t=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(a,t);const l=this.morphTargetInfluences;if(r&&l){ra.setScalar(0);for(let c=0,f=r.length;c<f;c++){const u=l[c];u!==0&&(Ur.fromBufferAttribute(r[c],t),o?ra.addScaledVector(Ur,u):ra.addScaledVector(Ur.sub(n),u))}n.add(ra)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(a),Li.copy(e.ray).recast(e.near),!(js.containsPoint(Li.origin)===!1&&(Li.intersectSphere(js,Xl)===null||Li.origin.distanceToSquared(Xl)>(e.far-e.near)**2))&&(Wl.copy(a).invert(),Li.copy(e.ray).applyMatrix4(Wl),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,u=a.attributes.normal,d=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,x=d.length;m<x;m++){const p=d[m],g=r[p.materialIndex],v=Math.max(p.start,h.start),A=Math.min(o.count,Math.min(p.start+p.count,h.start+h.count));for(let b=v,C=A;b<C;b+=3){const T=o.getX(b),_=o.getX(b+1),y=o.getX(b+2);s=la(this,g,e,n,c,f,u,T,_,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let p=m,g=x;p<g;p+=3){const v=o.getX(p),A=o.getX(p+1),b=o.getX(p+2);s=la(this,r,e,n,c,f,u,v,A,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=d.length;m<x;m++){const p=d[m],g=r[p.materialIndex],v=Math.max(p.start,h.start),A=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let b=v,C=A;b<C;b+=3){const T=b,_=b+1,y=b+2;s=la(this,g,e,n,c,f,u,T,_,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let p=m,g=x;p<g;p+=3){const v=p,A=p+1,b=p+2;s=la(this,r,e,n,c,f,u,v,A,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function gu(i,e,t,n,s,a,r,o){let l;if(e.side===Zt?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===Ii,o),l===null)return null;oa.copy(o),oa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(oa);return c<t.near||c>t.far?null:{distance:c,point:oa.clone(),object:i}}function la(i,e,t,n,s,a,r,o,l,c){i.getVertexAttribute("position",o,ea),i.getVertexAttribute("position",l,ta),i.getVertexAttribute("position",c,na);const f=gu(i,e,t,n,ea,ta,na,Kl);if(f){const u=new B;mi.getBarycoord(Kl,ea,ta,na,u),s&&(i.getVertexAttribute("uv",o,ia),i.getVertexAttribute("uv",l,sa),i.getVertexAttribute("uv",c,aa),f.uv=new $e().addScaledVector(ia,u.x).addScaledVector(sa,u.y).addScaledVector(aa,u.z)),a&&(i.getVertexAttribute("uv1",o,ia),i.getVertexAttribute("uv1",l,sa),i.getVertexAttribute("uv1",c,aa),f.uv1=new $e().addScaledVector(ia,u.x).addScaledVector(sa,u.y).addScaledVector(aa,u.z)),r&&(i.getVertexAttribute("normal",o,ql),i.getVertexAttribute("normal",l,$l),i.getVertexAttribute("normal",c,Yl),f.normal=new B().addScaledVector(ql,u.x).addScaledVector($l,u.y).addScaledVector(Yl,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new B,materialIndex:0};mi.getNormal(ea,ta,na,d.normal),f.face=d,f.barycoord=u}return f}class _u extends Xt{constructor(e=null,t=1,n=1,s,a,r,o,l,c=vt,f=vt,u,d){super(null,r,o,l,c,f,s,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Pi=new ks,xu=new $e(.5,.5),ca=new B;class Ns{constructor(e=new hi,t=new hi,n=new hi,s=new hi,a=new hi,r=new hi){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],u=a[5],d=a[6],h=a[7],m=a[8],x=a[9],p=a[10],g=a[11],v=a[12],A=a[13],b=a[14],C=a[15];if(s[0].setComponents(c-r,h-f,g-m,C-v).normalize(),s[1].setComponents(c+r,h+f,g+m,C+v).normalize(),s[2].setComponents(c+o,h+u,g+x,C+A).normalize(),s[3].setComponents(c-o,h-u,g-x,C-A).normalize(),n)s[4].setComponents(l,d,p,b).normalize(),s[5].setComponents(c-l,h-d,g-p,C-b).normalize();else if(s[4].setComponents(c-l,h-d,g-p,C-b).normalize(),t===Dn)s[5].setComponents(c+l,h+d,g+p,C+b).normalize();else if(t===Is)s[5].setComponents(l,d,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);const t=xu.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ca.x=s.normal.x>0?e.max.x:e.min.x,ca.y=s.normal.y>0?e.max.y:e.min.y,ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Zl=new ft;class jo{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];Zl.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(Zl,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new jo().copy(this)}}class uf extends Oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Da=new B,Ia=new B,Jl=new ft,bs=new Qo,fa=new ks,Fr=new B,Ql=new B;class vu extends Qt{constructor(e=new tn,t=new uf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Da.fromBufferAttribute(t,s-1),Ia.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Da.distanceTo(Ia);e.setAttribute("lineDistance",new Ut(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=a,e.ray.intersectsSphere(fa)===!1)return;Jl.copy(s).invert(),bs.copy(e.ray).applyMatrix4(Jl);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){const h=Math.max(0,r.start),m=Math.min(f.count,r.start+r.count);for(let x=h,p=m-1;x<p;x+=c){const g=f.getX(x),v=f.getX(x+1),A=da(this,e,bs,l,g,v,x);A&&t.push(A)}if(this.isLineLoop){const x=f.getX(m-1),p=f.getX(h),g=da(this,e,bs,l,x,p,m-1);g&&t.push(g)}}else{const h=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let x=h,p=m-1;x<p;x+=c){const g=da(this,e,bs,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){const x=da(this,e,bs,l,m-1,h,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function da(i,e,t,n,s,a,r){const o=i.geometry.attributes.position;if(Da.fromBufferAttribute(o,s),Ia.fromBufferAttribute(o,a),t.distanceSqToSegment(Da,Ia,Fr,Ql)>n)return;Fr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Fr);if(!(c<e.near||c>e.far))return{distance:c,point:Ql.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class hf extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const jl=new ft,Io=new Qo,ua=new ks,ha=new B;class Mu extends Qt{constructor(e=new tn,t=new hf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=a,e.ray.intersectsSphere(ua)===!1)return;jl.copy(s).invert(),Io.copy(e.ray).applyMatrix4(jl);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),h=Math.min(c.count,r.start+r.count);for(let m=d,x=h;m<x;m++){const p=c.getX(m);ha.fromBufferAttribute(u,p),ec(ha,p,l,s,e,t,this)}}else{const d=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let m=d,x=h;m<x;m++)ha.fromBufferAttribute(u,m),ec(ha,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ec(i,e,t,n,s,a,r){const o=Io.distanceSqToPoint(i);if(o<t){const l=new B;Io.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class pf extends Xt{constructor(e=[],t=Si,n,s,a,r,o,l,c,f){super(e,t,n,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Su extends Xt{constructor(e,t,n,s,a,r,o,l,c){super(e,t,n,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class os extends Xt{constructor(e,t,n=Vn,s,a,r,o=vt,l=vt,c,f=ai,u=1){if(f!==ai&&f!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,a,r,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class mf extends os{constructor(e,t=Vn,n=Si,s,a,r=vt,o=vt,l,c=ai){const f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,n,s,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class gf extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class hs extends tn{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],f=[],u=[];let d=0,h=0;m("z","y","x",-1,-1,n,t,e,r,a,0),m("z","y","x",1,-1,n,t,-e,r,a,1),m("x","z","y",1,1,e,n,t,s,r,2),m("x","z","y",1,-1,e,n,-t,s,r,3),m("x","y","z",1,-1,e,t,n,s,a,4),m("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(u,2));function m(x,p,g,v,A,b,C,T,_,y,F){const R=b/_,E=C/y,P=b/2,D=C/2,O=T/2,G=_+1,K=y+1;let z=0,j=0;const X=new B;for(let ee=0;ee<K;ee++){const ge=ee*E-D;for(let be=0;be<G;be++){const Ye=be*R-P;X[x]=Ye*v,X[p]=ge*A,X[g]=O,c.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[g]=T>0?1:-1,f.push(X.x,X.y,X.z),u.push(be/_),u.push(1-ee/y),z+=1}}for(let ee=0;ee<y;ee++)for(let ge=0;ge<_;ge++){const be=d+ge+G*ee,Ye=d+ge+G*(ee+1),J=d+(ge+1)+G*(ee+1),xe=d+(ge+1)+G*ee;l.push(be,Ye,xe),l.push(Ye,J,xe),j+=6}o.addGroup(h,j,F),h+=j,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ls extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,u=e/o,d=t/l,h=[],m=[],x=[],p=[];for(let g=0;g<f;g++){const v=g*d-r;for(let A=0;A<c;A++){const b=A*u-a;m.push(b,-v,0),x.push(0,0,1),p.push(A/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){const A=v+c*g,b=v+c*(g+1),C=v+1+c*(g+1),T=v+1+c*g;h.push(A,b,T),h.push(b,C,T)}this.setIndex(h),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ja extends tn{constructor(e=.5,t=1,n=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],f=[];let u=e;const d=(t-e)/s,h=new B,m=new $e;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){const g=a+p/n*r;h.x=u*Math.cos(g),h.y=u*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),m.x=(h.x/t+1)/2,m.y=(h.y/t+1)/2,f.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){const p=x*(n+1);for(let g=0;g<n;g++){const v=g+p,A=v,b=v+n+1,C=v+n+2,T=v+1;o.push(A,b,T),o.push(b,C,T)}}this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class el extends tn{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const f=[],u=new B,d=new B,h=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){const v=[],A=g/n,b=r+A*o,C=e*Math.cos(b),T=Math.sqrt(e*e-C*C);let _=0;g===0&&r===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let y=0;y<=t;y++){const F=y/t,R=s+F*a;u.x=-T*Math.cos(R),u.y=C,u.z=T*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(F+_,1-A),v.push(c++)}f.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){const A=f[g][v+1],b=f[g][v],C=f[g+1][v],T=f[g+1][v+1];(g!==0||r>0)&&h.push(A,b,T),(g!==n-1||l<Math.PI)&&h.push(b,C,T)}this.setIndex(h),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new el(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function cs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(tc(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(tc(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function $t(i){const e={};for(let t=0;t<i.length;t++){const n=cs(i[t]);for(const s in n)e[s]=n[s]}return e}function tc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _f(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const yu={clone:cs,merge:$t};var Eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eu,this.fragmentShader=Tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=bu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class wu extends Gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Au extends Oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Go,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ru extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cu extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Qa extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class xf extends Qa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Or=new ft,nc=new B,ic=new B;class vf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;nc.setFromMatrixPosition(e.matrixWorld),t.position.copy(nc),ic.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ic),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Or.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Or,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Is||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Or)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const pa=new B,ma=new us,On=new B;class Mf extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pa,ma,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,On.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pa,ma,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,On.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const di=new B,sc=new $e,ac=new $e;class ln extends Mf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,sc,ac),t.subVectors(ac,sc)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ur*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Lu extends vf{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}}class Na extends Qa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Sf extends Mf{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Pu extends vf{constructor(){super(new Sf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class No extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Pu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Du extends Qa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Yi=-90,Ki=1;class tl extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(Yi,Ki,e,t);s.layers=this.layers,this.add(s);const a=new ln(Yi,Ki,e,t);a.layers=this.layers,this.add(a);const r=new ln(Yi,Ki,e,t);r.layers=this.layers,this.add(r);const o=new ln(Yi,Ki,e,t);o.layers=this.layers,this.add(o);const l=new ln(Yi,Ki,e,t);l.layers=this.layers,this.add(l);const c=new ln(Yi,Ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,d,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Iu extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function rc(i,e,t,n){const s=Nu(n);switch(t){case Qc:return i*e;case ef:return i*e/s.components*s.byteLength;case qo:return i*e/s.components*s.byteLength;case Ui:return i*e*2/s.components*s.byteLength;case $o:return i*e*2/s.components*s.byteLength;case jc:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case Yo:return i*e*4/s.components*s.byteLength;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ya:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:case no:return Math.max(i,16)*Math.max(e,8)/4;case jr:case to:return Math.max(i,8)*Math.max(e,8)/2;case io:case so:case ro:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ao:case Aa:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ho:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Eo:case To:case wo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ao:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ra:case Co:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nu(i){switch(i){case fn:case Yc:return{byteLength:1,components:1};case Ds:case Kc:case Wn:return{byteLength:2,components:1};case Wo:case Xo:return{byteLength:2,components:4};case Vn:case Vo:case Pn:return{byteLength:4,components:1};case Zc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ho}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ho);function bf(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Uu(i){const e=new WeakMap;function t(l,c){const f=l.array,u=l.usage,d=f.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,f,u),l.onUploadCallback();let m;if(f instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=i.HALF_FLOAT;else if(f instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=i.SHORT;else if(f instanceof Uint32Array)m=i.UNSIGNED_INT;else if(f instanceof Int32Array)m=i.INT;else if(f instanceof Int8Array)m=i.BYTE;else if(f instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:h,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){const u=c.array,d=c.updateRanges;if(i.bindBuffer(f,l),d.length===0)i.bufferSubData(f,0,u);else{d.sort(s);let h=0;for(let m=1;m<d.length;m++){const x=d[h],p=d[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++h,d[h]=p)}d.length=h+1;for(let m=0,x=d.length;m<x;m++){const p=d[m];i.bufferSubData(f,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:a,remove:r,update:o}}var Fu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ou=`#ifdef USE_ALPHAHASH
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
#endif`,Bu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gu=`#ifdef USE_AOMAP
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
#endif`,Vu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wu=`#ifdef USE_BATCHING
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
#endif`,Xu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$u=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ku=`#ifdef USE_IRIDESCENCE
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
#endif`,Zu=`#ifdef USE_BUMPMAP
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
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,th=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ih=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ah=`#define PI 3.141592653589793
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
} // validated`,rh=`vec3 transformedNormal = objectNormal;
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
#endif`,oh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ch=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dh="gl_FragColor = linearToOutputTexel( gl_FragColor );",uh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hh=`#ifdef USE_ENVMAP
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
#endif`,ph=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mh=`#ifdef USE_ENVMAP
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
#endif`,gh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_h=`#ifdef USE_ENVMAP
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
#endif`,xh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bh=`#ifdef USE_GRADIENTMAP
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
}`,yh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Th=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ah=`#ifdef USE_ANISOTROPY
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
#endif`,Rh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ch=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ph=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dh=`PhysicalMaterial material;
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
#endif`,Ih=`uniform sampler2D dfgLUT;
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
}`,Nh=`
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
#endif`,Uh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Oh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xh=`#if defined( USE_POINTS_UV )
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
#endif`,qh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$h=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kh=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jh=`#ifdef USE_MORPHTARGETS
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
#endif`,Qh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sp=`#ifdef USE_NORMALMAP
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
#endif`,ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mp=`float getShadowMask() {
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
}`,Sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fp=`uniform sampler2D t2D;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform float backgroundBlurriness;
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`#include <common>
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
}`,Gp=`#if DEPTH_PACKING == 3200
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
}`,Vp=`#define DISTANCE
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Jp=`#define LAMBERT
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
}`,Qp=`#define LAMBERT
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
}`,jp=`#define MATCAP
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
}`,e0=`#define MATCAP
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
}`,t0=`#define NORMAL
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
}`,n0=`#define NORMAL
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
}`,i0=`#define PHONG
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
}`,s0=`#define PHONG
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
}`,a0=`#define STANDARD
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
}`,r0=`#define STANDARD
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
}`,o0=`#define TOON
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
}`,l0=`#define TOON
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
}`,c0=`uniform float size;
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
}`,f0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,u0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,p0=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Fu,alphahash_pars_fragment:Ou,alphamap_fragment:Bu,alphamap_pars_fragment:zu,alphatest_fragment:ku,alphatest_pars_fragment:Hu,aomap_fragment:Gu,aomap_pars_fragment:Vu,batching_pars_vertex:Wu,batching_vertex:Xu,begin_vertex:qu,beginnormal_vertex:$u,bsdfs:Yu,iridescence_fragment:Ku,bumpmap_pars_fragment:Zu,clipping_planes_fragment:Ju,clipping_planes_pars_fragment:Qu,clipping_planes_pars_vertex:ju,clipping_planes_vertex:eh,color_fragment:th,color_pars_fragment:nh,color_pars_vertex:ih,color_vertex:sh,common:ah,defaultnormal_vertex:rh,displacementmap_pars_vertex:oh,displacementmap_vertex:lh,emissivemap_fragment:ch,emissivemap_pars_fragment:fh,colorspace_fragment:dh,colorspace_pars_fragment:uh,envmap_fragment:hh,envmap_common_pars_fragment:ph,envmap_pars_fragment:mh,envmap_pars_vertex:gh,envmap_physical_pars_fragment:Ah,envmap_vertex:_h,fog_vertex:xh,fog_pars_vertex:vh,fog_fragment:Mh,fog_pars_fragment:Sh,gradientmap_pars_fragment:bh,lightmap_pars_fragment:yh,lights_lambert_fragment:Eh,lights_lambert_pars_fragment:Th,lights_pars_begin:wh,lights_toon_fragment:Rh,lights_toon_pars_fragment:Ch,lights_phong_fragment:Lh,lights_phong_pars_fragment:Ph,lights_physical_fragment:Dh,lights_physical_pars_fragment:Ih,lights_fragment_begin:Nh,lights_fragment_maps:Uh,lights_fragment_end:Fh,lightprobes_pars_fragment:Oh,logdepthbuf_fragment:Bh,logdepthbuf_pars_fragment:zh,logdepthbuf_pars_vertex:kh,logdepthbuf_vertex:Hh,map_fragment:Gh,map_pars_fragment:Vh,map_particle_fragment:Wh,map_particle_pars_fragment:Xh,metalnessmap_fragment:qh,metalnessmap_pars_fragment:$h,morphinstance_vertex:Yh,morphcolor_vertex:Kh,morphnormal_vertex:Zh,morphtarget_pars_vertex:Jh,morphtarget_vertex:Qh,normal_fragment_begin:jh,normal_fragment_maps:ep,normal_pars_fragment:tp,normal_pars_vertex:np,normal_vertex:ip,normalmap_pars_fragment:sp,clearcoat_normal_fragment_begin:ap,clearcoat_normal_fragment_maps:rp,clearcoat_pars_fragment:op,iridescence_pars_fragment:lp,opaque_fragment:cp,packing:fp,premultiplied_alpha_fragment:dp,project_vertex:up,dithering_fragment:hp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:xp,shadowmap_vertex:vp,shadowmask_pars_fragment:Mp,skinbase_vertex:Sp,skinning_pars_vertex:bp,skinning_vertex:yp,skinnormal_vertex:Ep,specularmap_fragment:Tp,specularmap_pars_fragment:wp,tonemapping_fragment:Ap,tonemapping_pars_fragment:Rp,transmission_fragment:Cp,transmission_pars_fragment:Lp,uv_pars_fragment:Pp,uv_pars_vertex:Dp,uv_vertex:Ip,worldpos_vertex:Np,background_vert:Up,background_frag:Fp,backgroundCube_vert:Op,backgroundCube_frag:Bp,cube_vert:zp,cube_frag:kp,depth_vert:Hp,depth_frag:Gp,distance_vert:Vp,distance_frag:Wp,equirect_vert:Xp,equirect_frag:qp,linedashed_vert:$p,linedashed_frag:Yp,meshbasic_vert:Kp,meshbasic_frag:Zp,meshlambert_vert:Jp,meshlambert_frag:Qp,meshmatcap_vert:jp,meshmatcap_frag:e0,meshnormal_vert:t0,meshnormal_frag:n0,meshphong_vert:i0,meshphong_frag:s0,meshphysical_vert:a0,meshphysical_frag:r0,meshtoon_vert:o0,meshtoon_frag:l0,points_vert:c0,points_frag:f0,shadow_vert:d0,shadow_frag:u0,sprite_vert:h0,sprite_frag:p0};class nl extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),a=new Gn({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:ji});a.uniforms.tEquirect.value=t;const r=new Jt(s,a),o=t.minFilter;return t.minFilter===ss&&(t.minFilter=en),new tl(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}}class yf{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new tl(1,10,null),this._boxMesh=new Jt(new hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Si||e.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=lc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=oc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ua(i,e,t){return new nl(i,{minFilter:ss,generateMipmaps:e,type:Wn,colorSpace:Ca,depthBuffer:t})}function ps(i,e,t){return new Gn({name:i,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:Zt,blending:ji,depthTest:!1,depthWrite:!1})}function oc(i){return ps(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lc(i){return ps(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const m0=256,cc=256,g0=512;class _0{constructor(e){this._cubeMapGenerator=new yf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Do(6/a),16),m0),o=Math.min(2*r,cc),l=2/o,c=2/r,f=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Ua(r,!1,!1),n.texture.minFilter=en);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=x0());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Si||e.mapping===Ni?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Do(s),cc),g0);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ua(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function x0(){return ps("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const _e={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},zn={basic:{uniforms:$t([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:$t([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:$t([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:$t([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:$t([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ce(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:$t([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:$t([_e.points,_e.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:$t([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:$t([_e.common,_e.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:$t([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:$t([_e.sprite,_e.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:$t([_e.common,_e.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:$t([_e.lights,_e.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};zn.physical={uniforms:$t([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const ga={r:0,b:0,g:0},v0=new ft,Ef=new ze;Ef.set(-1,0,0,0,1,0,0,0,1);function M0(i,e,t,n,s,a){const r=new Ce(0);let o=s===!0?0:1,l,c,f=null,u=0,d=null,h=new WeakMap,m=null;function x(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){const _=T.mapping;(_===Si||_===Ni||_===va||_===Ma)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(C):T=e.get(T)}return T}function p(C){const T=C.background;let _=h.get(C);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},h.set(C,_));const y=C.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==y){const F=T.image;if(!(F&&(T.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;m===null&&(m=new _0(i)),_.renderTarget=m.fromTexture(T,y,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=y}return _.renderTarget.texture}function g(C){let T=!1;const _=x(C);_===null?A(r,o):_&&_.isColor&&(A(_,1),T=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(C,T){const _=x(T);_&&_.isCubeTexture?(c===void 0&&(c=new Jt(new hs(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:cs(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,F,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(v0.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ef),c.material.toneMapped=Qe.getTransfer(_.colorSpace)!==at,(f!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Jt(new ls(2,2),new Gn({name:"BackgroundMaterial",uniforms:cs(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(_.colorSpace)!==at,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function A(C,T){C.getRGB(ga,_f(i)),t.buffers.color.setClear(ga.r,ga.g,ga.b,T,a)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return r},setClearColor:function(C,T=1){r.set(C),o=T,A(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,A(r,o)},render:g,addToRenderList:v,dispose:b}}function S0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,r=!1;function o(E,P,D,O,G){let K=!1;const z=u(E,O,D,P);a!==z&&(a=z,c(a.object)),K=h(E,O,D,G),K&&m(E,O,D,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,b(E,P,D,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function f(E){return i.deleteVertexArray(E)}function u(E,P,D,O){const G=O.wireframe===!0;let K=n[P.id];K===void 0&&(K={},n[P.id]=K);const z=E.isInstancedMesh===!0?E.id:0;let j=K[z];j===void 0&&(j={},K[z]=j);let X=j[D.id];X===void 0&&(X={},j[D.id]=X);let ee=X[G];return ee===void 0&&(ee=d(l()),X[G]=ee),ee}function d(E){const P=[],D=[],O=[];for(let G=0;G<t;G++)P[G]=0,D[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:O,object:E,attributes:{},index:null}}function h(E,P,D,O){const G=a.attributes,K=P.attributes;let z=0;const j=D.getAttributes();for(const X in j)if(j[X].location>=0){const ge=G[X];let be=K[X];if(be===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(be=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(be=E.instanceColor)),ge===void 0||ge.attribute!==be||be&&ge.data!==be.data)return!0;z++}return a.attributesNum!==z||a.index!==O}function m(E,P,D,O){const G={},K=P.attributes;let z=0;const j=D.getAttributes();for(const X in j)if(j[X].location>=0){let ge=K[X];ge===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(ge=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(ge=E.instanceColor));const be={};be.attribute=ge,ge&&ge.data&&(be.data=ge.data),G[X]=be,z++}a.attributes=G,a.attributesNum=z,a.index=O}function x(){const E=a.newAttributes;for(let P=0,D=E.length;P<D;P++)E[P]=0}function p(E){g(E,0)}function g(E,P){const D=a.newAttributes,O=a.enabledAttributes,G=a.attributeDivisors;D[E]=1,O[E]===0&&(i.enableVertexAttribArray(E),O[E]=1),G[E]!==P&&(i.vertexAttribDivisor(E,P),G[E]=P)}function v(){const E=a.newAttributes,P=a.enabledAttributes;for(let D=0,O=P.length;D<O;D++)P[D]!==E[D]&&(i.disableVertexAttribArray(D),P[D]=0)}function A(E,P,D,O,G,K,z){z===!0?i.vertexAttribIPointer(E,P,D,G,K):i.vertexAttribPointer(E,P,D,O,G,K)}function b(E,P,D,O){x();const G=O.attributes,K=D.getAttributes(),z=P.defaultAttributeValues;for(const j in K){const X=K[j];if(X.location>=0){let ee=G[j];if(ee===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(ee=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(ee=E.instanceColor)),ee!==void 0){const ge=ee.normalized,be=ee.itemSize,Ye=e.get(ee);if(Ye===void 0)continue;const J=Ye.buffer,xe=Ye.type,Ee=Ye.bytesPerElement,Pe=xe===i.INT||xe===i.UNSIGNED_INT||ee.gpuType===Vo;if(ee.isInterleavedBufferAttribute){const ve=ee.data,ke=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,bt=ee.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let De=0;De<X.locationSize;De++)g(X.location+De,ve.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let De=0;De<X.locationSize;De++)p(X.location+De);i.bindBuffer(i.ARRAY_BUFFER,J);for(let De=0;De<X.locationSize;De++)A(X.location+De,be/X.locationSize,xe,ge,ke*Ee,(bt+be/X.locationSize*De)*Ee,Pe)}else{if(ee.isInstancedBufferAttribute){for(let ve=0;ve<X.locationSize;ve++)g(X.location+ve,ee.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ve=0;ve<X.locationSize;ve++)p(X.location+ve);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ve=0;ve<X.locationSize;ve++)A(X.location+ve,be/X.locationSize,xe,ge,be*Ee,be/X.locationSize*ve*Ee,Pe)}}else if(z!==void 0){const ge=z[j];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(X.location,ge);break;case 3:i.vertexAttrib3fv(X.location,ge);break;case 4:i.vertexAttrib4fv(X.location,ge);break;default:i.vertexAttrib1fv(X.location,ge)}}}}v()}function C(){F();for(const E in n){const P=n[E];for(const D in P){const O=P[D];for(const G in O){const K=O[G];for(const z in K)f(K[z].object),delete K[z];delete O[G]}}delete n[E]}}function T(E){if(n[E.id]===void 0)return;const P=n[E.id];for(const D in P){const O=P[D];for(const G in O){const K=O[G];for(const z in K)f(K[z].object),delete K[z];delete O[G]}}delete n[E.id]}function _(E){for(const P in n){const D=n[P];for(const O in D){const G=D[O];if(G[E.id]===void 0)continue;const K=G[E.id];for(const z in K)f(K[z].object),delete K[z];delete G[E.id]}}}function y(E){for(const P in n){const D=n[P],O=E.isInstancedMesh===!0?E.id:0,G=D[O];if(G!==void 0){for(const K in G){const z=G[K];for(const j in z)f(z[j].object),delete z[j];delete G[K]}delete D[O],Object.keys(D).length===0&&delete n[P]}}}function F(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function b0(i,e,t){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),t.update(c,n,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let h=0;h<f;h++)d+=c[h];t.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function y0(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==kn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const y=_===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==fn&&_!==Pn&&!y&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const f=l(c);f!==c&&(Oe("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:b,maxSamples:C,samples:T}}function E0(i){const e=this;let t=null,n=0,s=!1,a=!1;const r=new hi,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const h=u.length!==0||d||n!==0||s;return s=d,n=u.length,h},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,h){const m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||a&&!p)a?f(null):c();else{const v=a?0:n,A=v*4;let b=g.clippingState||null;l.value=b,b=f(m,d,A,h);for(let C=0;C!==A;++C)b[C]=t[C];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,d,h,m){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,m!==!0||p===null){const g=h+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let A=0,b=h;A!==x;++A,b+=4)r.copy(u[A]).applyMatrix4(v,o),r.normal.toArray(p,b),p[b+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}const fc=256,T0=3,w0=20,Tf=256,wf=16,A0=3,R0=new B,C0=new Ce;class Fa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){const{size:r=256,position:o=R0}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(C0));const p=new tl(n,s,f);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=m,e.background=x,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fc,Do(e))}_fromTexture(e,t){e.mapping===Si||e.mapping===Ni?this._setSize(e.image.length===0?fc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ua(e,!1,!1),n=Math.log2(e)-T0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ua(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=L0(),this._integrationMaterial=P0());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/wf);for(let r=0;r<=n;r++){const o=Fa.lodToRoughness(r,n);if(r>n-A0)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Tf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=D0());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,n)}}function L0(){return ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tf}u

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
	`)}function P0(){return ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wf}},`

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
	`)}function D0(){return ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w0}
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
	`)}function I0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?r(d):a(d)}function a(d){if(d&&d.isTexture){const h=d.mapping;if(h===va||h===Ma)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const x=new nl(m.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,m=h===va||h===Ma,x=h===Si||h===Ni;if(m||x){let p=t.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Fa(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const v=d.image;return m&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Fa(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function o(d,h){return h===va?d.mapping=Si:h===Ma&&(d.mapping=Ni),d}function l(d){let h=0;const m=6;for(let x=0;x<m;x++)d[x]!==void 0&&h++;return h===m}function c(d){const h=d.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function f(d){const h=d.target;h.removeEventListener("dispose",f);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function N0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function U0(i,e,t,n){const s={},a=new WeakMap,r=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],r.unregister(m);const x=a.get(m);x&&(e.remove(x),a.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function f(m){const x=m.attributes;for(const p in x)e.update(x[p],i.ARRAY_BUFFER)}function u(m){const x=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const v=x!==null?x.count:p.count-1,A=p.count>=65535?df:ff,b=new A(Math.ceil(v/3)*6,1),C=b.array;if(x!==null){const _=x.array;g=x.version;for(let y=0,F=0;y<v;y+=3){const R=_[y+0],E=_[y+1],P=_[y+2];C[F++]=R,C[F++]=E,C[F++]=E,C[F++]=P,C[F++]=P,C[F++]=R}}else{g=p.version;for(let _=0,y=0;_<v;_+=3){const F=_+0,R=_+1,E=_+2;C[y++]=F,C[y++]=R,C[y++]=R,C[y++]=E,C[y++]=E,C[y++]=F}}b.version=g;const T=a.get(m);T&&e.remove(T),a.set(m,b)}function d(m){const x=a.get(m);if(x){const p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return a.get(m)}function h(){for(const m in s){const x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:d,dispose:h}}function F0(i,e,t){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){i.drawElements(n,d,a,u*r),t.update(d,n,1)}function c(u,d,h){h!==0&&(i.drawElementsInstanced(n,d,a,u*r,h),t.update(d,n,h))}function f(u,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,h);let x=0;for(let p=0;p<h;p++)x+=d[p];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function O0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:nt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function B0(i,e,t){const n=new WeakMap,s=new ct;function a(r,o,l){const c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let R=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var h=R;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let b=0;m===!0&&(b=1),x===!0&&(b=2),p===!0&&(b=3);let C=o.attributes.position.count*b,T=1;C>e.maxTextureSize&&(T=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const _=new Float32Array(C*T*4*u),y=new rf(_,C,T,u);y.type=Pn,y.needsUpdate=!0;const F=b*4;for(let E=0;E<u;E++){const P=g[E],D=v[E],O=A[E],G=C*T*4*E;for(let K=0;K<P.count;K++){const z=K*F;m===!0&&(s.fromBufferAttribute(P,K),_[G+z+0]=s.x,_[G+z+1]=s.y,_[G+z+2]=s.z,_[G+z+3]=0),x===!0&&(s.fromBufferAttribute(D,K),_[G+z+4]=s.x,_[G+z+5]=s.y,_[G+z+6]=s.z,_[G+z+7]=0),p===!0&&(s.fromBufferAttribute(O,K),_[G+z+8]=s.x,_[G+z+9]=s.y,_[G+z+10]=s.z,_[G+z+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new $e(C,T)},n.set(o,d),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];const x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function z0(i,e,t,n,s){let a=new WeakMap;function r(c){const f=s.render.frame,u=c.geometry,d=e.get(c,u);if(a.get(d)!==f&&(e.update(d),a.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){const h=c.skeleton;a.get(h)!==f&&(h.update(),a.set(h,f))}return d}function o(){a=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:o}}const k0={[Hc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Za]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};function H0(i,e,t,n,s,a){const r=new Hn(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const f=new tn;f.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ut([0,2,0,0,2,0],2));const u=new wu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Jt(f,u),h=new Sf(-1,1,1,-1,0,1);let m=null,x=null,p=!1,g,v=null,A=[],b=!1,C=performance.now();this.setSize=function(T,_){r.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let y=0;y<A.length;y++){const F=A[y];F.setSize&&F.setSize(T,_)}},this.setEffects=function(T){A=T,b=A.length>0&&A[0].isRenderPass===!0;const _=r.width,y=r.height;A.length>0&&o===null&&(o=new Hn(_,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(_,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));const F=s===!0&&A.some(R=>R.needsDepthTexture===!0);F!==(r.depthTexture!==null)&&(F===!0&&c===null&&(c=new os(_,y),a===!0&&(c.format=Qn,c.type=as)),r.dispose(),r.depthTexture=F?c:null,r.resolveDepthBuffer=F,r.storeMultisampledDepthBuffer=F);for(let R=0;R<A.length;R++){const E=A[R];E.setSize&&E.setSize(_,y),F&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(T,_){if(p||T.toneMapping===ni&&A.length===0)return!1;if(v=_,_!==null){const y=_.width,F=_.height;(r.width!==y||r.height!==F)&&this.setSize(y,F)}return b===!1&&T.setRenderTarget(r),g=T.toneMapping,T.toneMapping=ni,!0},this.hasRenderPass=function(){return b},this.end=function(T){T.toneMapping=g,p=!0;const _=performance.now(),y=(_-C)/1e3;C=_;let F=r,R=o;for(let E=0;E<A.length;E++){const P=A[E];P.enabled!==!1&&(P.render(T,R,F,y),P.needsSwap!==!1&&(F=R,R=R===o?l:o))}if(m!==T.outputColorSpace||x!==T.toneMapping){m=T.outputColorSpace,x=T.toneMapping,u.defines={},Qe.getTransfer(m)===at&&(u.defines.SRGB_TRANSFER="");const E=k0[x];E&&(u.defines[E]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,T.setRenderTarget(v),T.render(d,h),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}const Af=new Xt,Rf=new os(1,1),Cf=new mf(1),Lf=new rf,Pf=new tu,Df=new pf,dc=[],uc=[],hc=new Float32Array(16),pc=new Float32Array(9),mc=new Float32Array(4);function ms(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=dc[s];if(a===void 0&&(a=new Float32Array(s),dc[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ja(i,e){let t=uc[e];t===void 0&&(t=new Int32Array(e),uc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function G0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function V0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function W0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function X0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function q0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;mc.set(n),i.uniformMatrix2fv(this.addr,!1,mc),Lt(t,n)}}function $0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;pc.set(n),i.uniformMatrix3fv(this.addr,!1,pc),Lt(t,n)}}function Y0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Ct(t,n))return;hc.set(n),i.uniformMatrix4fv(this.addr,!1,hc),Lt(t,n)}}function K0(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Z0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function J0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function Q0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function j0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function em(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function tm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function nm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function er(i){return i.version===0&&(i.compareFunction=sf,i.needsUpdate=!0),i}function im(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=er(Rf):a=Af,t.setTexture2D(e||a,s)}function sm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Pf,s)}function am(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=er(Cf):a=Df,t.setTextureCube(e||a,s)}function rm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lf,s)}function om(i){switch(i){case 5126:return G0;case 35664:return V0;case 35665:return W0;case 35666:return X0;case 35674:return q0;case 35675:return $0;case 35676:return Y0;case 5124:case 35670:return K0;case 35667:case 35671:return Z0;case 35668:case 35672:return J0;case 35669:case 35673:return Q0;case 5125:return j0;case 36294:return em;case 36295:return tm;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return am;case 36289:case 36303:case 36311:case 36292:return rm}}function lm(i,e){i.uniform1fv(this.addr,e)}function cm(i,e){const t=ms(e,this.size,2);i.uniform2fv(this.addr,t)}function fm(i,e){const t=ms(e,this.size,3);i.uniform3fv(this.addr,t)}function dm(i,e){const t=ms(e,this.size,4);i.uniform4fv(this.addr,t)}function um(i,e){const t=ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hm(i,e){const t=ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pm(i,e){const t=ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mm(i,e){i.uniform1iv(this.addr,e)}function gm(i,e){i.uniform2iv(this.addr,e)}function _m(i,e){i.uniform3iv(this.addr,e)}function xm(i,e){i.uniform4iv(this.addr,e)}function vm(i,e){i.uniform1uiv(this.addr,e)}function Mm(i,e){i.uniform2uiv(this.addr,e)}function Sm(i,e){i.uniform3uiv(this.addr,e)}function bm(i,e){i.uniform4uiv(this.addr,e)}function ym(i,e,t){const n=this.cache,s=e.length,a=ja(t,s);Ct(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=er(Rf):r=Af;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function Em(i,e,t){const n=this.cache,s=e.length,a=ja(t,s);Ct(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Pf,a[r])}function Tm(i,e,t){const n=this.cache,s=e.length,a=ja(t,s);Ct(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=er(Cf):r=Df;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function wm(i,e,t){const n=this.cache,s=e.length,a=ja(t,s);Ct(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Lf,a[r])}function Am(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return fm;case 35666:return dm;case 35674:return um;case 35675:return hm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return _m;case 35669:case 35673:return xm;case 5125:return vm;case 36294:return Mm;case 36295:return Sm;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return wm}}class Rm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=om(t.type)}}class Cm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Am(t.type)}}class Lm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],n)}}}const Br=/(\w+)(\])?(\[|\.)?/g;function gc(i,e){i.seq.push(e),i.map[e.id]=e}function Pm(i,e,t){const n=i.name,s=n.length;for(Br.lastIndex=0;;){const a=Br.exec(n),r=Br.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){gc(t,c===void 0?new Rm(o,i,e):new Cm(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Lm(o),gc(t,u)),t=u}}}class Ta{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Pm(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function _c(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Dm=37297;let Im=0;function Nm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}const xc=new ze;function Um(i){Qe._getMatrix(xc,Qe.workingColorSpace,i);const e=`mat3( ${xc.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case La:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Nm(i.getShaderSource(e),o)}else return a}function Fm(i,e){const t=Um(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Om={[Hc]:"Linear",[Gc]:"Reinhard",[Vc]:"Cineon",[Za]:"ACESFilmic",[Xc]:"AgX",[qc]:"Neutral",[Wc]:"Custom"};function Bm(i,e){const t=Om[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _a=new B;function zm(){Qe.getLuminanceCoefficients(_a);const i=_a.x.toFixed(4),e=_a.y.toFixed(4),t=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function Hm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function ws(i){return i!==""}function Mc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uo(i){return i.replace(Vm,Wm)}function Wm(i,e){const t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uo(t)}const Xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bc(i){return i.replace(Xm,qm)}function qm(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function yc(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const $m={[xa]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function Ym(i){return $m[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Km={[Ni]:"ENVMAP_MODE_REFRACTION"};function Zm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Km[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Jm={[Go]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Pd]:"ENVMAP_BLENDING_ADD"};function Qm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jm[i.combine]||"ENVMAP_BLENDING_NONE"}function jm(i,e,t,n){const s=i.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=Ym(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Zm(t),u=Qm(t),d=km(t),h=Hm(a),m=s.createProgram();let x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ws).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ws).join(`
`),p.length>0&&(p+=`
`)):(x=[yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),p=[yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?We.tonemapping_pars_fragment:"",t.toneMapping!==ni?Bm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,Fm("linearToOutputTexel",t.outputColorSpace),zm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ws).join(`
`)),r=Uo(r),r=Mc(r,t),r=Sc(r,t),o=Uo(o),o=Mc(o,t),o=Sc(o,t),r=bc(r),o=bc(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=g+x+r,A=g+p+o,b=_c(s,s.VERTEX_SHADER,v),C=_c(s,s.FRAGMENT_SHADER,A);s.attachShader(m,b),s.attachShader(m,C),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(R){if(i.debug.checkShaderErrors){const E=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(C)||"",O=E.trim(),G=P.trim(),K=D.trim();let z=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,C);else{const X=vc(s,b,"vertex"),ee=vc(s,C,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+X+`
`+ee)}else O!==""?Oe("WebGLProgram: Program Info Log:",O):(G===""||K==="")&&(j=!1);j&&(R.diagnostics={runnable:z,programLog:O,vertexShader:{log:G,prefix:x},fragmentShader:{log:K,prefix:p}})}s.deleteShader(b),s.deleteShader(C),_=new Ta(s,m),y=Gm(s,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,Dm)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Im++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=C,this}let eg=0;class tg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ng(e),t.set(e,n)),n}}class ng{constructor(e){this.id=eg++,this.code=e,this.usedTimes=0}}function ig(i){return i===Ui||i===Aa||i===Ra}function sg(i,e,t,n,s,a){const r=new of,o=new tg,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,y,F,R,E,P){const D=R.fog,O=E.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||G,K),j=d[_.type];let X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&Oe("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));const ee=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ge=ee!==void 0?ee.length:0;let be=0;O.morphAttributes.position!==void 0&&(be=1),O.morphAttributes.normal!==void 0&&(be=2),O.morphAttributes.color!==void 0&&(be=3);let Ye,J,xe,Ee;if(j){const me=zn[j];Ye=me.vertexShader,J=me.fragmentShader}else{Ye=_.vertexShader,J=_.fragmentShader;const me=o.getVertexShaderStage(_),Ve=o.getFragmentShaderStage(_);o.update(_,me,Ve),xe=me.id,Ee=Ve.id}const Pe=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),ke=E.isInstancedMesh===!0,bt=E.isBatchedMesh===!0,De=!!_.map,st=!!_.matcap,dt=!!z,Ze=dt&&z.isPMREMTexture===!0,It=!!_.aoMap,_t=!!_.lightMap,un=!!_.bumpMap&&_.wireframe===!1,ut=!!_.normalMap,Sn=!!_.displacementMap,Nt=!!_.emissiveMap,sn=!!_.metalnessMap,hn=!!_.roughnessMap,pn=_.anisotropy>0,U=_.clearcoat>0,mn=_.diffuseRoughness>0,ht=_.dispersion>0,pt=_.retroreflectivity>0,le=_.iridescence>0,wt=_.sheen>0,Ie=_.transmission>0,Be=pn&&!!_.anisotropyMap,w=U&&!!_.clearcoatMap,M=U&&!!_.clearcoatNormalMap,k=U&&!!_.clearcoatRoughnessMap,te=mn&&!!_.diffuseRoughnessMap,Q=le&&!!_.iridescenceMap,re=le&&!!_.iridescenceThicknessMap,ce=wt&&!!_.sheenColorMap,Y=wt&&!!_.sheenRoughnessMap,Z=!!_.specularMap,oe=!!_.specularColorMap,ye=!!_.specularIntensityMap,L=Ie&&!!_.transmissionMap,$=Ie&&!!_.thicknessMap,ne=!!_.gradientMap,ae=!!_.alphaMap,ue=_.alphaTest>0,pe=!!_.alphaHash,Ne=!!_.extensions;let ie=ni;_.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ie=i.toneMapping);const Ge=Ze?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Re={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Ye,fragmentShader:J,defines:_.defines,customVertexShaderID:xe,customFragmentShaderID:Ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:bt,batchingColor:bt&&E._colorsTexture!==null,instancing:ke,instancingColor:ke&&E.instanceColor!==null,instancingMorph:ke&&E.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:De,matcap:st,envMap:dt,envMapMode:dt&&z.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Ge.length-1:null,envMapSize:Ze?Ge[0].width:null,aoMap:It,lightMap:_t,bumpMap:un,normalMap:ut,displacementMap:Sn,emissiveMap:Nt,normalMapObjectSpace:ut&&_.normalMapType===Nd,normalMapTangentSpace:ut&&_.normalMapType===Lo,packedNormalMap:ut&&_.normalMapType===Lo&&ig(_.normalMap.format),metalnessMap:sn,roughnessMap:hn,anisotropy:pn,anisotropyMap:Be,clearcoat:U,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:mn,diffuseRoughnessMap:te,dispersion:ht,retroreflection:pt,iridescence:le,iridescenceMap:Q,iridescenceThicknessMap:re,sheen:wt,sheenColorMap:ce,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:oe,specularIntensityMap:ye,transmission:Ie,transmissionMap:L,thicknessMap:$,gradientMap:ne,opaque:_.transparent===!1&&_.blending===Ls&&_.alphaToCoverage===!1,alphaMap:ae,alphaTest:ue,alphaHash:pe,combine:_.combine,mapUv:De&&h(_.map.channel),aoMapUv:It&&h(_.aoMap.channel),lightMapUv:_t&&h(_.lightMap.channel),bumpMapUv:un&&h(_.bumpMap.channel),normalMapUv:ut&&h(_.normalMap.channel),displacementMapUv:Sn&&h(_.displacementMap.channel),emissiveMapUv:Nt&&h(_.emissiveMap.channel),metalnessMapUv:sn&&h(_.metalnessMap.channel),roughnessMapUv:hn&&h(_.roughnessMap.channel),anisotropyMapUv:Be&&h(_.anisotropyMap.channel),clearcoatMapUv:w&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:re&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&h(_.sheenRoughnessMap.channel),specularMapUv:Z&&h(_.specularMap.channel),specularColorMapUv:oe&&h(_.specularColorMap.channel),specularIntensityMapUv:ye&&h(_.specularIntensityMap.channel),transmissionMapUv:L&&h(_.transmissionMap.channel),thicknessMapUv:$&&h(_.thicknessMap.channel),alphaMapUv:ae&&h(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ut||pn),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!O.attributes.uv&&(De||ae),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&ut===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:be,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(me=>me.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:De&&_.map.isVideoTexture===!0&&Qe.getTransfer(_.map.colorSpace)===at,decodeVideoTextureEmissive:Nt&&_.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(_.emissiveMap.colorSpace)===at,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===cn,flipSided:_.side===Zt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ne&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&_.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function x(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const F in _.defines)y.push(F),y.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(p(y,_),g(y,_)),y.push(_.customProgramCacheKey),y.join()}function p(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function g(_,y){r.disableAll(),y.instancing&&r.enable(0),y.instancingColor&&r.enable(1),y.instancingMorph&&r.enable(2),y.matcap&&r.enable(3),y.envMap&&r.enable(4),y.normalMapObjectSpace&&r.enable(5),y.normalMapTangentSpace&&r.enable(6),y.clearcoat&&r.enable(7),y.iridescence&&r.enable(8),y.alphaTest&&r.enable(9),y.vertexColors&&r.enable(10),y.vertexAlphas&&r.enable(11),y.vertexUv1s&&r.enable(12),y.vertexUv2s&&r.enable(13),y.vertexUv3s&&r.enable(14),y.vertexTangents&&r.enable(15),y.anisotropy&&r.enable(16),y.alphaHash&&r.enable(17),y.batching&&r.enable(18),y.dispersion&&r.enable(19),y.retroreflection&&r.enable(24),y.diffuseRoughness&&r.enable(25),y.batchingColor&&r.enable(20),y.gradientMap&&r.enable(21),y.packedNormalMap&&r.enable(22),y.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reversedDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),y.numLightProbeGrids>0&&r.enable(22),y.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function v(_){const y=d[_.type];let F;if(y){const R=zn[y];F=yu.clone(R.uniforms)}else F=_.uniforms;return F}function A(_,y){let F=f.get(y);return F!==void 0?++F.usedTimes:(F=new jm(i,y,_,s),c.push(F),f.set(y,F)),F}function b(_){if(--_.usedTimes===0){const y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function C(_){o.remove(_)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:A,releaseProgram:b,releaseShaderCache:C,programs:c,dispose:T}}function ag(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function rg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ec(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tc(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,m,x,p,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:m,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=m,v.materialVariant=r(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=g),e++,v}function l(d,h,m,x,p,g,v){v.reversedDepth===!0&&(p=-p);const A=o(d,h,m,x,p,g);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):t.push(A)}function c(d,h,m,x,p,g){const v=o(d,h,m,x,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function f(d,h){t.length>1&&t.sort(d||rg),n.length>1&&n.sort(h||Ec),s.length>1&&s.sort(h||Ec)}function u(){for(let d=e,h=i.length;d<h;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:u,sort:f}}function og(){let i=new WeakMap;function e(n,s){const a=i.get(n);let r;return a===void 0?(r=new Tc,i.set(n,[r])):s>=a.length?(r=new Tc,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function lg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ce};break;case"SpotLight":t={position:new B,direction:new B,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function cg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let fg=0;function dg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ug(i){const e=new lg,t=cg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,a=new ft,r=new ft;function o(c){let f=0,u=0,d=0,h=0,m=0,x=0,p=0,g=0,v=0,A=0,b=0,C=0,T=0,_=0,y=0,F=0;c.sort(dg);for(let E=0,P=c.length;E<P;E++){const D=c[E],O=D.color,G=D.intensity,K=D.distance;let z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ui?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=O.r*G,u+=O.g*G,d+=O.b*G;else if(D.isSunLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,ee=t.get(D);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=ee,n.sunShadowMap[m]=z;const ge=X.getViewportCount();for(let be=0;be<ge;be++)n.sunShadowMatrix[x+be]=X.getMatrix(be),n.sunShadowCascade[x+be]=X._cascadeData[be];x+=ge,m++}n.sun[h]=j,h++}else if(D.isDirectionalLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,ee=t.get(D);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=D.shadow.matrix,C++}n.directional[p]=j,p++}else if(D.isSpotLight){const j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(O).multiplyScalar(G),j.distance=K,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[v]=j;const X=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,X.updateMatrices(D),D.castShadow&&F++),n.spotLightMatrix[v]=X.matrix,D.castShadow){const ee=t.get(D);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=z,_++}v++}else if(D.isRectAreaLight){const j=e.get(D);j.color.copy(O).multiplyScalar(G),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=j,A++}else if(D.isPointLight){const j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){const X=D.shadow,ee=t.get(D);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,ee.shadowCameraNear=X.camera.near,ee.shadowCameraFar=X.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=D.shadow.matrix,T++}n.point[g]=j,g++}else if(D.isHemisphereLight){const j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(G),j.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[b]=j,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.sunLength!==h||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==A||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==C||R.numPointShadows!==T||R.numSpotShadows!==_||R.numSpotMaps!==y)&&(n.sun.length=h,n.directional.length=p,n.spot.length=v,n.rectArea.length=A,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-F,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=F,R.sunLength=h,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=A,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=C,R.numPointShadows=T,R.numSpotShadows=_,R.numSpotMaps=y,n.version=fg++)}function l(c,f){let u=0,d=0,h=0,m=0,x=0,p=0;const g=f.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){const b=c[v];if(b.isSunLight){const C=n.sun[u];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(g),u++}else if(b.isDirectionalLight){const C=n.directional[d];C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(b.isSpotLight){const C=n.spot[m];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),m++}else if(b.isRectAreaLight){const C=n.rectArea[x];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),r.identity(),a.copy(b.matrixWorld),a.premultiply(g),r.extractRotation(a),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),x++}else if(b.isPointLight){const C=n.point[h];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(g),h++}else if(b.isHemisphereLight){const C=n.hemi[p];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function wc(i){const e=new ug(i),t=[],n=[],s=[];function a(u){f.camera=u,t.length=0,n.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function hg(i){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new wc(i),e.set(s,[o])):a>=r.length?(o=new wc(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mg=`uniform sampler2D shadow_pass;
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
}`,gg=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],_g=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Ac=new ft,ys=new B,zr=new B;function xg(i,e,t){let n=new Ns;const s=new $e,a=new $e,r=new ct,o=new Ru,l=new Cu,c={},f=t.maxTextureSize,u={[Ii]:Zt,[Zt]:Ii,[cn]:cn},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:pg,fragmentShader:mg}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const m=new tn;m.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Jt(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let g=this.type;this.render=function(T,_,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===dd&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xa);const F=i.getRenderTarget(),R=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ji),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const D=g!==this.type;D&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=T.length;O<G;O++){const K=T[O],z=K.shadow;if(z===void 0){Oe("WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const j=z.getFrameExtents();s.multiply(j),a.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/j.x),s.x=a.x*j.x,z.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/j.y),s.y=a.y*j.y,z.mapSize.y=a.y));const X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ts){if(K.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Hn(s.x,s.y,{format:Ui,type:Wn,minFilter:en,magFilter:en,generateMipmaps:!1}),z.map.texture.name=K.name+".shadowMap",z.map.depthTexture=new os(s.x,s.y,Pn),z.map.depthTexture.name=K.name+".shadowMapDepth",z.map.depthTexture.format=ai,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=vt,z.map.depthTexture.magFilter=vt}else K.isPointLight?(z.map=new nl(s.x),z.map.depthTexture=new mf(s.x,Vn)):(z.map=new Hn(s.x,s.y),z.map.depthTexture=new os(s.x,s.y,Vn)),z.map.depthTexture.name=K.name+".shadowMap",z.map.depthTexture.format=ai,this.type===xa?(z.map.depthTexture.compareFunction=X?nf:tf,z.map.depthTexture.minFilter=en,z.map.depthTexture.magFilter=en):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=vt,z.map.depthTexture.magFilter=vt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const ee=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();K.isPointLight!==!0&&z.updateMatrices(K,y);const ge=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let be=0;be<ee;be++){const Ye=z.getCamera(be);if(K.isPointLight){const J=z.camera,xe=z.matrix,Ee=K.distance||J.far;Ee!==J.far&&(J.far=Ee,J.updateProjectionMatrix()),ys.setFromMatrixPosition(K.matrixWorld),J.position.copy(ys),zr.copy(J.position),zr.add(gg[be]),J.up.copy(_g[be]),J.lookAt(zr),J.updateMatrixWorld(),xe.makeTranslation(-ys.x,-ys.y,-ys.z),Ac.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ac,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,be),i.clear();else{be===0&&(i.setRenderTarget(z.map),i.clear());const J=z.getViewport(be);r.set(a.x*J.x,a.y*J.y,a.x*J.z,a.y*J.w),P.viewport(r)}n=z.getFrustum(be),b(_,y,Ye,K,ge,this.type)}z.isPointLightShadow!==!0&&this.type===Ts&&v(z,y),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(F,R,E)};function v(T,_){const y=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new Hn(s.x,s.y,{format:Ui,type:Wn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,y,d,x,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,y,h,x,null)}function A(T,_,y,F){let R=null;const E=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)R=E;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const P=R.uuid,D=_.uuid;let O=c[P];O===void 0&&(O={},c[P]=O);let G=O[D];G===void 0&&(G=R.clone(),O[D]=G,_.addEventListener("dispose",C)),R=G}if(R.visible=_.visible,R.wireframe=_.wireframe,F===Ts?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const P=i.properties.get(R);P.light=y}return R}function b(T,_,y,F,R,E){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Ts)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);const O=e.update(T),G=T.material;if(Array.isArray(G)){const K=O.groups;for(let z=0,j=K.length;z<j;z++){const X=K[z],ee=G[X.materialIndex];if(ee&&ee.visible){const ge=A(T,ee,F,E);T.onBeforeShadow(i,T,_,y,O,ge,X),i.renderBufferDirect(y,null,O,ge,T,X),T.onAfterShadow(i,T,_,y,O,ge,X)}}}else if(G.visible){const K=A(T,G,F,E);T.onBeforeShadow(i,T,_,y,O,K,null),i.renderBufferDirect(y,null,O,K,T,null),T.onAfterShadow(i,T,_,y,O,K,null)}}const D=T.children;for(let O=0,G=D.length;O<G;O++)b(D[O],_,y,F,R,E)}function C(T){T.target.removeEventListener("dispose",C);for(const y in c){const F=c[y],R=T.target.uuid;R in F&&(F[R].dispose(),delete F[R])}}}function vg(i,e){function t(){let L=!1;const $=new ct;let ne=null;const ae=new ct(0,0,0,0);return{setMask:function(ue){ne!==ue&&!L&&(i.colorMask(ue,ue,ue,ue),ne=ue)},setLocked:function(ue){L=ue},setClear:function(ue,pe,Ne,ie,Ge){Ge===!0&&(ue*=ie,pe*=ie,Ne*=ie),$.set(ue,pe,Ne,ie),ae.equals($)===!1&&(i.clearColor(ue,pe,Ne,ie),ae.copy($))},reset:function(){L=!1,ne=null,ae.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,ne=null,ae=null,ue=null;return{setReversed:function(pe){if($!==pe){const Ne=e.get("EXT_clip_control");pe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),$=pe;const ie=ue;ue=null,this.setClear(ie)}},getReversed:function(){return $},setTest:function(pe){pe?ve(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(pe){ne!==pe&&!L&&(i.depthMask(pe),ne=pe)},setFunc:function(pe){if($&&(pe=Xd[pe]),ae!==pe){switch(pe){case Wr:i.depthFunc(i.NEVER);break;case Xr:i.depthFunc(i.ALWAYS);break;case qr:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case $r:i.depthFunc(i.EQUAL);break;case Yr:i.depthFunc(i.GEQUAL);break;case Kr:i.depthFunc(i.GREATER);break;case Zr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=pe}},setLocked:function(pe){L=pe},setClear:function(pe){ue!==pe&&(ue=pe,$&&(pe=1-pe),i.clearDepth(pe))},reset:function(){L=!1,ne=null,ae=null,ue=null,$=!1}}}function s(){let L=!1,$=null,ne=null,ae=null,ue=null,pe=null,Ne=null,ie=null,Ge=null;return{setTest:function(Re){L||(Re?ve(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Re){$!==Re&&!L&&(i.stencilMask(Re),$=Re)},setFunc:function(Re,me,Ve){(ne!==Re||ae!==me||ue!==Ve)&&(i.stencilFunc(Re,me,Ve),ne=Re,ae=me,ue=Ve)},setOp:function(Re,me,Ve){(pe!==Re||Ne!==me||ie!==Ve)&&(i.stencilOp(Re,me,Ve),pe=Re,Ne=me,ie=Ve)},setLocked:function(Re){L=Re},setClear:function(Re){Ge!==Re&&(i.clearStencil(Re),Ge=Re)},reset:function(){L=!1,$=null,ne=null,ae=null,ue=null,pe=null,Ne=null,ie=null,Ge=null}}}const a=new t,r=new n,o=new s;let l={};const c=new WeakMap;let f={},u={},d={},h=new WeakMap,m=[],x=null,p=!1,g=null,v=null,A=null,b=null,C=null,T=null,_=null,y=new Ce(0,0,0),F=0,R=!1,E=null,P=null,D=null,O=null,G=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,j=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=j>=2);let ee=null,ge={};const be=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),J=new ct().fromArray(be),xe=new ct().fromArray(Ye);function Ee(L,$,ne,ae){const ue=new Uint8Array(4),pe=i.createTexture();i.bindTexture(L,pe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<ne;Ne++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D($+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return pe}const Pe={};Pe[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),r.setFunc(Ps),ut(!1),Sn(wl),ve(i.CULL_FACE),_t(ji);function ve(L){f[L]!==!0&&(i.enable(L),f[L]=!0)}function ke(L){f[L]!==!1&&(i.disable(L),f[L]=!1)}function bt(L,$){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===$&&d[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),d[i.DRAW_FRAMEBUFFER]=$,d[i.READ_FRAMEBUFFER]=$,!0):d[L]===$?!1:(i.bindFramebuffer(L,$),d[L]=$,!0)}function De(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function st(L,$){let ne=m,ae=!1;if(L){ne=h.get($),ne===void 0&&(ne=[],h.set($,ne));const ue=L.textures;if(ne.length!==ue.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Ne=ue.length;pe<Ne;pe++)ne[pe]=i.COLOR_ATTACHMENT0+pe;ne.length=ue.length,ae=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ae=!0);ae&&i.drawBuffers(ne)}function dt(L){return x!==L?(i.useProgram(L),x=L,!0):!1}const Ze={[Qi]:i.FUNC_ADD,[hd]:i.FUNC_SUBTRACT,[pd]:i.FUNC_REVERSE_SUBTRACT};Ze[md]=i.MIN,Ze[gd]=i.MAX;const It={[_d]:i.ZERO,[xd]:i.ONE,[vd]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[Td]:i.SRC_ALPHA_SATURATE,[yd]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[Md]:i.ONE_MINUS_SRC_COLOR,[kc]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[wd]:i.CONSTANT_COLOR,[Ad]:i.ONE_MINUS_CONSTANT_COLOR,[Rd]:i.CONSTANT_ALPHA,[Cd]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(L,$,ne,ae,ue,pe,Ne,ie,Ge,Re){if(L===ji){p===!0&&(ke(i.BLEND),p=!1);return}if(p===!1&&(ve(i.BLEND),p=!0),L!==ud){if(L!==g||Re!==R){if((v!==Qi||C!==Qi)&&(i.blendEquation(i.FUNC_ADD),v=Qi,C=Qi),Re)switch(L){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case is:i.blendFunc(i.ONE,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Al:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",L);break}A=null,b=null,T=null,_=null,y.set(0,0,0),F=0,g=L,R=Re}return}ue=ue||$,pe=pe||ne,Ne=Ne||ae,($!==v||ue!==C)&&(i.blendEquationSeparate(Ze[$],Ze[ue]),v=$,C=ue),(ne!==A||ae!==b||pe!==T||Ne!==_)&&(i.blendFuncSeparate(It[ne],It[ae],It[pe],It[Ne]),A=ne,b=ae,T=pe,_=Ne),(ie.equals(y)===!1||Ge!==F)&&(i.blendColor(ie.r,ie.g,ie.b,Ge),y.copy(ie),F=Ge),g=L,R=!1}function un(L,$){L.side===cn?ke(i.CULL_FACE):ve(i.CULL_FACE);let ne=L.side===Zt;$&&(ne=!ne),ut(ne),L.blending===Ls&&L.transparent===!1?_t(ji):_t(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);const ae=L.stencilWrite;o.setTest(ae),ae&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),sn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(L){E!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),E=L)}function Sn(L){L!==cd?(ve(i.CULL_FACE),L!==P&&(L===wl?i.cullFace(i.BACK):L===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),P=L}function Nt(L){L!==D&&(z&&i.lineWidth(L),D=L)}function sn(L,$,ne){L?(ve(i.POLYGON_OFFSET_FILL),(O!==$||G!==ne)&&(O=$,G=ne,r.getReversed()&&($=-$,ne=-ne),i.polygonOffset($,ne))):ke(i.POLYGON_OFFSET_FILL)}function hn(L){L?ve(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function pn(L){L===void 0&&(L=i.TEXTURE0+K-1),ee!==L&&(i.activeTexture(L),ee=L)}function U(L,$,ne){ne===void 0&&(ee===null?ne=i.TEXTURE0+K-1:ne=ee);let ae=ge[ne];ae===void 0&&(ae={type:void 0,texture:void 0},ge[ne]=ae),(ae.type!==L||ae.texture!==$)&&(ee!==ne&&(i.activeTexture(ne),ee=ne),i.bindTexture(L,$||Pe[L]),ae.type=L,ae.texture=$)}function mn(){const L=ge[ee];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function le(){try{i.texSubImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function wt(){try{i.texSubImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function w(){try{i.texStorage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function M(){try{i.texStorage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function k(){try{i.texImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function te(){try{i.texImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function Q(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function re(L,$){u[L]!==$&&(i.pixelStorei(L,$),u[L]=$)}function ce(L){J.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),J.copy(L))}function Y(L){xe.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),xe.copy(L))}function Z(L,$){let ne=c.get($);ne===void 0&&(ne=new WeakMap,c.set($,ne));let ae=ne.get(L);ae===void 0&&(ae=i.getUniformBlockIndex($,L.name),i.uniformBlockBinding($,ae,ae),ne.set(L,ae))}function oe(L,$,ne){const ue=c.get($).get(L);l[ue]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,ne),l[ue]=ne)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},ee=null,ge={},d={},l={},h=new WeakMap,m=[],x=null,p=!1,g=null,v=null,A=null,b=null,C=null,T=null,_=null,y=new Ce(0,0,0),F=0,R=!1,E=null,P=null,D=null,O=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ve,disable:ke,bindFramebuffer:bt,getBoundFramebuffer:De,drawBuffers:st,useProgram:dt,setBlending:_t,setMaterial:un,setFlipSided:ut,setCullFace:Sn,setLineWidth:Nt,setPolygonOffset:sn,setScissorTest:hn,activeTexture:pn,bindTexture:U,unbindTexture:mn,compressedTexImage2D:ht,compressedTexImage3D:pt,texImage2D:k,texImage3D:te,pixelStorei:re,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:oe,texStorage2D:w,texStorage3D:M,texSubImage2D:le,texSubImage3D:wt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Be,scissor:ce,viewport:Y,reset:ye}}function Mg(i,e,t,n,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,f=new WeakMap,u=new Set;let d;const h=new WeakMap,m=new Set,x=new FinalizationRegistry(w=>m.delete(w));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return p?new OffscreenCanvas(w,M):Pa("canvas")}function v(w,M,k){let te=1;const Q=Be(w);if((Q.width>k||Q.height>k)&&(te=k/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const re=Math.floor(te*Q.width),ce=Math.floor(te*Q.height);d===void 0&&(d=g(re,ce));const Y=M?g(re,ce):d;return Y.width=re,Y.height=ce,Y.getContext("2d").drawImage(w,0,0,re,ce),Oe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+re+"x"+ce+")."),Y}else return"data"in w&&Oe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function A(w){return w.type===Pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function b(w){i.generateMipmap(w)}function C(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(w,M,k,te,Q,re=!1){if(w!==null){if(i[w]!==void 0)return i[w];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ce;te&&(ce=e.get("EXT_texture_norm16"),ce||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8),k===i.UNSIGNED_SHORT&&ce&&(Y=ce.R16_EXT),k===i.SHORT&&ce&&(Y=ce.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),M===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8),k===i.UNSIGNED_SHORT&&ce&&(Y=ce.RG16_EXT),k===i.SHORT&&ce&&(Y=ce.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&ce&&(Y=ce.RGB16_EXT),k===i.SHORT&&ce&&(Y=ce.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),M===i.RGBA){const Z=re?La:Qe.getTransfer(Q);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=Z===at?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ce&&(Y=ce.RGBA16_EXT),k===i.SHORT&&ce&&(Y=ce.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(w,M){let k;return w?M===null||M===Vn||M===as?k=i.DEPTH24_STENCIL8:M===Pn?k=i.DEPTH32F_STENCIL8:M===Ds&&(k=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Vn||M===as?k=i.DEPTH_COMPONENT24:M===Pn?k=i.DEPTH_COMPONENT32F:M===Ds&&(k=i.DEPTH_COMPONENT16),k}function y(w,M){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==vt&&w.minFilter!==en?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function F(w){const M=new WeakRef(w);n.get(w).__ref=M,m.add(M),x.register(w,M,M)}function R(w){const M=n.get(w).__ref;M!==void 0&&(m.delete(M),x.unregister(M))}function E(w){D(w.target)}function P(w){O(w.target)}function D(w){w.removeEventListener("dispose",E),R(w),K(w),w.isVideoTexture&&f.delete(w),w.isHTMLTexture&&u.delete(w)}function O(w){w.removeEventListener("dispose",P),R(w),j(w)}function G(){for(const w of m){const M=w.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):D(M))}m.clear(),u.clear()}function K(w){const M=n.get(w);if(M.__webglInit===void 0)return;const k=w.source,te=h.get(k);if(te){const Q=te[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(w),Object.keys(te).length===0&&h.delete(k)}n.remove(w)}function z(w){const M=n.get(w);i.deleteTexture(M.__webglTexture);const k=w.source,te=h.get(k);delete te[M.__cacheKey],r.memory.textures--}function j(w){const M=n.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();const k=w.depthTexture;if(k&&k.renderTarget===w&&D(k),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let re=0;re<M.__webglFramebuffer[Q].length;re++)i.deleteFramebuffer(M.__webglFramebuffer[Q][re]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const te=w.textures;for(let Q=0,re=te.length;Q<re;Q++){const ce=n.get(te[Q]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),r.memory.textures--),n.remove(te[Q])}n.remove(w)}let X=0;function ee(){X=0}function ge(){return X}function be(w){X=w}function Ye(){const w=X;return w>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,w}function J(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function xe(w,M){const k=n.get(w);if(w.isVideoTexture&&wt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){const te=w.image;if(te===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(k,w,M);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function Ee(w,M){const k=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){_t(k,w,M);return}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function Pe(w,M){const k=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){_t(k,w,M);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function ve(w,M){const k=n.get(w);if(w.version>0&&k.__version!==w.version){un(k,w,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}const ke={[Jr]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},bt={[vt]:i.NEAREST,[fr]:i.NEAREST_MIPMAP_NEAREST,[Cl]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Dd]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},De={[Fd]:i.NEVER,[sf]:i.ALWAYS,[Od]:i.LESS,[tf]:i.LEQUAL,[Bd]:i.EQUAL,[nf]:i.GEQUAL,[zd]:i.GREATER,[kd]:i.NOTEQUAL};function st(w,M){let k=M.magFilter,te=M.minFilter;if(M.type===Pn&&M.format!==ai&&M.format!==Qn&&e.has("OES_texture_float_linear")===!1&&((k!==vt||te!==vt&&te!==fr)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=vt,te=te!==vt&&te!==en&&M.mipmaps.length>0?fr:vt),i.texParameteri(w,i.TEXTURE_WRAP_S,ke[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ke[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ke[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,bt[k]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,bt[te]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,De[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===vt||M.minFilter!==Cl&&M.minFilter!==ss||M.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function dt(w,M){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",E),F(M));const te=M.source;let Q=h.get(te);Q===void 0&&(Q={},h.set(te,Q));const re=J(M);if(re!==w.__cacheKey){Q[re]===void 0&&(Q[re]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,k=!0),Q[re].usedTimes++;const ce=Q[w.__cacheKey];ce!==void 0&&(Q[w.__cacheKey].usedTimes--,ce.usedTimes===0&&z(M)),w.__cacheKey=re,w.__webglTexture=Q[re].texture}return k}function Ze(w,M,k){return Math.floor(Math.floor(w/k)/M)}function It(w,M,k,te){const re=w.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,te,M.data);else{re.sort((ye,L)=>ye.start-L.start);let ce=0;for(let ye=1;ye<re.length;ye++){const L=re[ce],$=re[ye],ne=L.start+L.count,ae=Ze($.start,M.width,4),ue=Ze(L.start,M.width,4);$.start<=ne+1&&ae===ue&&Ze($.start+$.count-1,M.width,4)===ae?L.count=Math.max(L.count,$.start+$.count-L.start):(++ce,re[ce]=$)}re.length=ce+1;const Y=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ye=0,L=re.length;ye<L;ye++){const $=re[ye],ne=Math.floor($.start/4),ae=Math.ceil($.count/4),ue=ne%M.width,pe=Math.floor(ne/M.width),Ne=ae,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(i.TEXTURE_2D,0,ue,pe,Ne,ie,k,te,M.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function _t(w,M,k){let te=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=i.TEXTURE_3D);const Q=dt(w,M),re=M.source;t.bindTexture(te,w.__webglTexture,i.TEXTURE0+k);const ce=n.get(re);if(re.version!==ce.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const ie=Qe.getPrimaries(Qe.workingColorSpace),Ge=M.colorSpace===pi?null:Qe.getPrimaries(M.colorSpace),Re=M.colorSpace===pi||ie===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=v(M.image,!1,s.maxTextureSize);Z=Ie(M,Z);const oe=a.convert(M.format,M.colorSpace),ye=a.convert(M.type);let L=T(M.internalFormat,oe,ye,M.normalized,M.colorSpace,M.isVideoTexture);st(te,M);let $;const ne=M.mipmaps,ae=M.isVideoTexture!==!0,ue=ce.__version===void 0||Q===!0,pe=re.dataReady,Ne=y(M,Z);if(M.isDepthTexture)L=_(M.format===Qn,M.type),ue&&(ae?t.texStorage2D(i.TEXTURE_2D,1,L,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,L,Z.width,Z.height,0,oe,ye,null));else if(M.isDataTexture)if(ne.length>0){ae&&ue&&t.texStorage2D(i.TEXTURE_2D,Ne,L,ne[0].width,ne[0].height);for(let ie=0,Ge=ne.length;ie<Ge;ie++)$=ne[ie],ae?pe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,$.width,$.height,oe,ye,$.data):t.texImage2D(i.TEXTURE_2D,ie,L,$.width,$.height,0,oe,ye,$.data);M.generateMipmaps=!1}else ae?(ue&&t.texStorage2D(i.TEXTURE_2D,Ne,L,Z.width,Z.height),pe&&It(M,Z,oe,ye)):t.texImage2D(i.TEXTURE_2D,0,L,Z.width,Z.height,0,oe,ye,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ae&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,L,ne[0].width,ne[0].height,Z.depth);for(let ie=0,Ge=ne.length;ie<Ge;ie++)if($=ne[ie],M.format!==kn)if(oe!==null)if(ae){if(pe)if(M.layerUpdates.size>0){const Re=rc($.width,$.height,M.format,M.type);for(const me of M.layerUpdates){const Ve=$.data.subarray(me*Re/$.data.BYTES_PER_ELEMENT,(me+1)*Re/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,me,$.width,$.height,1,oe,Ve)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,Z.depth,oe,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,L,$.width,$.height,Z.depth,0,$.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,Z.depth,oe,ye,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,L,$.width,$.height,Z.depth,0,oe,ye,$.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ae&&ue&&t.texStorage2D(i.TEXTURE_2D,Ne,L,ne[0].width,ne[0].height);for(let ie=0,Ge=ne.length;ie<Ge;ie++)$=ne[ie],M.format!==kn?oe!==null?ae?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,$.width,$.height,oe,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,L,$.width,$.height,0,$.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?pe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,$.width,$.height,oe,ye,$.data):t.texImage2D(i.TEXTURE_2D,ie,L,$.width,$.height,0,oe,ye,$.data)}else if(M.isDataArrayTexture)if(ae){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,L,Z.width,Z.height,Z.depth),pe)if(M.layerUpdates.size>0){const ie=rc(Z.width,Z.height,M.format,M.type);for(const Ge of M.layerUpdates){const Re=Z.data.subarray(Ge*ie/Z.data.BYTES_PER_ELEMENT,(Ge+1)*ie/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,Z.width,Z.height,1,oe,ye,Re)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,oe,ye,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Z.width,Z.height,Z.depth,0,oe,ye,Z.data);else if(M.isData3DTexture)ae?(ue&&t.texStorage3D(i.TEXTURE_3D,Ne,L,Z.width,Z.height,Z.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,oe,ye,Z.data)):t.texImage3D(i.TEXTURE_3D,0,L,Z.width,Z.height,Z.depth,0,oe,ye,Z.data);else if(M.isFramebufferTexture){if(ue)if(ae)t.texStorage2D(i.TEXTURE_2D,Ne,L,Z.width,Z.height);else{let ie=Z.width,Ge=Z.height;for(let Re=0;Re<Ne;Re++)t.texImage2D(i.TEXTURE_2D,Re,L,ie,Ge,0,oe,ye,null),ie>>=1,Ge>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ie){ie.appendChild(Z),u.add(M),ie.onpaint=Ve=>{const yt=Ve.changedElements;for(const bn of u)yt.includes(bn.image)&&(bn.needsUpdate=!0)},ie.requestPaint();return}let Ge;try{Ge=ie.getElementImageDefaultSize(Z)}catch(Ve){if(Ve.name!=="InvalidStateError")throw Ve;ie.requestPaint();return}const Re=Math.ceil(Ge.width),me=Math.ceil(Ge.height);if(Re===0||me===0)return;(ue||w.__width!==Re||w.__height!==me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,me,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Re,w.__height=me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Re,height:me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ae&&ue){const ie=Be(ne[0]);t.texStorage2D(i.TEXTURE_2D,Ne,L,ie.width,ie.height)}for(let ie=0,Ge=ne.length;ie<Ge;ie++)$=ne[ie],ae?pe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,oe,ye,$):t.texImage2D(i.TEXTURE_2D,ie,L,oe,ye,$);M.generateMipmaps=!1}else if(ae){if(ue){const ie=Be(Z);t.texStorage2D(i.TEXTURE_2D,Ne,L,ie.width,ie.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,ye,Z)}else t.texImage2D(i.TEXTURE_2D,0,L,oe,ye,Z);A(M)&&M.mipmapsAutoUpdate===!0&&b(te),ce.__version=re.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function un(w,M,k){if(M.image.length!==6)return;const te=dt(w,M),Q=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);const re=n.get(Q);if(Q.version!==re.__version||te===!0){t.activeTexture(i.TEXTURE0+k);const ce=Qe.getPrimaries(Qe.workingColorSpace),Y=M.colorSpace===pi?null:Qe.getPrimaries(M.colorSpace),Z=M.colorSpace===pi||ce===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const oe=M.isCompressedTexture||M.image[0].isCompressedTexture,ye=M.image[0]&&M.image[0].isDataTexture,L=[];for(let me=0;me<6;me++)!oe&&!ye?L[me]=v(M.image[me],!0,s.maxCubemapSize):L[me]=ye?M.image[me].image:M.image[me],L[me]=Ie(M,L[me]);const $=L[0],ne=a.convert(M.format,M.colorSpace),ae=a.convert(M.type);let ue=T(M.internalFormat,ne,ae,M.normalized,M.colorSpace);const pe=M.isVideoTexture!==!0,Ne=re.__version===void 0||te===!0,ie=Q.dataReady;let Ge=y(M,$);st(i.TEXTURE_CUBE_MAP,M);let Re;if(M.isDepthTexture){if(ue=_(M.format===Qn,M.type),Ne)if(pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,$.width,$.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ue,$.width,$.height,0,ne,ae,null)}else if(oe){pe&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ue,$.width,$.height);for(let me=0;me<6;me++){Re=L[me].mipmaps;for(let Ve=0;Ve<Re.length;Ve++){const yt=Re[Ve];M.format!==kn?ne!==null?pe?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve,0,0,yt.width,yt.height,ne,yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve,ue,yt.width,yt.height,0,yt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve,0,0,yt.width,yt.height,ne,ae,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve,ue,yt.width,yt.height,0,ne,ae,yt.data)}}}else{if(Re=M.mipmaps,pe&&Ne){Re.length>0&&Ge++;const me=Be(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ue,me.width,me.height)}for(let me=0;me<6;me++)if(ye){pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,L[me].width,L[me].height,ne,ae,L[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ue,L[me].width,L[me].height,0,ne,ae,L[me].data);for(let Ve=0;Ve<Re.length;Ve++){const bn=Re[Ve].image[me].image;pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve+1,0,0,bn.width,bn.height,ne,ae,bn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve+1,ue,bn.width,bn.height,0,ne,ae,bn.data)}}else{pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ne,ae,L[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ue,ne,ae,L[me]);for(let Ve=0;Ve<Re.length;Ve++){const yt=Re[Ve];pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve+1,0,0,ne,ae,yt.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve+1,ue,ne,ae,yt.image[me])}}}A(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),re.__version=Q.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function ut(w,M,k,te,Q,re){const ce=a.convert(k.format,k.colorSpace),Y=a.convert(k.type),Z=T(k.internalFormat,ce,Y,k.normalized,k.colorSpace),oe=n.get(M),ye=n.get(k);if(ye.__renderTarget=M,!oe.__hasExternalTextures){const L=Math.max(1,M.width>>re),$=Math.max(1,M.height>>re);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,re,Z,L,$,M.depth,0,ce,Y,null):t.texImage2D(Q,re,Z,L,$,0,ce,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),le(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,Q,ye.__webglTexture,0,pt(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,Q,ye.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Sn(w,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){const te=M.depthTexture,Q=te&&te.isDepthTexture?te.type:null,re=_(M.stencilBuffer,Q),ce=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(M),re,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(M),re,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,re,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,w)}else{const te=M.textures;for(let Q=0;Q<te.length;Q++){const re=te[Q],ce=a.convert(re.format,re.colorSpace),Y=a.convert(re.type),Z=T(re.internalFormat,ce,Y,re.normalized,re.colorSpace);le(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(M),Z,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(M),Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(w,M,k){const te=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(M.depthTexture);Q.__renderTarget=M;const re=te?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||re.width!==M.width||re.height!==M.height)&&(re.width=M.width,re.height=M.height,M.depthTexture.needsUpdate=!0),te?ve(M.depthTexture,0):xe(M.depthTexture,0);const ce=Q.__webglTexture,Y=pt(M),Z=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,oe=M.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ai)le(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Z,ce,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,oe,Z,ce,0);else if(M.depthTexture.format===Qn)le(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Z,ce,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,oe,Z,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(w){const M=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const te=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){const Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=te}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)Nt(M.__webglFramebuffer[te],w,te);else w.texture.mipmaps.length>0?Nt(M.__webglFramebuffer[0],w,0):Nt(M.__webglFramebuffer,w,0);else if(k){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=i.createRenderbuffer(),Sn(M.__webglDepthbuffer[te],w,!1);else{const Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,re)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Sn(M.__webglDepthbuffer,w,!1);else{const Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(w,M,k){const te=n.get(w);M!==void 0&&ut(te.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&sn(w)}function pn(w){const M=w.texture,k=n.get(w),te=n.get(M);w.addEventListener("dispose",P),F(w);const Q=w.textures,re=w.isWebGLCubeRenderTarget===!0,ce=Q.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=M.version,r.memory.textures++),re){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let Z=0;Z<M.mipmaps.length;Z++)k.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else k.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)k.__webglFramebuffer[Y]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ce)for(let Y=0,Z=Q.length;Y<Z;Y++){const oe=n.get(Q[Y]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),r.memory.textures++)}if(w.samples>0&&le(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){const Z=Q[Y];k.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);const oe=a.convert(Z.format,Z.colorSpace),ye=a.convert(Z.type),L=T(Z.internalFormat,oe,ye,Z.normalized,Z.colorSpace,w.isXRRenderTarget===!0),$=pt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,L,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Sn(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),st(i.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)ut(k.__webglFramebuffer[Y][Z],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else ut(k.__webglFramebuffer[Y],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);A(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Y=0,Z=Q.length;Y<Z;Y++){const oe=Q[Y],ye=n.get(oe);let L=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(L=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,ye.__webglTexture),st(L,oe),ut(k.__webglFramebuffer,w,oe,i.COLOR_ATTACHMENT0+Y,L,0),A(oe)&&b(L)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,te.__webglTexture),st(Y,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)ut(k.__webglFramebuffer[Z],w,M,i.COLOR_ATTACHMENT0,Y,Z);else ut(k.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,Y,0);A(M)?b(Y):M.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&sn(w)}function U(w){const M=w.textures;for(let k=0,te=M.length;k<te;k++){const Q=M[k];if(A(Q)&&Q.mipmapsAutoUpdate===!0){const re=C(w),ce=n.get(Q).__webglTexture;t.bindTexture(re,ce),b(re),t.unbindTexture()}}}const mn=[];function ht(w){if(w.samples>0){if(le(w)===!1){const M=w.textures,k=w.width,te=w.height;let Q=i.COLOR_BUFFER_BIT;const re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(w),Y=M.length>1;if(Y)for(let oe=0;oe<M.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let oe=0;oe<M.length;oe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);const ye=n.get(M[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,k,te,0,0,k,te,Q,i.NEAREST),l===!0&&(mn.length=0,mn.push(i.COLOR_ATTACHMENT0+oe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&mn.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let oe=0;oe<M.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);const ye=n.get(M[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function pt(w){return Math.min(s.maxSamples,w.samples)}function le(w){const M=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function wt(w){const M=r.render.frame;f.get(w)!==M&&(f.set(w,M),w.update())}function Ie(w,M){const k=w.colorSpace,te=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==Ca&&k!==pi&&(Qe.getTransfer(k)===at?(te!==kn||Q!==fn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",k)),M}function Be(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ye,this.resetTextureUnits=ee,this.getTextureUnits=ge,this.setTextureUnits=be,this.setTexture2D=xe,this.setTexture2DArray=Ee,this.setTexture3D=Pe,this.setTextureCube=ve,this.rebindTextures=hn,this.setupRenderTarget=pn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=le,this.dispose=G}function Sg(i,e){function t(n,s=pi){let a;const r=Qe.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===Wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yc)return i.BYTE;if(n===Kc)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===Vo)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===Qc)return i.ALPHA;if(n===jc)return i.RGB;if(n===kn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===ef)return i.RED;if(n===qo)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===$o)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===Sa||n===ba||n===ya||n===Ea)if(r===at)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Sa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Sa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jr||n===eo||n===to||n===no)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===jr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===no)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===so||n===ao||n===ro||n===oo||n===Aa||n===lo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===io||n===so)return r===at?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===ao)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===ro)return a.COMPRESSED_R11_EAC;if(n===oo)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return a.COMPRESSED_RG11_EAC;if(n===lo)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===fo||n===uo||n===ho||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===Mo||n===So||n===bo||n===yo)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===co)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ho)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_o)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===So)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yo)return r===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eo||n===To||n===wo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Eo)return r===at?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===To)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===Ro||n===Ra||n===Co)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Ao)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Ro)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Co)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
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

}`;class Eg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new gf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Gn({vertexShader:bg,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tg extends Fi{constructor(e,t){super();const n=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,u=null,d=null,h=null,m=null;const x=typeof XRWebGLBinding<"u",p=new Eg,g={},v=t.getContextAttributes();let A=null,b=null;const C=[],T=[],_=new $e;let y=null,F=null;const R=new ln;R.viewport=new ct;const E=new ln;E.viewport=new ct;const P=[R,E],D=new Iu;let O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let xe=C[J];return xe===void 0&&(xe=new Sr,C[J]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(J){let xe=C[J];return xe===void 0&&(xe=new Sr,C[J]=xe),xe.getGripSpace()},this.getHand=function(J){let xe=C[J];return xe===void 0&&(xe=new Sr,C[J]=xe),xe.getHandSpace()};function K(J){const xe=T.indexOf(J.inputSource);if(xe===-1)return;const Ee=C[xe];Ee!==void 0&&(Ee.update(J.inputSource,J.frame,c||r),Ee.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let J=0;J<C.length;J++){const xe=T[J];xe!==null&&(T[J]=null,C[J].disconnect(xe))}O=null,G=null,p.reset();for(const J in g)delete g[J];if(e.setRenderTarget(A),h=null,d=null,u=null,s=null,b=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(_.width,_.height,!1),F!==null){const J=F.camera;J.fov=F.fov,J.zoom=F.zoom,J.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Pe=null,ve=null;v.depth&&(ve=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?Qn:ai,Pe=v.stencil?as:Vn);const ke={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Hn(d.textureWidth,d.textureHeight,{format:kn,type:fn,depthTexture:new os(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new Hn(h.framebufferWidth,h.framebufferHeight,{format:kn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(J){for(let xe=0;xe<J.removed.length;xe++){const Ee=J.removed[xe],Pe=T.indexOf(Ee);Pe>=0&&(T[Pe]=null,C[Pe].disconnect(Ee))}for(let xe=0;xe<J.added.length;xe++){const Ee=J.added[xe];let Pe=T.indexOf(Ee);if(Pe===-1){for(let ke=0;ke<C.length;ke++)if(ke>=T.length){T.push(Ee),Pe=ke;break}else if(T[ke]===null){T[ke]=Ee,Pe=ke;break}if(Pe===-1)break}const ve=C[Pe];ve&&ve.connect(Ee)}}function X(J,xe){xe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(xe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let xe=J.near,Ee=J.far;p.texture!==null&&(p.depthNear>0&&(xe=p.depthNear),p.depthFar>0&&(Ee=p.depthFar)),D.near=E.near=R.near=xe,D.far=E.far=R.far=Ee,(O!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,G=D.far),D.layers.mask=J.layers.mask|6,R.layers.mask=D.layers.mask&-5,E.layers.mask=D.layers.mask&-3;const Pe=J.parent,ve=D.cameras;X(D,Pe);for(let ke=0;ke<ve.length;ke++)X(ve[ke],Pe);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),F===null&&J.isPerspectiveCamera&&(F={camera:J,fov:J.fov,zoom:J.zoom}),ee(J,D,Pe)};function ee(J,xe,Ee){Ee===null?J.matrix.copy(xe.matrixWorld):(J.matrix.copy(Ee.matrixWorld),J.matrix.invert(),J.matrix.multiply(xe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(xe.projectionMatrix),J.projectionMatrixInverse.copy(xe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Po*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(J){return g[J]};let ge=null;function be(J,xe){if(f=xe.getViewerPose(c||r),m=xe,f!==null){const Ee=f.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let Pe=!1;Ee.length!==D.cameras.length&&(D.cameras.length=0,Pe=!0);for(let De=0;De<Ee.length;De++){const st=Ee[De];let dt=null;if(h!==null)dt=h.getViewport(st);else{const It=u.getViewSubImage(d,st);dt=It.viewport,De===0&&(e.setRenderTargetTextures(b,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(b))}let Ze=P[De];Ze===void 0&&(Ze=new ln,Ze.layers.enable(De),Ze.viewport=new ct,P[De]=Ze),Ze.matrix.fromArray(st.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(st.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(dt.x,dt.y,dt.width,dt.height),De===0&&(D.matrix.copy(Ze.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pe===!0&&D.cameras.push(Ze)}const ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const De=u.getDepthInformation(Ee[0]);De&&De.isValid&&De.texture&&p.init(De,s.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let De=0;De<Ee.length;De++){const st=Ee[De].camera;if(st){let dt=g[st];dt||(dt=new gf,g[st]=dt);const Ze=u.getCameraImage(st);dt.sourceTexture=Ze}}}}for(let Ee=0;Ee<C.length;Ee++){const Pe=T[Ee],ve=C[Ee];Pe!==null&&ve!==void 0&&ve.update(Pe,xe,c||r)}ge&&ge(J,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),m=null}const Ye=new bf;Ye.setAnimationLoop(be),this.setAnimationLoop=function(J){ge=J},this.dispose=function(){}}}const wg=new ft,If=new ze;If.set(-1,0,0,0,1,0,0,0,1);function Ag(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,_f(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,v,A,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(p,g):g.isMeshLambertMaterial?(a(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(p,g),u(p,g)):g.isMeshPhongMaterial?(a(p,g),f(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(p,g),d(p,g),g.isMeshPhysicalMaterial&&h(p,g,b)):g.isMeshMatcapMaterial?(a(p,g),m(p,g)):g.isMeshDepthMaterial?a(p,g):g.isMeshDistanceMaterial?(a(p,g),x(p,g)):g.isMeshNormalMaterial?a(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,A):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Zt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Zt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const v=e.get(g),A=v.envMap,b=v.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(If),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,A){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=A*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function f(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function h(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rg(i,e,t,n){let s={},a={};function r(v,A){const b=A.program;n.uniformBlockBinding(v,b,s[v.id])}function o(v,A){let b=s[v.id];b===void 0&&(m(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",p));const C=A.program;n.updateUBOMapping(v,C);const T=e.render.frame;a[v.id]!==T&&(c(v),a[v.id]=T)}function l(v){const A=i.createBuffer(),b=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,C),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){const A=s[v.id],b=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,_=b.length;T<_;T++){const y=b[T];if(Array.isArray(y))for(let F=0,R=y.length;F<R;F++)f(y[F],T,F,C);else f(y,T,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,A,b,C){if(d(v,A,b,C)===!0){const T=v.__offset,_=v.value;if(Array.isArray(_)){let y=0;for(let F=0;F<_.length;F++){const R=_[F],E=x(R,!0);u(R,v.__data,y),y+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function u(v,A,b){typeof v=="number"||typeof v=="boolean"?A[b]=v:v.isMatrix3?(A[b]=v.elements[0],A[b+1]=v.elements[1],A[b+2]=v.elements[2],A[b+3]=0,A[b+4]=v.elements[3],A[b+5]=v.elements[4],A[b+6]=v.elements[5],A[b+7]=0,A[b+8]=v.elements[6],A[b+9]=v.elements[7],A[b+10]=v.elements[8],A[b+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-b),b):v.toArray(A,b)}function d(v,A,b,C){const T=v.value,_=A+"_"+b;if(Array.isArray(T)){C[_]===void 0&&(C[_]=[]);const y=C[_];let F=!1;for(let R=0;R<T.length;R++)h(T[R],y,R)===!0&&(F=!0);return F}return h(T,C,_)}function h(v,A,b){if(A[b]===void 0)return typeof v=="number"||typeof v=="boolean"?A[b]=v:ArrayBuffer.isView(v)?A[b]=v.slice():A[b]=v.clone(),!0;{const C=A[b];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return A[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function m(v){const A=v.uniforms;let b=0;const C=16;for(let _=0,y=A.length;_<y;_++){const F=Array.isArray(A[_])?A[_]:[A[_]];for(let R=0,E=F.length;R<E;R++){const P=F[R],D=Array.isArray(P.value)?P.value:[P.value],O=Array.isArray(A[_])||Array.isArray(P.value);let G=b;for(let z=0,j=D.length;z<j;z++){const X=D[z],ee=x(X,O),ge=b%C,be=ge%ee.boundary,Ye=ge+be;b+=be,Ye!==0&&C-Ye<ee.storage&&(b+=C-Ye),z===0&&(G=b),b+=ee.storage}const K=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new K((b-G)/Float32Array.BYTES_PER_ELEMENT),P.__offset=G}}const T=b%C;return T>0&&(b+=C-T),v.__size=b,v.__cache={},this}function x(v,A){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(v){const A=v.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete a[A.id]}function g(){for(const v in s)i.deleteBuffer(s[v]);s={},a={}}return{bind:r,update:o,dispose:g}}const Cg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bn=null;function Lg(){return Bn===null&&(Bn=new _u(Cg,16,16,Ui,Wn),Bn.name="DFG_LUT",Bn.minFilter=en,Bn.magFilter=en,Bn.wrapS=jn,Bn.wrapT=jn,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}class Nf{constructor(e={}){const{canvas:t=Vd(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=fn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const x=h,p=new Set([Yo,$o,qo]),g=new Set([fn,Vn,Ds,as,Wo,Xo]),v=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let C=null,T=null;const _=[],y=[];let F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let E=!1,P=null,D=null,O=null,G=null;this._outputColorSpace=Yt;let K=0,z=0,j=null,X=-1,ee=null;const ge=new ct,be=new ct;let Ye=null;const J=new Ce(0);let xe=0,Ee=t.width,Pe=t.height,ve=1,ke=null,bt=null;const De=new ct(0,0,Ee,Pe),st=new ct(0,0,Ee,Pe);let dt=!1;const Ze=new Ns,It=new jo;let _t=!1,un=!1;const ut=new ft,Sn=new B,Nt=new ct,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let hn=!1;function pn(){return j===null?ve:1}let U=n;function mn(S,N){return t.getContext(S,N)}let ht,pt,le,wt,Ie,Be,w,M,k,te,Q,re,ce,Y,Z,oe,ye,L,$,ne,ae,ue,pe;try{const S={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ho}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",me,!1),U===null){const N="webgl2";if(U=mn(N,S),U===null)throw mn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(S){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",me,!1),nt("WebGLRenderer: "+S.message),S}function Ne(){ht=new N0(U),ht.init(),ae=new Sg(U,ht),pt=new y0(U,ht,e,ae),le=new vg(U,ht),pt.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),D=U.createFramebuffer(),O=U.createFramebuffer(),G=U.createFramebuffer(),wt=new O0(U),Ie=new ag,Be=new Mg(U,ht,le,Ie,pt,ae,wt),w=new I0(R),M=new Uu(U),ue=new S0(U,M),k=new U0(U,M,wt,ue),te=new z0(U,k,M,ue,wt),L=new B0(U,pt,Be),Z=new E0(Ie),Q=new sg(R,w,ht,pt,ue,Z),re=new Ag(R,Ie),ce=new og,Y=new hg(ht),ye=new M0(R,w,le,te,m,l),oe=new xg(R,te,pt),pe=new Rg(U,wt,pt,le),$=new b0(U,ht,wt),ne=new F0(U,ht,wt),wt.programs=Q.programs,R.capabilities=pt,R.extensions=ht,R.properties=Ie,R.renderLists=ce,R.shadowMap=oe,R.state=le,R.info=wt}x!==fn&&(F=new H0(x,t.width,t.height,o,s,a));const ie=new Tg(R,U);this.xr=ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=ht.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ht.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(S){S===void 0||S===ve||(ve=S,this.setSize(Ee,Pe,!1))},this.getSize=function(S){return S.set(Ee,Pe)},this.setSize=function(S,N,W=!0){if(ie.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=S,Pe=N,t.width=Math.floor(S*ve),t.height=Math.floor(N*ve),W===!0&&(t.style.width=S+"px",t.style.height=N+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Ee*ve,Pe*ve).floor()},this.setDrawingBufferSize=function(S,N,W){Ee=S,Pe=N,ve=W,t.width=Math.floor(S*W),t.height=Math.floor(N*W),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(x===fn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ge)},this.getViewport=function(S){return S.copy(De)},this.setViewport=function(S,N,W,H){S.isVector4?De.set(S.x,S.y,S.z,S.w):De.set(S,N,W,H),le.viewport(ge.copy(De).multiplyScalar(pn()).round())},this.getScissor=function(S){return S.copy(st)},this.setScissor=function(S,N,W,H){S.isVector4?st.set(S.x,S.y,S.z,S.w):st.set(S,N,W,H),le.scissor(be.copy(st).multiplyScalar(pn()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(S){le.setScissorTest(dt=S)},this.setOpaqueSort=function(S){ke=S},this.setTransparentSort=function(S){bt=S},this.getClearColor=function(S){return S.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let H=0;if(S){let V=!1;if(j!==null){const fe=j.texture.format;V=p.has(fe)}if(V){const fe=j.texture.type,Te=g.has(fe),de=ye.getClearColor(),Me=ye.getClearAlpha(),Le=de.r,Ue=de.g,Je=de.b;Te?(v[0]=Le,v[1]=Ue,v[2]=Je,v[3]=Me,U.clearBufferuiv(U.COLOR,0,v)):(A[0]=Le,A[1]=Ue,A[2]=Je,A[3]=Me,U.clearBufferiv(U.COLOR,0,A))}else H|=U.COLOR_BUFFER_BIT}N&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),P=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",me,!1),F!==null&&F.dispose(),ye.dispose(),ce.dispose(),Y.dispose(),Be.dispose(),Ie.dispose(),w.dispose(),te.dispose(),k.dispose(),ue.dispose(),pe.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",gl),ie.removeEventListener("sessionend",_l),Ei.stop()};function Ge(S){S.preventDefault(),Dl("WebGLRenderer: Context Lost."),E=!0}function Re(){Dl("WebGLRenderer: Context Restored."),E=!1;const S=wt.autoReset,N=oe.enabled,W=oe.autoUpdate,H=oe.needsUpdate,V=oe.type;Ne(),wt.autoReset=S,oe.enabled=N,oe.autoUpdate=W,oe.needsUpdate=H,oe.type=V}function me(S){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ve(S){const N=S.target;N.removeEventListener("dispose",Ve),yt(N)}function yt(S){bn(S),Ie.remove(S)}function bn(S){const N=Ie.get(S).programs;N!==void 0&&(N.forEach(function(W){Q.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,H,V,fe){N===null&&(N=sn);const Te=V.isMesh&&V.matrixWorld.determinantAffine()<0,de=rd(S,N,W,H,V);le.setMaterial(H,Te);let Me=W.index,Le=1;if(H.wireframe===!0){if(Me=k.getWireframeAttribute(W),Me===void 0)return;Le=2}const Ue=W.drawRange,Je=W.attributes.position;let Ae=Ue.start*Le,qe=(Ue.start+Ue.count)*Le;fe!==null&&(Ae=Math.max(Ae,fe.start*Le),qe=Math.min(qe,(fe.start+fe.count)*Le)),Me!==null?(Ae=Math.max(Ae,0),qe=Math.min(qe,Me.count)):Je!=null&&(Ae=Math.max(Ae,0),qe=Math.min(qe,Je.count));const xt=qe-Ae;if(xt<0||xt===1/0)return;ue.setup(V,H,de,W,Me);let ot,rt=$;if(Me!==null&&(ot=M.get(Me),rt=ne,rt.setIndex(ot)),V.isMesh)H.wireframe===!0?(le.setLineWidth(H.wireframeLinewidth*pn()),rt.setMode(U.LINES)):rt.setMode(U.TRIANGLES);else if(V.isLine){let Ot=H.linewidth;Ot===void 0&&(Ot=1),le.setLineWidth(Ot*pn()),V.isLineSegments?rt.setMode(U.LINES):V.isLineLoop?rt.setMode(U.LINE_LOOP):rt.setMode(U.LINE_STRIP)}else V.isPoints?rt.setMode(U.POINTS):V.isSprite&&rt.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))rt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ot=V._multiDrawStarts,we=V._multiDrawCounts,qt=V._multiDrawCount,tt=Me?M.get(Me).bytesPerElement:1,Ti=Ie.get(H).currentProgram.getUniforms();for(let Bt=0;Bt<qt;Bt++)Ti.setValue(U,"_gl_DrawID",Bt),rt.render(Ot[Bt]/tt,we[Bt])}else if(V.isInstancedMesh)rt.renderInstances(Ae,xt,V.count);else if(W.isInstancedBufferGeometry){const Ot=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,we=Math.min(W.instanceCount,Ot);rt.renderInstances(Ae,xt,we)}else rt.render(Ae,xt)};function ml(S,N,W,H){P!==null&&S.isNodeMaterial&&P.setObject(H,S),_t===!0&&Z.setState(S,W,!1),S.transparent===!0&&S.side===cn&&S.forceSinglePass===!1?(S.side=Zt,S.needsUpdate=!0,_s(S,N,H),S.side=Ii,S.needsUpdate=!0,_s(S,N,H),S.side=cn):_s(S,N,H)}this.compile=function(S,N,W=null){W===null&&(W=S),P!==null&&P.renderStart(S,N,W),T=Y.get(W),T.init(N),y.push(T),W.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),S!==W&&S.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),un=this.localClippingEnabled,_t=Z.init(this.clippingPlanes,un),_t===!0&&Z.setGlobalState(this.clippingPlanes,N),P!==null&&oe.render(T.state.shadowsArray,W,N);const H=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const fe=V.material;if(fe)if(Array.isArray(fe))for(let Te=0;Te<fe.length;Te++){const de=fe[Te];ml(de,W,N,V),H.add(de)}else ml(fe,W,N,V),H.add(fe)}),T=y.pop(),P!==null&&P.renderEnd(),H},this.compileAsync=function(S,N,W=null){const H=this.compile(S,N,W);return new Promise(V=>{function fe(){if(H.forEach(function(Te){const Me=Ie.get(Te).currentProgram;(Me===void 0||Me.isReady())&&H.delete(Te)}),H.size===0){V(S);return}setTimeout(fe,10)}ht.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let lr=null;function sd(S){lr&&lr(S)}function gl(){Ei.stop()}function _l(){Ei.start()}const Ei=new bf;Ei.setAnimationLoop(sd),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(S){lr=S,ie.setAnimationLoop(S),S===null?Ei.stop():Ei.start()},ie.addEventListener("sessionstart",gl),ie.addEventListener("sessionend",_l),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;P!==null&&P.renderStart(S,N);const W=ie.enabled===!0&&ie.isPresenting===!0,H=F!==null&&(j===null||W)&&F.begin(R,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(N),N=ie.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,N,j),T=Y.get(S,y.length),T.init(N),T.state.textureUnits=Be.getTextureUnits(),y.push(T),ut.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?It.setFromArrayCamera(N):Ze.setFromProjectionMatrix(ut,Dn,N.reversedDepth),un=this.localClippingEnabled,_t=Z.init(this.clippingPlanes,un),C=ce.get(S,_.length),C.init(),_.push(C),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const Te=R.xr.getDepthSensingMesh();Te!==null&&cr(Te,N,-1/0,R.sortObjects)}cr(S,N,0,R.sortObjects),C.finish(),P!==null&&P.updateLights(T.state.lightsArray),R.sortObjects===!0&&C.sort(ke,bt),hn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,hn&&ye.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),_t===!0&&Z.beginShadows();const V=T.state.shadowsArray;if(oe.render(V,S,N),_t===!0&&Z.endShadows(),(H&&F.hasRenderPass())===!1){const Te=C.opaque,de=C.transmissive;if(T.setupLights(),N.isArrayCamera){const Me=N.cameras;if(de.length>0)for(let Le=0,Ue=Me.length;Le<Ue;Le++){const Je=Me[Le];vl(Te,de,S,Je)}hn&&ye.render(S);for(let Le=0,Ue=Me.length;Le<Ue;Le++){const Je=Me[Le];xl(C,S,Je,Je.viewport)}}else de.length>0&&vl(Te,de,S,N),hn&&ye.render(S),xl(C,S,N)}j!==null&&z===0&&(Be.updateMultisampleRenderTarget(j),Be.updateRenderTargetMipmap(j)),H&&F.end(R),S.isScene===!0&&S.onAfterRender(R,S,N),ue.resetDefaultState(),X=-1,ee=null,y.pop(),y.length>0?(T=y[y.length-1],Be.setTextureUnits(T.state.textureUnits),_t===!0&&Z.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,P!==null&&P.renderEnd()};function cr(S,N,W,H){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){const Te=N.isArrayCamera?It:Ze;if(!S.frustumCulled||S.intersectsFrustum(Te)){H&&Nt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ut);const de=te.update(S),Me=S.material;Me.visible&&C.push(S,de,Me,W,Nt.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){const Te=N.isArrayCamera?It:Ze;if(!S.frustumCulled||S.intersectsFrustum(Te)){const de=te.update(S),Me=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Nt.copy(S.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Nt.copy(de.boundingSphere.center)),Nt.applyMatrix4(S.matrixWorld).applyMatrix4(ut)),Array.isArray(Me)){const Le=de.groups;for(let Ue=0,Je=Le.length;Ue<Je;Ue++){const Ae=Le[Ue],qe=Me[Ae.materialIndex];qe&&qe.visible&&C.push(S,de,qe,W,Nt.z,Ae,N)}}else Me.visible&&C.push(S,de,Me,W,Nt.z,null,N)}}}const fe=S.children;for(let Te=0,de=fe.length;Te<de;Te++)cr(fe[Te],N,W,H)}function xl(S,N,W,H){const{opaque:V,transmissive:fe,transparent:Te}=S;T.setupLightsView(W),_t===!0&&Z.setGlobalState(R.clippingPlanes,W),H&&le.viewport(ge.copy(H)),V.length>0&&Hs(V,N,W),fe.length>0&&Hs(fe,N,W),Te.length>0&&Hs(Te,N,W),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function vl(S,N,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){const Ae=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Hn(1,1,{generateMipmaps:!0,type:Ae?Wn:fn,minFilter:ss,samples:Math.max(4,pt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const fe=T.state.transmissionRenderTarget[H.id],Te=H.viewport||ge;fe.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);const de=R.getRenderTarget(),Me=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor(J),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),hn&&ye.render(W);const Ue=R.toneMapping;R.toneMapping=ni;const Je=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),_t===!0&&Z.setGlobalState(R.clippingPlanes,H),Hs(S,W,H),Be.updateMultisampleRenderTarget(fe),Be.updateRenderTargetMipmap(fe),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let qe=0,xt=N.length;qe<xt;qe++){const ot=N[qe],{object:rt,geometry:Ot,material:we,group:qt}=ot;if(we.side===cn&&rt.layers.test(H.layers)){const tt=we.side;we.side=Zt,we.needsUpdate=!0,Ml(rt,W,H,Ot,we,qt),we.side=tt,we.needsUpdate=!0,Ae=!0}}Ae===!0&&(Be.updateMultisampleRenderTarget(fe),Be.updateRenderTargetMipmap(fe))}R.setRenderTarget(de,Me,Le),R.setClearColor(J,xe),Je!==void 0&&(H.viewport=Je),R.toneMapping=Ue}function Hs(S,N,W){const H=N.isScene===!0?N.overrideMaterial:null;for(let V=0,fe=S.length;V<fe;V++){const Te=S[V],{object:de,geometry:Me,group:Le}=Te;let Ue=Te.material;Ue.allowOverride===!0&&H!==null&&(Ue=H),de.layers.test(W.layers)&&Ml(de,N,W,Me,Ue,Le)}}function Ml(S,N,W,H,V,fe){P!==null&&V.isNodeMaterial&&P.setObject(S,V),S.onBeforeRender(R,N,W,H,V,fe),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(R,N,W,H,S,fe),V.transparent===!0&&V.side===cn&&V.forceSinglePass===!1?(V.side=Zt,V.needsUpdate=!0,R.renderBufferDirect(W,N,H,V,S,fe),V.side=Ii,V.needsUpdate=!0,R.renderBufferDirect(W,N,H,V,S,fe),V.side=cn):R.renderBufferDirect(W,N,H,V,S,fe),S.onAfterRender(R,N,W,H,V,fe)}function Sl(S){let N=0;for(const W of S)W.texture!==null&&N++;return N}function _s(S,N,W){N.isScene!==!0&&(N=sn);const H=Ie.get(S),V=T.state.lights,fe=T.state.shadowsArray,Te=V.state.version,de=Q.getParameters(S,V.state,fe,N,W,T.state.lightProbeGridArray),Me=Q.getProgramCacheKey(de);let Le=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;const Ue=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=w.get(S.envMap||H.environment,Ue),H.envMapRotation=H.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Le===void 0&&(S.addEventListener("dispose",Ve),Le=new Map,H.programs=Le,H.programVariants=new Map);let Je=Le.get(Me);if(Je!==void 0){if(H.currentProgram===Je&&H.lightsStateVersion===Te)return yl(S,de),Je}else de.uniforms=Q.getUniforms(S),P!==null&&S.isNodeMaterial&&P.build(S,W,de),S.onBeforeCompile(de,R),Je=Q.acquireProgram(de,Me),Le.set(Me,Je),H.uniforms=de.uniforms;const Ae=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ae.clippingPlanes=Z.uniform),yl(S,de),H.needsLights=ld(S),H.lightsStateVersion=Te,H.needsLights&&(Ae.ambientLightColor.value=V.state.ambient,Ae.sunLights.value=V.state.sun,Ae.sunLightShadows.value=V.state.sunShadow,Ae.directionalLights.value=V.state.directional,Ae.directionalLightShadows.value=V.state.directionalShadow,Ae.spotLights.value=V.state.spot,Ae.spotLightShadows.value=V.state.spotShadow,Ae.rectAreaLights.value=V.state.rectArea,Ae.ltc_1.value=V.state.rectAreaLTC1,Ae.ltc_2.value=V.state.rectAreaLTC2,Ae.pointLights.value=V.state.point,Ae.pointLightShadows.value=V.state.pointShadow,Ae.hemisphereLights.value=V.state.hemi,Ae.sunShadowMatrix.value=V.state.sunShadowMatrix,Ae.sunShadowCascade.value=V.state.sunShadowCascade,Ae.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ae.spotLightMatrix.value=V.state.spotLightMatrix,Ae.spotLightMap.value=V.state.spotLightMap,Ae.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=Sl(T.state.lightProbeGridArray),H.currentProgram=Je,H.uniformsList=null,Je}function ad(S,N,W,H,V){const fe=Ie.get(S),Te=fe.currentProgram.id+","+H+","+V;let de=fe.programVariants.get(Te);return de===void 0?(de=_s(S,N,W),fe.programVariants.set(Te,de)):(fe.currentProgram=de,fe.uniformsList=null,fe.outputColorSpace=H,fe.toneMapping=V),de}function bl(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=Ta.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function yl(S,N){const W=Ie.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function rd(S,N,W,H,V){N.isScene!==!0&&(N=sn),Be.resetTextureUnits();const fe=N.fog,Te=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,de=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Qe.workingColorSpace,Me=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Le=w.get(H.envMap||Te,Me),Ue=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Je=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ae=!!W.morphAttributes.position,qe=!!W.morphAttributes.normal,xt=!!W.morphAttributes.color;let ot=ni;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=R.toneMapping);const rt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ot=rt!==void 0?rt.length:0,we=Ie.get(H),qt=T.state.lights;if(_t===!0&&(un===!0||S!==ee)){const lt=S===ee&&H.id===X;Z.setState(H,S,lt)}let tt=!1,Ti=!1;H.version===we.__version?we.needsLights&&we.lightsStateVersion!==qt.state.version||V.isBatchedMesh&&we.batching===!1||!V.isBatchedMesh&&we.batching===!0||V.isBatchedMesh&&we.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&we.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&we.instancing===!1||!V.isInstancedMesh&&we.instancing===!0||V.isSkinnedMesh&&we.skinning===!1||!V.isSkinnedMesh&&we.skinning===!0||V.isInstancedMesh&&we.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&we.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&we.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&we.instancingMorph===!1&&V.morphTexture!==null||we.envMap!==Le||H.fog===!0&&we.fog!==fe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Z.numPlanes||we.numIntersection!==Z.numIntersection)||we.vertexAlphas!==Ue||we.vertexTangents!==Je||we.morphTargets!==Ae||we.morphNormals!==qe||we.morphColors!==xt||we.morphTargetsCount!==Ot||we.numLightProbeGrids!==Sl(T.state.lightProbeGridArray)?tt=!0:(we.outputColorSpace!==de||we.toneMapping!==ot)&&(Ti=!0):(tt=!0,we.__version=H.version);let Bt=we.currentProgram;(tt===!0||Ti===!0)&&(Bt=Ti===!0?ad(H,N,V,de,ot):_s(H,N,V),P&&H.isNodeMaterial&&P.onUpdateProgram(H,Bt,we));let Gs=!1,oi=!1,wi=!1;const je=Bt.getUniforms(),Dt=we.uniforms;if(le.useProgram(Bt.program)&&(Gs=!0,oi=!0,wi=!0),H.id!==X&&(X=H.id,oi=!0),Gs||ee!==S){le.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),je.setValue(U,"projectionMatrix",S.projectionMatrix),je.setValue(U,"viewMatrix",S.matrixWorldInverse);const At=je.map.cameraPosition;At!==void 0&&At.setValue(U,Sn.setFromMatrixPosition(S.matrixWorld)),pt.logarithmicDepthBuffer&&je.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&je.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),ee!==S&&(ee=S,oi=!0,wi=!0)}if(we.needsLights&&(qt.state.sunShadowMap.length>0&&je.setValue(U,"sunShadowMap",qt.state.sunShadowMap,Be),qt.state.directionalShadowMap.length>0&&je.setValue(U,"directionalShadowMap",qt.state.directionalShadowMap,Be),qt.state.spotShadowMap.length>0&&je.setValue(U,"spotShadowMap",qt.state.spotShadowMap,Be),qt.state.pointShadowMap.length>0&&je.setValue(U,"pointShadowMap",qt.state.pointShadowMap,Be)),V.isSkinnedMesh){je.setOptional(U,V,"bindMatrix"),je.setOptional(U,V,"bindMatrixInverse");const lt=V.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),je.setValue(U,"boneTexture",lt.boneTexture,Be))}V.isBatchedMesh&&(je.setOptional(U,V,"batchingTexture"),je.setValue(U,"batchingTexture",V._matricesTexture,Be),je.setOptional(U,V,"batchingIdTexture"),je.setValue(U,"batchingIdTexture",V._indirectTexture,Be),je.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&je.setValue(U,"batchingColorTexture",V._colorsTexture,Be));const yn=W.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&L.update(V,W,Bt),(oi||we.receiveShadow!==V.receiveShadow)&&(we.receiveShadow=V.receiveShadow,je.setValue(U,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Dt.envMapIntensity.value=N.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=Lg()),oi){if(je.setValue(U,"toneMappingExposure",R.toneMappingExposure),we.needsLights&&od(Dt,wi),fe&&H.fog===!0&&re.refreshFogUniforms(Dt,fe),re.refreshMaterialUniforms(Dt,H,ve,Pe,T.state.transmissionRenderTarget[S.id]),we.needsLights&&we.numLightProbeGrids>0){const lt=b;let At=0;for(const Un of T.state.lightProbeGridArray)Un.texture!==null&&(lt.textures[At]=Un.texture,lt.min[At]=Un.boundingBox.min,lt.max[At]=Un.boundingBox.max,lt.resolution[At]=Un.resolution,lt.intensity[At]=Un.intensity,At++);for(const Un in lt)lt[Un].length=At;Dt.probesSH.value=lt.textures,Dt.probesMin.value=lt.min,Dt.probesMax.value=lt.max,Dt.probesResolution.value=lt.resolution,Dt.probesIntensity.value=lt.intensity}Ta.upload(U,bl(we),Dt,Be)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ta.upload(U,bl(we),Dt,Be),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&je.setValue(U,"center",V.center),je.setValue(U,"modelViewMatrix",V.modelViewMatrix),je.setValue(U,"normalMatrix",V.normalMatrix),je.setValue(U,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const lt=H.uniformsGroups;for(let At=0,Un=lt.length;At<Un;At++){const Tl=lt[At];pe.update(Tl,Bt),pe.bind(Tl,Bt)}}return Bt}function od(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function ld(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,N,W){const H=Ie.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ie.get(S.texture).__webglTexture=N,Ie.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){const W=Ie.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,W=0){j=S,K=N,z=W;let H=null,V=!1,fe=!1;if(S){const de=Ie.get(S);if(de.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(U.FRAMEBUFFER,de.__webglFramebuffer),ge.copy(S.viewport),be.copy(S.scissor),Ye=S.scissorTest,le.viewport(ge),le.scissor(be),le.setScissorTest(Ye),X=-1;return}else if(de.__webglFramebuffer===void 0)Be.setupRenderTarget(S);else if(de.__hasExternalTextures)Be.rebindTextures(S,Ie.get(S.texture).__webglTexture,Ie.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ue=S.depthTexture;if(de.__boundDepthTexture!==Ue){if(Ue!==null&&Ie.has(Ue)&&(S.width!==Ue.image.width||S.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(S)}}const Me=S.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(fe=!0);const Le=Ie.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Le[N])?H=Le[N][W]:H=Le[N],V=!0):S.samples>0&&Be.useMultisampledRTT(S)===!1?H=Ie.get(S).__webglMultisampledFramebuffer:Array.isArray(Le)?H=Le[W]:H=Le,ge.copy(S.viewport),be.copy(S.scissor),Ye=S.scissorTest}else ge.copy(De).multiplyScalar(ve).round(),be.copy(st).multiplyScalar(ve).round(),Ye=dt;if(W!==0&&(H=D),le.bindFramebuffer(U.FRAMEBUFFER,H)&&le.drawBuffers(S,H),le.viewport(ge),le.scissor(be),le.setScissorTest(Ye),V){const de=Ie.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,de.__webglTexture,W)}else if(fe){const de=N;for(let Me=0;Me<S.textures.length;Me++){const Le=Ie.get(S.textures[Me]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Me,Le.__webglTexture,W,de)}}else if(S!==null&&W!==0){const de=Ie.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,W)}X=-1};function El(S){const N=Ie.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=pt.textureFormatReadable(S.format),N.__typeReadable=pt.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,W,H,V,fe,Te,de=0){if(!(S&&S.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me){const Le=le.getBoundFramebuffer(U.READ_FRAMEBUFFER);le.bindFramebuffer(U.READ_FRAMEBUFFER,Me);try{const Ue=S.textures[de],Je=Ue.format,Ae=Ue.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);const qe=El(Ue);if(qe.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-H&&W>=0&&W<=S.height-V&&U.readPixels(N,W,H,V,ae.convert(Je),ae.convert(Ae),fe)}finally{le.bindFramebuffer(U.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,H,V,fe,Te,de=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me)if(N>=0&&N<=S.width-H&&W>=0&&W<=S.height-V){const Le=le.getBoundFramebuffer(U.READ_FRAMEBUFFER);le.bindFramebuffer(U.READ_FRAMEBUFFER,Me);const Ue=S.textures[de],Je=Ue.format,Ae=Ue.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);const qe=El(Ue);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,xt),U.bufferData(U.PIXEL_PACK_BUFFER,fe.byteLength,U.STREAM_READ),U.readPixels(N,W,H,V,ae.convert(Je),ae.convert(Ae),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(U.READ_FRAMEBUFFER,Le);const ot=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Wd(U,ot,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,xt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,fe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(xt),U.deleteSync(ot),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){const H=Math.pow(2,-W),V=Math.floor(S.image.width*H),fe=Math.floor(S.image.height*H),Te=N!==null?N.x:0,de=N!==null?N.y:0;Be.setTexture2D(S,0),le.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Te,de,V,fe),le.unbindTexture()},this.copyTextureToTexture=function(S,N,W=null,H=null,V=0,fe=0){let Te,de,Me,Le,Ue,Je,Ae,qe,xt;const ot=S.isCompressedTexture?S.mipmaps[fe]:S.image;if(W!==null)Te=W.max.x-W.min.x,de=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,Le=W.min.x,Ue=W.min.y,Je=W.isBox3?W.min.z:0;else{const je=Math.pow(2,-V);Te=Math.floor(S.width*je),de=Math.floor(S.height*je),S.isDataArrayTexture?Me=ot.depth:S.isData3DTexture?Me=Math.floor(ot.depth*je):Me=1,Le=0,Ue=0,Je=0}H!==null?(Ae=H.x,qe=H.y,xt=H.z):(Ae=0,qe=0,xt=0);const rt=ae.convert(N.format),Ot=ae.convert(N.type);let we;N.isData3DTexture?(Be.setTexture3D(N,0),we=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Be.setTexture2DArray(N,0),we=U.TEXTURE_2D_ARRAY):(Be.setTexture2D(N,0),we=U.TEXTURE_2D),le.activeTexture(U.TEXTURE0),le.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),le.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),le.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);const qt=le.getParameter(U.UNPACK_ROW_LENGTH),tt=le.getParameter(U.UNPACK_IMAGE_HEIGHT),Ti=le.getParameter(U.UNPACK_SKIP_PIXELS),Bt=le.getParameter(U.UNPACK_SKIP_ROWS),Gs=le.getParameter(U.UNPACK_SKIP_IMAGES);le.pixelStorei(U.UNPACK_ROW_LENGTH,ot.width),le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ot.height),le.pixelStorei(U.UNPACK_SKIP_PIXELS,Le),le.pixelStorei(U.UNPACK_SKIP_ROWS,Ue),le.pixelStorei(U.UNPACK_SKIP_IMAGES,Je);const oi=S.isDataArrayTexture||S.isData3DTexture,wi=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){const je=Ie.get(S),Dt=Ie.get(N),yn=Ie.get(je.__renderTarget),lt=Ie.get(Dt.__renderTarget);le.bindFramebuffer(U.READ_FRAMEBUFFER,yn.__webglFramebuffer),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let At=0;At<Me;At++)oi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.get(S).__webglTexture,V,Je+At),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.get(N).__webglTexture,fe,xt+At)),U.blitFramebuffer(Le,Ue,Le+Te,Ue+de,Ae,qe,Ae+Te,qe+de,U.DEPTH_BUFFER_BIT,U.NEAREST);le.bindFramebuffer(U.READ_FRAMEBUFFER,null),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Ie.has(S)){const je=Ie.get(S),Dt=Ie.get(N);le.bindFramebuffer(U.READ_FRAMEBUFFER,O),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let yn=0;yn<Me;yn++)oi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.__webglTexture,V,Je+yn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,je.__webglTexture,V),wi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.__webglTexture,fe,xt+yn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Dt.__webglTexture,fe),V!==0?U.blitFramebuffer(Le,Ue,Le+Te,Ue+de,Ae,qe,Ae+Te,qe+de,U.COLOR_BUFFER_BIT,U.NEAREST):wi?U.copyTexSubImage3D(we,fe,Ae,qe,xt+yn,Le,Ue,Te,de):U.copyTexSubImage2D(we,fe,Ae,qe,Le,Ue,Te,de);le.bindFramebuffer(U.READ_FRAMEBUFFER,null),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else wi?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(we,fe,Ae,qe,xt,Te,de,Me,rt,Ot,ot.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(we,fe,Ae,qe,xt,ot.width,ot.height,Me,rt,ot.data):U.texSubImage3D(we,fe,Ae,qe,xt,Te,de,Me,rt,Ot,ot):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,fe,Ae,qe,Te,de,rt,Ot,ot.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,fe,Ae,qe,ot.width,ot.height,rt,ot.data):U.texSubImage2D(U.TEXTURE_2D,fe,Ae,qe,Te,de,rt,Ot,ot);le.pixelStorei(U.UNPACK_ROW_LENGTH,qt),le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,tt),le.pixelStorei(U.UNPACK_SKIP_PIXELS,Ti),le.pixelStorei(U.UNPACK_SKIP_ROWS,Bt),le.pixelStorei(U.UNPACK_SKIP_IMAGES,Gs),fe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(we),le.unbindTexture()},this.initRenderTarget=function(S){Ie.get(S).__webglFramebuffer===void 0&&Be.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Be.setTextureCube(S,0):S.isData3DTexture?Be.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Be.setTexture2DArray(S,0):Be.setTexture2D(S,0),le.unbindTexture()},this.resetState=function(){K=0,z=0,j=null,le.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const St={regular:new Au({vertexColors:!0}),glow:new rs({vertexColors:!0,toneMapped:!1}),glowSoft:new rs({vertexColors:!0,toneMapped:!1,transparent:!0,opacity:.86,depthWrite:!1})},Rc=[{n:[1,0,0],v:[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],shade:.9},{n:[-1,0,0],v:[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],shade:.84},{n:[0,1,0],v:[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]],shade:1.08},{n:[0,-1,0],v:[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]],shade:.8},{n:[0,0,1],v:[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],shade:.98},{n:[0,0,-1],v:[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],shade:.88}];class se{constructor(){this.items=[]}box(e,t,n,s,a,r,o){return this.items.push({x:e,y:t,z:n,w:s,h:a,d:r,color:o}),this}cube(e,t,n,s){return this.box(e,t,n,1,1,1,s)}ellipsoid(e,t,n,s,a,r,o,l=null){const c=Math.ceil(s),f=Math.ceil(a),u=Math.ceil(r);for(let d=-c;d<=c;d++)for(let h=-f;h<=f;h++)for(let m=-u;m<=u;m++){if(d*d/(s*s)+h*h/(a*a)+m*m/(r*r)>1.001||l&&!l(d,h,m))continue;const p=typeof o=="function"?o(d,h,m):o;p&&this.items.push({x:e+d,y:t+h,z:n+m,w:1,h:1,d:1,color:p})}return this}flatZY(e,t,n,s=0,a=0){for(let r=0;r<t.length;r++){const o=t[r];for(let l=0;l<o.length;l++){if(o[l]===" ")continue;const c=typeof n=="function"?n(o[l],r,l):n;c&&this.items.push({x:e,y:a-r,z:s-l,w:.5,h:1,d:1,color:c})}}return this}}function Pg(i,e=1){const t=i.length,n=new Float32Array(t*36*3),s=new Float32Array(t*36*3),a=new Float32Array(t*36*3),r=new Ce;let o=0;for(let c=0;c<t;c++){const f=i[c],u=f.w*.5*e,d=f.h*.5*e,h=f.d*.5*e,m=f.x*e,x=f.y*e,p=f.z*e;r.set(f.color);const g=Math.sin(f.x*12.9898+f.y*78.233+f.z*37.719+f.w*4.1)*43758.5453,v=.93+(g-Math.floor(g))*.14;for(let A=0;A<Rc.length;A++){const b=Rc[A],C=b.shade*v,T=Math.min(1.25,r.r*C),_=Math.min(1.25,r.g*C),y=Math.min(1.25,r.b*C),F=b.v,R=[0,1,2,0,2,3];for(let E=0;E<6;E++){const P=F[R[E]];n[o]=m+P[0]*u,n[o+1]=x+P[1]*d,n[o+2]=p+P[2]*h,s[o]=b.n[0],s[o+1]=b.n[1],s[o+2]=b.n[2],a[o]=T,a[o+1]=_,a[o+2]=y,o+=3}}}const l=new tn;return l.setAttribute("position",new Mn(n,3)),l.setAttribute("normal",new Mn(s,3)),l.setAttribute("color",new Mn(a,3)),l.computeBoundingSphere(),l}const et=Kd.clamp;function Dg(i,e,t,n){return i+(e-i)*(1-Math.exp(-7*n))}function Ig(i,e){let t=(e-i)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function _i(i,e,t,n){return i+Ig(i,e)*(1-Math.exp(-t*n))}function Us(i){return i?i instanceof se?i.items:i:[]}function Pt(i,e,t){const n=Us(i),s=new Jt(Pg(n,e),t||St.regular);return s.frustumCulled=!0,s}function Xe(i,e,t,n,s=null,a={}){const r=new He;r.position.set(t[0]*e,t[1]*e,t[2]*e);const o=Us(n),l=Us(s);return o.length&&r.add(Pt(o,e,a.regularMaterial||St.regular)),l.length&&r.add(Pt(l,e,a.glowMaterial||St.glow)),i.add(r),r}function gt(i,e,t,n,s=1,a={}){const r=a.s??.65,o=a.white??"#f7fff8",l=a.black??"#07111c";i.box(e,t,n,.5,r,r*1.1,o),i.box(e+s*.3,t,n+r*.14,.32,r*.56,r*.62,l),a.brow&&i.box(e,t+r*.55,n-r*.1,.62,r*.24,r*1.15,a.brow)}function Ng(i,e,t,n,s={}){const a=s.s??.65;i.box(e,t,n,a,a,.45,s.white??"#f7fff8"),i.box(e,t-a*.04,n+.28,a*.55,a*.58,.3,s.black??"#07111c")}function gs(i,e,t,n,s,a=1){const r=new Na(e,t,n,2);return r.position.set(s[0]*a,s[1]*a,s[2]*a),i.add(r),r}function ui(i,e,t,n,s,a,r,o,l,c,f=.8){const u=Math.hypot(s,a,r)||1,d=s/u,h=a/u,m=r/u;i.box(e,t,n,Math.abs(s)>.5?f:f*.85,Math.abs(a)>.5?f:f*.85,Math.abs(r)>.5?f:f*.85,o);const x=e+d*f*.75,p=t+h*f*.75,g=n+m*f*.75,v=f*.62;(c||i).box(x,p,g,Math.abs(s)>.5?v:v*.8,Math.abs(a)>.5?v:v*.8,Math.abs(r)>.5?v:v*.8,l)}const vn={x:-44,y:-10.5,z:4},Oa=64,xi={x:0,y:-103.5,z:0},_n=[{id:"shallows",name:"Sunlit Shallows",short:"SHALLOWS",range:"0–32m",min:0,max:32,color:"#7df5e2",top:"#42b9cb",horizon:"#15758f",bottom:"#0a465e",fogNear:30,fogFar:128,hint:"A bright nursery reef. Everything here is either food or looking for food."},{id:"reef",name:"Reef Drop",short:"REEF DROP",range:"32–60m",min:32,max:60,color:"#62c6ff",top:"#1b7fa8",horizon:"#0b4a73",bottom:"#062a4b",fogNear:22,fogFar:104,hint:"The reef falls away into the rift. Fast hunters patrol the blue."},{id:"twilight",name:"Twilight Rift",short:"TWILIGHT RIFT",range:"60–90m",min:60,max:90,color:"#a39bff",top:"#123a6c",horizon:"#081d43",bottom:"#030c24",fogNear:12,fogFar:82,hint:"Sunlight is fading. Lures glow, shadows bite."},{id:"abyss",name:"Abyssal Throne",short:"ABYSSAL THRONE",range:"90m+",min:90,max:200,color:"#ff9d5c",top:"#0b1735",horizon:"#050d23",bottom:"#01040e",fogNear:9,fogFar:68,hint:"The Dreadmaw Leviathan rules here. Only a titan should knock."}];function Ba(i){for(let e=_n.length-1;e>=0;e--)if(i>=_n[e].min)return _n[e];return _n[0]}const In={shark:{name:"Fang Shark",short:"Shark",color:"#8fd8ff",icon:"jaw"},crab:{name:"Pincer Crab",short:"Crab",color:"#ff8a66",icon:"claw"},eel:{name:"Voltaic Eel",short:"Eel",color:"#ffe45c",icon:"bolt"},barracuda:{name:"Razor Barracuda",short:"Barracuda",color:"#9ff0ff",icon:"fin"},squid:{name:"Vault Squid",short:"Squid",color:"#e08cff",icon:"tentacle"},angler:{name:"Gloom Angler",short:"Angler",color:"#7df9ff",icon:"lure"},turtle:{name:"Bulwark Turtle",short:"Turtle",color:"#8be08a",icon:"shell"},puffer:{name:"Spined Puffer",short:"Puffer",color:"#ffd166",icon:"spine"},jelly:{name:"Lantern Jelly",short:"Jelly",color:"#ff8be8",icon:"core"},leviathan:{name:"Dreadmaw Leviathan",short:"Dreadmaw",color:"#ff9d5c",icon:"crown"}},il={predation:{id:"predation",name:"Predation",tag:"OFFENSE",color:"#ff8968",icon:"jaw"},locomotion:{id:"locomotion",name:"Locomotion",tag:"MOBILITY",color:"#59e6dc",icon:"fin"},defense:{id:"defense",name:"Defense",tag:"SURVIVAL",color:"#a6e86a",icon:"scale"},apex:{id:"apex",name:"Apex",tag:"ASCENSION",color:"#ffd166",icon:"crown"}},dn=[{id:"jaws",branch:"predation",tier:1,name:"Raptor Jaws",icon:"jaw",cost:1,requires:[],dna:null,desc:"A hinged predator jaw with a bite that finally means something. Every future hunter starts here.",perks:["+7 Bite Damage","+0.45m Bite Reach"]},{id:"fangs",branch:"predation",tier:2,name:"Serrated Fangs",icon:"fangs",cost:2,requires:["jaws"],dna:"shark",desc:"Shark-glass teeth that leave prey bleeding long after the first bite lands.",perks:["+10 Bite Damage","Bites cause 5 Bleed/s for 3s"]},{id:"claws",branch:"predation",tier:2,name:"Crushing Claws",icon:"claw",cost:2,requires:["jaws"],dna:"crab",desc:"Crab-plate pincers bolted to your flanks. They pinch, they crack shells, and they briefly stun.",perks:["+8 Bite Damage","+5% Damage Reduction","Bites stun for 0.6s"]},{id:"voltaic",branch:"predation",tier:3,name:"Voltaic Sac",icon:"bolt",cost:3,requires:["fangs"],dna:"eel",desc:"An eel’s bio-battery woven along your spine. Every bite arcs lightning to nearby prey.",perks:["+6 Bite Damage","Shock arcs 50% damage to 2 nearby foes"]},{id:"fins",branch:"locomotion",tier:1,name:"Hydro Fins",icon:"fin",cost:1,requires:[],dna:null,desc:"Broad, flexible fins and a deeper tail fan. The first step from drifting to hunting.",perks:["+14% Swim Speed"]},{id:"torpedo",branch:"locomotion",tier:2,name:"Torpedo Frame",icon:"torpedo",cost:2,requires:["fins"],dna:"barracuda",desc:"Barracuda muscle and a razor-keeled tail. You become the fastest thing in the water.",perks:["+24% Swim Speed","Dash cooldown reduced by 35%"]},{id:"tentacles",branch:"locomotion",tier:2,name:"Grasping Tentacles",icon:"tentacle",cost:2,requires:["fins"],dna:"squid",desc:"Squid nerve cords curl around your jaw, dragging prey closer and slowing its escape.",perks:["+0.6m Bite Reach","Bites slow prey by 40%","+15% Evolution Points"]},{id:"lure",branch:"locomotion",tier:3,name:"Abyssal Lure",icon:"lure",cost:2,requires:["fins"],dna:"angler",desc:"A glowing anglerfish lure that lights the deep and makes every kill feed you more.",perks:["+30% Evolution Points","+10% Critical Bite Chance","Bright personal glow"]},{id:"scales",branch:"defense",tier:1,name:"Iron Scales",icon:"scale",cost:1,requires:[],dna:null,desc:"Layered mineral scales that turn glancing bites into mere scratches.",perks:["+30 Max Health","+8% Damage Reduction"]},{id:"carapace",branch:"defense",tier:2,name:"Reef Carapace",icon:"shell",cost:2,requires:["scales"],dna:"turtle",desc:"A living turtle shell grafted across your back. Heavy, homely, and wonderfully hard to kill.",perks:["+30% Damage Reduction","+15 Max Health"]},{id:"spines",branch:"defense",tier:2,name:"Venom Spines",icon:"spine",cost:2,requires:["scales"],dna:"puffer",desc:"Puffer spines loaded with irritant. Anything that bites you regrets it immediately.",perks:["+20 Max Health","Attackers take 12 thorns damage"]},{id:"regen",branch:"defense",tier:3,name:"Regenerative Core",icon:"core",cost:3,requires:["scales"],dna:"jelly",desc:"A pulsing jellyfish nucleus that knits wounds shut and floods you with vitality after a kill.",perks:["+15 Max Health","Heal 10 HP per devoured creature","Regenerate 1.2 HP/s"]},{id:"titan",branch:"apex",tier:1,name:"Titan Frame",icon:"titan",cost:3,requires:[],organCount:8,dna:null,desc:"Eight organs singing in unison. Your body surges in size and power, ready to challenge the deep.",perks:["+70 Max Health","+30% Bite Damage","+15% Swim Speed","Body grows 18%"]},{id:"apex",branch:"apex",tier:2,name:"Apex Crown",icon:"crown",cost:4,requires:["titan"],dna:"leviathan",desc:"The Dreadmaw’s genetic crown. Claim it, and no creature in the ocean will ever hunt you again.",perks:["+80 Max Health","+40% Bite Damage","+20% Swim Speed","+15% Damage Reduction","ASCEND TO APEX"]}],fs=Object.fromEntries(dn.map(i=>[i.id,i])),tr={krill:{id:"krill",name:"Glow Krill",tier:0,role:"prey",zone:"shallows",habitat:"shelfWater",hp:5,damage:0,speed:3.6,radius:.55,count:13,respawn:[3,6],ep:1,dna:null,detect:13,range:0,attackCd:0,mass:.4,desc:"Tiny, luminous, and delicious. The bottom of every food chain."},fry:{id:"fry",name:"Reef Fry",tier:0,role:"prey",zone:"shallows",habitat:"shelfWater",hp:8,damage:0,speed:6.6,radius:.65,count:8,respawn:[5,9],ep:1,dna:null,detect:12,range:0,attackCd:0,mass:.6,desc:"A skittish reef grazer. One solid bite is usually enough."},needle:{id:"needle",name:"Needlejack",tier:1,role:"predator",zone:"shallows",habitat:"shelfWater",hp:26,damage:5,speed:9.2,radius:.85,count:2,respawn:[18,26],ep:2,dna:null,detect:23,range:2.1,attackCd:1.7,windup:.32,mass:1,desc:"A slender ambush hunter. At the start of your journey, you are its prey."},crab:{id:"crab",name:"Pincer Crab",tier:1,role:"defensive",zone:"shallows",habitat:"shelfFloor",hp:36,damage:6,speed:2.9,radius:1.1,count:4,respawn:[15,23],ep:3,dna:"crab",detect:9,range:2.4,attackCd:1.8,windup:.4,mass:2.2,desc:"A territorial reef crab. Its pincers carry the code for Crushing Claws."},puffer:{id:"puffer",name:"Spined Puffer",tier:1,role:"defensive",zone:"shallows",habitat:"shelfWater",hp:46,damage:3,speed:2.7,radius:1.15,count:3,respawn:[16,24],ep:3,dna:"puffer",detect:9,range:2,attackCd:2,windup:.45,mass:2,desc:"A slow, spiny balloon. Its DNA grows Venom Spines along your back."},jelly:{id:"jelly",name:"Lantern Jelly",tier:1,role:"drift",zone:"reef",habitat:"pitWater",hp:30,damage:4,speed:1.6,radius:1.15,count:4,respawn:[15,23],ep:3,dna:"jelly",detect:0,range:2.2,attackCd:0,windup:0,aura:!0,mass:1,desc:"A drifting lantern that stings anything straying too close. Harvest its Regenerative Core."},turtle:{id:"turtle",name:"Bulwark Turtle",tier:2,role:"defensive",zone:"reef",habitat:"pitWater",hp:96,damage:6,speed:4.2,radius:1.7,count:2,respawn:[20,30],ep:4,dna:"turtle",armor:.35,detect:9,range:2.7,attackCd:2.1,windup:.42,mass:4.5,desc:"A walking fortress. Cracks slowly, hits hard, and carries the Reef Carapace sequence."},barracuda:{id:"barracuda",name:"Razor Barracuda",tier:2,role:"predator",zone:"reef",habitat:"pitWater",hp:58,damage:8,speed:14,radius:1.05,count:3,respawn:[18,27],ep:4,dna:"barracuda",detect:28,range:2.6,attackCd:1.15,windup:.26,mass:1.8,desc:"A silver missile with an underbite. Outswims most young predators — and yields Torpedo Frame DNA."},eel:{id:"eel",name:"Voltaic Eel",tier:2,role:"predator",zone:"twilight",habitat:"pitWater",hp:64,damage:9,speed:12,radius:1,count:3,respawn:[18,26],ep:4,dna:"eel",detect:27,range:2.9,attackCd:1.25,windup:.28,mass:1.8,desc:"A living current. Its glowing sacs hold the secret of the Voltaic Sac."},angler:{id:"angler",name:"Gloom Angler",tier:2,role:"predator",zone:"twilight",habitat:"pitWater",hp:78,damage:11,speed:8.8,radius:1.3,count:2,respawn:[20,28],ep:4,dna:"angler",detect:21,range:3.3,attackCd:1.6,windup:.42,mass:2.8,desc:"It fishes with light. Devour it to grow an Abyssal Lure of your own."},shark:{id:"shark",name:"Fang Shark",tier:3,role:"predator",zone:"twilight",habitat:"pitWater",hp:140,damage:14,speed:13,radius:1.7,count:3,respawn:[24,34],ep:5,dna:"shark",detect:31,range:3.3,attackCd:1.45,windup:.36,mass:6,desc:"The rift’s top hunter. Its glass teeth unlock Serrated Fangs."},squid:{id:"squid",name:"Vault Squid",tier:3,role:"predator",zone:"twilight",habitat:"pitWater",hp:118,damage:11,speed:11.5,radius:1.5,count:2,respawn:[22,32],ep:5,dna:"squid",detect:27,range:3.7,attackCd:1.35,windup:.34,mass:4.5,desc:"A velvet-purple ambusher with reaching arms. Its DNA grows Grasping Tentacles."},orca:{id:"orca",name:"Dusk Orca",tier:4,role:"predator",zone:"abyss",habitat:"pitWater",hp:230,damage:19,speed:14,radius:2.2,count:1,respawn:[36,50],ep:8,dna:null,detect:38,range:3.9,attackCd:1.65,windup:.4,mass:12,desc:"The Dreadmaw’s courtier. Huge, fast, and utterly without mercy."},leviathan:{id:"leviathan",name:"Dreadmaw Leviathan",tier:5,role:"boss",zone:"abyss",habitat:"boss",hp:620,damage:24,speed:11,radius:3.7,count:1,respawn:null,ep:14,dna:"leviathan",detect:60,range:5.4,attackCd:1.75,windup:.48,armor:.08,mass:40,boss:!0,desc:"The tyrant of the Abyssal Throne. Devour it to harvest the Apex Crown sequence."}},Zi=[{at:0,label:"DRIFTING FRY"},{at:1,label:"REEF HUNTER"},{at:3,label:"RIFT STALKER"},{at:6,label:"DEEP TERROR"},{at:8,label:"TITAN FRAME"},{at:9,label:"APEX PREDATOR"}];function sl(i){const e=i.length;return i.includes("apex")?Zi[5].label:i.includes("titan")?Zi[4].label:e>=6?Zi[3].label:e>=3?Zi[2].label:e>=1?Zi[1].label:Zi[0].label}const xn=Math.PI*2;function Cc(i){let e=i>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function wa(i){const e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}function Vt(i,e){const t=Math.round(i/3)*3,n=Math.round(e/3)*3,s=Math.hypot(t,n),a=-27+Math.sin(t*.13)*1.2+Math.cos(n*.17)*1.1+Math.sin((t+n)*.07)*.8,r=-122+Math.sin(t*.21+1.3)*1.6+Math.cos(n*.19)*1.5;if(s<=25.5)return Math.round(r);if(s>=35)return Math.round(a);const o=(s-25.5)/9.5;return Math.round(r+(a-r)*wa(o))}function Ug(){const i=new se;for(let e=-21;e<=21;e++)for(let t=-21;t<=21;t++){const n=e*3,s=t*3;if(Math.hypot(n,s)>Oa)continue;const a=Vt(n,s),r=Math.sin(n*1.7+s*.9)+Math.cos(s*1.3-n*.6);let o,l;if(a>-40)r>.95?(o=r>1.55?"#7f8f95":"#5f9c72",l="#6d6f78"):(o=r>0?"#d9b97a":r>-.8?"#c8a66a":"#e3c88e",l="#a1875f");else if(a>-108){const c=Math.max(0,Math.min(1,(-a-40)/68)),f=new Ce("#536a7c"),u=new Ce("#242b58");f.lerp(u,c),o=`#${f.getHexString()}`,l=`#${f.clone().multiplyScalar(.72).getHexString()}`}else o=r>.4?"#2b3a66":r>-.6?"#1c2748":"#131b35",l="#0d1329";i.box(n,a-.9,s,2.95,1.8,2.95,o),i.box(n,a-2.7,s,2.95,1.8,2.95,l),i.box(n,a-4.5,s,2.95,1.8,2.95,l),i.box(n,a-6.3,s,2.95,1.8,2.95,l)}return Pt(i,1,St.regular)}const Ji=[{main:"#ff6f91",dark:"#d94f7c",tip:"#ffd1dd",base:"#6d5f7d"},{main:"#ff8c42",dark:"#d96a2c",tip:"#ffe3a2",base:"#6f6076"},{main:"#9d6bff",dark:"#7744d6",tip:"#e5d4ff",base:"#5e5f82"},{main:"#2ec4b6",dark:"#179c9c",tip:"#d4fff9",base:"#5d6d7c"},{main:"#f25f5c",dark:"#c23f4c",tip:"#ffd6c4",base:"#6d5d76"}];function kr(i,e,t=!1){const n=new se,s=new se;n.box(0,.25,0,2.4,1.1,2.4,e.base),n.box(.6,.75,.4,1.4,.6,1.4,"#7b6b86");const a=3+Math.floor(i()*3),r=t?7:5;for(let l=0;l<a;l++){const c=l/a*xn+i()*.7,f=r+Math.floor(i()*5),u=1.4+i()*2.5;let d=Math.cos(c)*.55,h=Math.sin(c)*.55,m=.9;for(let x=0;x<f;x++){const p=x/Math.max(1,f-1),g=x===f-1?e.tip:x%3===0?e.dark:e.main,v=.82-p*.14;if(n.box(d,m,h,v,.84,v,g),x===Math.floor(f*.55)&&i()>.25){const A=c+(i()>.5?1:-1)*(.8+i()*.5);let b=d,C=h,T=m;const _=2+Math.floor(i()*3);for(let y=0;y<_;y++)b+=Math.cos(A)*.7,C+=Math.sin(A)*.7,T+=.7,n.box(b,T,C,.66,.68,.66,y===_-1?e.tip:e.main)}m+=.82,d+=Math.cos(c)*u*p*.55,h+=Math.sin(c)*u*p*.55}(e.main==="#9d6bff"||e.main==="#2ec4b6")&&s.box(d,m-.35,h,.5,.5,.5,e.tip)}const o=new He;return o.add(Pt(n,.55,St.regular)),s.items.length&&o.add(Pt(s,.55,St.glow)),o}function Lc(i,e,t){const n=new se;return n.box(0,.3,0,4.4,.8,4.4,"#676a7e"),n.ellipsoid(0,.9,0,2.8,2,2.8,(s,a,r)=>Math.sin(s*1.7+r*1.1)+Math.cos(r*1.9-s*.7)>.5?e:t,(s,a)=>a>=-1),Pt(n,.52,St.regular)}function Pc(i,e){const t=new se,n=new se;t.box(0,.25,0,2.8,1,2.8,e.base);const s=4+Math.floor(i()*3);for(let r=0;r<s;r++){const o=i()*xn,l=.3+i()*1.1,c=Math.cos(o)*l,f=Math.sin(o)*l,u=4+Math.floor(i()*5);for(let d=0;d<u;d++){const h=.9-d*.04;t.box(c,1+d*.82,f,h,.86,h,d===u-1?e.tip:d%2?e.main:e.dark)}r%2===0&&n.box(c,1.1+u*.82,f,.45,.3,.45,e.tip)}const a=new He;return a.add(Pt(t,.5,St.regular)),n.items.length&&a.add(Pt(n,.5,St.glow)),a}function Dc(i){const e=new se,t=1.6+i()*1.8,n=1+i()*1.8;return e.ellipsoid(0,.2,0,t,n,t*(.8+i()*.3),(s,a,r)=>(s*3+r*5+a*7+60)%4===0?"#6e8394":a>=1?"#8299a5":"#566b7b",(s,a)=>a>=-1),Pt(e,.62,St.regular)}function Fg(){const i=new se,e=new se,t=["#59657f","#6d7a95","#4a5570"];for(const s of[-1,1]){for(let a=0;a<8;a++){const r=s*(4.6-Math.sin(a/8*Math.PI)*1);i.box(r,.55+a*1,0,1.35,1.02,1.35,t[(a+(s>0?1:0))%3]),a%3===0&&i.box(r+s*.3,.55+a*1,.4,1.7,.55,1,"#7b8aa3")}i.box(s*4.3,1.9,1,.5,1.6,.5,"#ff7ea1"),i.box(s*4.1,2.8,1.2,.45,1,.45,"#ffc2d4"),i.box(s*3.8,6.7,-.7,.55,1.4,.55,"#2ec4b6"),e.box(s*3.8,7.5,-.7,.4,.4,.4,"#c9fff8")}for(let s=-3.7;s<=3.7;s+=1.05){const a=Math.abs(s)<2?.2:0;i.box(s,8.85+a,0,1.05,1,1.25,t[Math.round(Math.abs(s)*2)%3])}for(const s of[-2.4,-.9,1.2,2.8]){const a=2+Math.floor(Math.abs(s)*1.2);for(let r=0;r<a;r++)i.box(s+Math.sin(r*1.3)*.25,7.9-r*.85,.25,.36,.72,.36,r%2?"#4aa87a":"#7bc47f")}const n=new He;return n.add(Pt(i,.8,St.regular)),n.add(Pt(e,.8,St.glow)),n}function Ic(i){const e=new He,t=[],n=8+Math.floor(i()*4),s=["#2c9a6b","#3eb377","#56c271","#8fd76b"];let a=e;for(let o=0;o<n;o++){const l=new He;l.position.y=o===0?.05:1.2,a.add(l),a=l,t.push(l);const c=new se;c.box(0,.6,0,.44,1.35,.44,s[o%s.length]);const f=o%2===0?1:-1;c.box(f*.65,.65,0,1.05,.24,.72,"#7bc96f"),c.box(f*1.05,.95+i()*.2,.1,.5,.55,.55,"#a4de6a"),o>1&&c.box(-f*.55,.25,.1,.8,.2,.6,"#58b96f"),l.add(Pt(c,1,St.regular))}const r=new se;return r.box(0,.85,0,.5,1.1,.5,"#9fe375"),r.box(.35,1.25,0,.45,.5,.45,"#c7ef8b"),a.add(Pt(r,1,St.regular)),{group:e,segments:t,phase:i()*xn,amp:.045+i()*.03}}function Og(i,e){const t=new He,n=new se,s=new se;n.box(0,.3,0,3.4,1.1,3.4,"#131a33");const a=2+Math.floor(i()*3);for(let r=0;r<a;r++){const o=i()*xn,l=i()*1.2;let c=Math.cos(o)*l,f=Math.sin(o)*l;const u=3+Math.floor(i()*4);for(let d=0;d<u;d++)n.box(c,.9+d*.85,f,1-d*.08,.88,1-d*.08,d%2?"#232e58":"#1a2348"),c+=(i()-.5)*.18,f+=(i()-.5)*.18;s.box(c,.9+u*.85,f,.62,.9,.62,e[0]),s.box(c+.35,.9+u*.85+.25,f,.38,.45,.38,e[1])}return t.add(Pt(n,.75,St.regular)),t.add(Pt(s,.75,St.glow)),t}function Bg(){const i=new se,e=new se,t=["#9aa9bd","#c4d0dd","#73829a"];for(let s=0;s<5;s++){const a=-5+s*2.6,r=5.4-Math.abs(s-2)*.55,o=8.5-Math.abs(s-2)*.7,l=9;for(const c of[-1,1])for(let f=0;f<=l;f++){const u=f/l,d=c*r*Math.cos(u*Math.PI*.5),h=o*Math.sin(u*Math.PI*.5)+.3;i.box(d,h,a+c*u*.45,1-u*.25,.95-u*.2,1-u*.2,t[(f+s)%3])}e.box(zg(s)*(r-.6),4.6+s%2*1.6,a,.4,.45,.45,s%2?"#7df9ff":"#ff9d5c")}for(let s=-7;s<=7;s+=1.2)i.box(0,.35,s,1.2,.62,.92,t[Math.abs(Math.round(s))%3]);const n=new He;return n.add(Pt(i,.86,St.regular)),n.add(Pt(e,.86,St.glow)),n}function zg(i){return i%2===0?1:-1}const kg=[{d:0,zone:_n[0]},{d:25,zone:_n[0]},{d:37,zone:_n[1]},{d:54,zone:_n[1]},{d:66,zone:_n[2]},{d:83,zone:_n[2]},{d:95,zone:_n[3]},{d:150,zone:_n[3]}];class Hg{constructor(e){this.canvas=e,this.renderer=new Nf({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor("#0a4a63",1),this.renderer.toneMapping=Za,this.renderer.toneMappingExposure=1.06,this.renderer.outputColorSpace=Yt,this.scene=new cf,this.scene.fog=new Jo("#15758f",30,128),this.camera=new ln(55,1,.1,260),this.camera.position.set(-44,-7,-9),this.envKeys=kg.map(t=>({d:t.d,top:new Ce(t.zone.top),horizon:new Ce(t.zone.horizon),bottom:new Ce(t.zone.bottom),fogNear:t.zone.fogNear,fogFar:t.zone.fogFar})),this._c1=new Ce,this._c2=new Ce,this._c3=new Ce,this.kelp=[],this.rays=[],this.glowMeshes=[],this.time=0,this.buildSky(),this.buildLights(),this.buildTerrainAndProps(),this.buildSurface(),this.buildRays(),this.buildParticles(),this.updateEnvironment(10,0,this.camera)}resize(e,t){this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),this.renderer.setSize(e,t,!1)}buildSky(){const e=new el(190,24,16),t=new Gn({side:Zt,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new Ce("#42b9cb")},uHorizon:{value:new Ce("#15758f")},uBottom:{value:new Ce("#0a465e")},uSun:{value:new Ce("#e8ffff")},uDay:{value:1}},vertexShader:`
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
      `});this.sky=new Jt(e,t),this.sky.renderOrder=-20,this.sky.frustumCulled=!1,this.scene.add(this.sky)}buildLights(){this.hemi=new xf("#c1f5ff","#17425a",1.75),this.scene.add(this.hemi),this.sun=new No("#e4fbff",2.6),this.sun.position.set(22,70,18),this.scene.add(this.sun),this.ambient=new Du("#3c7fa6",.5),this.scene.add(this.ambient)}buildTerrainAndProps(){const e=Cc(20261226);this.terrain=Ug(),this.terrain.frustumCulled=!1,this.scene.add(this.terrain);const t=[],n=(p,g,v,A=0)=>{const b=Vt(p,g)+A;v.position.set(p,b,g),this.scene.add(v),t.push({x:p,z:g})},s=[[-46.5,13.5,0,!1,.7],[-38.8,12,1,!0,2.2],[-51.8,10.5,2,!1,4.1],[-33.2,13.5,3,!1,1],[-42,19.5,1,!1,3.3],[-48.2,20.5,0,!0,5.2],[-37,26.5,2,!0,.4],[-52.5,27,3,!1,2.7],[-45.5,31.5,0,!0,1.5],[-33.5,34,1,!1,4.6],[-56,17,4,!1,.2],[-29.5,22,3,!1,2.9],[-47,-8,2,!1,1.1],[-39,-11,1,!0,3.8],[-53.5,-3,3,!1,5]];for(const[p,g,v,A,b]of s){const C=kr(e,Ji[v],A);C.rotation.y=b,n(p,g,C)}const a=[[-49.5,16.5,"#8fd694","#5aa979"],[-36,17.5,"#ffb36b","#f0784f"],[-43.8,25.5,"#c7a6ff","#8a63d9"]];for(const[p,g,v,A]of a)n(p,g,Lc(e,v,A));const r=[[-53,20.5,2],[-40,29.5,0],[-57,9,3],[-31.5,27.5,1]];for(const[p,g,v]of r){const A=Pc(e,Ji[v]);A.rotation.y=e()*xn,n(p,g,A)}const o=Fg();o.rotation.y=.35,n(-49.5,25.5,o);const l=[[-41,15.5,.5],[-53,13.5,.8],[-36.5,20.5,.65],[-45,23.5,.9],[-55,23,.75],[-40,33,.85],[-30.5,30,.6],[-50.5,34,.9],[-57.5,14,.7],[-33,8,.55],[-47,-5,.8],[-37.5,-8,.72],[-56,1,.66],[-41,37,.8]];for(const[p,g,v]of l){const A=Ic(e);A.group.scale.setScalar(v);const b=Vt(p,g);A.group.position.set(p,b,g),this.scene.add(A.group),this.kelp.push(A),t.push({x:p,z:g})}const c=(p,g,v)=>t.some(A=>Math.hypot(A.x-p,A.z-g)<v);let f=0,u=0;for(;f<26&&u++<400;){const p=e()*xn,g=37+e()*25,v=Math.cos(p)*g,A=Math.sin(p)*g;if(Math.hypot(v+44,A-4)<7||c(v,A,4.2))continue;const b=e();let C,T=null;b<.52?C=kr(e,Ji[Math.floor(e()*Ji.length)],e()>.7):b<.75?(T=Ic(e),T.group.scale.setScalar(.55+e()*.4),C=T.group):b<.9?C=Dc(e):C=Lc(e,"#ffb36b","#e6d08a"),C.rotation.y=e()*xn,C.position.set(v,Vt(v,A),A),this.scene.add(C),T&&this.kelp.push(T),t.push({x:v,z:A}),f++}for(let p=0;p<14;p++){const g=p/14*xn+e()*.3,v=31+e()*4,A=Math.cos(g)*v,b=Math.sin(g)*v,C=p%3===0?kr(e,Ji[p%5],!0):p%3===1?Dc(e):Pc(e,Ji[(p+2)%5]);C.position.set(A,Vt(A,b),b),C.rotation.y=e()*xn,this.scene.add(C)}const d=[["#7df9ff","#e6ffff"],["#ff8a5c","#ffe0a2"],["#c084fc","#f2e4ff"],["#62f5c8","#e6fff5"]];for(let p=0;p<11;p++){const g=p/11*xn+e()*.4,v=6+e()*19,A=Math.cos(g)*v,b=Math.sin(g)*v;if(Math.hypot(A-xi.x,b-xi.z)<5.5)continue;const C=Og(e,d[p%d.length]);C.position.set(A,Vt(A,b),b),C.rotation.y=e()*xn,this.scene.add(C)}const h=Bg();h.position.set(-1.5,Vt(-1.5,6.5),6.5),h.rotation.y=.22,this.scene.add(h);const m=new Na("#7df9ff",55,34,2);m.position.set(-10,-108,-9),this.scene.add(m);const x=new Na("#ff8a5c",50,32,2);x.position.set(9,-112,8),this.scene.add(x),this.deepLights=[m,x]}buildSurface(){const e=new ls(240,240,1,1);e.rotateX(Math.PI/2);const t=new Gn({transparent:!0,depthWrite:!1,side:cn,fog:!1,uniforms:{uTime:{value:0},uDeep:{value:new Ce("#0a6a82")},uBright:{value:new Ce("#c8fbff")},uOpacity:{value:.5}},vertexShader:`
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
      `});this.surfaceMat=t;const n=new Jt(e,t);n.position.y=2.6,n.renderOrder=-5,this.scene.add(n)}buildRays(){const e=Cc(77123),t=()=>new Gn({transparent:!0,depthWrite:!1,side:cn,blending:is,fog:!1,uniforms:{uTime:{value:0},uOpacity:{value:.7},uPhase:{value:e()*xn},uColor:{value:new Ce("#b8fbff")}},vertexShader:`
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
        `}),n=[[-44,12,6.5,55,.2],[-36,22,5,48,1],[-51,24,7.5,60,2.1],[-40,34,5.5,52,.5],[-55,8,4.5,46,1.7],[-31,15,5,50,2.6],[-47,-2,5.5,52,.9],[-39,-9,4.5,44,1.4],[-58,30,6.5,54,.1],[-28,30,5,48,2.3],[-53,40,5,46,1.1],[-36,42,6,54,.7],[-46,20,3.6,40,2.9],[24,26,6,50,.4],[34,-20,5.5,52,1.9]];for(const[s,a,r,o,l]of n){const c=t();c.uniforms.uPhase.value=l;const f=new ls(1,1,1,1),u=new Jt(f,c);u.position.set(s,2.8-o/2,a),u.scale.set(r,o,1),u.rotation.y=(e()-.5)*1.3,u.renderOrder=2,u.userData.baseYaw=u.rotation.y,u.userData.phase=l,u.userData.baseOpacity=.75+e()*.35,this.scene.add(u),this.rays.push(u)}}buildParticles(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.8)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);const s=new Su(e);s.colorSpace=Yt;const a=(r,o,l,c,f,u)=>{const d=new Float32Array(r*3),h=new Float32Array(r*3),m=[],x=[new Ce("#c9fff8"),new Ce("#8be9ff"),new Ce("#fff4c7"),new Ce("#b8c7ff")];for(let A=0;A<r;A++){d[A*3]=(Math.random()*2-1)*o,d[A*3+1]=(Math.random()*2-1)*o,d[A*3+2]=(Math.random()*2-1)*o;const b=x[Math.floor(Math.random()*x.length)];h[A*3]=b.r,h[A*3+1]=b.g,h[A*3+2]=b.b,m.push({vx:(Math.random()-.5)*.35,vy:f+Math.random()*(u-f),vz:(Math.random()-.5)*.35})}const p=new tn;p.setAttribute("position",new Mn(d,3)),p.setAttribute("color",new Mn(h,3));const g=new hf({size:l,map:s,transparent:!0,opacity:c,depthWrite:!1,blending:is,vertexColors:!0,sizeAttenuation:!0,fog:!1}),v=new Mu(p,g);return v.frustumCulled=!1,this.scene.add(v),{points:v,positions:d,data:m,half:o,count:r,geo:p}};this.dust=a(850,25,.2,.75,.12,.5),this.bubbles=a(120,22,.42,.5,.35,.9)}updateParticles(e,t){const n=s=>{const{positions:a,data:r,half:o,count:l,geo:c}=s;for(let f=0;f<l;f++){const u=r[f];let d=a[f*3]+u.vx*e,h=a[f*3+1]+u.vy*e,m=a[f*3+2]+u.vz*e;h>o&&(h-=o*2),d>o&&(d-=o*2),d<-o&&(d+=o*2),m>o&&(m-=o*2),m<-o&&(m+=o*2),a[f*3]=d,a[f*3+1]=h,a[f*3+2]=m}c.attributes.position.needsUpdate=!0,s.points.position.copy(t.position)};n(this.dust),n(this.bubbles)}updateAmbient(e,t,n,s){this.time=e;const a=wa(1-s/92);this.sky.position.copy(n.position),this.sky.material.uniforms.uTime&&(this.sky.material.uniforms.uTime.value=e),this.surfaceMat.uniforms.uTime.value=e,this.surfaceMat.uniforms.uOpacity.value=.15+a*.5;for(const r of this.rays)r.material.uniforms.uTime.value=e,r.material.uniforms.uOpacity.value=r.userData.baseOpacity*a,r.rotation.y=r.userData.baseYaw+Math.sin(e*.09+r.userData.phase)*.18,r.visible=a>.015;for(const r of this.kelp)r.segments.forEach((o,l)=>{o.rotation.z=Math.sin(e*.85+r.phase+l*.36)*r.amp*(.5+l*.11),o.rotation.x=Math.cos(e*.7+r.phase*1.3+l*.3)*r.amp*.6});this.deepLights&&(this.deepLights[0].intensity=48+Math.sin(e*1.7)*10,this.deepLights[1].intensity=44+Math.sin(e*1.3+1.5)*10),this.updateParticles(t,n)}updateEnvironment(e,t,n){const s=this.envKeys;let a=s[0],r=s[s.length-1];for(let u=0;u<s.length-1;u++)if(e>=s[u].d&&e<=s[u+1].d){a=s[u],r=s[u+1];break}e<=s[0].d&&(r=a),e>=s[s.length-1].d&&(a=r);const o=a===r?0:Math.max(0,Math.min(1,(e-a.d)/(r.d-a.d)));this._c1.copy(a.top).lerp(r.top,o),this._c2.copy(a.horizon).lerp(r.horizon,o),this._c3.copy(a.bottom).lerp(r.bottom,o);const l=this.sky.material.uniforms;l.uTop.value.copy(this._c1),l.uHorizon.value.copy(this._c2),l.uBottom.value.copy(this._c3);const c=wa(1-e/92);l.uDay.value=.15+c*.85,this.scene.fog.color.copy(this._c2),this.scene.fog.near=a.fogNear+(r.fogNear-a.fogNear)*o,this.scene.fog.far=a.fogFar+(r.fogFar-a.fogFar)*o,this.renderer.setClearColor(this._c2,1);const f=Math.max(0,Math.min(1,e/105));this.hemi.intensity=1.85-f*1.15,this.hemi.color.setRGB(.76-f*.5,.96-f*.44,1-f*.26),this.hemi.groundColor.setRGB(.09-f*.04,.26-f*.14,.35-f*.1),this.sun.intensity=2.7*(1-wa(f*1.25))+.18,this.ambient.intensity=.5-f*.12}render(){this.renderer.render(this.scene,this.camera)}}function Uf(i=[]){const e=E=>i.includes(E),n=(e("titan")?1.18:1)*(e("apex")?1.16:1),s=new He,a=new He;s.add(a);const r=new se,o=new se,l=(E,P=0)=>2.05*Math.sqrt(Math.max(.06,1-(P/1.9)**2-(E/4)**2)),c=E=>1.9*Math.sqrt(Math.max(.04,1-(E/4)**2));r.ellipsoid(0,0,0,2.05,1.9,4,(E,P,D)=>P<=-1?P===-2?"#ffd48f":"#ffe8b0":P>=1?D>2?"#118896":"#0d7a8a":D<-2?"#15a6a3":"#19c4b5");for(const E of[-1,1])r.box(E*1.95,-.15,-.4,.42,.5,2.7,"#6ff3df"),r.box(E*1.35,-.45,3.05,.5,.75,.75,"#22cbbc");if(r.box(0,0,4.2,1.15,.9,.55,"#0f8493"),r.box(0,.2,4.42,.55,.35,.25,"#ffd166"),gt(r,1.58,.8,2.2,1,{s:.86,brow:"#0a5d6b"}),gt(r,-1.58,.8,2.2,-1,{s:.86,brow:"#0a5d6b"}),r.box(0,2.15,.1,.5,1.3,1.6,"#ff9f43"),r.box(0,2.98,-.28,.5,.95,1.05,"#ffb454"),r.box(0,3.62,-.62,.48,.6,.6,"#ffd166"),r.box(0,-2.18,-1.9,.45,.75,1,"#ff9f43"),e("fins")&&(r.box(0,2.3,.25,.55,1.5,2.3,"#ff9f43"),r.box(0,3.25,-.2,.52,1.1,1.5,"#ffb454"),r.box(0,4.05,-.65,.5,.85,.9,"#ffd166"),r.box(.32,2.75,-.15,.2,.95,1.2,"#59e6dc"),r.box(-.32,2.75,-.15,.2,.95,1.2,"#59e6dc")),e("torpedo")&&(r.box(0,2.05,-2.2,.5,.95,1.4,"#0c6b78"),r.box(0,2.65,-2.65,.48,.9,.85,"#59e6dc"),r.box(0,1.95,3.35,.5,.7,.9,"#0c6b78")),e("scales")){[-2.45,-1.35,-.25,.85].forEach((P,D)=>{for(const O of[-1,1])r.box(O*(l(P,.3)-.05),.25,P,.55,.95,.92,D%2?"#8fc2d2":"#c4e8ef"),r.box(O*(l(P,.3)-.06),.66,P+.05,.5,.26,.62,"#e9fbff")});for(const P of[-1.7,-.6,.5,1.5])r.box(0,c(P)+.12,P,1.1,.3,.7,"#a8d8e4")}if(e("carapace")){r.box(0,2.05,-.65,4.3,.75,4.9,"#3b8a62"),r.box(0,2.55,-.85,3.35,.62,3.75,"#4fa574"),r.box(0,2.98,-1.05,2.15,.5,2.55,"#6cc18d"),r.box(1.1,2.8,-.5,.75,.2,1,"#2f7354"),r.box(-1.1,2.8,-.5,.75,.2,1,"#2f7354"),r.box(0,2.8,.55,.8,.22,.9,"#2f7354");for(const E of[-1,1])r.box(E*2.3,1.85,-.65,.5,.8,5.05,"#d9b56b"),r.box(E*2.3,1.35,-.4,.38,.35,3.8,"#ffe0a0"),r.box(E*1.85,2.42,-.65,.42,.5,4.3,"#2e6f50");r.box(0,1.72,1.95,4.3,.62,.5,"#d9b56b"),r.box(0,1.72,-3.1,4,.58,.48,"#d9b56b")}if(e("spines")){for(const E of[-2.55,-1.85,1.35,2.2])r.box(0,c(E)+.55,E,.58,1,.58,"#a6e86a"),o.box(0,c(E)+1.28,E,.36,.58,.36,"#f4ff9a");for(const E of[-2.15,-1,.35,1.5])for(const P of[-1,1]){const D=l(E,.1);r.box(P*(D+.18),.2,E,.75,.55,.55,"#8fd44c"),o.box(P*(D+.72),.2,E,.5,.42,.42,"#efff9c")}}if(e("regen")){for(const E of[-1.85,-.65,.55,1.6])for(const P of[-1,1]){const D=l(E,-.95);r.box(P*(D+.02),-.95,E,.38,.7,.72,"#2b9d85"),o.box(P*(D+.18),-.95,E,.3,.45,.46,"#8bffde")}o.box(0,c(-2.3)+.25,-2.3,.55,.42,.6,"#8bffde")}if(e("voltaic")&&[-2.4,-1.3,-.2,.9].forEach((P,D)=>{for(const O of[-1,1]){const G=l(P,.6);r.box(O*(G+.02),.55,P,.42,.72,.76,"#0b5666"),o.box(O*(G+.2),.55,P,.36,.48,.5,D%2?"#ffe45c":"#7df9ff")}r.box(0,c(P)+.18,P,.5,.42,.64,"#0b5666"),o.box(0,c(P)+.42,P,.36,.34,.44,D%2?"#7df9ff":"#ffe45c")}),e("titan"))for(const E of[-1,1])r.box(E*1.55,2.15,2.55,.55,.95,1.05,"#e2a93d"),r.box(E*1.62,2.88,2.28,.48,.88,.72,"#ffd166"),o.box(E*1.66,3.45,2.1,.4,.4,.48,"#fff0a8"),r.box(E*(l(1.7,.2)+.08),-.1,1.55,.42,.95,.9,"#e2a93d"),r.box(E*(l(1.7,.2)+.15),.45,1.55,.42,.32,.6,"#ffe089");if(e("apex")){r.box(0,2.5,1.8,2.15,.45,1.25,"#ffd166"),r.box(0,2.36,2.34,2.2,.28,.25,"#fff0a8");for(const E of[-.82,0,.82])r.box(E,3.02,1.8,.46,.8,.85,"#ffdf80"),o.box(E,3.52,1.8,.34,.32,.34,"#fff7c9");for(const E of[-2.45,-1.35,-.25,.85])for(const P of[-1,1])o.box(P*(l(E,.15)+.16),.15,E,.28,.4,.62,"#ffd166")}const f=new se,u=new se;f.box(0,0,-.45,1,1.45,1.25,"#128f96");const d=e("fins");f.box(0,0,-1.3,.55,d?2.7:2.2,1,"#ff9f43"),f.box(0,-.15,-2.05,.55,d?3.9:3.1,1,"#ffb04e"),f.box(0,-.4,-2.8,.5,d?3.7:2.8,.85,"#ffc45e"),f.box(0,-.75,-3.45,.46,d?2:1.4,.72,"#ffd77a"),d&&(u.box(.32,0,-2.25,.24,2.9,1.4,"#59e6dc"),u.box(-.32,0,-2.25,.24,2.9,1.4,"#59e6dc")),e("torpedo")&&(f.box(0,2.7,-2.55,.46,1.05,1.6,"#59e6dc"),f.box(0,-2.95,-2.55,.46,1.05,1.6,"#59e6dc"),u.box(0,.4,-3.85,.34,.8,1.2,"#b8fff4")),e("apex")&&u.box(0,0,-2.9,.3,1.5,1.6,"#fff1b8");const h=Xe(a,.25,[0,0,-3.7],f,u);function m(E){const P=new se,D=new se;return e("fins")?(P.box(E*.8,-.15,-.15,1.4,.42,1.6,"#ff9f43"),P.box(E*1.6,-.42,-.55,1.5,.38,1.5,"#ffb454"),P.box(E*2.35,-.7,-1.05,1.25,.34,1.25,"#59e6dc"),e("torpedo")&&P.box(E*3.05,-.9,-1.55,.95,.3,.95,"#e9fffb")):(P.box(E*.55,-.35,-.2,1.1,.42,1.2,"#ff9f43"),P.box(E*1.15,-.75,-.55,.9,.36,.95,"#ffbe55")),Xe(a,.25,[E*1.82,-.5,1.2],P,D)}const x=m(1),p=m(-1);let g=null;if(e("jaws")){const E=new se,P=e("fangs");r.box(0,.62,4.55,2.4,.85,1.5,"#0e8290"),r.box(0,1.12,4.2,1.35,.55,1.1,"#0c6f7e"),r.box(0,1.38,4.58,1,.22,.7,"#6ff3df");for(const D of[-1,1]){r.box(D*1.06,.12,4.5,.36,.5,1.75,"#0a6271");for(const O of[4.25,4.9])r.box(D*.78,.1,O,.3,P?.72:.42,.32,"#fffdf0")}for(const D of[-.38,0,.38])r.box(D,.1,5.18,.3,P?.8:.45,.32,"#fffdf0");E.box(0,-.2,.9,2.2,.75,2.3,"#0e8290"),E.box(0,-.56,.75,1.7,.32,1.9,"#ffe8b0");for(const D of[-1,1]){E.box(D*.95,.18,1,.36,.36,2.1,"#0a6271");for(const O of[.95,1.6])E.box(D*.68,.36,O,.3,P?.78:.46,.32,"#fffdf0")}for(const D of[-.36,.36])E.box(D,.36,1.92,.3,P?.86:.5,.32,"#fffdf0");g=Xe(a,.25,[0,-.78,3.15],E)}const v=[];if(e("claws"))for(const E of[-1,1]){const P=new se,D=new se;P.box(E*.45,0,.35,1.1,.85,1.4,"#ff7a59"),P.box(E*.98,.15,1.25,1.45,1.25,1.3,"#e64f3d"),P.box(E*.55,.95,1.95,.6,.55,1.45,"#ff8a66"),P.box(E*1.36,-.5,2,.6,.55,1.5,"#c93b31"),P.box(E*.5,.95,2.82,.5,.45,.68,"#ffe0b2"),P.box(E*1.32,-.48,2.86,.5,.45,.68,"#ffe0b2"),D.box(E*.98,.55,1.25,.3,.3,.8,"#ffb26b"),v.push({side:E,node:Xe(a,.25,[E*2.05,-.6,2.55],P,D)})}const A=[];e("tentacles")&&[{side:1,pivot:[1.3,-1.35,2]},{side:-1,pivot:[-1.3,-1.35,2]},{side:1,pivot:[1.5,-1.65,.6]},{side:-1,pivot:[-1.5,-1.65,.6]}].forEach((P,D)=>{const O=new se,G=new se;for(let K=0;K<5;K++){const z=P.side*(.14*K+.07*K*K),j=-.05-.13*K*K,X=-.5-K*.76,ee=K%2?"#c084fc":"#a855f7";K>=3?G.box(z,j,X,.42,.42,.7,K===4?"#7df9ff":"#e9d5ff"):O.box(z,j,X,.46,.46,.72,ee)}A.push({side:P.side,index:D,node:Xe(a,.25,P.pivot,O,G)})});let b=null;if(e("lure")){const E=new se,P=new se;E.box(0,.45,.25,.36,.95,.36,"#0c6b78"),E.box(0,1.2,.65,.34,.8,.34,"#128594"),E.box(0,1.82,1.15,.32,.55,.52,"#1eb5a8"),P.box(0,2.15,1.75,.92,.92,.92,"#ffe86b"),P.box(0,2.15,2.25,.48,.48,.48,"#ffffff"),b=Xe(a,.25,[0,2,2.3],E,P),gs(b,"#ffe86b",10,12,[0,2.15,2.1])}let C=null;if(e("apex")){const E=new Ja(2.6,3,40,1);E.rotateX(-Math.PI/2);const P=new rs({color:"#ffd166",transparent:!0,opacity:.55,side:cn,depthWrite:!1,blending:is,toneMapped:!1});C=new Jt(E,P),C.position.y=-2.2*.25,C.scale.set(1,1,1.25),a.add(C);const D=new Jt(E.clone(),P.clone());D.material.opacity=.28,D.material.color.set("#7df9ff"),D.position.y=.2*.25,D.rotation.x=Math.PI/2,D.scale.set(.72,.72,1.5),D.name="halo",a.add(D)}s.scale.setScalar(n);let T=0,_=0;function y(E,P,D={}){const O=Math.min(1.6,D.speed??.3);T>0&&(T=Math.max(0,T-P*4.2)),_>0&&(_=Math.max(0,_-P*4.5));const G=Math.sin(Math.min(1,T)*Math.PI),K=_;a.position.y=Math.sin(E*2.25)*.075+Math.sin(E*4.6)*.022*O,a.position.x=K>0?Math.sin(E*68)*.07*K:0,a.rotation.z=Math.sin(E*1.65)*.04,a.rotation.x=Math.sin(E*1.3)*.018;const z=5+O*6;h.rotation.y=Math.sin(E*z)*(.26+O*.3)+Math.sin(E*z*.5)*.07,h.rotation.x=Math.sin(E*2.4)*.025;const j=Math.sin(E*(3.4+O*3.6))*(.28+O*.12);if(x.rotation.z=j-G*.45,p.rotation.z=-j+G*.45,x.rotation.y=-.15-O*.12,p.rotation.y=.15+O*.12,g&&(g.rotation.x=.05+Math.sin(E*1.7)*.025+G*.72),v.forEach(({side:X,node:ee})=>{ee.rotation.y=X*(.12-G*.42)+Math.sin(E*2.6+X)*.05,ee.rotation.x=-.1+Math.sin(E*3.1+X*.6)*.06-G*.22}),A.forEach(({side:X,index:ee,node:ge})=>{ge.rotation.y=Math.sin(E*3.1+ee*1.35)*.2+X*(.05+G*.28),ge.rotation.x=Math.cos(E*2.5+ee*.9)*.16-.05+G*.25}),b&&(b.rotation.z=Math.sin(E*2)*.13,b.rotation.x=Math.sin(E*1.6+.5)*.09),C){C.rotation.y=E*.8,C.material.opacity=.42+Math.sin(E*3)*.12;const X=C.parent?.getObjectByName("halo");X&&(X.rotation.z=-E*.5)}}function F(){T=1}function R(){_=1}return{group:s,bob:a,unit:.25,size:n,radius:1*n,height:2.45*n,animate:y,playBite:F,playHurt:R}}const Gg=Math.PI*2,nn=()=>Math.random()*Gg;function Ft(i,e,t,n,s={}){e&&Us(e).length&&i.add(Pt(e,n,s.regularMaterial||St.regular)),t&&Us(t).length&&i.add(Pt(t,n,s.glowMaterial||St.glow))}function Ff(i,e,t,n=.35){i.rotation.y=Math.sin(e*(4.8+t*5.5))*(n*(.65+t*.5))}function Vg(){const e=new He,t=new He;e.add(t);const n=nn(),s=new se,a=new se;return s.ellipsoid(0,0,0,1.25,.95,2.1,(r,o)=>o>=1?"#ff8f7a":o<=-1?"#ffd0a0":"#ffb36b"),s.box(0,.9,.1,1.6,.35,1.6,"#ff7f6e"),gt(s,.95,.35,1.05,1,{s:.42,white:"#fff7ea"}),gt(s,-.95,.35,1.05,-1,{s:.42,white:"#fff7ea"}),s.box(.45,1.2,1.25,.16,1,.16,"#ffd2a6"),s.box(.8,1.05,1.15,.14,.8,.14,"#ffd2a6"),s.box(0,.45,-2.3,.5,.5,.75,"#ff8f7a"),s.box(0,-.4,-2.3,.5,.5,.75,"#ffb36b"),a.box(0,.15,0,.55,.34,1.3,"#9ffcff"),a.box(0,.25,-1.65,.36,.3,.55,"#9ffcff"),Ft(t,s,a,.17),{group:e,unit:.17,radius:.5,height:.45,length:.8,animate(r,o,l={}){const c=l.speed??.4;t.position.y=Math.sin(r*3.1+n)*.06,t.rotation.z=Math.sin(r*4.2+n)*.16,t.rotation.y=Math.sin(r*(3.5+c*3)+n)*.2},playAttack(){},playHurt(){}}}function Wg(){const e=new He,t=new He;e.add(t);const n=new se,s=new se,a=nn();n.ellipsoid(0,0,0,1.4,1.45,2.7,(u,d,h)=>d<=-1?"#fff1cc":d>=1?"#f7a93b":d===0&&Math.abs(h)<=2?"#5ce6dc":"#ffd166"),gt(n,1.12,.3,1.25,1,{s:.66,brow:"#9b5a17"}),gt(n,-1.12,.3,1.25,-1,{s:.66,brow:"#9b5a17"}),n.box(0,.1,2.85,.75,.65,.45,"#f4a636"),n.box(0,1.85,-.15,.45,.85,1.3,"#ff8b4a"),n.box(0,2.4,-.45,.42,.55,.7,"#ffd166");const r=new se;r.box(0,0,-.3,.8,1,.9,"#f4a636"),r.box(0,0,-1.05,.5,2.1,.8,"#ff8b4a"),r.box(0,0,-1.75,.48,2.8,.7,"#ffb24d"),r.box(0,0,-2.35,.44,1.5,.6,"#ffd166");const o=Xe(t,.18,[0,0,-2.45],r);function l(u){const d=new se;return d.box(u*.55,-.3,-.1,.9,.34,.9,"#ff8b4a"),d.box(u*1.1,-.62,-.4,.8,.3,.75,"#ffd166"),Xe(t,.18,[u*1.2,-.25,1],d)}const c=l(1),f=l(-1);return Ft(t,n,s,.18),{group:e,unit:.18,radius:.62,height:.7,length:1.25,animate(u,d,h={}){const m=h.speed??.4;t.position.y=Math.sin(u*2.8+a)*.07,t.rotation.z=Math.sin(u*2.1+a)*.05,Ff(o,u,m,.45);const x=Math.sin(u*(4+m*3)+a)*.35;c.rotation.z=x,f.rotation.z=-x},playAttack(){},playHurt(){}}}function Xg(){const e=new He,t=new He;e.add(t);const n=new se,s=new se,a=nn();let r=0;n.ellipsoid(0,0,0,1.25,1.3,4.5,(m,x,p)=>x<=-1?"#eef9ff":x>=1?"#1d4b88":x===0&&Math.abs(p)<=3?"#ff5f6d":p>2?"#6fc3dc":"#97d5e9"),n.box(0,.05,4.9,.72,.62,1.1,"#8fd0e4"),n.box(0,.5,4.4,.4,.3,1.6,"#1d4b88"),gt(n,.98,.5,3.3,1,{s:.7,brow:"#163a63"}),gt(n,-.98,.5,3.3,-1,{s:.7,brow:"#163a63"}),n.box(0,1.7,.2,.45,.95,1.7,"#ff5f6d"),n.box(0,2.25,-.15,.42,.6,1,"#ffb04e"),n.box(0,1.45,-2.6,.42,.7,1,"#ff5f6d");const o=new se;o.box(0,-.25,.85,1.75,.6,2,"#2a6096"),o.box(0,-.5,.7,1.25,.3,1.6,"#eaf8ff");for(const m of[-.5,0,.5])o.box(m,.25,1.45,.25,.65,.26,"#fff8e6");for(const m of[-.5,.5])o.box(m,.2,.75,.25,.5,.26,"#fff8e6");const l=Xe(t,.21,[0,-.7,3.15],o);for(const m of[-.45,0,.45])n.box(m,-.72,4.75,.25,.5,.24,"#fff8e6");const c=new se;c.box(0,0,-.35,.95,1.2,1,"#2a6096"),c.box(0,1,-1.15,.55,2,1,"#ff5f6d"),c.box(0,2.15,-1.75,.48,1.35,.8,"#ff8a5c"),c.box(0,-.95,-1.2,.55,2.1,1,"#ff5f6d"),c.box(0,-2.05,-1.8,.48,1.3,.8,"#ff8a5c");const f=Xe(t,.21,[0,0,-4.2],c);function u(m){const x=new se;return x.box(m*.6,-.3,-.25,1.1,.36,1.5,"#ff5f6d"),x.box(m*1.35,-.6,-.85,.9,.32,1.1,"#ffb04e"),Xe(t,.21,[m*1.15,-.25,1.3],x)}const d=u(1),h=u(-1);return Ft(t,n,s,.21),{group:e,unit:.21,radius:.85,height:1,length:2.2,animate(m,x,p={}){const g=p.speed??.5;r=Math.max(0,r-x*3.4);const v=Math.sin(Math.min(1,r)*Math.PI);t.position.y=Math.sin(m*2.6+a)*.06,t.rotation.z=Math.sin(m*1.9+a)*.04,f.rotation.y=Math.sin(m*(5.5+g*6)+a)*(.4+g*.25+v*.25),d.rotation.z=Math.sin(m*3.5+a)*.25-v*.3,h.rotation.z=-Math.sin(m*3.5+a)*.25+v*.3,l.rotation.x=.05+v*.6},playAttack(){r=1},playHurt(){}}}function qg(){const e=new He,t=new He;e.add(t);const n=new se,s=new se,a=nn();let r=0;n.ellipsoid(0,0,0,3.2,1.35,2.7,(f,u,d)=>u<=-1?"#ffe0ad":u>=1?(f+d+20)%3===0?"#e8492f":"#ff8a5e":(f*2+d+30)%5===0?"#ff7a54":"#f25c3e");for(const[f,u]of[[-1.5,-.6],[0,.6],[1.5,-.7]])n.box(f,1.65,u,.6,.45,.6,"#c93b2c");n.box(0,-.5,2.72,1.25,.45,.35,"#ffe0ad");for(const f of[-1,1])n.box(f*1.2,1.6,1.5,.48,.95,.48,"#ff8a66"),Ng(n,f*1.2,2.3,1.75,{s:.62}),n.box(f*1.2,2.68,1.72,.7,.2,.3,"#9e2f2a");for(const f of[-1,1])for(const u of[-1.75,-.1,1.5])n.box(f*3.45,-.05,u,1.3,.55,.62,"#c9472f"),n.box(f*4.1,-1.1,u,.64,1.8,.56,"#ff815d"),n.box(f*4.4,-2.2,u+.15,.8,.5,1.05,"#ffd9a6");function o(f){const u=new se,d=new se;return u.box(f*.65,-.05,.5,1.4,1,1.4,"#ff7a59"),u.box(f*1,.3,1.5,1.9,1.5,1.65,"#e64f3d"),u.box(f*.6,1.28,2.35,.72,.68,1.65,"#ff9a6e"),u.box(f*1.58,-.5,2.35,.72,.68,1.75,"#c93b31"),u.box(f*.52,1.28,3.32,.58,.52,.75,"#ffe3b8"),u.box(f*1.52,-.5,3.36,.58,.52,.75,"#ffe3b8"),d.box(f*.95,.65,1.5,.3,.32,.75,"#ffb26b"),Xe(t,.25,[f*3,.15,1.25],u,d)}const l=o(1),c=o(-1);return Ft(t,n,s,.25),{group:e,unit:.25,radius:1.15,height:1,length:2.7,animate(f,u,d={}){r=Math.max(0,r-u*2.8);const h=Math.sin(Math.min(1,r)*Math.PI),m=Math.pow(Math.max(0,Math.sin(f*1.3+a)),8),x=Math.max(h,m*.7);t.position.y=Math.sin(f*2.2+a)*.035,t.rotation.z=Math.sin(f*1.4+a)*.025,l.rotation.y=-.1-x*.35,c.rotation.y=.1+x*.35,l.rotation.x=-.08-x*.28,c.rotation.x=-.08-x*.28},playAttack(){r=1},playHurt(){}}}function $g(){const e=new He,t=new He;e.add(t);const n=new se,s=new se,a=nn();let r=0,o=0;n.ellipsoid(0,0,0,2.7,2.5,2.7,(m,x,p)=>x<=-1?"#fff2cc":x>=1?Math.abs(m)===1&&Math.abs(p)===1||m===2&&p===0||m===0&&p===2?"#e8a12f":"#ffd166":(m+p+20)%4===0?"#f2b142":"#ffc957");const l=[0,1,0];ui(n,0,2.95,0,...l,"#ffe28a","#f8ffb0",s,.95);for(const m of[-1,1])ui(n,m*1.35,2.55,1.05,...l,"#ffe28a","#f8ffb0",s,.85),ui(n,m*1.35,2.55,-1.05,...l,"#ffe28a","#f8ffb0",s,.85),ui(n,m*2.95,.55,0,m,0,0,"#ffd166","#f6ff9a",s,.85),ui(n,m*2.7,-.65,1.25,m,0,0,"#ffd166","#f6ff9a",s,.8),ui(n,m*2.7,-.65,-1.25,m,0,0,"#ffd166","#f6ff9a",s,.8),ui(n,m*1.2,-2.35,-.9,0,-1,0,"#ffe28a","#f8ffb0",s,.75);ui(n,0,-2.8,.4,0,-1,0,"#ffe28a","#f8ffb0",s,.85),gt(n,1.55,.95,2.05,1,{s:.86,brow:"#b06e1e"}),gt(n,-1.55,.95,2.05,-1,{s:.86,brow:"#b06e1e"}),n.box(0,-.5,2.72,.8,.6,.5,"#ff8a5c"),n.box(0,-.82,2.76,1.2,.34,.42,"#fff0c2");const c=new se;c.box(0,0,-.3,.85,1,.85,"#f2a43a"),c.box(0,0,-1.05,.5,1.9,.8,"#ffb454"),c.box(0,0,-1.7,.46,2.5,.65,"#ffd166");const f=Xe(t,.25,[0,0,-2.35],c);function u(m){const x=new se;return x.box(m*.45,-.15,-.25,.9,.36,.95,"#ff9f43"),x.box(m*.95,-.4,-.6,.7,.32,.75,"#ffd166"),Xe(t,.25,[m*2.25,-.4,.35],x)}const d=u(1),h=u(-1);return Ft(t,n,s,.25),{group:e,unit:.25,radius:1.15,height:1.1,length:1.7,animate(m,x,p={}){r=Math.max(0,r-x*2.2),o>0&&(o=Math.max(0,o-x*1.5));const g=Math.sin(Math.min(1,r)*Math.PI)*.16+o*.1;t.scale.setScalar(1+g+Math.sin(m*2.1+a)*.025),t.position.y=Math.sin(m*1.8+a)*.08,t.rotation.z=Math.sin(m*1.3+a)*.05,Ff(f,m,p.speed??.25,.3);const v=Math.sin(m*3.2+a)*.3;d.rotation.z=v,h.rotation.z=-v},playAttack(){r=1,o=1},playHurt(){o=1}}}function Yg(){const e=new He,t=new He;e.add(t);const n=nn(),s=new se;s.ellipsoid(0,.35,0,2.7,2,2.7,(f,u,d)=>u>=2?"#ffe0fd":(f+d+u+40)%5===0?"#8bfbff":u<=-1?"#9a5cff":f>0?"#ff7be5":"#c86bff",(f,u)=>u>=-1),Ft(t,null,s,.25,{glowMaterial:St.glowSoft});const a=new se;a.ellipsoid(0,.25,0,.9,.8,.9,"#fff3a6"),Ft(t,null,a,.25);const r=[];[-2.1,-1.05,0,1.05,2.1].forEach((f,u)=>{const d=new se,h=new se,m=u===2?6:u%2===0?5:4;for(let x=0;x<m;x++){const p=x<2?"#ff7be5":x<m-1?"#c06bff":"#7df9ff",g=[f*.06*x,-.55-x*.72,.12*Math.sin(x*1.3+u),.42,.72,.42,p];x>=m-1?h.box(...g):d.box(...g)}r.push({i:u,node:Xe(t,.25,[f,-.55,0],d,h),x:f})});const l=new se;for(const[f,u]of[[-2.5,.9],[2.5,.9],[-2.5,-.9],[2.5,-.9],[-1.6,2],[1.6,2]])l.box(f,-1.15,u,.38,1.1,.38,"#b46cff");Ft(t,l,null,.25);const c=gs(t,"#ff7be5",11,12,[0,.2,0]);return{group:e,unit:.25,radius:1.15,height:1.35,length:1.6,animate(f,u,d={}){const h=Math.sin(f*2.2+n);t.position.y=Math.sin(f*1.45+n)*.2,t.scale.set(1+h*.035,1+h*.09,1+h*.035),t.rotation.z=Math.sin(f*.9+n)*.06,r.forEach(({i:m,node:x,x:p})=>{x.rotation.x=Math.sin(f*2.6+m*.9+n)*.2,x.rotation.z=Math.sin(f*1.9+m*1.1+n)*.12+p*.02}),c.intensity=9+h*4},playAttack(){},playHurt(){}}}function Kg(){const e=new He,t=new He;e.add(t);const n=new se,s=nn();let a=0;n.ellipsoid(0,.55,0,3.4,1.5,4.2,(x,p,g)=>p<=-1?"#d9b56b":(x+2*g+60)%3===0?"#2e744a":(x*g+40)%2===0?"#3f8f5d":"#63ad78",(x,p)=>p>=-1),n.ellipsoid(0,-.72,0,2.95,.85,3.75,(x,p,g)=>p<=-1?"#fff0c9":"#f2d9a0");for(const x of[-1,1])for(const p of[-2.6,-.9,.8,2.5])n.box(x*3.05,.2,p,.6,.72,1.3,"#d9b56b"),n.box(x*3.13,.2,p,.25,.36,.65,"#ffe4a6");n.box(0,-.25,3.75,1.8,1.25,1.25,"#4f9d6b"),n.ellipsoid(0,-.1,4.95,1.45,1.3,1.65,(x,p,g)=>p<=-1?"#f2d9a0":p>=1?"#3f8a5c":"#5aa877"),gt(n,1.38,.3,5.95,1,{s:.66,brow:"#275a3e"}),gt(n,-1.38,.3,5.95,-1,{s:.66,brow:"#275a3e"}),n.box(0,-.72,6.45,.85,.35,.4,"#2f6246"),n.box(1.7,1.95,.8,.55,.35,.55,"#d9b56b"),n.box(-1.2,2,-1.6,.5,.32,.5,"#d9b56b");function r(x,p){const g=new se;return p?(g.box(x*.9,-.05,-.1,2,.5,1.75,"#3f9b84"),g.box(x*2.25,-.15,-.55,1.8,.42,1.55,"#54b89a"),g.box(x*3.3,-.25,-.95,1.1,.34,1.05,"#7fd9b6")):(g.box(x*.7,-.05,-.25,2.2,.45,1.35,"#3f9b84"),g.box(x*1.9,-.15,-.85,1.45,.36,1.15,"#62c4a3"),g.box(x*2.65,-.22,-1.25,.8,.3,.85,"#8ce2c1")),Xe(t,.27,[x*(p?2.9:2.45),-.35,p?2.45:-2.55],g)}const o=r(1,!0),l=r(-1,!0),c=r(1,!1),f=r(-1,!1),u=new se;u.box(0,0,-.4,.65,.55,1,"#4f9d6b");const d=Xe(t,.27,[0,-.2,-4],u),h=new se;h.box(0,-.2,.55,1,.36,.95,"#4f9d6b"),h.box(0,.02,.6,.65,.18,.8,"#f2d9a0");const m=Xe(t,.27,[0,-1.05,5.8],h);return Ft(t,n,null,.27),{group:e,unit:.27,radius:1.7,height:1.1,length:3.5,animate(x,p,g={}){const v=g.speed??.3;a=Math.max(0,a-p*2.6);const A=Math.sin(Math.min(1,a)*Math.PI),b=Math.sin(x*(2.2+v*2.2)+s);t.position.y=Math.sin(x*1.8+s)*.08,t.rotation.z=Math.sin(x*1.2+s)*.04,o.rotation.z=b*.3,l.rotation.z=-b*.3,c.rotation.z=-b*.24,f.rotation.z=b*.24,o.rotation.y=-.15+b*.18,l.rotation.y=.15-b*.18,d.rotation.y=Math.sin(x*2.6+s)*.25,m.rotation.x=.04+A*.55,t.position.z=A*.25},playAttack(){a=1},playHurt(){}}}function Zg(){const e=new He,t=new He;e.add(t);const n=new se,s=nn();let a=0;n.ellipsoid(0,0,0,1.2,1.35,5.3,(h,m,x)=>m<=-1?"#f3fbff":m>=1?x<0?"#224965":"#2d5c7d":m===0&&Math.abs(x)<=4?"#ff5f6d":(x+20)%3===0?"#7fbdd6":"#a9d6e8"),n.box(0,.1,5.8,.8,.7,1,"#2d5c7d"),n.box(0,.55,4.95,.44,.3,1.5,"#224965"),gt(n,1,.55,3.55,1,{s:.66,brow:"#16354c"}),gt(n,-1,.55,3.55,-1,{s:.66,brow:"#16354c"}),n.box(0,2.15,.2,.5,1.15,1.65,"#2d5c7d"),n.box(0,2.95,-.2,.45,.9,.95,"#3f7a9c"),n.box(0,1.7,-2.55,.45,.85,.95,"#3f7a9c");for(const h of[-1,1])n.box(h*1.02,-.35,2.2,.32,.75,.18,"#3e7a9c"),n.box(h*.98,-.35,2.65,.32,.68,.18,"#3e7a9c");const r=new se;r.box(0,-.25,.85,1.55,.58,2.1,"#7fbdd6"),r.box(0,-.5,.75,1.1,.28,1.7,"#f3fbff");for(const h of[-.42,0,.42])r.box(h,.22,1.55,.25,.62,.26,"#fff8e6");for(const h of[-.42,.42])r.box(h,.2,.8,.25,.5,.26,"#fff8e6");const o=Xe(t,.25,[0,-.72,3.65],r);for(const h of[-.38,0,.38])n.box(h,-.72,5.35,.25,.52,.24,"#fff8e6");const l=new se;l.box(0,0,-.45,1,1.3,1.15,"#25506e"),l.box(0,1,-1.25,.55,1.85,1.1,"#ff5f6d"),l.box(0,2.1,-1.8,.5,1.35,.8,"#ff8a6b"),l.box(0,-.95,-1.3,.55,2,1.1,"#ff5f6d"),l.box(0,-2.05,-1.85,.5,1.3,.8,"#ff8a6b");const c=Xe(t,.25,[0,0,-4.8],l);function f(h){const m=new se;return m.box(h*.6,-.25,-.3,1.15,.34,1.35,"#ff5f6d"),m.box(h*1.35,-.5,-.85,.85,.3,1,"#ffb04e"),Xe(t,.25,[h*1.1,-.35,1.45],m)}const u=f(1),d=f(-1);return Ft(t,n,null,.25),{group:e,unit:.25,radius:1.05,height:1.15,length:3.3,animate(h,m,x={}){const p=x.speed??.6;a=Math.max(0,a-m*3.8);const g=Math.sin(Math.min(1,a)*Math.PI);t.position.y=Math.sin(h*2.9+s)*.05,t.rotation.z=Math.sin(h*2.1+s)*.035,t.position.z=g*.3,c.rotation.y=Math.sin(h*(5.8+p*6.5)+s)*(.42+p*.25+g*.2),u.rotation.z=Math.sin(h*4+s)*.25-g*.35,d.rotation.z=-Math.sin(h*4+s)*.25+g*.35,o.rotation.x=.05+g*.62},playAttack(){a=1},playHurt(){}}}function Jg(){const e=new He,t=new He;e.add(t);const n=new se,s=new se,a=nn();let r=0;n.ellipsoid(0,0,0,1.55,1.45,2,(h,m,x)=>m<=-1?"#e8f5a2":m>=1?"#1e5c44":m===0?"#b9e05a":"#3f9a5c"),n.box(0,.75,.1,.6,.4,2.8,"#143f30"),gt(n,1.32,.5,.65,1,{s:.7,brow:"#123a2b"}),gt(n,-1.32,.5,.65,-1,{s:.7,brow:"#123a2b"}),s.box(0,1.58,.1,.44,.36,1.25,"#ffe45c"),s.box(0,1.22,1.3,.34,.28,.55,"#ffe45c");for(const h of[-.55,0,.55])n.box(h,-.65,1.9,.28,.55,.28,"#fffbe8");const o=new se;o.box(0,-.25,.9,2.3,.65,1.75,"#2a6b4c"),o.box(0,-.02,.85,1.7,.28,1.35,"#ff8fa8");for(const h of[-.65,0,.65])o.box(h,.3,1.45,.28,.5,.28,"#fffbe8");const l=Xe(t,.23,[0,-.82,1.35],o);for(const h of[-1,1])n.box(h*1.95,-.35,.55,.9,.3,1.1,"#d5ee6b"),n.box(h*2.45,-.55,.1,.6,.26,.8,"#9fcf52");Ft(t,n,s,.23);const c=[];let f=e;for(let h=0;h<5;h++){const m=new He;m.position.set(0,0,-(h===0?1.8:2.05)*.23),f.add(m),f=m,c.push(m);const x=new se,p=new se,g=1-h*.09,v=h%2===0?"#2f7d54":"#3f9a5c";x.box(0,0,-.95,2*g,1.5*g,2.05,v),x.box(0,-.55*g,-.95,1.55*g,.42,2,"#d9ee8e"),x.box(0,.35*g,-.95,1.6*g,.45,1.9,h%2===0?"#256a48":"#2f7d54"),p.box(0,.96*g,-.95,.4,.32,.95,"#ffe45c"),h%2===1&&p.box(.85*g,.2,-.95,.28,.32,.55,"#ffe45c"),Ft(m,x,p,.23)}const u=c[c.length-1],d=new se;return d.box(0,0,-.55,1,.9,1,"#2f7d54"),d.box(0,.4,-1.3,.5,1.8,.9,"#ffd166"),d.box(0,-.4,-1.5,.5,2.2,.9,"#c6e85a"),d.box(0,0,-2.1,.45,1.2,.7,"#ffd166"),Xe(u,.23,[0,0,-1.9],d),gs(t,"#ffe45c",7,8,[0,.6,.5]),{group:e,unit:.23,radius:1,height:.95,length:3.5,animate(h,m,x={}){const p=x.speed??.5;r=Math.max(0,r-m*3.6);const g=Math.sin(Math.min(1,r)*Math.PI),v=4.6+p*3.5;t.position.y=Math.sin(h*2.2+a)*.05,t.rotation.z=Math.sin(h*2.8+a)*.05,l.rotation.x=.05+g*.65,c.forEach((A,b)=>{A.rotation.y=Math.sin(h*v-b*.72+a)*(.15+b*.035)*(.75+p*.45)})},playAttack(){r=1},playHurt(){}}}function Qg(){const e=new He,t=new He;e.add(t);const n=new se,s=new se,a=nn();let r=0;n.ellipsoid(0,0,-.4,2.8,2.4,3.2,(v,A,b)=>A<=-1?"#a78bfa":A>=1?(v+b+30)%4===0?"#3c1c70":"#2c1852":(v+2*b+40)%5===0?"#6d36b8":"#5b2b9a"),gt(n,1.82,.75,1.65,1,{s:.64,brow:"#1b0d36"}),gt(n,-1.82,.75,1.65,-1,{s:.64,brow:"#1b0d36"});for(const v of[-1,1])for(const[A,b]of[[-2.5,.5],[-1.4,.9],[-.3,.4],[-2,-.3]]){const C=2.8*Math.sqrt(Math.max(.05,1-(b/2.4)**2-((A+.4)/3.2)**2));s.box(v*(C+.02),b,A,.36,.36,.52,"#7df9ff")}n.box(0,-.8,2.35,3.9,.7,1.35,"#1b0d36"),n.box(0,.1,2.55,3.1,.55,.9,"#3c1c70");for(const v of[-1.5,-.75,0,.75,1.5])n.box(v,-1.35,2.82,.38,1.05,.42,"#fff1d6");const o=new se;o.box(0,-.35,1.35,4.6,1,2.7,"#35205f"),o.box(0,-.65,.9,2.9,.42,1.75,"#8c6ad6"),o.box(0,.08,1.15,3.7,.34,2.25,"#ff7c9f");for(const v of[-1.5,-.75,0,.75,1.5])o.box(v,.6,2.25,.38,1.15,.42,"#fff1d6");for(const v of[-1,1])o.box(v*2.25,0,1.6,.4,.7,2.3,"#1b0d36");const l=Xe(t,.27,[0,-1.7,1.25],o),c=new se,f=new se;c.box(0,.55,.2,.36,1.15,.36,"#2b3b8c"),c.box(0,1.4,.65,.34,.95,.34,"#3e59b5"),c.box(0,2.05,1.25,.32,.65,.55,"#5b7bdb"),f.box(0,2.25,2.05,1.15,1.15,1.15,"#7df9ff"),f.box(0,2.25,2.72,.6,.6,.6,"#ffffff");const u=Xe(t,.27,[0,2.05,1.45],c,f),d=gs(u,"#7df9ff",22,16,[0,2.25,2.2]),h=new se;h.box(0,0,-.35,1.05,1.4,1.05,"#35205f"),h.box(0,.4,-1.15,.55,2.2,1,"#5b2b9a"),h.box(0,0,-1.85,.5,2.8,.8,"#8c4fd6"),h.box(0,-.4,-2.45,.46,1.6,.65,"#c084fc");const m=Xe(t,.27,[0,0,-3.25],h);function x(v){const A=new se;return A.box(v*.85,-.3,-.5,1.65,.42,1.85,"#4c2490"),A.box(v*1.95,-.55,-1.2,1.25,.36,1.25,"#7b3fc4"),A.box(v*2.65,-.7,-1.65,.65,.3,.7,"#7df9ff"),Xe(t,.27,[v*2.45,-.85,-.6],A)}const p=x(1),g=x(-1);return Ft(t,n,s,.27),{group:e,unit:.27,radius:1.3,height:1.75,length:2.5,animate(v,A,b={}){r=Math.max(0,r-A*2.6);const C=Math.sin(Math.min(1,r)*Math.PI);t.position.y=Math.sin(v*1.9+a)*.07,t.rotation.z=Math.sin(v*1.5+a)*.035,t.position.z=C*.35,l.rotation.x=.08+Math.sin(v*1.4)*.03+C*.66,m.rotation.y=Math.sin(v*(4.4+(b.speed??.4)*4)+a)*(.34+C*.25),u.rotation.z=Math.sin(v*1.9+a)*.16,u.rotation.x=Math.sin(v*1.4+a)*.1,p.rotation.z=Math.sin(v*3+a)*.22-C*.25,g.rotation.z=-Math.sin(v*3+a)*.22+C*.25,d.intensity=20+Math.sin(v*3+a)*5},playAttack(){r=1},playHurt(){}}}function jg(){const e=new He,t=new He;e.add(t);const n=new se,s=nn();let a=0;n.ellipsoid(0,0,0,2.2,2.25,5.2,(h,m,x)=>m<=-1?"#eef6fa":m>=1?x>2.5?"#2f6888":"#275775":m===0&&Math.abs(x)<=4?(x+20)%2===0?"#3f86a6":"#4d94b2":"#397c9c"),n.box(0,2.95,0,.78,1.25,2.8,"#2b5e7e"),n.box(0,3.85,-.45,.68,1.15,1.9,"#336d90"),n.box(0,4.65,-.85,.56,.95,1,"#3b7d9f"),n.box(0,1.85,-3,.5,.8,1,"#2f6484"),n.box(0,-1.9,-2.8,.5,.8,1,"#336d90"),gt(n,1.72,.65,3.45,1,{s:.72,white:"#dcecf2",brow:"#17374d"}),gt(n,-1.72,.65,3.45,-1,{s:.72,white:"#dcecf2",brow:"#17374d"});for(const h of[-1,1])for(const m of[1.15,1.65,2.15])n.box(h*2.08,-.4,m,.38,.9,.18,"#1c3e57");n.box(0,-1.3,3.95,2.9,.6,1.75,"#ff8fa3"),n.box(0,-1.02,4.45,2.5,.36,.9,"#1c3e57");for(const h of[-.95,-.48,0,.48,.95])n.box(h,-1.15,4.68,.3,.58,.3,"#fffdf2"),n.box(h*.86,-1.6,4.62,.28,.46,.3,"#fffdf2");n.box(.8,1.55,-.6,.3,.28,.8,"#8fc3d8"),n.box(-.55,1.85,-1.6,.28,.25,.6,"#8fc3d8");function r(h){const m=new se;return m.box(h*1.1,-.4,-.5,2.2,.46,2,"#356f8f"),m.box(h*2.45,-.7,-1.25,1.5,.38,1.5,"#3f82a4"),m.box(h*3.15,-.9,-1.75,.75,.32,.85,"#1c3e57"),Xe(t,.31,[h*2,-.8,1.7],m)}const o=r(1),l=r(-1),c=new se;c.box(0,0,-.45,1.25,1.5,1.2,"#2b5e7e"),c.box(0,1.05,-1.35,.62,2.25,1.15,"#2f6889"),c.box(0,2.25,-1.95,.56,1.8,.9,"#3a7a9c"),c.box(0,-1.1,-1.5,.62,2.4,1.15,"#2c6182"),c.box(0,-2.25,-2,.56,1.55,.9,"#3a7a9c");const f=Xe(t,.31,[0,0,-4.75],c),u=new se;u.box(0,-.2,.75,2.7,.55,1.8,"#3a7c9b"),u.box(0,.05,.95,2.2,.3,1.4,"#ff9eb0");for(const h of[-.95,-.48,0,.48,.95])u.box(h,.38,1.55,.28,.5,.3,"#fffdf2");const d=Xe(t,.31,[0,-1.55,3.2],u);return Ft(t,n,null,.31),{group:e,unit:.31,radius:1.7,height:2,length:4.2,animate(h,m,x={}){const p=x.speed??.5;a=Math.max(0,a-m*3.2);const g=Math.sin(Math.min(1,a)*Math.PI);t.position.y=Math.sin(h*2.1+s)*.06,t.rotation.z=Math.sin(h*1.7+s)*.035,t.position.z=g*.45,f.rotation.y=Math.sin(h*(4.5+p*5)+s)*(.36+p*.24+g*.2),f.rotation.x=Math.sin(h*2.2+s)*.03,o.rotation.z=Math.sin(h*3+s)*.2-g*.3,l.rotation.z=-Math.sin(h*3+s)*.2+g*.3,d.rotation.x=.04+Math.sin(h*1.4)*.025+g*.68},playAttack(){a=1},playHurt(){}}}function e_(){const e=new He,t=new He;e.add(t);const n=new se,s=new se,a=nn();let r=0;n.ellipsoid(0,0,-2,1.9,1.8,3.2,(f,u,d)=>u<=-1?"#efc4ff":u>=1?(f+d+30)%3===0?"#ff8be8":"#8b3fe0":(f+d+30)%4===0?"#d98cff":"#b44cff"),n.ellipsoid(0,0,1.25,1.65,1.55,1.55,(f,u,d)=>u<=-1?"#ffd1f7":u>=1?"#a23bd8":"#d46bff");for(const f of[-1,1])n.box(f*1.65,0,-5.1,2.4,.52,1.5,"#ff7be5"),n.box(f*2.85,0,-5.55,.8,.44,.85,"#ffb0f0");n.box(0,0,-5.75,1.1,.5,1.35,"#ff7be5"),gt(n,1.62,.4,1.9,1,{s:1,brow:"#5a1a9f"}),gt(n,-1.62,.4,1.9,-1,{s:1,brow:"#5a1a9f"});for(const f of[-4.2,-2.9,-1.6,-.3,1]){const u=1.9*Math.sqrt(Math.max(.04,1-((f+2)/3.2)**2));for(const d of[-1,1])s.box(d*(u+.02),.85,f,.36,.4,.62,"#7df9ff")}n.box(0,1.9,-2.1,.5,.62,2.4,"#7a2bd6"),Ft(t,n,s,.28);const o=gs(t,"#b86bff",13,13,[0,.3,.8]),l=[];return[-1.45,-.75,0,.75,1.45].forEach((f,u)=>{const d=new se,h=new se,m=f/1.45;for(let x=0;x<5;x++){const p=m*(.1*x+.06*x*x),g=-.18*x*x-Math.abs(m)*.12*x+(u===2?.15:0),v=.5+x*.86,A=x<2?"#e05cff":x<4?"#ff8be8":"#7df9ff";x>=3?h.box(p,g,v,.44,.44,.74,x===4?"#b8fdff":A):d.box(p,g,v,.48,.48,.76,A)}l.push({i:u,node:Xe(t,.28,[f,u===2?.1:.3,2.75],d,h),outer:m})}),{group:e,unit:.28,radius:1.5,height:1.25,length:3.8,animate(f,u,d={}){d.speed,r=Math.max(0,r-u*3.2);const h=Math.sin(Math.min(1,r)*Math.PI);t.position.y=Math.sin(f*2.2+a)*.08,t.rotation.z=Math.sin(f*1.8+a)*.06,t.rotation.x=Math.sin(f*1.6+a)*.04+h*.12,t.position.z=h*.35,l.forEach(({i:m,node:x,outer:p})=>{x.rotation.x=-.04+Math.sin(f*2.8+m*.9+a)*.16-h*.42,x.rotation.y=Math.sin(f*2.2+m*1.2+a)*.18+p*(.12+h*.22)}),o.intensity=11+Math.sin(f*2.7+a)*3},playAttack(){r=1},playHurt(){}}}function t_(){const e=new He,t=new He;e.add(t);const n=new se,s=new se,a=nn();let r=0;n.ellipsoid(0,0,0,2.35,2.35,5.8,(m,x,p)=>x<=-1?"#f4fbff":x>=1?p<=-2?"#526a80":p>3.5?"#182f4d":"#0e1d33":p>3.5?"#152b48":"#0e1d33");for(const m of[-1,1])n.box(m*1.93,.95,2.25,.48,.86,1.8,"#f4fbff"),n.box(m*1.55,1.45,2.55,.46,.42,1.35,"#f4fbff"),n.box(m*2.2,-.55,2,.42,.42,1.3,"#7d9db5"),n.box(m*2.42,-1.4,1.5,.34,.7,2.2,"#d1e4ef");gt(n,1.95,.1,3.05,1,{s:.6,white:"#f4fbff"}),gt(n,-1.95,.1,3.05,-1,{s:.6,white:"#f4fbff"}),n.box(0,2.25,-2.15,1.35,.45,1.7,"#8fa6b8"),n.box(0,-1.2,4.6,2.2,.38,1.6,"#07111f"),n.box(0,-1.7,4.2,2.6,.55,2,"#f4fbff");for(const m of[-.7,-.25,.25,.7])n.box(m,-1.35,5.28,.26,.36,.26,"#fffdf2");n.box(0,3.1,-.3,.8,1.35,2.8,"#0e1d33"),n.box(0,4.15,-.65,.68,1.3,1.85,"#162b48"),n.box(0,5.05,-1.05,.56,1,.95,"#0e1d33"),n.box(0,2.05,-3.7,.5,.75,1.05,"#12233d");function o(m){const x=new se;return x.box(m*1.2,-.5,-.4,2.4,.52,2.25,"#12233d"),x.box(m*2.7,-.82,-1.1,1.75,.44,1.65,"#1a3150"),x.box(m*3.5,-1.03,-1.55,.9,.38,.95,"#dcecf5"),Xe(t,.33,[m*2.1,-1,1.6],x)}const l=o(1),c=o(-1),f=new se;f.box(0,0,-.5,1.45,1.35,1.3,"#0e1d33"),f.box(1.35,0,-1.45,2.7,.5,2,"#0e1d33"),f.box(-1.35,0,-1.45,2.7,.5,2,"#12233d"),f.box(2.85,0,-1.95,1.25,.4,1.4,"#1a3150"),f.box(-2.85,0,-1.95,1.25,.4,1.4,"#1a3150"),f.box(0,-.02,-1.9,1.9,.46,2.1,"#e8f5fb");const u=Xe(t,.33,[0,0,-5.45],f),d=new se;d.box(0,-.2,.75,2.9,.55,1.9,"#1b3452"),d.box(0,-.42,.6,2.2,.35,1.5,"#f4fbff"),d.box(0,.08,.85,2.3,.25,1.4,"#ff9eb0");for(const m of[-.7,-.25,.25,.7])d.box(m,.36,1.45,.26,.46,.28,"#fffdf2");const h=Xe(t,.33,[0,-1.45,3.2],d);return Ft(t,n,s,.33),{group:e,unit:.33,radius:2.2,height:2.2,length:5.2,animate(m,x,p={}){const g=p.speed??.5;r=Math.max(0,r-x*3);const v=Math.sin(Math.min(1,r)*Math.PI);t.position.y=Math.sin(m*1.9+a)*.07,t.rotation.z=Math.sin(m*1.5+a)*.035,t.position.z=v*.55,u.rotation.y=Math.sin(m*(3.8+g*4.2)+a)*(.34+g*.2+v*.22),u.rotation.z=Math.sin(m*1.9+a)*.08,l.rotation.z=Math.sin(m*2.7+a)*.18-v*.25,c.rotation.z=-Math.sin(m*2.7+a)*.18+v*.25,h.rotation.x=.05+Math.sin(m*1.3)*.025+v*.66},playAttack(){r=1},playHurt(){}}}function n_(){const e=new He,t=new He;e.add(t);const n=new se,s=new se,a=nn();let r=0,o=0;const l=(R,E=.1)=>3.3*Math.sqrt(Math.max(.05,1-(E/3)**2-((R+1)/7.6)**2)),c=R=>3*Math.sqrt(Math.max(.04,1-((R+1)/7.6)**2));n.ellipsoid(0,0,-1,3.3,3,7.6,(R,E,P)=>E<=-2?"#2a1838":E>=2?"#0f1738":P>4?"#1b2757":(R+P+40)%3===0?"#2b3b78":"#1c2a5c");const f=["#ff7a2f","#ffd166"];[-6,-4.4,-2.8,-1.2,.4,2,3.6].forEach((R,E)=>{for(const P of[-1,1]){const D=l(R,.1);s.box(P*(D-.05),.1,R,.58,.52,1.15,f[E%2]),s.box(P*(D-.25),-.75,R+.55,.45,.38,.62,"#ff9d3d")}}),[-5.4,-3.9,-2.4,-.9,.6,2.1].forEach((R,E)=>{const P=c(R);n.box(0,P+.35,R,1.25,.78,1.25,"#0e1635"),s.box(0,P+.95,R,.5,.58,.82,E%2?"#ffd166":"#ff9d3d")});const u=c(-3.1);n.box(0,u+1,-3.3,.72,1.55,2.6,"#111a3f"),n.box(0,u+1.9,-3.75,.62,1.25,1.55,"#1b2a5c"),s.box(0,u+2.55,-4,.46,.5,.8,"#ff9d3d");for(const R of[-1,1])n.box(R*1.9,3,3.6,.86,1.4,1.1,"#5d6ea8"),n.box(R*2.2,4,3.2,.76,1.3,.88,"#8093cd"),n.box(R*2.5,4.95,2.8,.6,.86,.72,"#b2c1f0");for(const R of[-1,1]){const E=l(4,1);s.box(R*(E-.05),1.05,4,.5,.72,.92,"#ffb347"),n.box(R*(E+.18),1.05,4.22,.32,.44,.48,"#070b18"),n.box(R*(E-.08),1.58,3.92,.56,.3,1.2,"#0b1230");const P=l(3.2,.35);s.box(R*(P-.02),.35,3.2,.44,.48,.64,"#ff7a2f"),n.box(R*(P+.16),.35,3.38,.3,.32,.36,"#070b18")}n.box(0,-1.25,5.15,4.9,.74,2,"#11152f"),n.box(0,-.9,5.75,3.8,.45,.8,"#1b2757");for(const R of[-1.9,-1.15,-.4,.4,1.15,1.9])n.box(R,-1.68,5.78,.42,1.22,.44,"#fff1cf");for(const R of[-1,1])n.box(R*2.65,-.8,4.1,.55,1,1.9,"#0e1635"),s.box(R*2.95,-.8,4.25,.2,.5,1.1,"#ff9d3d");Ft(t,n,s,.38);const d=new se,h=new se;d.box(0,-.45,2,5.4,1.35,4.6,"#171d45"),d.box(0,-.75,1.4,3.6,.65,2.8,"#3d2255"),d.box(0,.25,1.7,4.6,.38,3.8,"#ff7a6b");for(const R of[-1,1])d.box(R*2.45,.2,1.9,.6,.72,3.6,"#0f1638");for(const R of[-2,-1.25,-.45,.45,1.25,2])d.box(R,.82,3.1,.45,1.25,.5,"#fff1cf");d.box(0,.86,3.6,.56,1.62,.56,"#fff1cf");for(const R of[-1.5,0,1.5])d.box(R,-.5,4.15,.5,.5,.45,"#ffd166"),h.box(R,-.5,4.42,.3,.3,.26,"#ff9d3d");const m=Xe(t,.38,[0,-2.3,3],d,h),x=[];for(const R of[-1,1]){const E=new se,P=new se;E.box(R*.4,0,.55,1,1,1.6,"#1a2552"),E.box(R*.55,.25,1.65,.82,.82,1.55,"#2a3b78"),E.box(R*.5,.2,2.65,.58,.58,1.15,"#c9b38e"),P.box(R*.5,.2,3.3,.36,.38,.5,"#fff1cf"),x.push({side:R,node:Xe(t,.38,[R*2.8,-1.1,3.6],E,P)})}const p=new se,g=new se;p.box(0,.7,.3,.46,1.4,.46,"#1a2552"),p.box(0,1.75,.85,.4,1,.4,"#24356e"),p.box(0,2.5,1.5,.36,.75,.6,"#2e4488"),g.box(0,2.78,2.2,1.42,1.42,1.42,"#ff9d3d"),g.box(0,2.78,2.92,.82,.82,.82,"#fff3b0");const v=Xe(t,.38,[0,3.3,4.4],p,g),A=gs(v,"#ff9d4d",34,28,[0,2.78,2.2]);function b(R){const E=new se,P=new se;return E.box(R*1.4,-.5,-.6,2.6,.56,2.6,"#1a2552"),E.box(R*3.1,-.85,-1.3,1.9,.46,1.9,"#24356e"),E.box(R*4.2,-1.02,-1.7,.85,.38,1.25,"#0e1635"),P.box(R*3.3,-1.1,-1,.75,.22,1.1,"#ff9d3d"),Xe(t,.38,[R*3,-1.1,1.6],E,P)}const C=b(1),T=b(-1),_=new se,y=new se;_.box(0,0,-.6,1.65,1.75,1.45,"#141c42"),_.box(0,2.15,-1.8,.72,2.85,1.55,"#1a2552"),_.box(0,3.45,-2.4,.6,1.75,1.05,"#24356e"),_.box(0,-2.05,-1.8,.72,2.65,1.55,"#1a2552"),_.box(0,-3.3,-2.3,.6,1.55,1.05,"#24356e"),y.box(0,0,-2.35,.42,2.3,1.85,"#ff7a2f"),y.box(0,.8,-3.15,.3,.8,.8,"#ffd166");const F=Xe(t,.38,[0,0,-7.45],_,y);return{group:e,unit:.38,radius:3.7,height:2.7,length:7.8,animate(R,E,P={}){const D=P.speed??.4;r=Math.max(0,r-E*1.9),o>0&&(o=Math.max(0,o-E*2.2));const O=Math.sin(Math.min(1,r)*Math.PI),G=o;t.position.y=Math.sin(R*1.5+a)*.1,t.position.x=G>0?Math.sin(R*58)*.12*G:0,t.rotation.z=Math.sin(R*1.2+a)*.035,t.position.z=O*.7,m.rotation.x=.07+Math.sin(R*1.1)*.03+O*.7,F.rotation.y=Math.sin(R*(3.4+D*4)+a)*(.32+D*.22+O*.22),F.rotation.z=Math.sin(R*1.7+a)*.07,C.rotation.z=Math.sin(R*2.3+a)*.18-O*.34,T.rotation.z=-Math.sin(R*2.3+a)*.18+O*.34,v.rotation.z=Math.sin(R*1.7+a)*.15,v.rotation.x=Math.sin(R*1.3+a)*.1,x.forEach(({side:K,node:z})=>{z.rotation.y=-K*(.15+O*.5+Math.sin(R*2.4+K)*.08),z.rotation.x=-.08-O*.2}),A.intensity=30+Math.sin(R*3+a)*7+O*20},playAttack(){r=1},playHurt(){o=1}}}const i_={krill:Vg,fry:Wg,needle:Xg,crab:qg,puffer:$g,jelly:Yg,turtle:Kg,barracuda:Zg,eel:Jg,angler:Qg,shark:jg,squid:e_,orca:t_,leviathan:n_};function s_(i){const e=i_[i];if(!e)throw new Error(`Unknown fauna type: ${i}`);return e()}class a_{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.ambientStarted=!1,this.ambientNodes=[]}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.55,this.master.connect(this.ctx.destination),this.startAmbient()}catch{this.ctx=null}}setMuted(e){this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?0:.55,this.ctx.currentTime,.08)}noiseBuffer(e=2){const t=this.ctx,n=Math.floor(t.sampleRate*e),s=t.createBuffer(1,n,t.sampleRate),a=s.getChannelData(0);let r=0;for(let o=0;o<n;o++){const l=Math.random()*2-1;r=(r+.03*l)/1.03,a[o]=r*3.2}return s}startAmbient(){if(!this.ctx||this.ambientStarted)return;this.ambientStarted=!0;const e=this.ctx,t=e.createBufferSource();t.buffer=this.noiseBuffer(4),t.loop=!0;const n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=260;const s=e.createGain();s.gain.value=.55,t.connect(n).connect(s).connect(this.master),t.start(),this.ambientNodes.push(t);const a=e.createGain();a.gain.value=.055,a.connect(this.master),[55,82.4,110.2].forEach((r,o)=>{const l=e.createOscillator();l.type=o===2?"triangle":"sine",l.frequency.value=r;const c=e.createGain();c.gain.value=o===2?.22:.5;const f=e.createOscillator();f.frequency.value=.05+o*.023;const u=e.createGain();u.gain.value=.18,f.connect(u).connect(c.gain),l.connect(c).connect(a),l.start(),f.start(),this.ambientNodes.push(l,f)})}tone({freq:e=440,endFreq:t=null,type:n="sine",dur:s=.2,vol:a=.2,delay:r=0,attack:o=.008}){if(!this.ctx||this.muted)return;const l=this.ctx,c=l.currentTime+r,f=l.createOscillator(),u=l.createGain();f.type=n,f.frequency.setValueAtTime(e,c),t&&f.frequency.exponentialRampToValueAtTime(Math.max(20,t),c+s),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(a,c+o),u.gain.exponentialRampToValueAtTime(1e-4,c+s),f.connect(u).connect(this.master),f.start(c),f.stop(c+s+.03)}noise({dur:e=.2,vol:t=.2,freq:n=800,q:s=.8,type:a="lowpass",delay:r=0,endFreq:o=null}){if(!this.ctx||this.muted)return;const l=this.ctx,c=l.currentTime+r,f=l.createBufferSource();f.buffer=this.noiseBuffer(Math.max(.25,e+.1));const u=l.createBiquadFilter();u.type=a,u.frequency.setValueAtTime(n,c),o&&u.frequency.exponentialRampToValueAtTime(Math.max(30,o),c+e),u.Q.value=s;const d=l.createGain();d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(t,c+.012),d.gain.exponentialRampToValueAtTime(1e-4,c+e),f.connect(u).connect(d).connect(this.master),f.start(c),f.stop(c+e+.05)}play(e){if(this.ctx)switch(e){case"bite":this.noise({dur:.12,vol:.28,freq:900,endFreq:200,type:"bandpass",q:.9}),this.tone({freq:190,endFreq:80,type:"square",dur:.1,vol:.1});break;case"miss":this.noise({dur:.14,vol:.12,freq:700,endFreq:250,type:"bandpass"});break;case"hit":this.noise({dur:.1,vol:.26,freq:1400,endFreq:400,type:"bandpass",q:1.2}),this.tone({freq:150,endFreq:70,type:"triangle",dur:.14,vol:.16});break;case"eat":[523,659,784].forEach((t,n)=>this.tone({freq:t,type:"sine",dur:.16,vol:.16,delay:n*.055})),this.noise({dur:.14,vol:.12,freq:600,endFreq:1500,type:"bandpass"});break;case"dna":[392,523,659,880,1046].forEach((t,n)=>this.tone({freq:t,type:"triangle",dur:.3,vol:.13,delay:n*.065}));break;case"unlock":[523,659,784,1046].forEach((t,n)=>this.tone({freq:t,type:"triangle",dur:.42,vol:.15,delay:n*.075})),this.noise({dur:.45,vol:.08,freq:500,endFreq:4e3,type:"bandpass"});break;case"hurt":this.tone({freq:220,endFreq:70,type:"sawtooth",dur:.26,vol:.16}),this.noise({dur:.18,vol:.24,freq:500,endFreq:120,type:"lowpass"});break;case"dash":this.noise({dur:.32,vol:.22,freq:250,endFreq:2200,type:"bandpass",q:1.4}),this.tone({freq:180,endFreq:380,type:"sine",dur:.24,vol:.08});break;case"roar":this.tone({freq:68,endFreq:42,type:"sawtooth",dur:1,vol:.22,attack:.08}),this.tone({freq:96,endFreq:54,type:"square",dur:.85,vol:.09,attack:.1}),this.noise({dur:1.1,vol:.3,freq:180,endFreq:70,type:"lowpass"});break;case"charge":this.noise({dur:.7,vol:.16,freq:120,endFreq:900,type:"bandpass",q:1.1});break;case"die":[330,262,196,131].forEach((t,n)=>this.tone({freq:t,endFreq:t*.7,type:"triangle",dur:.4,vol:.15,delay:n*.12}));break;case"zone":this.tone({freq:196,endFreq:262,type:"sine",dur:.6,vol:.08}),this.tone({freq:392,type:"sine",dur:.8,vol:.05,delay:.1});break;case"victory":[523,659,784,1046,1318,1568].forEach((t,n)=>this.tone({freq:t,type:"triangle",dur:.7,vol:.15,delay:n*.12})),this.tone({freq:131,type:"sine",dur:2.2,vol:.16,delay:.3}),this.noise({dur:1.6,vol:.07,freq:800,endFreq:5e3,type:"bandpass"});break;case"ui":this.tone({freq:660,endFreq:760,type:"sine",dur:.07,vol:.07});break;case"error":this.tone({freq:170,endFreq:140,type:"triangle",dur:.16,vol:.12});break}}}const on=Math.PI*2,Se=i=>document.getElementById(i),Of=i=>{const e=i.toFixed(2);return e.endsWith("0")?i.toFixed(1):e},r_=i=>{const e=Math.max(0,Math.floor(i));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`},ts={shallows:[-25,-4],reef:[-58,-34],twilight:[-88,-62],abyss:[-114,-95]},Bf={shallows:"sun",reef:"wave",twilight:"moon",abyss:"crown"},zf={krill:"#9ffcff",fry:"#ffd166",needle:"#ff5f6d",crab:"#ff8a66",puffer:"#ffd166",jelly:"#ff8be8",turtle:"#8be08a",barracuda:"#9ff0ff",eel:"#ffe45c",angler:"#7df9ff",shark:"#8fd8ff",squid:"#e08cff",orca:"#dfe9ff",leviathan:"#ff9d5c"},Hr={jaw:'<path d="M4 9c2.5-2 5-2 8 0s5.5 2 8 0"/><path d="M4 9c0 4.5 2.2 7.5 5.2 8.6l.9-3 1.9 2.7 1.9-2.7.9 3C17.8 16.5 20 13.5 20 9"/>',fangs:'<path d="M4 5h16"/><path d="M6 5l1.5 9L10 9l2 9 2-9 2.5 5L18 5"/>',claw:'<path d="M12 3C7 3 4 7 4 11c0 3 2 5 4.5 5.5L9 11l3-2"/><path d="M12 3c5 0 8 4 8 8 0 3-2 5-4.5 5.5L15 11l-3-2"/><path d="M9 11c1.5 1 4.5 1 6 0"/>',bolt:'<path d="M13 2 5 13h6l-1 9 9-12h-6z"/>',fin:'<path d="M4 19c6-1 11-6 13-14 3 6 2 13-3 16-3 1.5-7 1-10-2z"/><path d="M7 17c3-2 5-5 7-9"/>',torpedo:'<path d="M3 12h11"/><path d="M10 6l8 6-8 6z"/><path d="M5 8l3 4-3 4"/>',tentacle:'<path d="M7 3c0 4-2 5-2 8s3 4 3 7 2 3 2 3"/><path d="M12 3c0 4 2 5 2 8s-3 4-3 7"/><path d="M17 3c0 4 2 5 2 8s-3 4-3 7"/>',lure:'<path d="M12 8V6c0-2.5 3-3 4.5-1"/><circle cx="12" cy="14" r="5"/><path d="M10 14h4M12 12v4"/>',scale:'<path d="M12 3 4 8l8 5 8-5z"/><path d="M4 13l8 5 8-5"/><path d="M12 8v10"/>',shell:'<path d="M4 18a8 8 0 0 1 16 0z"/><path d="M12 10v8M8 11l1 7M16 11l-1 7"/>',spine:'<path d="M12 21V9"/><path d="M12 9 8 5M12 9l4-4M7 14l-3-2M17 14l3-2"/>',core:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',titan:'<path d="M12 3l4 4H8z"/><path d="M5 21v-9M12 21V9M19 21v-9"/><path d="M5 14l-2-2M19 14l2-2"/>',crown:'<path d="M3 18h18l1-10-5 4-5-8-5 8-5-4z"/><path d="M4 21h16"/>',dna:'<path d="M7 3c0 5 10 5 10 9s-10 4-10 9"/><path d="M17 3c0 5-10 5-10 9s10 4 10 9"/><path d="M8 7h8M8 17h8"/>',soundOn:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9c1.5 1.5 1.5 4.5 0 6M19 6c3 3 3 9 0 12"/>',soundOff:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',pause:'<path d="M8 5v14M16 5v14"/>',rise:'<path d="M12 20V5M6 11l6-6 6 6"/>',dive:'<path d="M12 4v15M6 13l6 6 6-6"/>',dash:'<path d="M4 12h12"/><path d="M11 6l6 6-6 6"/><path d="M20 5v14"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',wave:'<path d="M2 9c3-3 5-3 8 0s5 3 8 0 3-2 4-1"/><path d="M2 15c3-3 5-3 8 0s5 3 8 0 3-2 4-1"/>',moon:'<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>',skull:'<path d="M12 3a8 8 0 0 0-8 8c0 3 1.5 5 4 6v3h8v-3c2.5-1 4-3 4-6a8 8 0 0 0-8-8z"/><circle cx="9" cy="11" r="1.5"/><circle cx="15" cy="11" r="1.5"/><path d="M10 20v-2M14 20v-2"/>',warning:'<path d="M12 3 2 20h20z"/><path d="M12 9v5M12 17h.01"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 5H4v2a4 4 0 0 0 4 4M16 5h4v2a4 4 0 0 1-4 4M12 13v4M8 21h8M9 17h6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'};function Kt(i,e=18){const t=Hr[i]?i:"eye",n=i==="bite"?Hr.jaw:Hr[t];return`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`}const q={state:"title",organs:[],ep:2,dna:new Set,kills:0,elapsed:0,totalEpEarned:0,deepest:0,bossKilled:!1,selectedSkill:"jaws"},I={pos:new B(vn.x,vn.y,vn.z),vel:new B,yaw:Math.atan2(44,-4),hp:60,alive:!0,model:null,radius:1,stats:null,biteCd:0,biteCdMax:.52,dashCd:0,dashCdMax:2.4,dashT:0,dashDir:new B(0,0,1),invuln:0,biteLunge:0,speedNorm:0},Fe={yaw:I.yaw+Math.PI,pitch:.2,dist:12.5,targetDist:12.5,shake:0};function o_(i){const e=v=>i.includes(v);let t=60,n=10,s=0,a=1,r=0,o=1,l=2,c=0,f=0,u=0,d=0,h=0,m=0,x=0,p=0,g=1;return e("jaws")&&(n+=7,l+=.45),e("fangs")&&(n+=10,c=5),e("claws")&&(n+=8,r+=.05,f=.6),e("voltaic")&&(n+=6,u=.5),e("fins")&&(a+=.14),e("torpedo")&&(a+=.24,g*=.65),e("tentacles")&&(l+=.6,d=.4,o+=.15),e("lure")&&(o+=.3,h+=.1),e("scales")&&(t+=30,r+=.08),e("carapace")&&(r+=.3,t+=15),e("spines")&&(t+=20,m=12),e("regen")&&(t+=15,p=10,x=1.2),e("titan")&&(t+=70,s+=.3,a+=.15),e("apex")&&(t+=80,s+=.4,a+=.2,r+=.15),r=Math.min(.8,r),{maxHp:Math.round(t),bite:Math.round(n*(1+s)),speedMult:a,dr:r,epMult:o,reach:l,bleed:c,stun:f,shock:u,slow:d,crit:h,thorns:m,regen:x,killHeal:p,dashCdMax:2.4*g}}function al(i=!1){const e=I.stats?I.stats.maxHp:60;if(I.stats=o_(q.organs),I.dashCdMax=I.stats.dashCdMax,I.biteCdMax=.52,i){const t=Math.max(0,I.stats.maxHp-e);I.hp=Math.min(I.stats.maxHp,I.hp+t)}I.hp=Math.min(I.hp,I.stats.maxHp)}const Zn=Se("game-canvas"),l_=Se("hud"),c_=Se("title-screen"),Fs=Se("lab-overlay"),nr=Se("pause-overlay"),za=Se("end-overlay"),Nc=Se("damage-flash"),kf=Se("float-layer"),As=Se("toasts"),jt=Se("target-reticle"),Cn=Se("waypoint"),si=Se("boss-bar"),Di=Se("zone-banner"),Uc=Se("radar"),he={zoneName:Se("zone-name"),zoneSigil:Se("zone-sigil"),depthValue:Se("depth-value"),depthMarker:Se("depth-marker"),missionCount:Se("mission-count"),missionText:Se("mission-text"),epValue:Se("ep-value"),epChip:document.querySelector(".ep-chip"),labButton:Se("lab-button"),labButtonIcon:Se("lab-button-icon"),labBadge:Se("lab-badge"),soundButton:Se("sound-button"),pauseButton:Se("pause-button"),bossFill:Se("boss-fill"),bossStatus:Se("boss-status"),zoneBannerTitle:Se("zone-banner-title"),zoneBannerKicker:Se("zone-banner-kicker"),zoneBannerSub:Se("zone-banner-sub"),targetName:Se("target-name"),targetTier:Se("target-tier"),targetSub:Se("target-sub"),targetHpFill:Se("target-hp-fill"),wpTitle:Se("wp-title"),wpDist:Se("wp-dist"),phaseLabel:Se("phase-label"),organCount:Se("organ-count"),hpFill:Se("hp-fill"),hpText:Se("hp-text"),hpBar:document.querySelector(".hp-bar"),statDmg:Se("stat-dmg"),statSpd:Se("stat-spd"),statArm:Se("stat-arm"),statEp:Se("stat-ep"),actionBite:Se("action-bite"),actionDash:Se("action-dash"),cdBite:Se("cd-bite"),cdDash:Se("cd-dash"),radarZone:Se("radar-zone"),labEp:Se("lab-ep"),labTree:Se("lab-tree"),labPreview:Se("lab-preview"),previewName:Se("preview-name"),nodeDetail:Se("node-detail"),labStats:Se("lab-stats"),dnaCodex:Se("dna-codex"),endShell:Se("end-shell"),titleSoundNote:Se("title-sound-note")};function Mt(i,e){i&&i.textContent!==e&&(i.textContent=e)}let Jn=null,gi=null,ns=null,Rn=null,ka="",Gr=0;function Hf(i){i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&!e.material.userData?.shared&&(e.material.userData||(e.material.userData={}))})}function Gf(){if(Jn)return;Jn=new Nf({canvas:he.labPreview,alpha:!0,antialias:!0}),Jn.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),Jn.toneMapping=Za,Jn.toneMappingExposure=1.08,Jn.outputColorSpace=Yt,gi=new cf,ns=new ln(32,2,.1,60),ns.position.set(3.7,1.35,5.6),ns.lookAt(0,.1,-.15),gi.add(new xf("#e4fcff","#163a4a",2.1));const i=new No("#ffffff",2.3);i.position.set(3,6,5),gi.add(i);const e=new No("#6fe9ff",1.5);e.position.set(-5,2,-4),gi.add(e);const t=new Na("#ffc857",6,14,2);t.position.set(1.5,.5,3),gi.add(t)}function f_(){Gf();const i=q.organs.join(",");Rn&&i===ka||(ka=i,Rn&&(gi.remove(Rn.group),Hf(Rn.group)),Rn=Uf(q.organs),Rn.group.rotation.y=.35,Rn.group.position.y=-.05,gi.add(Rn.group))}function rl(){Gf();const i=he.labPreview.clientWidth||340,e=he.labPreview.clientHeight||160;Jn.setSize(i,e,!1),ns.aspect=i/e,ns.updateProjectionMatrix()}function d_(i){!Jn||!Rn||(Gr+=i,Rn.group.rotation.y=.35+Math.sin(Gr*.55)*.55,Rn.animate(Gr,i,{speed:.4}),Jn.render(gi,ns))}const mt=new Hg(Zn),it=new a_,Wt=[],ds={};let u_=1;const vi=[],Gt=new B,Mi=new B,Tt=new B,Vr=new B,Es=new B,h_=new B,Ha=new B,Fc=new B,p_=new hs(.24,.24,.24),m_=new Ja(.82,1,36),Fo=(i,e)=>i+Math.random()*(e-i);function g_(i,e,t){const n=tr[i];if(t)return t.clone();if(n.habitat==="boss")return new B(xi.x,xi.y,xi.z);if(n.habitat==="shelfWater"&&n.role==="prey"&&e>=0&&e<4)for(let f=0;f<30;f++){const u=Math.random()*on,d=6+Math.random()*11,h=vn.x+Math.cos(u)*d,m=vn.z+Math.sin(u)*d,x=Math.hypot(h,m);if(x<37||x>59)continue;const p=et(-13+Fo(-5,5),ts.shallows[0],ts.shallows[1]);return new B(h,Math.max(p,Vt(h,m)+2.5),m)}if(n.habitat==="shelfFloor")for(let f=0;f<40;f++){const u=Math.random()*on,d=37+Math.random()*21,h=Math.cos(u)*d,m=Math.sin(u)*d;if(!(Math.hypot(h-vn.x,m-vn.z)<18))return new B(h,Vt(h,m)+n.radius*.5+.65,m)}if(n.habitat==="shelfWater")for(let f=0;f<40;f++){const u=Math.random()*on,d=37+Math.random()*21,h=Math.cos(u)*d,m=Math.sin(u)*d;if(n.role!=="prey"&&Math.hypot(h-vn.x,m-vn.z)<22)continue;const x=Fo(-23,-4);return new B(h,Math.max(x,Vt(h,m)+n.radius+1.2),m)}const s=ts[n.zone]||[-30,-8],a=Math.random()*on,r=4+Math.random()*18,o=Math.cos(a)*r,l=Math.sin(a)*r,c=s[0]+Math.random()*(s[1]-s[0]);return new B(o,c,l)}function Vf(i){const e=i.def,t=Math.random()*on,n=4+Math.random()*8;let s=i.home.x+Math.cos(t)*n,a=i.home.z+Math.sin(t)*n,r=Math.hypot(s,a);e.habitat==="pitWater"||e.habitat==="boss"?r>23&&(s*=23/r,a*=23/r):(r<36&&(s*=36/Math.max(.01,r),a*=36/Math.max(.01,r)),r>59&&(s*=59/r,a*=59/r));const o=ts[e.zone]||[-24,-5],l=et(i.home.y+(Math.random()*2-1)*2.5,o[0],o[1]);i.wanderTarget.set(s,l,a),i.wanderT=3+Math.random()*4}function Oo(i,e=-1,t=null){const n=tr[i];if(!n||i==="leviathan"&&q.bossKilled)return null;const s=s_(i),a=g_(i,e,t),r={id:u_++,type:i,def:n,model:s,group:s.group,pos:a,home:a.clone(),vel:new B,yaw:Math.random()*on,hp:n.hp,maxHp:n.hp,alive:!0,windup:0,attackCd:0,stunT:0,slowT:0,bleedT:0,bleedDps:0,bleedTick:0,auraCd:0,wanderTarget:new B,wanderT:0,bobSeed:Math.random()*10,animSpeed:.2,engaged:!1,engagedPrev:!1,chargeCd:5.5,chargeT:0,chargeHit:!1,chargeDir:new B(0,0,1),enraged:!1};return s.group.position.copy(a),s.group.rotation.order="YXZ",s.group.rotation.y=r.yaw,mt.scene.add(s.group),Wt.push(r),Vf(r),r}function Wf(){for(const i of Object.values(tr))for(let e=0;e<i.count;e++)i.id==="leviathan"?Oo(i.id,0,new B(xi.x,xi.y,xi.z)):Oo(i.id,e)}function Xf(i){const e=i.def,t=Math.hypot(i.pos.x,i.pos.z);if(e.habitat==="boss"){Rs(i);return}if(e.habitat==="shelfWater"||e.habitat==="shelfFloor"){if(t<35.5){const a=35.5/Math.max(.001,t);i.pos.x*=a,i.pos.z*=a}else if(t>Oa-4){const a=(Oa-4)/t;i.pos.x*=a,i.pos.z*=a}const n=ts[e.zone]||[-25,-3];i.pos.y=et(i.pos.y,n[0],n[1]);const s=Vt(i.pos.x,i.pos.z);e.habitat==="shelfFloor"?(i.pos.y=s+e.radius*.5+.65,i.vel.y=0):i.pos.y=Math.max(i.pos.y,s+e.radius*.6+1)}else{const n=Math.hypot(i.pos.x,i.pos.z);if(n>24){const a=24/n;i.pos.x*=a,i.pos.z*=a}const s=ts[e.zone]||[-90,-34];i.pos.y=et(i.pos.y,s[0],s[1])}}function Rs(i){const e=Math.hypot(i.pos.x,i.pos.z);if(e>23.5){const t=23.5/e;i.pos.x*=t,i.pos.z*=t}i.pos.y=et(i.pos.y,-114,-95),i.pos.y=Math.max(i.pos.y,Vt(i.pos.x,i.pos.z)+i.def.radius*.6+1)}function ti(i,e,t,n,s,a,r=!0){const o=1-Math.exp(-3*a);i.vel.x+=(e*s-i.vel.x)*o,i.vel.y+=(t*s-i.vel.y)*o,i.vel.z+=(n*s-i.vel.z)*o,i.pos.addScaledVector(i.vel,a),Xf(i),r&&Math.hypot(i.vel.x,i.vel.z)>.3&&(i.yaw=_i(i.yaw,Math.atan2(i.vel.x,i.vel.z),6.5,a))}function Ga(i,e,t=.32,n=!0){i.wanderT-=e;const s=i.wanderTarget,a=s.x-i.pos.x,r=s.y-i.pos.y,o=s.z-i.pos.z,l=Math.hypot(a,r,o);if(i.wanderT<=0||l<1.2){Vf(i);return}ti(i,a/l,r/l,o/l,i.def.speed*t,e,n)}function qf(i,e,t,n){const s=Math.sin(Ln*1.7+i.bobSeed);let a=-n.x+s*.45,r=-n.y*.45+Math.sin(Ln*2.1+i.bobSeed)*.2,o=-n.z+Math.cos(Ln*1.3+i.bobSeed)*.45;const l=Math.hypot(a,r,o)||1;a/=l,r/=l,o/=l,ti(i,a,r,o,e,t)}function __(i,e,t,n,s){const a=i.def,r=a.speed*(i.slowT>0?.6:1);if(s&&t<a.detect*2.4){i.windup=0,qf(i,a.speed*1.4,e,n);return}if(i.windup>0){i.windup-=e,ti(i,n.x,n.y*.4,n.z,a.speed*.32,e,!1),i.yaw=_i(i.yaw,Math.atan2(n.x,n.z),9,e),i.windup<=0&&(i.windup=0,i.alive&&I.alive&&t<=a.range+I.radius+1.6&&Wa(a.damage,i));return}if(!(t<a.detect&&I.alive)){Ga(i,e,.3);return}const l=a.range*.82+I.radius*.5;t>l?ti(i,n.x,n.y*.6,n.z,r,e,!1):ti(i,0,0,0,0,e,!1),i.yaw=_i(i.yaw,Math.atan2(n.x,n.z),7.5,e),t<=a.range+I.radius&&i.attackCd<=0&&(i.windup=a.windup||.32,i.attackCd=a.attackCd||1.5,i.model.playAttack&&i.model.playAttack())}function x_(i,e,t,n){const s=i.def,a=I.pos.y<-84;if(!(I.alive&&(a||t<34))){i.engaged=!1,i.engagedPrev=!1,i.windup=0,i.chargeT=0,i.chargeCd=5.5,i.enraged=!1,i.hp=Math.min(i.maxHp,i.hp+i.maxHp*.04*e);const c=i.home.x-i.pos.x,f=i.home.y-i.pos.y,u=i.home.z-i.pos.z,d=Math.hypot(c,f,u);d>2?ti(i,c/d,f/d,u/d,s.speed*.55,e):Ga(i,e,.28),Rs(i);return}i.engagedPrev||(i.engagedPrev=!0,i.engaged=!0,i.chargeCd=5,it.play("roar"),Fe.shake=Math.max(Fe.shake,.55),ri("warn","warning","THE ABYSS STIRS","Dreadmaw Leviathan has noticed you. Devour it to claim the Apex Crown.",4600)),i.engaged=!0,!i.enraged&&i.hp<i.maxHp*.4&&(i.enraged=!0,it.play("roar"),Fe.shake=Math.max(Fe.shake,.6),ri("warn","warning","LEVIATHAN ENRAGED","Its lure burns white-hot. Keep moving and strike between charges.",4200));const o=s.speed*(i.enraged?1.22:1)*(i.slowT>0?.75:1);if(i.chargeCd-=e,i.chargeT>0){i.chargeT-=e,i.vel.copy(i.chargeDir).multiplyScalar(i.enraged?27:23),i.pos.addScaledVector(i.vel,e),i.yaw=_i(i.yaw,Math.atan2(i.chargeDir.x,i.chargeDir.z),9,e),!i.chargeHit&&t<s.radius+I.radius+1.2&&(i.chargeHit=!0,Wa(16,i)>0&&Nn(I.pos,"RAMMED","big")),Rs(i),i.chargeT<=0&&(i.chargeCd=i.enraged?6:8.5,i.windup=0);return}if(i.windup>0){i.windup-=e,ti(i,n.x,n.y*.4,n.z,s.speed*.35,e,!1),i.yaw=_i(i.yaw,Math.atan2(n.x,n.z),8,e),i.windup<=0&&(i.windup=0,I.alive&&t<=s.range+I.radius+2.2&&Wa(s.damage,i)),Rs(i);return}const l=s.range*.82+I.radius*.5;t>l?ti(i,n.x,n.y*.5,n.z,o,e,!1):ti(i,0,0,0,0,e,!1),i.yaw=_i(i.yaw,Math.atan2(n.x,n.z),6.5,e),Rs(i),t<=s.range+I.radius&&i.attackCd<=0&&(i.windup=s.windup,i.attackCd=s.attackCd,i.model.playAttack&&i.model.playAttack()),i.chargeCd<=0&&t<36&&t>6.5&&(i.chargeCd=999,i.chargeT=1.35,i.chargeHit=!1,i.chargeDir.copy(n),i.model.playAttack&&i.model.playAttack(),it.play("roar"),Fe.shake=Math.max(Fe.shake,.45),Nn(i.pos,"CHARGE — DODGE!","big"))}function v_(i){const e=q.organs.includes("apex");for(const t of Wt){if(!t.alive)continue;const n=t.def;if(t.attackCd>0&&(t.attackCd-=i),t.slowT>0&&(t.slowT-=i),t.bleedT>0&&(t.bleedT-=i,t.bleedTick+=i,Va(t,t.bleedDps*i,{armor:!1,fx:!1}),t.bleedTick>=.6&&(t.bleedTick=0,Nn(t.pos,`${Math.round(t.bleedDps*.6)} bleed`,"dmg")),!t.alive))continue;if(t.stunT>0){t.stunT-=i,t.vel.multiplyScalar(Math.exp(-7*i)),t.pos.addScaledVector(t.vel,i),Xf(t);continue}Vr.set(I.pos.x-t.pos.x,I.pos.y-t.pos.y,I.pos.z-t.pos.z);const s=Vr.length();if(s>1e-4?Es.copy(Vr).multiplyScalar(1/s):Es.set(0,0,1),n.habitat==="boss"){x_(t,i,s,Es),t.animSpeed=et(t.vel.length()/n.speed,0,1.6);continue}n.role==="prey"?s<n.detect&&I.alive?qf(t,n.speed*(t.slowT>0?.6:1)*1.7,i,Es):Ga(t,i,.34):n.role==="drift"?(Ga(t,i,.45,!1),t.auraCd-=i,t.auraCd<=0&&I.alive&&s<n.range+I.radius&&(t.auraCd=1.15,Wa(n.damage,t))):(n.role==="predator"||n.role==="defensive")&&__(t,i,s,Es,e),t.animSpeed=et(t.vel.length()/n.speed,0,1.65)}for(let t=Wt.length-1;t>=0;t--)Wt[t].alive||Wt.splice(t,1)}function M_(i){for(const e of Object.keys(ds)){const t=ds[e],n=tr[e];if(!n){t.length=0;continue}for(let s=t.length-1;s>=0;s--)t[s]-=i,t[s]<=0&&(t.splice(s,1),Wt.reduce((r,o)=>r+(o.alive&&o.type===e?1:0),0)<n.count&&Oo(e,-1))}}function Va(i,e,t={}){if(!i.alive)return 0;const n=i.def;let s=e;return t.armor!==!1&&n.armor&&(s*=1-n.armor),s=Math.max(.5,s),i.hp-=s,t.fx!==!1&&i.model.playHurt&&i.model.playHurt(),i.hp<=0&&(i.hp=0,y_(i)),s}function S_(i){if(!I.alive)return;const e=I.hp;I.hp=Math.min(I.stats.maxHp,I.hp+i),I.hp-e>=1&&Nn(I.pos,`+${Math.round(I.hp-e)}`,"heal")}function Wa(i,e=null){if(q.state!=="playing"||!I.alive)return 0;if(I.invuln>0||I.dashT>0)return Nn(I.pos,"DODGE","dodge"),0;let t=i*(1-I.stats.dr);if(t=Math.max(1,Math.round(t)),I.hp-=t,Fe.shake=Math.max(Fe.shake,.42+Math.min(.3,t/60)),I.model.playHurt&&I.model.playHurt(),it.play("hurt"),D_(),Nn(I.pos,`-${t}`,"hurt"),e&&e.alive&&I.stats.thorns>0){const n=Va(e,I.stats.thorns,{armor:!1});n>0&&Nn(e.pos,`${Math.round(n)} thorns`,"info")}return I.hp<=0&&(I.hp=0,$_()),t}function b_(i){if(!i.alive)return;const e=I.stats,t=Math.random()<e.crit,n=e.bite*(t?1.7:1),s=Va(i,n,{armor:!0});if(Nn(i.pos,t?`${Math.round(s)}!`:`${Math.round(s)}`,t?"crit":"dmg"),it.play("hit"),Fe.shake=Math.max(Fe.shake,t?.24:.13),ir(i.pos,zf[i.type]||"#7df5e2",t?10:6,5.5),!!i.alive&&(e.bleed>0&&(i.bleedT=3,i.bleedDps=e.bleed),e.stun>0&&!i.def.boss&&(i.stunT=Math.max(i.stunT,e.stun),i.windup=0),e.slow>0&&(i.slowT=2.6),e.shock>0)){const a=Wt.filter(r=>r.alive&&r!==i&&r.pos.distanceTo(i.pos)<=9).sort((r,o)=>r.pos.distanceTo(i.pos)-o.pos.distanceTo(i.pos)).slice(0,2);for(const r of a){const o=n*e.shock,l=Va(r,o,{armor:!0});C_(i.pos,r.pos),Nn(r.pos,`${Math.round(l)} arc`,"dmg")}}}function y_(i){if(!i.alive)return;i.alive=!1,i.hp=0;const e=i.def,t=Math.max(1,Math.round(e.ep*I.stats.epMult));q.ep+=t,q.totalEpEarned+=t,q.kills++,Nn(i.pos,`+${t} EP`,"ep"),it.play("eat"),ir(i.pos,zf[i.type]||"#ffd166",e.boss?42:16,e.boss?11:7);let n=null;if(e.dna&&!q.dna.has(e.dna)&&(q.dna.add(e.dna),n=e.dna,it.play("dna")),I.stats.killHeal>0&&S_(I.stats.killHeal),mt.scene.remove(i.group),e.boss)E_(i,t);else if(n?ri("dna","dna",`DNA HARVESTED · ${In[n].name.toUpperCase()}`,T_(n),4200):ri("eat","jaw",`${e.name.toUpperCase()} DEVOURED`,`+${t} EP`,2600),e.respawn){const[s,a]=e.respawn;(ds[i.type]||(ds[i.type]=[])).push(Fo(s,a))}N_(),Kf()}function E_(i,e){q.bossKilled=!0,Fe.shake=Math.max(Fe.shake,.8),Nn(i.pos,"APEX SEQUENCE","big"),ri("gold","crown","DREADMAW DEVOURED",`+${e} EP · Leviathan DNA archived. Splice the Apex Crown in the Evolution Lab (E).`,6e3),si&&si.classList.add("hidden")}function T_(i){const e=dn.filter(t=>t.dna===i&&!q.organs.includes(t.id)).map(t=>t.name);return e.length?`Unlocks ${e.join(" & ")} in the Evolution Lab.`:"Sequence archived in your DNA codex."}let Ln=0,Xa=null,Bo=!1,Oc=null,Bc=null;const Ht=new Set,Rt={active:!1,x:0,y:0,rise:!1,dive:!1};function ol(){const i=I.model,e=Uf(q.organs);e.group.position.copy(I.pos),e.group.rotation.order="YXZ",e.group.rotation.y=I.yaw,i&&(mt.scene.remove(i.group),Hf(i.group)),I.model=e,mt.scene.add(e.group),I.radius=e.radius}function $f(i){const e=(Ht.has("KeyW")||Ht.has("ArrowUp")?1:0)-(Ht.has("KeyS")||Ht.has("ArrowDown")?1:0)-Rt.y,t=(Ht.has("KeyD")||Ht.has("ArrowRight")?1:0)-(Ht.has("KeyA")||Ht.has("ArrowLeft")?1:0)+Rt.x,n=(Ht.has("Space")||Rt.rise?1:0)-(Ht.has("KeyC")||Rt.dive?1:0);let s=et(t,-1,1),a=et(e,-1,1);const r=Math.hypot(s,a);r>1&&(s/=r,a/=r);const o=-Math.sin(Fe.yaw),l=-Math.cos(Fe.yaw),c=Math.cos(Fe.yaw),f=-Math.sin(Fe.yaw);return i.set(o*a+c*s,et(n,-1,1),l*a+f*s),i}function w_(i){const e=$f(Gt),t=11.5*I.stats.speedMult,n=Math.hypot(e.x,e.z),s=e.y;if(I.dashT>0)I.dashT-=i,I.vel.copy(I.dashDir).multiplyScalar(t*2.7),I.pos.addScaledVector(I.vel,i),Math.hypot(I.dashDir.x,I.dashDir.z)>.12&&(I.yaw=_i(I.yaw,Math.atan2(I.dashDir.x,I.dashDir.z),14,i)),I.speedNorm=1.6;else{const f=1-Math.exp(-4.8*i);I.vel.x+=(e.x*t-I.vel.x)*f,I.vel.y+=(s*t*.78-I.vel.y)*(1-Math.exp(-5.4*i)),I.vel.z+=(e.z*t-I.vel.z)*f,I.pos.addScaledVector(I.vel,i),n>.05&&(I.yaw=_i(I.yaw,Math.atan2(e.x,e.z),9,i)),I.biteLunge>0&&(I.pos.x+=Math.sin(I.yaw)*I.biteLunge*9*i,I.pos.z+=Math.cos(I.yaw)*I.biteLunge*9*i),I.speedNorm=et(I.vel.length()/t,0,1.6)}I.biteLunge=Math.max(0,I.biteLunge-i*5.5);const a=Math.hypot(I.pos.x,I.pos.z),r=Oa-2.5;if(a>r){const f=r/a;I.pos.x*=f,I.pos.z*=f,I.vel.x*=.4,I.vel.z*=.4}const o=I.model?.size||1,l=Vt(I.pos.x,I.pos.z)+1.55*o;I.pos.y>-1.25&&(I.pos.y=-1.25,I.vel.y>0&&(I.vel.y=0)),I.pos.y<l&&(I.pos.y=l,I.vel.y<0&&(I.vel.y=0));const c=I.model.group;c.position.copy(I.pos),c.rotation.y=I.yaw,c.rotation.x=-et(Math.atan2(I.vel.y,Math.hypot(I.vel.x,I.vel.z)+.1),-.6,.6)*.55,c.visible=!0}function Yf(){if(q.state!=="playing"||!I.alive||I.dashCd>0||I.dashT>0)return;const i=$f(Mi).clone();Math.hypot(i.x,i.z)>.1?(i.y*=.7,i.normalize()):i.set(Math.sin(I.yaw),i.y*.7,Math.cos(I.yaw)).normalize(),I.dashDir.copy(i),I.dashT=.32,I.dashCd=I.stats.dashCdMax,I.invuln=Math.max(I.invuln,.35),it.play("dash"),ll(I.pos,"#7df5e2",1.4),Zf("dash"),Fe.shake=Math.max(Fe.shake,.14)}function zo(){if(q.state!=="playing"||!I.alive||I.biteCd>0)return;I.biteCd=I.biteCdMax,I.biteLunge=1,I.model.playBite&&I.model.playBite(),it.play("bite"),Zf("bite");const i=Gt.set(Math.sin(I.yaw),0,Math.cos(I.yaw)),e=I.stats.reach+I.radius;let t=null,n=1/0;for(const s of Wt){if(!s.alive)continue;Mi.subVectors(s.pos,I.pos);const a=Mi.length();if(a>e+s.def.radius)continue;if(a>.02){const o=Mi.dot(i)/a,l=a<I.radius+s.def.radius+.7;if(o<(l?-.15:.22))continue}const r=a-s.def.radius*.6;r<n&&(n=r,t=s)}t&&b_(t)}function A_(i){const e=mt.camera;if(q.state==="title"){const h=Ln*.055+.5,m=-43.5,x=-12.5,p=15.5,g=18.5;e.position.set(m+Math.cos(h)*g,-8.1+Math.sin(Ln*.12)*1.3,p+Math.sin(h)*g),e.lookAt(m-1.2,x+1.2,p-1.5);return}const t=I.model?.size||1,n=h_.set(I.pos.x,I.pos.y+.85*t,I.pos.z);Fe.dist=Dg(Fe.dist,Fe.targetDist*t,7,i);const s=Math.cos(Fe.pitch),a=Math.sin(Fe.pitch),r=Math.sin(Fe.yaw)*s,o=a,l=Math.cos(Fe.yaw)*s;let c=Fe.dist,f=n.x+r*c,u=n.y+o*c,d=n.z+l*c;for(let h=0;h<8;h++){f=n.x+r*c,u=n.y+o*c,d=n.z+l*c;const m=Vt(f,d)+1.25;if(u>=m&&u<=1.9)break;if(c*=.82,c<3.2){c=3.2,f=n.x+r*c,u=n.y+o*c,d=n.z+l*c,u=et(u,Vt(f,d)+1.25,1.9);break}}if(u=et(u,Vt(f,d)+1.25,1.9),Fe.shake>.001){const h=Fe.shake*.5;f+=(Math.random()-.5)*h,u+=(Math.random()-.5)*h,d+=(Math.random()-.5)*h}e.position.set(f,u,d),e.lookAt(n)}function R_(i,e){for(const t of Wt){if(!t.alive)continue;const n=t.group;n.rotation.y=t.yaw;const s=Math.hypot(t.vel.x,t.vel.z);n.rotation.x=-et(Math.atan2(t.vel.y,s+.2)*.55,-.55,.55),t.model.animate&&t.model.animate(i,e,{speed:t.animSpeed})}}function ir(i,e,t=10,n=6){const s=new Ce(e);for(let a=0;a<t;a++){const r=s.clone();r.offsetHSL((Math.random()-.5)*.08,0,(Math.random()-.5)*.18);const o=new rs({color:r,transparent:!0,opacity:1,toneMapped:!1}),l=new Jt(p_,o);l.position.copy(i),l.position.x+=(Math.random()-.5)*.6,l.position.y+=(Math.random()-.5)*.6,l.position.z+=(Math.random()-.5)*.6;const c=.5+Math.random()*.9;l.scale.setScalar(c),mt.scene.add(l);const f=new B(Math.random()-.5,Math.random()-.3,Math.random()-.5).normalize(),u=.42+Math.random()*.38;vi.push({type:"particle",mesh:l,vel:f.multiplyScalar(n*(.45+Math.random()*.8)),life:u,maxLife:u,baseScale:c,spin:(Math.random()-.5)*10})}}function C_(i,e){const t=[];for(let o=0;o<=6;o++){const l=o/6;Gt.lerpVectors(i,e,l),o>0&&o<6&&(Gt.x+=(Math.random()-.5)*.55,Gt.y+=(Math.random()-.5)*.55,Gt.z+=(Math.random()-.5)*.55),t.push(Gt.x,Gt.y,Gt.z)}const s=new tn;s.setAttribute("position",new Ut(t,3));const a=new uf({color:"#9ffcff",transparent:!0,opacity:1,toneMapped:!1}),r=new vu(s,a);mt.scene.add(r),vi.push({type:"bolt",line:r,life:.22,maxLife:.22})}function ll(i,e="#ffd166",t=1){const n=new rs({color:e,transparent:!0,opacity:.85,side:cn,depthWrite:!1,blending:is,toneMapped:!1}),s=new Jt(m_,n);s.position.copy(i),s.scale.setScalar(1.6*t),mt.scene.add(s),vi.push({type:"ring",mesh:s,life:.45,maxLife:.45,baseScale:1.6*t})}function L_(i){for(let e=vi.length-1;e>=0;e--){const t=vi[e];if(t.life-=i,t.type==="particle"){t.vel.multiplyScalar(Math.exp(-2.4*i)),t.mesh.position.addScaledVector(t.vel,i),t.mesh.rotation.x+=t.spin*i,t.mesh.rotation.y+=t.spin*.7*i;const n=et(t.life/t.maxLife,0,1);t.mesh.material.opacity=Math.min(1,n*1.6),t.mesh.scale.setScalar(t.baseScale*(.4+.6*n))}else if(t.type==="bolt")t.line.material.opacity=et(t.life/t.maxLife,0,1);else if(t.type==="ring"){const n=1-et(t.life/t.maxLife,0,1);t.mesh.scale.setScalar(t.baseScale*(1+n*2.2)),t.mesh.lookAt(mt.camera.position),t.mesh.material.opacity=.85*(1-n)}t.life<=0&&(t.type==="particle"?(mt.scene.remove(t.mesh),t.mesh.material.dispose()):t.type==="bolt"?(mt.scene.remove(t.line),t.line.geometry.dispose(),t.line.material.dispose()):t.type==="ring"&&(mt.scene.remove(t.mesh),t.mesh.material.dispose()),vi.splice(e,1))}}function P_(){for(const i of vi){const e=i.mesh||i.line;e&&mt.scene.remove(e),i.type==="bolt"&&(e.geometry.dispose(),e.material.dispose()),(i.type==="particle"||i.type==="ring")&&e.material.dispose()}vi.length=0}function Nn(i,e,t=""){if(q.state==="title"||!i)return;const n=mt.camera;if(Tt.copy(i).project(n),Tt.z>1||Tt.z<-1)return;const s=(Tt.x*.5+.5)*window.innerWidth,a=(-Tt.y*.5+.5)*window.innerHeight,r=document.createElement("div");r.className=`float-text ${t}`,r.textContent=e,r.style.left=`${s+(Math.random()-.5)*26}px`,r.style.top=`${a+(Math.random()-.5)*16}px`,kf.appendChild(r),window.setTimeout(()=>r.remove(),1e3)}function D_(){Nc.classList.add("show"),window.clearTimeout(Bc),Bc=window.setTimeout(()=>Nc.classList.remove("show"),95)}function Kf(){he.epChip&&(he.epChip.classList.remove("pulse"),he.epChip.offsetWidth,he.epChip.classList.add("pulse"))}function Zf(i){const e=i==="dash"?he.actionDash:he.actionBite;e&&(e.classList.remove("flash"),e.offsetWidth,e.classList.add("flash"))}function ri(i,e,t,n,s=3200){if(!As)return;for(;As.children.length>=4;)As.firstElementChild.remove();const a=document.createElement("div");a.className=`toast ${i||""}`.trim(),a.innerHTML=`<div class="toast-icon">${Kt(e,16)}</div><div class="toast-body"><strong>${t}</strong><span>${n}</span></div>`,As.appendChild(a),window.setTimeout(()=>{a.classList.add("out"),window.setTimeout(()=>a.remove(),320)},s)}function Jf(i,e="ENTERING"){Di&&(he.zoneBannerKicker.textContent=e,he.zoneBannerTitle.textContent=i.name.toUpperCase(),he.zoneBannerSub.textContent=i.range,Di.classList.remove("hidden"),Di.classList.remove("show"),Di.offsetWidth,Di.classList.add("show"),window.clearTimeout(Oc),Oc=window.setTimeout(()=>{Di.classList.add("hidden"),Di.classList.remove("show")},3400))}let ko="shallows";function Os(i){return!q.organs.includes(i.id)&&i.requires.every(e=>q.organs.includes(e))&&(!i.organCount||q.organs.length>=i.organCount)&&(!i.dna||q.dna.has(i.dna))&&q.ep>=i.cost}function I_(){const i=q.organs.length,e=o=>q.organs.includes(o),t=`${i} / ${dn.length} ORGANS`;if(e("apex"))return{count:"APEX PREDATOR",text:"You are the apex predator. The ocean is yours — keep hunting for sport."};const n=dn.filter(o=>!e(o.id)),s=n.find(Os);if(i===0)return{count:t,text:"Open the Evolution Lab (E) and splice your first organ. Your first 2 EP are ready."};if(s)return{count:t,text:`Splice ${s.name} in the Evolution Lab (E).`};const a=n.filter(o=>o.dna&&!q.dna.has(o.dna)&&o.requires.every(e)&&(!o.organCount||i>=o.organCount)).sort((o,l)=>o.tier-l.tier||o.cost-l.cost)[0];if(a)return{count:t,text:`Devour a ${In[a.dna].name} to harvest ${In[a.dna].short} DNA for ${a.name}.`};const r=n.filter(o=>o.requires.every(e)).sort((o,l)=>o.tier-l.tier||o.cost-l.cost);for(const o of r){if(o.organCount&&i<o.organCount)return{count:t,text:`Grow to ${o.organCount} organs to unlock ${o.name} (${i}/${o.organCount}).`};if(o.dna&&!q.dna.has(o.dna))return{count:t,text:`Devour a ${In[o.dna].name} to harvest ${In[o.dna].short} DNA for ${o.name}.`};if(q.ep<o.cost)return{count:t,text:`Earn ${o.cost-q.ep} more EP, then splice ${o.name} in the Evolution Lab (E).`}}return{count:t,text:"Hunt deeper, harvest more DNA, and keep evolving."}}function sr(){if(!he.labBadge)return;const i=dn.some(Os);he.labBadge.classList.toggle("hidden",!i)}function N_(){sr(),q.state==="lab"&&ar()}function cl(){const i=I.stats,e=et(I.hp/i.maxHp,0,1),t=`${(e*100).toFixed(1)}%`;he.hpFill.style.width!==t&&(he.hpFill.style.width=t),he.hpBar.classList.toggle("mid",e<=.55&&e>.25),he.hpBar.classList.toggle("low",e<=.25),Mt(he.hpText,`${Math.max(0,Math.ceil(I.hp))} / ${i.maxHp}`),Mt(he.epValue,String(q.ep)),Mt(he.organCount,`${q.organs.length} ${q.organs.length===1?"ORGAN":"ORGANS"}`),Mt(he.phaseLabel,sl(q.organs)),Mt(he.statDmg,String(i.bite)),Mt(he.statSpd,`${Math.round(i.speedMult*100)}%`),Mt(he.statArm,`${Math.round(i.dr*100)}%`),Mt(he.statEp,`x${Of(i.epMult)}`);const n=Math.max(0,-I.pos.y);Mt(he.depthValue,String(Math.floor(n)));const s=n<=32?n/32*33:n<=60?33+(n-32)/28*33:66+Math.min(1,(n-60)/30)*34,a=`${et(s,1.5,98.5).toFixed(1)}%`;he.depthMarker.style.left!==a&&(he.depthMarker.style.left=a);const r=Ba(n);r.id!==Xa&&(Xa=r.id,Mt(he.zoneName,r.name),he.zoneSigil.innerHTML=Kt(Bf[r.id]||"wave",20),he.zoneSigil.style.setProperty("--zone-color",r.color));const o=I_();Mt(he.missionCount,o.count),Mt(he.missionText,o.text);const c=`${(I.biteCd>0?et(I.biteCd/I.biteCdMax,0,1)*100:0).toFixed(0)}%`;he.cdBite.style.width!==c&&(he.cdBite.style.width=c),he.actionBite.classList.toggle("cooling",I.biteCd>0);const u=`${(I.dashCd>0?et(I.dashCd/I.dashCdMax,0,1)*100:0).toFixed(0)}%`;he.cdDash.style.width!==u&&(he.cdDash.style.width=u),he.actionDash.classList.toggle("cooling",I.dashCd>0);const d=Wt.find(m=>m.alive&&m.def.boss),h=!!d&&(d.engaged||I.pos.y<-86);if(h){si.classList.remove("hidden");const m=`${(et(d.hp/d.maxHp,0,1)*100).toFixed(1)}%`;he.bossFill.style.width!==m&&(he.bossFill.style.width=m),d.enraged&&(he.bossStatus.textContent="ENRAGED — DODGE THE CHARGES")}else Bo||si.classList.add("hidden");h||si.classList.add("hidden"),Bo=h}function U_(i){const e=mt.camera;Tt.copy(i.pos).project(e);const t=(Tt.x*.5+.5)*window.innerWidth,n=(-Tt.y*.5+.5)*window.innerHeight;Fc.setFromMatrixColumn(e.matrixWorld,0),Gt.copy(i.pos).addScaledVector(Fc,i.def.radius),Gt.project(e);const s=(Gt.x*.5+.5)*window.innerWidth;Gt.copy(i.pos),Gt.y+=i.def.radius*1.15,Gt.project(e);const a=(-Gt.y*.5+.5)*window.innerHeight;return{x:t,y:n,w:et(Math.abs(s-t)*2.05,54,460),h:et(Math.abs(a-n)*2.05,48,420)}}function F_(){const i=mt.camera;i.getWorldDirection(Ha);let e=null,t=1/0;for(const c of Wt){if(!c.alive||(Mi.copy(c.pos).sub(i.position),Mi.dot(Ha)<=.5)||(Tt.copy(c.pos).project(i),Tt.z>1||Tt.z<-1)||Math.abs(Tt.x)>.97||Math.abs(Tt.y)>.94)continue;const u=Math.hypot(Tt.x,Tt.y*.85),d=c.pos.distanceTo(I.pos),h=et(1-d/55,0,1),m=Math.min(.45,c.def.radius*.055),x=u-m-h*.22;x<t&&(t=x,e=c)}if(!e||t>.72){jt.classList.add("hidden");return}const n=U_(e);jt.classList.remove("hidden"),jt.style.setProperty("--x",`${n.x}px`),jt.style.setProperty("--y",`${n.y}px`),jt.style.setProperty("--w",`${n.w}px`),jt.style.setProperty("--h",`${n.h}px`);const s=e.def,a=s.dna&&!q.dna.has(s.dna),r=e.pos.distanceTo(I.pos)<=I.stats.reach+I.radius+s.radius+.35;jt.classList.toggle("gold",!!s.boss||!!a),jt.classList.toggle("prey",!s.boss&&!a&&(s.role==="prey"||s.role==="drift")),jt.classList.toggle("danger",!s.boss&&!a&&!(s.role==="prey"||s.role==="drift")),jt.classList.toggle("in-range",r),Mt(he.targetName,s.name),Mt(he.targetTier,s.boss?"BOSS":`TIER ${s.tier}`),Mt(he.targetHpFill,""),he.targetHpFill.style.width=`${et(e.hp/e.maxHp,0,1)*100}%`;let o="",l="target-sub";r?(o="IN RANGE · CLICK / F",l+=" inrange"):a?o=`NEW DNA · ${In[s.dna].name.toUpperCase()}`:s.dna?(o="DNA ARCHIVED",l+=" known"):(o=s.role.toUpperCase(),l+=" known"),he.targetSub.className=l,Mt(he.targetSub,o)}function O_(){const i=new Set(dn.filter(s=>!q.organs.includes(s.id)&&s.dna&&!q.dna.has(s.dna)).map(s=>s.dna));let e=null,t=1/0;if(i.size)for(const s of Wt){if(!s.alive||!s.def.dna||!i.has(s.def.dna))continue;const a=s.pos.distanceTo(I.pos);a<t&&(t=a,e=s)}if(e)return{pos:e.pos,title:`HUNT · ${e.def.name.toUpperCase()}`,dist:t};const n=Wt.find(s=>s.alive&&s.def.boss);return n?{pos:n.pos,title:"DREADMAW LEVIATHAN",dist:n.pos.distanceTo(I.pos)}:null}function B_(){const i=O_();if(!i){Cn.classList.add("hidden");return}const e=mt.camera;if(e.getWorldDirection(Ha),Mi.copy(i.pos).sub(e.position),Mi.dot(Ha)<=.2){Cn.classList.add("hidden");return}if(Tt.copy(i.pos).project(e),Tt.z>1||Tt.z<-1){Cn.classList.add("hidden");return}const t=(Tt.x*.5+.5)*window.innerWidth,n=(-Tt.y*.5+.5)*window.innerHeight;if(t<30||t>window.innerWidth-30||n<30||n>window.innerHeight-30){Cn.classList.add("hidden");return}Cn.classList.remove("hidden"),Cn.style.left=`${t}px`,Cn.style.top=`${n}px`,Mt(he.wpTitle,i.title),Mt(he.wpDist,`${Math.max(0,Math.round(i.dist))}m`)}function z_(i){const e=Uc.getContext("2d");if(!e)return;const t=Uc.width,n=t/2,s=t/2,a=t/2-3,r=38,o=(a-7)/r;e.clearRect(0,0,t,t);const l=e.createRadialGradient(n,s,4,n,s,a);l.addColorStop(0,"rgba(12, 58, 70, 0.85)"),l.addColorStop(.7,"rgba(4, 26, 38, 0.82)"),l.addColorStop(1,"rgba(2, 14, 22, 0.9)"),e.save(),e.beginPath(),e.arc(n,s,a,0,on),e.fillStyle=l,e.fill(),e.clip(),e.strokeStyle="rgba(125, 245, 226, 0.16)",e.lineWidth=1;for(const b of[.33,.66,1])e.beginPath(),e.arc(n,s,(a-7)*b,0,on),e.stroke();e.beginPath(),e.moveTo(n-a,s),e.lineTo(n+a,s),e.moveTo(n,s-a),e.lineTo(n,s+a),e.stroke();const c=i*.7%on,f=e.createConicGradient?e.createConicGradient(c,n,s):null;f&&(f.addColorStop(0,"rgba(125, 245, 226, 0.22)"),f.addColorStop(.12,"rgba(125, 245, 226, 0)"),f.addColorStop(1,"rgba(125, 245, 226, 0)"),e.fillStyle=f,e.beginPath(),e.arc(n,s,a,0,on),e.fill()),e.strokeStyle="rgba(160, 255, 242, 0.35)",e.beginPath(),e.moveTo(n,s),e.lineTo(n+Math.cos(c)*(a-4),s+Math.sin(c)*(a-4)),e.stroke();const u=-Math.sin(Fe.yaw),d=-Math.cos(Fe.yaw),h=Math.cos(Fe.yaw),m=-Math.sin(Fe.yaw);for(const b of Wt){if(!b.alive)continue;const C=b.pos.x-I.pos.x,T=b.pos.z-I.pos.z,_=C*h+T*m,y=C*u+T*d,F=n+_*o,R=s-y*o;if(Math.hypot(_,y)>r)continue;const E=b.def.role,P=b.def.dna&&!q.dna.has(b.def.dna);let D="#ff7b66",O=3;E==="prey"||E==="drift"?(D="#9df7c8",O=2.6):E==="defensive"?(D="#ffc857",O=3):E==="boss"?(D="#ff9d5c",O=6.5):P&&(D="#ffd166",O=3.4);const G=b.pos.y-I.pos.y;e.globalAlpha=et(.95-Math.max(0,Math.abs(G)-10)*.025,.35,.95),e.fillStyle=D,e.beginPath(),e.arc(F,R,O,0,on),e.fill(),(E==="boss"||P)&&(e.strokeStyle=E==="boss"?"#ffe0a8":"rgba(255, 220, 130, 0.7)",e.lineWidth=1.2,e.beginPath(),e.arc(F,R,O+3,0,on),e.stroke()),e.globalAlpha=1}e.restore(),e.strokeStyle="rgba(125, 245, 226, 0.34)",e.lineWidth=1.5,e.beginPath(),e.arc(n,s,a,0,on),e.stroke();const x=Math.sin(I.yaw),p=Math.cos(I.yaw),g=x*h+p*m,v=x*u+p*d,A=Math.atan2(g,v);e.save(),e.translate(n,s),e.rotate(A),e.fillStyle="#ffd166",e.strokeStyle="#08202b",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,-7.5),e.lineTo(5.2,5.5),e.lineTo(0,2.8),e.lineTo(-5.2,5.5),e.closePath(),e.fill(),e.stroke(),e.restore(),Mt(he.radarZone,`RANGE ${r}m`)}function Qf(i){if(q.organs.includes(i.id))return"owned";const e=i.requires.every(n=>q.organs.includes(n)),t=!i.organCount||q.organs.length>=i.organCount;return!e||!t?"locked":i.dna&&!q.dna.has(i.dna)?"dna":q.ep<i.cost?"ep":"ready"}function k_(i,e){if(e==="owned")return"Spliced · active";if(e==="ready")return"Ready to splice";if(e==="dna")return`Needs ${In[i.dna].short} DNA`;if(e==="ep")return`Needs ${i.cost-q.ep} more EP`;const t=i.requires.filter(n=>!q.organs.includes(n));return t.length?`Requires ${fs[t[0]].name}`:i.organCount&&q.organs.length<i.organCount?`Requires ${i.organCount} organs`:"Locked"}function H_(){const i=he.labTree.scrollTop;he.labTree.innerHTML=Object.values(il).map(e=>{const t=dn.filter(a=>a.branch===e.id).sort((a,r)=>a.tier-r.tier),n=t.filter(a=>q.organs.includes(a.id)).length,s=t.map(a=>{const r=Qf(a),o=q.selectedSkill===a.id,l=r==="owned"?"✓":`◆${a.cost}`;return`<button class="skill-node is-${r}${o?" selected":""}" data-skill="${a.id}" type="button" aria-pressed="${o}">
            <span class="node-icon">${Kt(a.icon,17)}</span>
            <span class="node-copy"><b>${a.name}</b><small>${k_(a,r)}</small></span>
            <span class="node-cost">${l}</span>
          </button>`}).join("");return`<div class="skill-branch" style="--bc:${e.color}">
        <div class="branch-head">
          <span class="branch-icon">${Kt(e.icon,16)}</span>
          <div class="branch-title"><b>${e.name}</b><small>${e.tag}</small></div>
          <span class="branch-count">${n}/${t.length}</span>
        </div>
        <div class="branch-nodes">${s}</div>
      </div>`}).join(""),he.labTree.scrollTop=i}function G_(){const i=fs[q.selectedSkill]||dn[0],e=il[i.branch],t=Qf(i),n=o=>q.organs.includes(o),s=[];for(const o of i.requires){const l=n(o);s.push(`<span class="req-chip ${l?"is-ok":"is-bad"}">${l?"✓":"•"} ${fs[o].name}</span>`)}if(i.organCount){const o=q.organs.length>=i.organCount;s.push(`<span class="req-chip ${o?"is-ok":"is-bad"}">${o?"✓":"•"} ${i.organCount} organs (${q.organs.length}/${i.organCount})</span>`)}if(i.dna){const o=In[i.dna],l=q.dna.has(i.dna);s.push(`<span class="req-chip dna ${l?"is-ok":"is-bad"}" style="--dc:${o.color}">${Kt(o.icon,12)} ${o.name} DNA ${l?"✓":"· not harvested"}</span>`)}s.length||s.push('<span class="req-chip is-ok">✓ No prerequisites</span>');let a,r="";t==="owned"?a="SPLICED · ACTIVE IN GENOME":t==="ready"?(a=`SPLICE INTO GENOME — ◆ ${i.cost} EP`,r=" ready"):t==="dna"?a=`HARVEST ${In[i.dna].name.toUpperCase()} DNA FIRST`:t==="ep"?a=`NEED ${i.cost-q.ep} MORE EP`:a="REQUIREMENTS NOT MET",he.nodeDetail.innerHTML=`
    <div class="detail-head" style="--bc:${e.color}">
      <span class="detail-icon">${Kt(i.icon,22)}</span>
      <div class="detail-title">
        <span class="eyebrow">${e.name} · TIER ${i.tier}</span>
        <h3>${i.name}</h3>
      </div>
      <span class="detail-cost ${t==="owned"?"is-owned":""}">${t==="owned"?"ACTIVE":`◆ ${i.cost} EP`}</span>
    </div>
    <p class="detail-desc">${i.desc}</p>
    <ul class="detail-perks">${i.perks.map(o=>`<li>${Kt("arrow",11)}<span>${o}</span></li>`).join("")}</ul>
    <div class="detail-reqs">${s.join("")}</div>
    <button id="splice-button" class="btn-splice${r}" type="button" data-splice="${i.id}" ${t==="ready"?"":"disabled"}>
      ${t==="ready"?Kt("dna",15):""}<span>${a}</span>
    </button>`}function V_(){const i=I.stats,e=[["Max Health",String(i.maxHp)],["Bite Damage",String(i.bite)],["Swim Speed",`${Math.round(i.speedMult*100)}%`],["Armor",`${Math.round(i.dr*100)}%`],["Bite Reach",`${i.reach.toFixed(2)}m`],["EP Gain",`x${Of(i.epMult)}`],["Critical Bite",`${Math.round(i.crit*100)}%`],["Bleed",i.bleed?`${i.bleed}/s`:"—"],["Thorns",i.thorns?String(i.thorns):"—"],["Regen",i.regen?`${i.regen}/s`:i.killHeal?`+${i.killHeal} / kill`:"—"]];he.labStats.innerHTML=e.map(([t,n])=>`<div class="stat-row"><span>${t}</span><b>${n}</b></div>`).join("")}function W_(){he.dnaCodex.innerHTML=Object.entries(In).map(([i,e])=>{const t=q.dna.has(i);return`<div class="codex-item ${t?"is-owned":"is-locked"}" style="--dc:${e.color}" title="${t?e.name:"Sequence not yet harvested"}">
        <span class="codex-icon">${Kt(e.icon,13)}</span>
        <span class="codex-name">${t?e.short:"???"}</span>
        <span class="codex-state">${t?"✓":"—"}</span>
      </div>`}).join("")}function ar(){Mt(he.labEp,String(q.ep)),Mt(he.previewName,`${sl(q.organs)} · ${q.organs.length}/${dn.length} ORGANS`),H_(),G_(),V_(),W_(),f_(),Fs&&!Fs.classList.contains("hidden")&&rl()}function jf(){if(!(q.state!=="playing"||!I.alive)){if(q.state="lab",Ht.clear(),or(),it.play("ui"),!fs[q.selectedSkill]||q.organs.includes(q.selectedSkill)){const i=dn.find(Os)||dn.find(e=>!q.organs.includes(e.id));i&&(q.selectedSkill=i.id)}Fs.classList.remove("hidden"),ar(),requestAnimationFrame(()=>{q.state==="lab"&&rl()})}}function qa(){q.state==="lab"&&(Fs.classList.add("hidden"),q.state="playing",it.play("ui"))}function X_(i){const e=fs[i];if(!e||!Os(e))return it.play("error"),!1;q.ep-=e.cost,q.organs.push(i),al(!0),ol(),it.play("unlock"),Fe.shake=Math.max(Fe.shake,.25);const t=il[e.branch].color;if(ir(I.pos,t,20,6.5),ll(I.pos,t,1.8*(I.model.size||1)),ri("gold",e.icon,`${e.name.toUpperCase()} SPLICED`,e.perks.slice(0,3).join(" · "),3800),q.selectedSkill===i||q.organs.includes(q.selectedSkill)){const n=dn.find(Os);n&&(q.selectedSkill=n.id)}return Kf(),sr(),ar(),i==="apex"&&(qa(),Y_()),!0}function rr(){he.soundButton&&(he.soundButton.innerHTML=Kt(it.muted?"soundOff":"soundOn",20),he.soundButton.setAttribute("aria-pressed",String(!it.muted)),he.soundButton.setAttribute("aria-label",it.muted?"Enable sound":"Mute sound")),he.titleSoundNote&&(he.titleSoundNote.textContent=it.muted?"Sound off":"Sound on")}function q_(){it.setMuted(!it.muted),rr(),it.play("ui")}function $a(){q.state==="playing"&&(q.state="paused",Ht.clear(),or(),nr.classList.remove("hidden"),it.play("ui"))}function Ya(){q.state==="paused"&&(nr.classList.add("hidden"),q.state="playing",it.play("ui"),yi=performance.now())}function ed(i){const e=q.dna.size,t=[["clock","TIME AFLOAT",r_(q.elapsed)],["jaw","DEVOURED",String(q.kills)],["dive","DEEPEST DIVE",`${Math.round(q.deepest)}m`],[i?"crown":"dna","ORGANS SPLICED",`${q.organs.length} / ${dn.length}`]];he.endShell.className=`end-shell ${i?"victory":"defeat"}`,he.endShell.innerHTML=`
    <div class="end-kicker">${i?"THE OCEAN BENDS TO YOU":"THE TIDE CLAIMS ANOTHER"}</div>
    <div class="end-crest">${Kt(i?"crown":"skull",46)}</div>
    <h2 class="end-title">${i?"APEX <span>ACHIEVED</span>":"DEVOURED"}</h2>
    <p class="end-lead">${i?"The Dreadmaw is gone, the Apex Crown is yours, and every creature in the ocean flees your shadow. You began as prey — now you are the tide itself.":`You reached ${Math.round(q.deepest)}m and spliced ${q.organs.length} organ${q.organs.length===1?"":"s"}. Every apex predator starts as prey — learn the reef and rise again.`}</p>
    <div class="end-stats">
      ${t.map(([a,r,o])=>`<div class="end-stat"><span class="end-stat-icon">${Kt(a,18)}</span><span class="eyebrow">${r}</span><strong>${o}</strong></div>`).join("")}
    </div>
    <div class="end-codex-line">DNA CODEX <b>${e} / ${Object.keys(In).length}</b> · EP EARNED <b>${q.totalEpEarned}</b> · PHASE <b>${sl(q.organs)}</b></div>
    <div class="end-actions">
      ${i?'<button id="end-continue" class="btn-ghost" type="button">Keep Swimming</button>':""}
      <button id="end-restart" class="btn-primary" type="button"><span>${i?"Evolve Again":"Hunt Again"}</span><span class="btn-arrow">→</span></button>
    </div>`,za.classList.remove("hidden");const n=Se("end-continue");n&&n.addEventListener("click",K_);const s=Se("end-restart");s&&s.addEventListener("click",()=>{za.classList.add("hidden"),fl(),q.state="playing",it.play("ui"),yi=performance.now()})}function $_(){I.alive&&(I.alive=!1,q.state="dead",Ht.clear(),or(),it.play("die"),jt.classList.add("hidden"),Cn.classList.add("hidden"),si.classList.add("hidden"),ed(!1))}function Y_(){q.state="victory",Fe.shake=Math.max(Fe.shake,.6),ll(I.pos,"#ffd166",3.2),ir(I.pos,"#ffd166",44,9),it.play("victory"),jt.classList.add("hidden"),Cn.classList.add("hidden"),si.classList.add("hidden"),ed(!0)}function K_(){za.classList.add("hidden"),q.state="playing",I.hp=I.stats.maxHp,it.play("ui"),yi=performance.now(),ri("gold","crown","APEX PREDATOR","The ocean is yours. Every living creature now flees your shadow — hunt for sport.",4600)}let yi=performance.now();const Cs={id:null};function fl(){for(const i of Wt)mt.scene.remove(i.group);Wt.length=0;for(const i of Object.keys(ds))delete ds[i];P_(),As.innerHTML="",kf.innerHTML="",q.organs=[],q.ep=2,q.dna=new Set,q.kills=0,q.elapsed=0,q.totalEpEarned=0,q.deepest=0,q.bossKilled=!1,q.selectedSkill="jaws",I.pos.set(vn.x,vn.y,vn.z),I.vel.set(0,0,0),I.yaw=Math.atan2(44,-4),I.alive=!0,I.hp=60,I.biteCd=0,I.dashCd=0,I.dashT=0,I.invuln=0,I.biteLunge=0,I.speedNorm=0,al(!1),I.hp=I.stats.maxHp,ol(),I.model.group.visible=!0,Fe.yaw=I.yaw+Math.PI,Fe.pitch=.2,Fe.dist=12.5,Fe.targetDist=12.5,Fe.shake=0,Wf(),Fs.classList.add("hidden"),nr.classList.add("hidden"),za.classList.add("hidden"),si.classList.add("hidden"),jt.classList.add("hidden"),Cn.classList.add("hidden"),Bo=!1,ka="",Xa=null,ko=Ba(-I.pos.y).id,cl(),sr(),rr(),Jf(Ba(-I.pos.y),"ENTERING")}function td(){q.state==="title"&&(it.init(),it.play("ui"),fl(),q.state="playing",c_.classList.add("hidden"),l_.classList.remove("hidden"),yi=performance.now(),window.setTimeout(()=>{q.state==="playing"&&q.elapsed<4&&ri("","wave","SUNLIT SHALLOWS","You are prey here. Devour krill and reef fry, then open the Evolution Lab (E) to splice your first organ.",5600)},900))}function Z_(i){q.elapsed+=i,I.biteCd>0&&(I.biteCd=Math.max(0,I.biteCd-i)),I.dashCd>0&&(I.dashCd=Math.max(0,I.dashCd-i)),I.invuln>0&&(I.invuln=Math.max(0,I.invuln-i)),Fe.shake=Math.max(0,Fe.shake-i*2.4),I.stats.regen>0&&I.alive&&I.hp<I.stats.maxHp&&(I.hp=Math.min(I.stats.maxHp,I.hp+I.stats.regen*i)),w_(i),v_(i),M_(i);const e=Math.max(0,-I.pos.y);q.deepest=Math.max(q.deepest,e);const t=Ba(e);t.id!==ko&&(ko=t.id,Jf(t),it.play("zone"),t.id!=="shallows"&&ri("gold",Bf[t.id]||"wave",t.name.toUpperCase(),t.hint,4400))}function or(){Rt.active=!1,Rt.x=0,Rt.y=0,Rt.rise=!1,Rt.dive=!1,Cs.id=null;const i=Se("joystick-knob");i&&(i.style.transform="translate(-50%, -50%)"),document.querySelectorAll(".touch-btn.pressed").forEach(e=>e.classList.remove("pressed"))}function nd(){const i=window.innerWidth||1280,e=window.innerHeight||720;mt.resize(i,e),q.state==="lab"&&rl()}function J_(i){const e=i.code;if(e==="Escape"){q.state==="lab"?(i.preventDefault(),qa()):q.state==="paused"?(i.preventDefault(),Ya()):q.state==="playing"&&(i.preventDefault(),$a());return}if(e==="KeyP"&&!i.repeat){q.state==="playing"?(i.preventDefault(),$a()):q.state==="paused"&&(i.preventDefault(),Ya());return}if(e==="KeyE"&&!i.repeat){q.state==="playing"&&(i.preventDefault(),jf());return}if(q.state==="title"&&(e==="Enter"||e==="Space")&&!i.repeat){i.preventDefault(),td();return}q.state!=="playing"||!["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyC","ShiftLeft","ShiftRight","KeyF"].includes(e)||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&i.preventDefault(),Ht.add(e),!i.repeat&&(e==="KeyF"?zo():(e==="ShiftLeft"||e==="ShiftRight")&&Yf()))}function Q_(i){Ht.delete(i.code)}function j_(){Se("start-button").addEventListener("click",td),he.labButton.addEventListener("click",()=>{q.state==="playing"?jf():q.state==="lab"&&qa()}),he.soundButton.addEventListener("click",q_),he.pauseButton.addEventListener("click",()=>{q.state==="playing"?$a():q.state==="paused"&&Ya()}),Se("lab-close").addEventListener("click",qa),Se("resume-button").addEventListener("click",Ya),Se("restart-button").addEventListener("click",()=>{nr.classList.add("hidden"),fl(),q.state="playing",it.play("ui"),yi=performance.now()}),he.labTree.addEventListener("click",s=>{const a=s.target.closest?s.target.closest(".skill-node"):null;if(!a)return;const r=a.dataset.skill;fs[r]&&(q.selectedSkill=r,it.play("ui"),ar())}),he.nodeDetail.addEventListener("click",s=>{const a=s.target.closest?s.target.closest("#splice-button"):null;!a||a.disabled||X_(a.dataset.splice||q.selectedSkill)}),window.addEventListener("keydown",J_),window.addEventListener("keyup",Q_),window.addEventListener("blur",()=>{Ht.clear(),or()}),document.addEventListener("visibilitychange",()=>{document.hidden&&q.state==="playing"&&$a()}),window.addEventListener("resize",nd);let i=null;Zn.addEventListener("pointerdown",s=>{if(q.state==="playing"&&!(s.pointerType==="mouse"&&s.button!==0)){i={id:s.pointerId,x:s.clientX,y:s.clientY,sx:s.clientX,sy:s.clientY,moved:!1,button:s.button};try{Zn.setPointerCapture(s.pointerId)}catch{}}}),Zn.addEventListener("pointermove",s=>{if(!i||s.pointerId!==i.id)return;const a=s.clientX-i.x,r=s.clientY-i.y;i.x=s.clientX,i.y=s.clientY,Math.hypot(s.clientX-i.sx,s.clientY-i.sy)>5&&(i.moved=!0),i.moved&&(Fe.yaw-=a*.0055,Fe.pitch=et(Fe.pitch+r*.0045,-.2,1.12))});const e=s=>{if(!i||s.pointerId!==i.id)return;try{Zn.releasePointerCapture(s.pointerId)}catch{}const a=i.moved;i=null,!a&&q.state==="playing"&&zo()};Zn.addEventListener("pointerup",e),Zn.addEventListener("pointercancel",s=>{i&&s.pointerId===i.id&&(i=null)}),Zn.addEventListener("wheel",s=>{q.state==="playing"&&(s.preventDefault(),Fe.targetDist=et(Fe.targetDist+s.deltaY*.012,7,21))},{passive:!1}),Zn.addEventListener("contextmenu",s=>s.preventDefault());const t=Se("joystick"),n=Se("joystick-knob");if(t&&n){const s=r=>{const o=t.getBoundingClientRect(),l=o.left+o.width/2,c=o.top+o.height/2;let f=r.clientX-l,u=r.clientY-c;const d=o.width*.3,h=Math.hypot(f,u);h>d&&(f*=d/h,u*=d/h),Rt.x=et(f/d,-1,1),Rt.y=et(u/d,-1,1),Rt.active=!0,n.style.transform=`translate(calc(-50% + ${f}px), calc(-50% + ${u}px))`};t.addEventListener("pointerdown",r=>{if(q.state==="playing"){r.preventDefault(),Cs.id=r.pointerId;try{t.setPointerCapture(r.pointerId)}catch{}s(r)}}),t.addEventListener("pointermove",r=>{Cs.id===r.pointerId&&(r.preventDefault(),s(r))});const a=r=>{Cs.id===r.pointerId&&(Cs.id=null,Rt.active=!1,Rt.x=0,Rt.y=0,n.style.transform="translate(-50%, -50%)")};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a)}document.querySelectorAll(".touch-btn").forEach(s=>{const a=s.dataset.touch,r=()=>{s.classList.remove("pressed"),a==="rise"&&(Rt.rise=!1),a==="dive"&&(Rt.dive=!1)};s.addEventListener("pointerdown",o=>{if(q.state==="playing"){o.preventDefault(),s.classList.add("pressed");try{s.setPointerCapture(o.pointerId)}catch{}a==="rise"?Rt.rise=!0:a==="dive"?Rt.dive=!0:a==="dash"?Yf():a==="bite"&&zo()}}),s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("lostpointercapture",r)})}function ex(){he.labButtonIcon&&(he.labButtonIcon.innerHTML=Kt("dna",18)),he.pauseButton&&(he.pauseButton.innerHTML=Kt("pause",20));const i=[["action-icon-bite","jaw",18],["action-icon-dash","dash",18],["action-icon-rise","rise",18],["action-icon-dive","dive",18]];for(const[e,t,n]of i){const s=Se(e);s&&(s.innerHTML=Kt(t,n))}rr()}function id(i){requestAnimationFrame(id);const e=(i-yi)/1e3;yi=i;const t=et(Number.isFinite(e)&&e>0?e:.016,5e-4,.05),s=q.state==="playing"||q.state==="title"?t:0;s>0&&(Ln+=s),q.state==="playing"&&Z_(t),A_(s),q.state==="playing"&&I.model&&I.model.animate(Ln,s,{speed:I.speedNorm}),R_(Ln,s),L_(s);const a=q.state==="title"?12:Math.max(0,-I.pos.y);mt.updateAmbient(Ln,s,mt.camera,a),mt.updateEnvironment(a,Ln,mt.camera),mt.render(),q.state==="playing"?(cl(),F_(),B_(),z_(Ln)):(jt.classList.add("hidden"),Cn.classList.add("hidden"),q.state!=="paused"&&si.classList.add("hidden")),q.state==="lab"&&d_(t)}function tx(){ex(),j_(),nd(),al(!1),I.hp=I.stats.maxHp,ol(),I.model.group.visible=!1,I.radius=I.model.radius,Wf(),Xa=null,cl(),sr(),rr(),ka="",yi=performance.now(),requestAnimationFrame(id)}tx();
