/*! WIWENTRACK 3D. Включает three.js — MIT License, (c) 2010-2025 three.js authors, https://threejs.org */
(()=>{var Jh=0,oc=1,Zh=2;var Rr=1,Kh=2,_s=3,ci=0,Ot=1,Qt=2,Wn=0,xs=1,Xn=2,lc=3,cc=4,Qh=5;var Ri=100,jh=101,eu=102,tu=103,nu=104,iu=200,su=201,ru=202,au=203,hc=204,uc=205,ou=206,lu=207,cu=208,hu=209,uu=210,du=211,fu=212,pu=213,mu=214,La=0,Na=1,Ua=2,ji=3,Da=4,Fa=5,Oa=6,Ba=7,go=0,gu=1,_u=2,wn=0,Cr=1,Ir=2,Pr=3,Ci=4,Lr=5,Nr=6,Ur=7;var dc=300,Ii=301,vs=302,_o=303,xo=304,es=1e3,vn=1001,za=1002,Et=1003,xu=1004;var Dr=1005;var Jt=1006,vo=1007;var qn=1008;var jt=1009,fc=1010,pc=1011,ys=1012,yo=1013,gn=1014,cn=1015,At=1016,Mo=1017,So=1018,Pi=1020,mc=35902,gc=35899,_c=1021,xc=1022,_n=1023,Gn=1026,Yn=1027,bo=1028,To=1029,hi=1030,Eo=1031;var Ao=1033,Fr=33776,Or=33777,Br=33778,zr=33779,wo=35840,Ro=35841,Co=35842,Io=35843,Po=36196,Lo=37492,No=37496,Uo=37488,Do=37489,Gr=37490,Fo=37491,Oo=37808,Bo=37809,zo=37810,Go=37811,Vo=37812,ko=37813,Ho=37814,Wo=37815,Xo=37816,qo=37817,Yo=37818,$o=37819,Jo=37820,Zo=37821,Ko=36492,Qo=36494,jo=36495,el=36283,tl=36284,Vr=36285,nl=36286;var Xs=2300,Ga=2301,Ca=2302,Yl=2303,$l=2400,Jl=2401,Zl=2402;var vu=3200;var kr=0,yu=1,$n="",Lt="srgb",qs="srgb-linear",Ys="linear",ot="srgb";var Ia=7680;var Mu=519,Su=512,bu=513,Tu=514,vc=515,Eu=516,Au=517,yc=518,Mc=519,Sc=35044;var bc="300 es",on=2e3,ts=2001;function Id(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wu(){let i=ns("canvas");return i.style.display="block",i}var lh={},is=null;function $s(...i){let e="THREE."+i.shift();is?is("log",e,...i):console.log(e,...i)}function Ru(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=Ru(i);let e="THREE."+i.shift();if(is)is("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ge(...i){i=Ru(i);let e="THREE."+i.shift();if(is)is("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Mi(...i){let e=i.join(" ");e in lh||(lh[e]=!0,ze(...i))}function Cu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Iu={[La]:La,[Ua]:Oa,[Da]:Da,[ji]:Fa,[Na]:Na,[Oa]:Ua,[Ba]:Ba,[Fa]:ji},yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yl=Math.PI/180,Js=180/Math.PI;function ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Ld(i,e){return(i%e+e)%e}function Ml(i,e,t){return(1-t)*i+t*e}function Pu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function il(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(i,e){if(e.constructor===Float32Array)return i;let t=il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Nu(i,e){if(e.constructor===Float32Array)return i;let t=il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Cc=class Cc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cc.prototype.isVector2=!0;var te=Cc,Mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==g){let m=l*u+c*d+h*g+f*v;m<0&&(u=-u,d=-d,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let S=Math.acos(m),T=Math.sin(S);p=Math.sin(p*S)/T,o=Math.sin(o*S)/T,l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+v*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+g*o,f=f*p+v*o;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-o*d,e[t+2]=c*g+h*d+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ic=class Ic{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sl.copy(this).projectOnVector(e),this.sub(Sl)}reflect(e){return this.sub(Sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ic.prototype.isVector3=!0;var L=Ic,Sl=new L,ch=new Mn,Pc=class Pc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],S=s[1],T=s[4],M=s[7],A=s[2],w=s[5],_=s[8];return r[0]=a*v+o*S+l*A,r[3]=a*m+o*T+l*w,r[6]=a*p+o*M+l*_,r[1]=c*v+h*S+f*A,r[4]=c*m+h*T+f*w,r[7]=c*p+h*M+f*_,r[2]=u*v+d*S+g*A,r[5]=u*m+d*T+g*w,r[8]=u*p+d*M+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bl.makeScale(e,t)),this}rotate(e){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pc.prototype.isMatrix3=!0;var ke=Pc,bl=new ke,hh=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){let i={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?Ys:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qs]:{primaries:e,whitePoint:n,transfer:Ys,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var Qe=Nd();function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ni,Va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ni===void 0&&(Ni=ns("canvas")),Ni.width=e.width,Ni.height=e.height;let s=Ni.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ni}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zn(t[n]/255)*255):t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ud=0,ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tl(s[a].image)):r.push(Tl(s[a]))}else r=Tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tl(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var Dd=0,El=new L,Ht=class i extends yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vn,s=vn,r=Jt,a=qn,o=_n,l=jt,c=i.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=ui(),this.name="",this.source=new ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case vn:e.x=e.x<0?0:1;break;case za:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case vn:e.y=e.y<0?0:1;break;case za:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=dc;Ht.DEFAULT_ANISOTROPY=1;var Lc=class Lc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(d+1)/2,A=(p+1)/2,w=(h+u)/4,_=(f+v)/4,b=(g+m)/4;return T>M&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=_/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=b/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(f-v)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lc.prototype.isVector4=!0;var mt=Lc,ka=class extends yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ht({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ss(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mt=class extends ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zs=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mo=class mo{constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),a=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,g=o*h,v=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,v=c*f;t[0]=u+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,v=c*f;t[0]=u-v*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,g=o*h,v=o*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fd,e,Od)}lookAt(e,t,n){let s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Qn.crossVectors(n,en),Qn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Qn.crossVectors(n,en)),Qn.normalize(),jr.crossVectors(en,Qn),s[0]=Qn.x,s[4]=jr.x,s[8]=en.x,s[1]=Qn.y,s[5]=jr.y,s[9]=en.y,s[2]=Qn.z,s[6]=jr.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],S=n[3],T=n[7],M=n[11],A=n[15],w=s[0],_=s[4],b=s[8],D=s[12],C=s[1],R=s[5],F=s[9],V=s[13],I=s[2],O=s[6],q=s[10],H=s[14],ne=s[3],X=s[7],K=s[11],ee=s[15];return r[0]=a*w+o*C+l*I+c*ne,r[4]=a*_+o*R+l*O+c*X,r[8]=a*b+o*F+l*q+c*K,r[12]=a*D+o*V+l*H+c*ee,r[1]=h*w+f*C+u*I+d*ne,r[5]=h*_+f*R+u*O+d*X,r[9]=h*b+f*F+u*q+d*K,r[13]=h*D+f*V+u*H+d*ee,r[2]=g*w+v*C+m*I+p*ne,r[6]=g*_+v*R+m*O+p*X,r[10]=g*b+v*F+m*q+p*K,r[14]=g*D+v*V+m*H+p*ee,r[3]=S*w+T*C+M*I+A*ne,r[7]=S*_+T*R+M*O+A*X,r[11]=S*b+T*F+M*q+A*K,r[15]=S*D+T*V+M*H+A*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15],S=l*d-c*u,T=o*d-c*f,M=o*u-l*f,A=a*d-c*h,w=a*u-l*h,_=a*f-o*h;return t*(v*S-m*T+p*M)-n*(g*S-m*A+p*w)+s*(g*T-v*A+p*_)-r*(g*M-v*w+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],S=t*o-n*a,T=t*l-s*a,M=t*c-r*a,A=n*l-s*o,w=n*c-r*o,_=s*c-r*l,b=h*v-f*g,D=h*m-u*g,C=h*p-d*g,R=f*m-u*v,F=f*p-d*v,V=u*p-d*m,I=S*V-T*F+M*R+A*C-w*D+_*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return e[0]=(o*V-l*F+c*R)*O,e[1]=(s*F-n*V-r*R)*O,e[2]=(v*_-m*w+p*A)*O,e[3]=(u*w-f*_-d*A)*O,e[4]=(l*C-a*V-c*D)*O,e[5]=(t*V-s*C+r*D)*O,e[6]=(m*M-g*_-p*T)*O,e[7]=(h*_-u*M+d*T)*O,e[8]=(a*F-o*C+c*b)*O,e[9]=(n*C-t*F-r*b)*O,e[10]=(g*w-v*M+p*S)*O,e[11]=(f*M-h*w-d*S)*O,e[12]=(o*D-a*R-l*b)*O,e[13]=(t*R-n*D+s*b)*O,e[14]=(v*T-g*A-m*S)*O,e[15]=(h*A-f*T+u*S)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,v=a*h,m=a*f,p=o*f,S=l*c,T=l*h,M=l*f,A=n.x,w=n.y,_=n.z;return s[0]=(1-(v+p))*A,s[1]=(d+M)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(u+p))*w,s[6]=(m+S)*w,s[7]=0,s[8]=(g+T)*_,s[9]=(m-S)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ui.set(s[0],s[1],s[2]).length(),o=Ui.set(s[4],s[5],s[6]).length(),l=Ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),dn.copy(this);let c=1/a,h=1/o,f=1/l;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=f,dn.elements[9]*=f,dn.elements[10]*=f,t.setFromRotationMatrix(dn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=on,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===on)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ts)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=on,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===on)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ts)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};mo.prototype.isMatrix4=!0;var ct=mo,Ui=new L,dn=new ct,Fd=new L(0,0,0),Od=new L(1,1,1),Qn=new L,jr=new L,en=new L,dh=new ct,fh=new Mn,Sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fh.setFromEuler(this),this.setFromQuaternion(fh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bd=0,ph=new L,Di=new Mn,Nn=new ct,ea=new L,Ls=new L,zd=new L,Gd=new Mn,mh=new L(1,0,0),gh=new L(0,1,0),_h=new L(0,0,1),xh={type:"added"},Vd={type:"removed"},Fi={type:"childadded",child:null},Al={type:"childremoved",child:null},xt=class i extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Sn,n=new Mn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new ke}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(mh,e)}rotateY(e){return this.rotateOnAxis(gh,e)}rotateZ(e){return this.rotateOnAxis(_h,e)}translateOnAxis(e,t){return ph.copy(e).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mh,e)}translateY(e){return this.translateOnAxis(gh,e)}translateZ(e){return this.translateOnAxis(_h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ea.copy(e):ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Ls,ea,this.up):Nn.lookAt(ea,Ls,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(Nn),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ge("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xh),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):Ge("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vd),Al.child=e,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xh),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,e,zd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};xt.DEFAULT_UP=new L(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $t=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},kd={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ta={h:0,s:0,l:0};function wl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Ld(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=wl(a,r,e+1/3),this.g=wl(a,r,e),this.b=wl(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=Uu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return Qe.workingToColorSpace(Vt.copy(this),e),Math.round(je(Vt.r*255,0,255))*65536+Math.round(je(Vt.g*255,0,255))*256+Math.round(je(Vt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Lt){Qe.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(ta);let n=Ml(jn.h,ta.h,t),s=Ml(jn.s,ta.s,t),r=Ml(jn.l,ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Ue;Ue.NAMES=Uu;var Qs=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Si=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fn=new L,Un=new L,Rl=new L,Dn=new L,Oi=new L,Bi=new L,vh=new L,Cl=new L,Il=new L,Pl=new L,Ll=new mt,Nl=new mt,Ul=new mt,Bn=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fn.subVectors(e,t),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fn.subVectors(s,t),Un.subVectors(n,t),Rl.subVectors(e,t);let a=fn.dot(fn),o=fn.dot(Un),l=fn.dot(Rl),c=Un.dot(Un),h=Un.dot(Rl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ll.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Ll.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,n),Ul.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ll,r.x),a.addScaledVector(Nl,r.y),a.addScaledVector(Ul,r.z),a}static isFrontFacing(e,t,n,s){return fn.subVectors(n,t),Un.subVectors(e,t),fn.cross(Un).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),fn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Oi.subVectors(s,n),Bi.subVectors(r,n),Cl.subVectors(e,n);let l=Oi.dot(Cl),c=Bi.dot(Cl);if(l<=0&&c<=0)return t.copy(n);Il.subVectors(e,s);let h=Oi.dot(Il),f=Bi.dot(Il);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Oi,a);Pl.subVectors(e,r);let d=Oi.dot(Pl),g=Bi.dot(Pl);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Bi,o);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return vh.subVectors(r,s),o=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(vh,o);let p=1/(m+v+u);return a=v*p,o=u*p,t.copy(n).addScaledVector(Oi,a).addScaledVector(Bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ns),ia.subVectors(this.max,Ns),zi.subVectors(e.a,Ns),Gi.subVectors(e.b,Ns),Vi.subVectors(e.c,Ns),ei.subVectors(Gi,zi),ti.subVectors(Vi,Gi),gi.subVectors(zi,Vi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-gi.z,gi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,gi.z,0,-gi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-gi.y,gi.x,0];return!Dl(t,zi,Gi,Vi,ia)||(t=[1,0,0,0,1,0,0,0,1],!Dl(t,zi,Gi,Vi,ia))?!1:(sa.crossVectors(ei,ti),t=[sa.x,sa.y,sa.z],Dl(t,zi,Gi,Vi,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fn=[new L,new L,new L,new L,new L,new L,new L,new L],pn=new L,na=new bn,zi=new L,Gi=new L,Vi=new L,ei=new L,ti=new L,gi=new L,Ns=new L,ia=new L,sa=new L,_i=new L;function Dl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_i.fromArray(i,r);let o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Tt=new L,ra=new te,Hd=0,kt=class extends yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sc,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?il(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nu(e,this.array)}};var js=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var er=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Wd=new bn,Us=new L,Fl=new L,Tn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);let t=Us.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Us,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(Fl)),this.expandByPoint(Us.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xd=0,an=new ct,Ol=new xt,ki=new L,tn=new bn,Ds=new bn,Pt=new L,yt=class i extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Id(e)?er:js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(tn.min,Ds.min),tn.expandByPoint(Pt),Pt.addVectors(tn.max,Ds.max),tn.expandByPoint(Pt)):(tn.expandByPoint(Ds.min),tn.expandByPoint(Ds.max))}tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pt.fromBufferAttribute(o,c),l&&(ki.fromBufferAttribute(e,c),Pt.add(ki)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new L,l[D]=new L;let h=new L,f=new L,u=new L,d=new te,g=new te,v=new te,m=new L,p=new L;function S(D,C,R){c[D]=c[C]=c[R]=1,h.fromBufferAttribute(n,D),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),d.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,R),f.sub(h),u.sub(h),g.sub(d),v.sub(d);let F=1/(g.x*v.y-v.x*g.y);isFinite(F)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(F),p.copy(u).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(F),o[D].add(m),o[C].add(m),o[R].add(m),l[D].add(p),l[C].add(p),l[R].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,C=T.length;D<C;++D){let R=T[D],F=R.start,V=R.count;for(let I=F,O=F+V;I<O;I+=3)S(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new L,A=new L,w=new L,_=new L;function b(D){w.fromBufferAttribute(s,D),_.copy(w);let C=o[D];M.copy(C),M.sub(w.multiplyScalar(w.dot(C))).normalize(),A.crossVectors(_,C);let F=A.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,F)}for(let D=0,C=n.count;D<C;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new kt(u,h,f)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sc,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ui()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Yt=new L,tr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?il(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$s("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$s("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nu(e,this.data.array)}},Bl=new L,qd=new L,Yd=new ke,mn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bl.subVectors(n,t).cross(qd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Bl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yd.getNormalMatrix(e),s=this.coplanarPoint(Bl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$d=0,ln=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=xs,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bi=class extends ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hi,Fs=new L,Wi=new L,Xi=new L,qi=new te,Os=new te,Du=new ct,aa=new L,Bs=new L,oa=new L,Mh=new te,zl=new te,Sh=new te,as=class extends xt{constructor(e=new bi){if(super(),this.isSprite=!0,this.type="Sprite",Hi===void 0){Hi=new yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wa(t,5);Hi.setIndex([0,1,2,0,2,3]),Hi.setAttribute("position",new tr(n,3,0,!1)),Hi.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=Hi,this.material=e,this.center=new te(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wi.setFromMatrixScale(this.matrixWorld),Du.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wi.multiplyScalar(-Xi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;la(aa.set(-.5,-.5,0),Xi,a,Wi,s,r),la(Bs.set(.5,-.5,0),Xi,a,Wi,s,r),la(oa.set(.5,.5,0),Xi,a,Wi,s,r),Mh.set(0,0),zl.set(1,0),Sh.set(1,1);let o=e.ray.intersectTriangle(aa,Bs,oa,!1,Fs);if(o===null&&(la(Bs.set(-.5,.5,0),Xi,a,Wi,s,r),zl.set(0,1),o=e.ray.intersectTriangle(aa,oa,Bs,!1,Fs),o===null))return;let l=e.ray.origin.distanceTo(Fs);l<e.near||l>e.far||t.push({distance:l,point:Fs.clone(),uv:Bn.getInterpolation(Fs,aa,Bs,oa,Mh,zl,Sh,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function la(i,e,t,n,s,r){qi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Os.x=r*qi.x-s*qi.y,Os.y=s*qi.x+r*qi.y):Os.copy(qi),i.copy(e),i.x+=Os.x,i.y+=Os.y,i.applyMatrix4(Du)}var On=new L,Gl=new L,ca=new L,ha=new L,os=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gl.copy(e).add(t).multiplyScalar(.5),ca.copy(t).sub(e).normalize(),ha.copy(this.origin).sub(Gl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ca),o=ha.dot(this.direction),l=-ha.dot(ca),c=ha.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gl).addScaledVector(ca,u),d}intersectSphere(e,t){if(e.radius<0)return null;On.subVectors(e.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,g=t.x-a.x,v=t.y-a.y,m=t.z-a.z,p=n.x-a.x,S=n.y-a.y,T=n.z-a.z,M=Math.abs(l),A=Math.abs(c),w=Math.abs(h),_,b,D,C,R,F,V,I,O,q,H,ne;if(M>=A&&M>=w?(D=l,F=f,O=g,ne=p,l>=0?(_=c,b=h,C=u,R=d,V=v,I=m,q=S,H=T):(_=h,b=c,C=d,R=u,V=m,I=v,q=T,H=S)):A>=w?(D=c,F=u,O=v,ne=S,c>=0?(_=h,b=l,C=d,R=f,V=m,I=g,q=T,H=p):(_=l,b=h,C=f,R=d,V=g,I=m,q=p,H=T)):(D=h,F=d,O=m,ne=T,h>=0?(_=l,b=c,C=f,R=u,V=g,I=v,q=p,H=S):(_=c,b=l,C=u,R=f,V=v,I=g,q=S,H=p)),D===0)return null;let X=_/D,K=b/D,ee=1/D,ie=C-X*F,ye=R-K*F,k=V-X*O,re=I-K*O,de=q-X*ne,Te=H-K*ne,oe=de*re-Te*k,Re=ie*Te-ye*de,Ze=k*ye-re*ie;if(s){if(oe<0||Re<0||Ze<0)return null}else if((oe<0||Re<0||Ze<0)&&(oe>0||Re>0||Ze>0))return null;let we=oe+Re+Ze;if(we===0)return null;let Oe=ee*(oe*F+Re*O+Ze*ne);return(we>0?Oe<0:Oe>0)?null:this.at(Oe/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bh=new ct,xi=new os,ua=new Tn,Th=new L,da=new L,fa=new L,pa=new L,Vl=new L,ma=new L,Eh=new L,ga=new L,He=class extends xt{constructor(e=new yt,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Vl.fromBufferAttribute(f,e),a?ma.addScaledVector(Vl,h):ma.addScaledVector(Vl.sub(t),h))}t.add(ma)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(ua.containsPoint(xi.origin)===!1&&(xi.intersectSphere(ua,Th)===null||xi.origin.distanceToSquared(Th)>(e.far-e.near)**2))&&(bh.copy(r).invert(),xi.copy(e.ray).applyMatrix4(bh),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=a[m.materialIndex],S=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=S,A=T;M<A;M+=3){let w=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=_a(this,p,e,n,c,h,f,w,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let S=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=_a(this,a,e,n,c,h,f,S,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=a[m.materialIndex],S=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=S,A=T;M<A;M+=3){let w=M,_=M+1,b=M+2;s=_a(this,p,e,n,c,h,f,w,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let S=m,T=m+1,M=m+2;s=_a(this,a,e,n,c,h,f,S,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Jd(i,e,t,n,s,r,a,o){let l;if(e.side===Ot?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ci,o),l===null)return null;ga.copy(o),ga.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ga);return c<t.near||c>t.far?null:{distance:c,point:ga.clone(),object:i}}function _a(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,da),i.getVertexPosition(l,fa),i.getVertexPosition(c,pa);let h=Jd(i,e,t,n,da,fa,pa,Eh);if(h){let f=new L;Bn.getBarycoord(Eh,da,fa,pa,f),s&&(h.uv=Bn.getInterpolatedAttribute(s,o,l,c,f,new te)),r&&(h.uv1=Bn.getInterpolatedAttribute(r,o,l,c,f,new te)),a&&(h.normal=Bn.getInterpolatedAttribute(a,o,l,c,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};Bn.getNormal(da,fa,pa,u.normal),h.face=u,h.barycoord=f}return h}var nr=class extends Ht{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Et,h=Et,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=class extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yi=new ct,Ah=new ct,xa=[],wh=new bn,Zd=new ct,zs=new He,Gs=new Tn,sr=class extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),wh.copy(e.boundingBox).applyMatrix4(Yi),this.boundingBox.union(wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),Gs.copy(e.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),e.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yi),Ah.multiplyMatrices(n,Yi),zs.matrixWorld=Ah,zs.raycast(e,xa);for(let a=0,o=xa.length;a<o;a++){let l=xa[a];l.instanceId=r,l.object=this,t.push(l)}xa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new nr(new Float32Array(s*this.count),s,this.count,bo,cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vi=new Tn,Kd=new te(.5,.5),va=new L,ii=class{constructor(e=new mn,t=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],v=r[9],m=r[10],p=r[11],S=r[12],T=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,d-h,p-g,A-S).normalize(),s[1].setComponents(c+a,d+h,p+g,A+S).normalize(),s[2].setComponents(c+o,d+f,p+v,A+T).normalize(),s[3].setComponents(c-o,d-f,p-v,A-T).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,d-u,p-m,A-M).normalize();else if(s[4].setComponents(c-l,d-u,p-m,A-M).normalize(),t===on)s[5].setComponents(c+l,d+u,p+m,A+M).normalize();else if(t===ts)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){vi.center.set(0,0,0);let t=Kd.distanceTo(e.center);return vi.radius=.7071067811865476+t,vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(va.x=s.normal.x>0?e.max.x:e.min.x,va.y=s.normal.y>0?e.max.y:e.min.y,va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rh=new ct,Xa=class i{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ii),n[s].setFromProjectionMatrix(Rh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ii),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var rr=class extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qa=new L,Ya=new L,Ch=new ct,Vs=new os,ya=new Tn,kl=new L,Ih=new L,$a=class extends xt{constructor(e=new yt,t=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)qa.fromBufferAttribute(t,s-1),Ya.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=qa.distanceTo(Ya);e.setAttribute("lineDistance",new rt(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;Ch.copy(s).invert(),Vs.copy(e.ray).applyMatrix4(Ch);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=h.getX(v),S=h.getX(v+1),T=Ma(this,e,Vs,l,p,S,v);T&&t.push(T)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),p=Ma(this,e,Vs,l,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=Ma(this,e,Vs,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Ma(this,e,Vs,l,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ma(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(qa.fromBufferAttribute(o,s),Ya.fromBufferAttribute(o,r),t.distanceSqToSegment(qa,Ya,kl,Ih)>n)return;kl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(kl);if(!(c<e.near||c>e.far))return{distance:c,point:Ih.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ph=new L,Lh=new L,Ja=class extends $a{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ph.fromBufferAttribute(t,s),Lh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ph.distanceTo(Lh);e.setAttribute("lineDistance",new rt(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ls=class extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nh=new ct,Kl=new os,Sa=new Tn,ba=new L,ar=class extends xt{constructor(e=new yt,t=new ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,e.ray.intersectsSphere(Sa)===!1)return;Nh.copy(s).invert(),Kl.copy(e.ray).applyMatrix4(Nh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,v=d;g<v;g++){let m=c.getX(g);ba.fromBufferAttribute(f,m),Uh(ba,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,v=d;g<v;g++)ba.fromBufferAttribute(f,g),Uh(ba,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uh(i,e,t,n,s,r,a){let o=Kl.distanceSqToPoint(i);if(o<t){let l=new L;Kl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var or=class extends Ht{constructor(e=[],t=Ii,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lr=class extends Ht{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vn=class extends Ht{constructor(e,t,n=gn,s,r,a,o=Et,l=Et,c,h=Gn,f=1){if(h!==Gn&&h!==Yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cr=class extends Vn{constructor(e,t=gn,n=Ii,s,r,a=Et,o=Et,l,c=Gn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hr=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ft=class i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(f,2));function g(v,m,p,S,T,M,A,w,_,b,D){let C=M/_,R=A/b,F=M/2,V=A/2,I=w/2,O=_+1,q=b+1,H=0,ne=0,X=new L;for(let K=0;K<q;K++){let ee=K*R-V;for(let ie=0;ie<O;ie++){let ye=ie*C-F;X[v]=ye*S,X[m]=ee*T,X[p]=I,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[p]=w>0?1:-1,h.push(X.x,X.y,X.z),f.push(ie/_),f.push(1-K/b),H+=1}}for(let K=0;K<b;K++)for(let ee=0;ee<_;ee++){let ie=u+ee+O*K,ye=u+ee+O*(K+1),k=u+(ee+1)+O*(K+1),re=u+(ee+1)+O*K;l.push(ie,ye,re),l.push(ye,k,re),ne+=6}o.addGroup(d,ne,D),d+=ne,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ur=class i extends yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,h=new te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},En=class i extends yt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,v=[],m=n/2,p=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new rt(f,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(d,2));function S(){let M=new L,A=new L,w=0,_=(t-e)/n;for(let b=0;b<=r;b++){let D=[],C=b/r,R=C*(t-e)+e;for(let F=0;F<=s;F++){let V=F/s,I=V*l+o,O=Math.sin(I),q=Math.cos(I);A.x=R*O,A.y=-C*n+m,A.z=R*q,f.push(A.x,A.y,A.z),M.set(O,_,q).normalize(),u.push(M.x,M.y,M.z),d.push(V,1-C),D.push(g++)}v.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let C=v[D][b],R=v[D+1][b],F=v[D+1][b+1],V=v[D][b+1];(e>0||D!==0)&&(h.push(C,R,V),w+=3),(t>0||D!==r-1)&&(h.push(R,F,V),w+=3)}c.addGroup(p,w,0),p+=w}function T(M){let A=g,w=new te,_=new L,b=0,D=M===!0?e:t,C=M===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*C,0),u.push(0,C,0),d.push(.5,.5),g++;let R=g;for(let F=0;F<=s;F++){let I=F/s*l+o,O=Math.cos(I),q=Math.sin(I);_.x=D*q,_.y=m*C,_.z=D*O,f.push(_.x,_.y,_.z),u.push(0,C,0),w.x=O*.5+.5,w.y=q*.5*C+.5,d.push(w.x,w.y),g++}for(let F=0;F<s;F++){let V=A+F,I=R+F;M===!0?h.push(I,I+1,V):h.push(I+1,I,V),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new te:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new ct;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(je(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cs=class extends nn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Za=class extends cs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Dh=new L,Fh=new L,Hl=new Tc,Wl=new Tc,Xl=new Tc,si=class extends nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Fh.subVectors(s[0],s[1]).add(s[0]),c=Fh);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Dh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Hl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,v,m),Wl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,v,m),Xl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Wl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Xl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Hl.calc(l),Wl.calc(l),Xl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Oh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Qd(i,e){let t=1-i;return t*t*e}function jd(i,e){return 2*(1-i)*i*e}function ef(i,e){return i*i*e}function Hs(i,e,t,n){return Qd(i,e)+jd(i,t)+ef(i,n)}function tf(i,e){let t=1-i;return t*t*t*e}function nf(i,e){let t=1-i;return 3*t*t*i*e}function sf(i,e){return 3*(1-i)*i*i*e}function rf(i,e){return i*i*i*e}function Ws(i,e,t,n,s){return tf(i,e)+nf(i,t)+sf(i,n)+rf(i,s)}var dr=class extends nn{constructor(e=new te,t=new te,n=new te,s=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new te){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ws(e,s.x,r.x,a.x,o.x),Ws(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends nn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ws(e,s.x,r.x,a.x,o.x),Ws(e,s.y,r.y,a.y,o.y),Ws(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fr=class extends nn{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends nn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pr=class extends nn{constructor(e=new te,t=new te,n=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new te){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Hs(e,s.x,r.x,a.x),Hs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends nn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Hs(e,s.x,r.x,a.x),Hs(e,s.y,r.y,a.y),Hs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mr=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Oh(o,l.x,c.x,h.x,f.x),Oh(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new te().fromArray(s))}return this}},Ql=Object.freeze({__proto__:null,ArcCurve:Za,CatmullRomCurve3:si,CubicBezierCurve:dr,CubicBezierCurve3:Ka,EllipseCurve:cs,LineCurve:fr,LineCurve3:Qa,QuadraticBezierCurve:pr,QuadraticBezierCurve3:ja,SplineCurve:mr}),eo=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ql[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ql[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ri=class extends eo{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fr(this.currentPoint.clone(),new te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new pr(this.currentPoint.clone(),new te(e,t),new te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new dr(this.currentPoint.clone(),new te(e,t),new te(n,s),new te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new mr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new cs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hs=class extends ri{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ri().fromJSON(s))}return this}};function af(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Fu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=uf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],g=i[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return gr(r,a,t,o,l,c,0),a}function Fu(i,e,t,n,s){let r;if(s===Sf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Bh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Bh(a/n|0,i[a],i[a+1],r);return r&&us(r,r.next)&&(xr(r),r=r.next),r}function Ti(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(us(t,t.next)||_t(t.prev,t,t.next)===0)){if(xr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function gr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&gf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?lf(i,n,s,r):of(i)){e.push(l.i,i.i,c.i),xr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=cf(Ti(i),e),gr(i,e,t,n,s,r,2)):a===2&&hf(i,e,t,n,s,r):gr(Ti(i),e,t,n,s,r,1);break}}}function of(i){let e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&ks(s,o,r,l,a,c,g.x,g.y)&&_t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function lf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(_t(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,f,u),v=Math.max(o,l,c),m=Math.max(h,f,u),p=jl(d,g,e,t,n),S=jl(v,m,e,t,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=p&&M&&M.z<=S;){if(T.x>=d&&T.x<=v&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&ks(o,h,l,f,c,u,T.x,T.y)&&_t(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&ks(o,h,l,f,c,u,M.x,M.y)&&_t(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=p;){if(T.x>=d&&T.x<=v&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&ks(o,h,l,f,c,u,T.x,T.y)&&_t(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&ks(o,h,l,f,c,u,M.x,M.y)&&_t(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function cf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!us(n,s)&&Bu(n,t,t.next,s)&&_r(n,s)&&_r(s,n)&&(e.push(n.i,t.i,s.i),xr(t),xr(t.next),t=i=s),t=t.next}while(t!==i);return Ti(t)}function hf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vf(a,o)){let l=zu(a,o);a=Ti(a,a.next),l=Ti(l,l.next),gr(a,e,t,n,s,r,0),gr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function uf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Fu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(xf(c))}s.sort(df);for(let r=0;r<s.length;r++)t=ff(s[r],t);return t}function df(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ff(i,e){let t=pf(i,e);if(!t)return e;let n=zu(t,i);return Ti(n,n.next),Ti(t,t.next)}function pf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(us(i,t))return t;do{if(us(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ou(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);_r(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&mf(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function mf(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function gf(i,e,t,n){let s=i;do s.z===0&&(s.z=jl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_f(s)}function _f(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function jl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ou(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ks(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ou(i,e,t,n,s,r,a,o)}function vf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!yf(i,e)&&(_r(i,e)&&_r(e,i)&&Mf(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||us(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function us(i,e){return i.x===e.x&&i.y===e.y}function Bu(i,e,t,n){let s=Ea(_t(i,e,t)),r=Ea(_t(i,e,n)),a=Ea(_t(t,n,i)),o=Ea(_t(t,n,e));return!!(s!==r&&a!==o||s===0&&Ta(i,t,e)||r===0&&Ta(i,n,e)||a===0&&Ta(t,i,n)||o===0&&Ta(t,e,n))}function Ta(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ea(i){return i>0?1:i<0?-1:0}function yf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function _r(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function Mf(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zu(i,e){let t=ec(i.i,i.x,i.y),n=ec(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bh(i,e,t,n){let s=ec(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ec(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var tc=class{static triangulate(e,t,n=2){return af(e,t,n)}},yi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];zh(e),Gh(n,e);let a=e.length;t.forEach(zh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Gh(n,t[l]);let o=tc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function zh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Gh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var vr=class i extends yt{constructor(e=new hs([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:bf,T,M=!1,A,w,_,b;if(p){T=p.getSpacedPoints(h),M=!0,u=!1;let j=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(h,j),w=new L,_=new L,b=new L}u||(m=0,d=0,g=0,v=0);let D=o.extractPoints(c),C=D.shape,R=D.holes;if(!yi.isClockWise(C)){C=C.reverse();for(let j=0,fe=R.length;j<fe;j++){let ce=R[j];yi.isClockWise(ce)&&(R[j]=ce.reverse())}}function V(j){let ce=10000000000000001e-36,Ae=j[0];for(let Me=1;Me<=j.length;Me++){let Xe=Me%j.length,Ne=j[Xe],et=Ne.x-Ae.x,tt=Ne.y-Ae.y,at=et*et+tt*tt,U=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Ae.x),Math.abs(Ae.y)),St=ce*U*U;if(at<=St){j.splice(Xe,1),Me--;continue}Ae=Ne}}V(C),R.forEach(V);let I=R.length,O=C;for(let j=0;j<I;j++){let fe=R[j];C=C.concat(fe)}function q(j,fe,ce){return fe||Ge("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(fe,ce)}let H=C.length;function ne(j,fe,ce){let Ae,Me,Xe,Ne=j.x-fe.x,et=j.y-fe.y,tt=ce.x-j.x,at=ce.y-j.y,U=Ne*Ne+et*et,St=Ne*at-et*tt;if(Math.abs(St)>Number.EPSILON){let Ke=Math.sqrt(U),ut=Math.sqrt(tt*tt+at*at),_e=fe.x-et/Ke,vt=fe.y+Ne/Ke,Be=ce.x-at/ut,Ve=ce.y+tt/ut,E=((Be-_e)*at-(Ve-vt)*tt)/(Ne*at-et*tt);Ae=_e+Ne*E-j.x,Me=vt+et*E-j.y;let x=Ae*Ae+Me*Me;if(x<=2)return new te(Ae,Me);Xe=Math.sqrt(x/2)}else{let Ke=!1;Ne>Number.EPSILON?tt>Number.EPSILON&&(Ke=!0):Ne<-Number.EPSILON?tt<-Number.EPSILON&&(Ke=!0):Math.sign(et)===Math.sign(at)&&(Ke=!0),Ke?(Ae=-et,Me=Ne,Xe=Math.sqrt(U)):(Ae=Ne,Me=et,Xe=Math.sqrt(U/2))}return new te(Ae/Xe,Me/Xe)}let X=[];for(let j=0,fe=O.length,ce=fe-1,Ae=j+1;j<fe;j++,ce++,Ae++)ce===fe&&(ce=0),Ae===fe&&(Ae=0),X[j]=ne(O[j],O[ce],O[Ae]);let K=[],ee,ie=X.concat();for(let j=0,fe=I;j<fe;j++){let ce=R[j];ee=[];for(let Ae=0,Me=ce.length,Xe=Me-1,Ne=Ae+1;Ae<Me;Ae++,Xe++,Ne++)Xe===Me&&(Xe=0),Ne===Me&&(Ne=0),ee[Ae]=ne(ce[Ae],ce[Xe],ce[Ne]);K.push(ee),ie=ie.concat(ee)}let ye;if(m===0)ye=yi.triangulateShape(O,R);else{let j=[],fe=[];for(let ce=0;ce<m;ce++){let Ae=ce/m,Me=d*Math.cos(Ae*Math.PI/2),Xe=g*Math.sin(Ae*Math.PI/2)+v;for(let Ne=0,et=O.length;Ne<et;Ne++){let tt=q(O[Ne],X[Ne],Xe);Re(tt.x,tt.y,-Me),Ae===0&&j.push(tt)}for(let Ne=0,et=I;Ne<et;Ne++){let tt=R[Ne];ee=K[Ne];let at=[];for(let U=0,St=tt.length;U<St;U++){let Ke=q(tt[U],ee[U],Xe);Re(Ke.x,Ke.y,-Me),Ae===0&&at.push(Ke)}Ae===0&&fe.push(at)}}ye=yi.triangulateShape(j,fe)}let k=ye.length,re=g+v;for(let j=0;j<H;j++){let fe=u?q(C[j],ie[j],re):C[j];M?(_.copy(A.normals[0]).multiplyScalar(fe.x),w.copy(A.binormals[0]).multiplyScalar(fe.y),b.copy(T[0]).add(_).add(w),Re(b.x,b.y,b.z)):Re(fe.x,fe.y,0)}for(let j=1;j<=h;j++)for(let fe=0;fe<H;fe++){let ce=u?q(C[fe],ie[fe],re):C[fe];M?(_.copy(A.normals[j]).multiplyScalar(ce.x),w.copy(A.binormals[j]).multiplyScalar(ce.y),b.copy(T[j]).add(_).add(w),Re(b.x,b.y,b.z)):Re(ce.x,ce.y,f/h*j)}for(let j=m-1;j>=0;j--){let fe=j/m,ce=d*Math.cos(fe*Math.PI/2),Ae=g*Math.sin(fe*Math.PI/2)+v;for(let Me=0,Xe=O.length;Me<Xe;Me++){let Ne=q(O[Me],X[Me],Ae);Re(Ne.x,Ne.y,f+ce)}for(let Me=0,Xe=R.length;Me<Xe;Me++){let Ne=R[Me];ee=K[Me];for(let et=0,tt=Ne.length;et<tt;et++){let at=q(Ne[et],ee[et],Ae);M?Re(at.x,at.y+T[h-1].y,T[h-1].x+ce):Re(at.x,at.y,f+ce)}}}de(),Te();function de(){let j=s.length/3;if(u){let fe=0,ce=H*fe;for(let Ae=0;Ae<k;Ae++){let Me=ye[Ae];Ze(Me[2]+ce,Me[1]+ce,Me[0]+ce)}fe=h+m*2,ce=H*fe;for(let Ae=0;Ae<k;Ae++){let Me=ye[Ae];Ze(Me[0]+ce,Me[1]+ce,Me[2]+ce)}}else{for(let fe=0;fe<k;fe++){let ce=ye[fe];Ze(ce[2],ce[1],ce[0])}for(let fe=0;fe<k;fe++){let ce=ye[fe];Ze(ce[0]+H*h,ce[1]+H*h,ce[2]+H*h)}}n.addGroup(j,s.length/3-j,0)}function Te(){let j=s.length/3,fe=0;oe(O,fe),fe+=O.length;for(let ce=0,Ae=R.length;ce<Ae;ce++){let Me=R[ce];oe(Me,fe),fe+=Me.length}n.addGroup(j,s.length/3-j,1)}function oe(j,fe){let ce=j.length;for(;--ce>=0;){let Ae=ce,Me=ce-1;Me<0&&(Me=j.length-1);for(let Xe=0,Ne=h+m*2;Xe<Ne;Xe++){let et=H*Xe,tt=H*(Xe+1),at=fe+Ae+et,U=fe+Me+et,St=fe+Me+tt,Ke=fe+Ae+tt;we(at,U,St,Ke)}}}function Re(j,fe,ce){l.push(j),l.push(fe),l.push(ce)}function Ze(j,fe,ce){Oe(j),Oe(fe),Oe(ce);let Ae=s.length/3,Me=S.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);qe(Me[0]),qe(Me[1]),qe(Me[2])}function we(j,fe,ce,Ae){Oe(j),Oe(fe),Oe(Ae),Oe(fe),Oe(ce),Oe(Ae);let Me=s.length/3,Xe=S.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);qe(Xe[0]),qe(Xe[1]),qe(Xe[3]),qe(Xe[1]),qe(Xe[2]),qe(Xe[3])}function Oe(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function qe(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Tf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ql[s.type]().fromJSON(s)),new i(n,e.options)}},bf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new te(r,a),new te(o,l),new te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new te(a,1-l),new te(c,1-f),new te(u,1-g),new te(v,1-p)]:[new te(o,1-l),new te(h,1-f),new te(d,1-g),new te(m,1-p)]}};function Tf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var kn=class i extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let S=p*u-a;for(let T=0;T<c;T++){let M=T*f-r;g.push(M,-S,0),v.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let T=S+c*p,M=S+c*(p+1),A=S+1+c*(p+1),w=S+1+c*p;d.push(T,M,w),d.push(M,A,w)}this.setIndex(d),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var yr=class i extends yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new L,d=new L,g=new L;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let p=0;p<=s;p++){let S=p/s*r;d.x=(e+t*Math.cos(m))*Math.cos(S),d.y=(e+t*Math.cos(m))*Math.sin(S),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,S=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(p,S,M),l.push(S,T,M)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Li(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vh(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wt(i){let e={};for(let t=0;t<i.length;t++){let n=Li(i[t]);for(let s in n)e[s]=n[s]}return e}function Vh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ef(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ec(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Jn={clone:Li,merge:Wt},Af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Af,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=Ef(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ds=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zt=class extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends Zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Mr=class extends ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=go,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},to=class extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},no=class extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $i(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},io=class extends ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:r=e,o=2*t-n;break;case Zl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jl:a=e,l=2*n-t;break;case Zl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,S=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,T=(-1-d)*m+(1.5+d)*v+.5*g,M=d*m-d*v;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+S*a[c+A]+T*a[l+A]+M*a[f+A];return r}},so=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},ro=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ao=class extends ai{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}let u=o*2,d=e-1;for(let g=0;g!==o;++g){let v=a[c+g],m=a[l+g],p=d*u+g*2,S=f[p],T=f[p+1],M=e*u+g*2,A=h[M],w=h[M+1],_=Cf(n,t,S,A,s);r[g]=Gu(_,v,T,w,m)}return r}};function Gu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Rf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Cf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Gu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Rf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$i(t,this.TimeBufferType),this.values=$i(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$i(e.times,Array),values:$i(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Aa(e.settings)&&(n.settings={inTangents:$i(e.settings.inTangents,Array),outTangents:$i(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case Ga:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break;case Yl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Aa(this.settings)&&(kh(this.settings.inTangents,e),kh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Aa(this.settings)&&(Hh(this.settings.inTangents,e),Hh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ge("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ge("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ge("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ge("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Pd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ge("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[u+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Hh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=Ga;var oi=class extends sn{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Xs;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};oo.prototype.ValueTypeName="color";var lo=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};lo.prototype.ValueTypeName="number";var co=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sr=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new co(this.times,this.values,this.getValueSize(),e)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends sn{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Xs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};ho.prototype.ValueTypeName="vector";var Pa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Wh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Wh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var uo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vu=new uo,fs=class{constructor(e){this.manager=e!==void 0?e:Vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji=new WeakMap,fo=class extends fs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Pa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Ji.get(a);f===void 0&&(f=[],Ji.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=ns("img");function l(){h(),t&&t(this);let f=Ji.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ji.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Pa.remove(`image:${e}`);let u=Ji.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}Ji.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var br=class extends fs{constructor(e){super(e)}load(e,t,n,s){let r=new Ht,a=new fo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ei=class extends xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ai=class extends Ei{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ql=new ct,Xh=new L,qh=new L,ps=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=jt,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ii,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xh),qh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ql,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ts||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wa=new L,Ra=new Mn,xn=new L,Tr=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wa,Ra,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ra,xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wa,Ra,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ra,xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ni=new L,Yh=new te,$h=new te,Dt=class extends Tr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Yh,$h),t.subVectors($h,Yh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nc=class extends ps{constructor(){super(new Dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Er=class extends Ei{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new nc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ic=class extends ps{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0}},Hn=class extends Ei{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ic}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wi=class extends Tr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sc=class extends ps{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends Ei{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new sc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zi=-90,Ki=1,gs=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(Zi,Ki,e,t);s.layers=this.layers,this.add(s);let r=new Dt(Zi,Ki,e,t);r.layers=this.layers,this.add(r);let a=new Dt(Zi,Ki,e,t);a.layers=this.layers,this.add(a);let o=new Dt(Zi,Ki,e,t);o.layers=this.layers,this.add(o);let l=new Dt(Zi,Ki,e,t);l.layers=this.layers,this.add(l);let c=new Dt(Zi,Ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===on)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},po=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ar=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=If.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function If(){this._document.hidden===!1&&this.reset()}var Ac="\\[\\]\\.:\\/",Pf=new RegExp("["+Ac+"]","g"),wc="[^"+Ac+"]",Lf="[^"+Ac.replace("\\.","")+"]",Nf=/((?:WC+[\/:])*)/.source.replace("WC",wc),Uf=/(WCOD+)?/.source.replace("WCOD",Lf),Df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),Ff=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),Of=new RegExp("^"+Nf+Uf+Df+Ff+"$"),Bf=["material","materials","bones","map"],rc=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pf,"")}static parseTrackName(e){let t=Of.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=rc;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V_=new Float32Array(1);var Nc=class Nc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Nc.prototype.isMatrix2=!0;var ac=Nc;var wr=class extends Ja{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ue(n),s=new Ue(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,d=0,g=-o;u<=t;u++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);let v=u===r?n:s;v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3}let h=new yt;h.setAttribute("position",new rt(l,3)),h.setAttribute("color",new rt(c,3));let f=new rr({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Rc(i,e,t,n){let s=zf(n);switch(t){case _c:return i*e;case bo:return i*e/s.components*s.byteLength;case To:return i*e/s.components*s.byteLength;case hi:return i*e*2/s.components*s.byteLength;case Eo:return i*e*2/s.components*s.byteLength;case xc:return i*e*3/s.components*s.byteLength;case _n:return i*e*4/s.components*s.byteLength;case Ao:return i*e*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:case Io:return Math.max(i,16)*Math.max(e,8)/4;case wo:case Co:return Math.max(i,8)*Math.max(e,8)/2;case Po:case Lo:case Uo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case No:case Gr:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ko:case Qo:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case el:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vr:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zf(i){switch(i){case jt:case fc:return{byteLength:1,components:1};case ys:case pc:case At:return{byteLength:2,components:1};case Mo:case So:return{byteLength:2,components:4};case gn:case yo:case cn:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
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
#endif`,Wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$f=`#ifdef USE_AOMAP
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
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,Kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tp=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,dp=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rp=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,zp=`uniform sampler2D dfgLUT;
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
}`,Gp=`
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kp=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS )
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
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hm=`#ifdef USE_NORMALMAP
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
#endif`,um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform float backgroundBlurriness;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`uniform float scale;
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,ag=`#define MATCAP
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
}`,og=`#define NORMAL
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
}`,lg=`#define NORMAL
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
}`,cg=`#define PHONG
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
}`,hg=`#define PHONG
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
}`,ug=`#define STANDARD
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
}`,dg=`#define STANDARD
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
}`,fg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,xg=`uniform vec3 color;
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
}`,vg=`uniform float rotation;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:kf,alphahash_pars_fragment:Hf,alphamap_fragment:Wf,alphamap_pars_fragment:Xf,alphatest_fragment:qf,alphatest_pars_fragment:Yf,aomap_fragment:$f,aomap_pars_fragment:Jf,batching_pars_vertex:Zf,batching_vertex:Kf,begin_vertex:Qf,beginnormal_vertex:jf,bsdfs:ep,iridescence_fragment:tp,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:op,color_pars_fragment:lp,color_pars_vertex:cp,color_vertex:hp,common:up,defaultnormal_vertex:dp,displacementmap_pars_vertex:fp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:_p,colorspace_pars_fragment:xp,envmap_fragment:vp,envmap_common_pars_fragment:yp,envmap_pars_fragment:Mp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Np,envmap_vertex:bp,fog_vertex:Tp,fog_pars_vertex:Ep,fog_fragment:Ap,fog_pars_fragment:wp,gradientmap_pars_fragment:Rp,lightmap_pars_fragment:Cp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Pp,lights_pars_begin:Lp,lights_toon_fragment:Up,lights_toon_pars_fragment:Dp,lights_phong_fragment:Fp,lights_phong_pars_fragment:Op,lights_physical_fragment:Bp,lights_physical_pars_fragment:zp,lights_fragment_begin:Gp,lights_fragment_maps:Vp,lights_fragment_end:kp,lightprobes_pars_fragment:Hp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Yp,map_fragment:$p,map_pars_fragment:Jp,map_particle_fragment:Zp,map_particle_pars_fragment:Kp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:jp,morphinstance_vertex:em,morphcolor_vertex:tm,morphnormal_vertex:nm,morphtarget_pars_vertex:im,morphtarget_vertex:sm,normal_fragment_begin:rm,normal_fragment_maps:am,normal_pars_fragment:om,normal_pars_vertex:lm,normal_vertex:cm,normalmap_pars_fragment:hm,clearcoat_normal_fragment_begin:um,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:fm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:_m,project_vertex:xm,dithering_fragment:vm,dithering_pars_fragment:ym,roughnessmap_fragment:Mm,roughnessmap_pars_fragment:Sm,shadowmap_pars_fragment:bm,shadowmap_pars_vertex:Tm,shadowmap_vertex:Em,shadowmask_pars_fragment:Am,skinbase_vertex:wm,skinning_pars_vertex:Rm,skinning_vertex:Cm,skinnormal_vertex:Im,specularmap_fragment:Pm,specularmap_pars_fragment:Lm,tonemapping_fragment:Nm,tonemapping_pars_fragment:Um,transmission_fragment:Dm,transmission_pars_fragment:Fm,uv_pars_fragment:Om,uv_pars_vertex:Bm,uv_vertex:zm,worldpos_vertex:Gm,background_vert:Vm,background_frag:km,backgroundCube_vert:Hm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:qm,depth_vert:Ym,depth_frag:$m,distance_vert:Jm,distance_frag:Zm,equirect_vert:Km,equirect_frag:Qm,linedashed_vert:jm,linedashed_frag:eg,meshbasic_vert:tg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:ag,meshnormal_vert:og,meshnormal_frag:lg,meshphong_vert:cg,meshphong_frag:hg,meshphysical_vert:ug,meshphysical_frag:dg,meshtoon_vert:fg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:_g,shadow_frag:xg,sprite_vert:vg,sprite_frag:yg},be={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Cn={basic:{uniforms:Wt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Wt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Wt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Wt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Wt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Wt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Wt([be.points,be.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Wt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Wt([be.common,be.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Wt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Wt([be.sprite,be.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Wt([be.common,be.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Wt([be.lights,be.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Cn.physical={uniforms:Wt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var sl={r:0,b:0,g:0},Mg=new ct,hd=new ke;hd.set(-1,0,0,0,1,0,0,0,1);function Sg(i,e,t,n,s,r){let a=new Ue(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){let M=S.backgroundBlurriness>0;T=e.get(T,M)}return T}function g(S){let T=!1,M=d(S);M===null?m(a,o):M&&M.isColor&&(m(M,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,T){let M=d(T);M&&M.isCubeTexture?(c===void 0&&(c=new He(new Ft(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Li(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hd),c.material.toneMapped=Qe.getTransfer(M.colorSpace)!==ot,(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new He(new kn(2,2),new Nt({name:"BackgroundMaterial",uniforms:Li(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(M.colorSpace)!==ot,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,T){S.getRGB(sl,Ec(i)),t.buffers.color.setClear(sl.r,sl.g,sl.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:g,addToRenderList:v,dispose:p}}function bg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(R,F,V,I,O){let q=!1,H=f(R,I,V,F);r!==H&&(r=H,c(r.object)),q=d(R,I,V,O),q&&g(R,I,V,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(R,F,V,I),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,F,V,I){let O=I.wireframe===!0,q=n[F.id];q===void 0&&(q={},n[F.id]=q);let H=R.isInstancedMesh===!0?R.id:0,ne=q[H];ne===void 0&&(ne={},q[H]=ne);let X=ne[V.id];X===void 0&&(X={},ne[V.id]=X);let K=X[O];return K===void 0&&(K=u(l()),X[O]=K),K}function u(R){let F=[],V=[],I=[];for(let O=0;O<t;O++)F[O]=0,V[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:I,object:R,attributes:{},index:null}}function d(R,F,V,I){let O=r.attributes,q=F.attributes,H=0,ne=V.getAttributes();for(let X in ne)if(ne[X].location>=0){let ee=O[X],ie=q[X];if(ie===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor)),ee===void 0||ee.attribute!==ie||ie&&ee.data!==ie.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function g(R,F,V,I){let O={},q=F.attributes,H=0,ne=V.getAttributes();for(let X in ne)if(ne[X].location>=0){let ee=q[X];ee===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(ee=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(ee=R.instanceColor));let ie={};ie.attribute=ee,ee&&ee.data&&(ie.data=ee.data),O[X]=ie,H++}r.attributes=O,r.attributesNum=H,r.index=I}function v(){let R=r.newAttributes;for(let F=0,V=R.length;F<V;F++)R[F]=0}function m(R){p(R,0)}function p(R,F){let V=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;V[R]=1,I[R]===0&&(i.enableVertexAttribArray(R),I[R]=1),O[R]!==F&&(i.vertexAttribDivisor(R,F),O[R]=F)}function S(){let R=r.newAttributes,F=r.enabledAttributes;for(let V=0,I=F.length;V<I;V++)F[V]!==R[V]&&(i.disableVertexAttribArray(V),F[V]=0)}function T(R,F,V,I,O,q,H){H===!0?i.vertexAttribIPointer(R,F,V,O,q):i.vertexAttribPointer(R,F,V,I,O,q)}function M(R,F,V,I){v();let O=I.attributes,q=V.getAttributes(),H=F.defaultAttributeValues;for(let ne in q){let X=q[ne];if(X.location>=0){let K=O[ne];if(K===void 0&&(ne==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),ne==="instanceColor"&&R.instanceColor&&(K=R.instanceColor)),K!==void 0){let ee=K.normalized,ie=K.itemSize,ye=e.get(K);if(ye===void 0)continue;let k=ye.buffer,re=ye.type,de=ye.bytesPerElement,Te=re===i.INT||re===i.UNSIGNED_INT||K.gpuType===yo;if(K.isInterleavedBufferAttribute){let oe=K.data,Re=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Ze=K.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let we=0;we<X.locationSize;we++)p(X.location+we,oe.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let we=0;we<X.locationSize;we++)m(X.location+we);i.bindBuffer(i.ARRAY_BUFFER,k);for(let we=0;we<X.locationSize;we++)T(X.location+we,ie/X.locationSize,re,ee,Re*de,(Ze+ie/X.locationSize*we)*de,Te)}else{if(K.isInstancedBufferAttribute){for(let oe=0;oe<X.locationSize;oe++)p(X.location+oe,K.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let oe=0;oe<X.locationSize;oe++)m(X.location+oe);i.bindBuffer(i.ARRAY_BUFFER,k);for(let oe=0;oe<X.locationSize;oe++)T(X.location+oe,ie/X.locationSize,re,ee,ie*de,ie/X.locationSize*oe*de,Te)}}else if(H!==void 0){let ee=H[ne];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(X.location,ee);break;case 3:i.vertexAttrib3fv(X.location,ee);break;case 4:i.vertexAttrib4fv(X.location,ee);break;default:i.vertexAttrib1fv(X.location,ee)}}}}S()}function A(){D();for(let R in n){let F=n[R];for(let V in F){let I=F[V];for(let O in I){let q=I[O];for(let H in q)h(q[H].object),delete q[H];delete I[O]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let F=n[R.id];for(let V in F){let I=F[V];for(let O in I){let q=I[O];for(let H in q)h(q[H].object),delete q[H];delete I[O]}}delete n[R.id]}function _(R){for(let F in n){let V=n[F];for(let I in V){let O=V[I];if(O[R.id]===void 0)continue;let q=O[R.id];for(let H in q)h(q[H].object),delete q[H];delete O[R.id]}}}function b(R){for(let F in n){let V=n[F],I=R.isInstancedMesh===!0?R.id:0,O=V[I];if(O!==void 0){for(let q in O){let H=O[q];for(let ne in H)h(H[ne].object),delete H[ne];delete O[q]}delete V[I],Object.keys(V).length===0&&delete n[F]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function Tg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Eg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==_n&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===At&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==jt&&_!==cn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:M,maxSamples:A,samples:w}}function Ag(i){let e=this,t=null,n=0,s=!1,r=!1,a=new mn,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,T=S*4,M=p.clippingState||null;l.value=M,M=h(g,u,T,d);for(let A=0;A!==T;++A)M[A]=t[A];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,M=d;T!==v;++T,M+=4)a.copy(f[T]).applyMatrix4(S,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Xr=class extends Mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new or(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ft(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:Wn});r.uniforms.tEquirect.value=t;let a=new He(s,r),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=Jt),new gs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ku=256,wg=3,Rg=20,ud=256,dd=16,Cg=3,Ig=new L,Pg=new Ue,Ss=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gs(1,10,null),this._boxMesh=new He(new Ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ig}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Pg));let m=new gs(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ku,Pu(e))}_fromTexture(e,t){e.mapping===Ii||e.mapping===vs?this._setSize(e.image.length===0?ku:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Hu(e,!1,!1),n=Math.log2(e)-wg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ii||e.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lg(),this._integrationMaterial=Ng());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Cg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ud*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ug());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Hu(i,e,t){return new Xr(i,{minFilter:qn,generateMipmaps:e,type:At,colorSpace:qs,depthBuffer:t})}function qr(i,e,t){return new Nt({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:Ot,blending:Wn,depthTest:!1,depthWrite:!1})}function Lg(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ud}u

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
	`)}function Ng(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dd}},`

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
	`)}function Ug(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rg}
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
	`)}function Wu(){return qr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xu(){return qr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===_o||d===xo)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new Xr(g.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===_o||d===xo,v=d===Ii||d===vs;if(g||v){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ss(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return g&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new Ss(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===_o?u.mapping=Ii:d===xo&&(u.mapping=vs),u}function l(u){let d=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Fg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Mi("WebGLRenderer: "+n+" extension not supported."),s}}}function Og(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let S=v!==null?v.array.length:m.array.length/3-1,T=m.count>=65535?er:js,M=new T(Math.ceil(S/3)*6,1),A=M.array;if(v!==null){let _=v.array;p=v.version;for(let b=0,D=0;b<S;b+=3){let C=_[b+0],R=_[b+1],F=_[b+2];A[D++]=C,A[D++]=R,A[D++]=R,A[D++]=F,A[D++]=F,A[D++]=C}}else{p=m.version;for(let _=0,b=0;_<S;_+=3){let D=_+0,C=_+1,R=_+2;A[b++]=D,A[b++]=C,A[b++]=C,A[b++]=R,A[b++]=R,A[b++]=D}}M.version=p;let w=r.get(g);w&&e.remove(w),r.set(g,M)}function u(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Bg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function zg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gg(i,e,t){let n=new WeakMap,s=new mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let D=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let M=o.attributes.position.count*T,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*A*4*f),_=new Zs(w,M,A,f);_.type=cn,_.needsUpdate=!0;let b=T*4;for(let C=0;C<f;C++){let R=m[C],F=p[C],V=S[C],I=M*A*4*C;for(let O=0;O<R.count;O++){let q=O*b;d===!0&&(s.fromBufferAttribute(R,O),w[I+q+0]=s.x,w[I+q+1]=s.y,w[I+q+2]=s.z,w[I+q+3]=0),g===!0&&(s.fromBufferAttribute(F,O),w[I+q+4]=s.x,w[I+q+5]=s.y,w[I+q+6]=s.z,w[I+q+7]=0),v===!0&&(s.fromBufferAttribute(V,O),w[I+q+8]=s.x,w[I+q+9]=s.y,w[I+q+10]=s.z,w[I+q+11]=V.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new te(M,A)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Vg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var kg={[Cr]:"LINEAR_TONE_MAPPING",[Ir]:"REINHARD_TONE_MAPPING",[Pr]:"CINEON_TONE_MAPPING",[Ci]:"ACES_FILMIC_TONE_MAPPING",[Nr]:"AGX_TONE_MAPPING",[Ur]:"NEUTRAL_TONE_MAPPING",[Lr]:"CUSTOM_TONE_MAPPING"};function Hg(i,e,t,n,s,r){let a=new Mt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new yt;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let f=new ds({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new He(h,f),d=new wi(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,S=null,T=[],M=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),l!==null&&l.setSize(A,w);for(let _=0;_<T.length;_++){let b=T[_];b.setSize&&b.setSize(A,w)}},this.setEffects=function(A){T=A,M=T.length>0&&T[0].isRenderPass===!0;let w=a.width,_=a.height;T.length>0&&o===null&&(o=new Mt(w,_,{type:At,depthBuffer:!1,stencilBuffer:!1}),l=new Mt(w,_,{type:At,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&T.some(D=>D.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Vn(w,_),r===!0&&(c.format=Yn,c.type=Pi)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let D=0;D<T.length;D++){let C=T[D];C.setSize&&C.setSize(w,_),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,w){if(m||A.toneMapping===wn&&T.length===0)return!1;if(S=w,w!==null){let _=w.width,b=w.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return M===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=wn,!0},this.hasRenderPass=function(){return M},this.end=function(A,w){A.toneMapping=p,m=!0;let _=a,b=o;for(let D=0;D<T.length;D++){let C=T[D];C.enabled!==!1&&(C.render(A,b,_,w),C.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,f.defines={},Qe.getTransfer(g)===ot&&(f.defines.SRGB_TRANSFER="");let D=kg[v];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(S),A.render(u,d),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var fd=new Ht,pd=new Vn(1,1),md=new cr(1),gd=new Zs,_d=new Ha,xd=new or,qu=[],Yu=[],$u=new Float32Array(16),Ju=new Float32Array(9),Zu=new Float32Array(4);function bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qu[s];if(r===void 0&&(r=new Float32Array(s),qu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ol(i,e){let t=Yu[e];t===void 0&&(t=new Int32Array(e),Yu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function $g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,n))return;Zu.set(n),i.uniformMatrix2fv(this.addr,!1,Zu),Rt(t,n)}}function Jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,n))return;Ju.set(n),i.uniformMatrix3fv(this.addr,!1,Ju),Rt(t,n)}}function Zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,n))return;$u.set(n),i.uniformMatrix4fv(this.addr,!1,$u),Rt(t,n)}}function Kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function t0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function ll(i){return i.version===0&&(i.compareFunction=Mc,i.needsUpdate=!0),i}function r0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ll(pd):r=fd,t.setTexture2D(e||r,s)}function a0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_d,s)}function o0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ll(md):r=xd,t.setTextureCube(e||r,s)}function l0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gd,s)}function c0(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return $g;case 35675:return Jg;case 35676:return Zg;case 5124:case 35670:return Kg;case 35667:case 35671:return Qg;case 35668:case 35672:return jg;case 35669:case 35673:return e0;case 5125:return t0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}function h0(i,e){i.uniform1fv(this.addr,e)}function u0(i,e){let t=bs(e,this.size,2);i.uniform2fv(this.addr,t)}function d0(i,e){let t=bs(e,this.size,3);i.uniform3fv(this.addr,t)}function f0(i,e){let t=bs(e,this.size,4);i.uniform4fv(this.addr,t)}function p0(i,e){let t=bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function m0(i,e){let t=bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function g0(i,e){let t=bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _0(i,e){i.uniform1iv(this.addr,e)}function x0(i,e){i.uniform2iv(this.addr,e)}function v0(i,e){i.uniform3iv(this.addr,e)}function y0(i,e){i.uniform4iv(this.addr,e)}function M0(i,e){i.uniform1uiv(this.addr,e)}function S0(i,e){i.uniform2uiv(this.addr,e)}function b0(i,e){i.uniform3uiv(this.addr,e)}function T0(i,e){i.uniform4uiv(this.addr,e)}function E0(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ll(pd):a=fd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function A0(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_d,r[a])}function w0(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ll(md):a=xd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function R0(i,e,t){let n=this.cache,s=e.length,r=ol(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gd,r[a])}function C0(i){switch(i){case 5126:return h0;case 35664:return u0;case 35665:return d0;case 35666:return f0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return _0;case 35667:case 35671:return x0;case 35668:case 35672:return v0;case 35669:case 35673:return y0;case 5125:return M0;case 36294:return S0;case 36295:return b0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return R0}}var Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=c0(t.type)}},Oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C0(t.type)}},Bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Uc=/(\w+)(\])?(\[|\.)?/g;function Ku(i,e){i.seq.push(e),i.map[e.id]=e}function I0(i,e,t){let n=i.name,s=n.length;for(Uc.lastIndex=0;;){let r=Uc.exec(n),a=Uc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ku(t,c===void 0?new Fc(o,i,e):new Oc(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Bc(o),Ku(t,f)),t=f}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);I0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Qu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var P0=37297,L0=0;function N0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ju=new ke;function U0(i){Qe._getMatrix(ju,Qe.workingColorSpace,i);let e=`mat3( ${ju.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Ys:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ed(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+N0(i.getShaderSource(e),o)}else return r}function D0(i,e){let t=U0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F0={[Cr]:"Linear",[Ir]:"Reinhard",[Pr]:"Cineon",[Ci]:"ACESFilmic",[Nr]:"AgX",[Ur]:"Neutral",[Lr]:"Custom"};function O0(i,e){let t=F0[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rl=new L;function B0(){Qe.getLuminanceCoefficients(rl);let i=rl.x.toFixed(4),e=rl.y.toFixed(4),t=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function G0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Wr(i){return i!==""}function td(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var k0=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(i){return i.replace(k0,H0)}function H0(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zc(t)}var W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(i){return i.replace(W0,X0)}function X0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var q0={[Rr]:"SHADOWMAP_TYPE_PCF",[_s]:"SHADOWMAP_TYPE_VSM"};function Y0(i){return q0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $0={[vs]:"ENVMAP_MODE_REFRACTION"};function J0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Z0={[go]:"ENVMAP_BLENDING_MULTIPLY",[gu]:"ENVMAP_BLENDING_MIX",[_u]:"ENVMAP_BLENDING_ADD"};function K0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Z0[i.combine]||"ENVMAP_BLENDING_NONE"}function Q0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Y0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J0(t),f=K0(t),u=z0(t),d=G0(r),g=s.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wr).join(`
`),m.length>0&&(m+=`
`)):(v=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),m=[sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wn?"#define TONE_MAPPING":"",t.toneMapping!==wn?Je.tonemapping_pars_fragment:"",t.toneMapping!==wn?O0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,D0("linearToOutputTexel",t.outputColorSpace),B0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),a=zc(a),a=td(a,t),a=nd(a,t),o=zc(o),o=td(o,t),o=nd(o,t),a=id(a),o=id(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=p+v+a,T=p+m+o,M=Qu(s,s.VERTEX_SHADER,S),A=Qu(s,s.FRAGMENT_SHADER,T);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(C){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(M)||"",V=s.getShaderInfoLog(A)||"",I=R.trim(),O=F.trim(),q=V.trim(),H=!0,ne=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,A);else{let X=ed(s,M,"vertex"),K=ed(s,A,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+X+`
`+K)}else I!==""?ze("WebGLProgram: Program Info Log:",I):(O===""||q==="")&&(ne=!1);ne&&(C.diagnostics={runnable:H,programLog:I,vertexShader:{log:O,prefix:v},fragmentShader:{log:q,prefix:m}})}s.deleteShader(M),s.deleteShader(A),_=new Ms(s,g),b=V0(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,P0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var j0=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vc(e),t.set(e,n)),n}},Vc=class{constructor(e){this.id=j0++,this.code=e,this.usedTimes=0}};function e_(i){return i===hi||i===Gr||i===Vr}function t_(i,e,t,n,s,r){let a=new Ks,o=new Gc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,D,C,R,F){let V=C.fog,I=R.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||O,q),ne=u[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let K=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ee=K!==void 0?K.length:0,ie=0;I.morphAttributes.position!==void 0&&(ie=1),I.morphAttributes.normal!==void 0&&(ie=2),I.morphAttributes.color!==void 0&&(ie=3);let ye,k,re,de;if(ne){let Se=Cn[ne];ye=Se.vertexShader,k=Se.fragmentShader}else{ye=_.vertexShader,k=_.fragmentShader;let Se=o.getVertexShaderStage(_),ht=o.getFragmentShaderStage(_);o.update(_,Se,ht),re=Se.id,de=ht.id}let Te=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Re=R.isInstancedMesh===!0,Ze=R.isBatchedMesh===!0,we=!!_.map,Oe=!!_.matcap,qe=!!H,j=qe&&H.isPMREMTexture===!0,fe=!!_.aoMap,ce=!!_.lightMap,Ae=!!_.bumpMap&&_.wireframe===!1,Me=!!_.normalMap,Xe=!!_.displacementMap,Ne=!!_.emissiveMap,et=!!_.metalnessMap,tt=!!_.roughnessMap,at=_.anisotropy>0,U=_.clearcoat>0,St=_.diffuseRoughness>0,Ke=_.dispersion>0,ut=_.retroreflectivity>0,_e=_.iridescence>0,vt=_.sheen>0,Be=_.transmission>0,Ve=at&&!!_.anisotropyMap,E=U&&!!_.clearcoatMap,x=U&&!!_.clearcoatNormalMap,z=U&&!!_.clearcoatRoughnessMap,se=St&&!!_.diffuseRoughnessMap,Q=_e&&!!_.iridescenceMap,he=_e&&!!_.iridescenceThicknessMap,xe=vt&&!!_.sheenColorMap,$=vt&&!!_.sheenRoughnessMap,J=!!_.specularMap,pe=!!_.specularColorMap,P=!!_.specularIntensityMap,Z=Be&&!!_.transmissionMap,Y=Be&&!!_.thicknessMap,me=!!_.gradientMap,le=!!_.alphaMap,ue=_.alphaTest>0,De=!!_.alphaHash,$e=!!_.extensions,ae=wn;_.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Fe=j?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ye={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:ye,fragmentShader:k,defines:_.defines,customVertexShaderID:re,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Ze,batchingColor:Ze&&R._colorsTexture!==null,instancing:Re,instancingColor:Re&&R.instanceColor!==null,instancingMorph:Re&&R.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:we,matcap:Oe,envMap:qe,envMapMode:qe&&H.mapping,envMapPMREM:j,envMapMaxLod:j?Fe.length-1:null,envMapSize:j?Fe[0].width:null,aoMap:fe,lightMap:ce,bumpMap:Ae,normalMap:Me,displacementMap:Xe,emissiveMap:Ne,normalMapObjectSpace:Me&&_.normalMapType===yu,normalMapTangentSpace:Me&&_.normalMapType===kr,packedNormalMap:Me&&_.normalMapType===kr&&e_(_.normalMap.format),metalnessMap:et,roughnessMap:tt,anisotropy:at,anisotropyMap:Ve,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:St,diffuseRoughnessMap:se,dispersion:Ke,retroreflection:ut,iridescence:_e,iridescenceMap:Q,iridescenceThicknessMap:he,sheen:vt,sheenColorMap:xe,sheenRoughnessMap:$,specularMap:J,specularColorMap:pe,specularIntensityMap:P,transmission:Be,transmissionMap:Z,thicknessMap:Y,gradientMap:me,opaque:_.transparent===!1&&_.blending===xs&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:ue,alphaHash:De,combine:_.combine,mapUv:we&&d(_.map.channel),aoMapUv:fe&&d(_.aoMap.channel),lightMapUv:ce&&d(_.lightMap.channel),bumpMapUv:Ae&&d(_.bumpMap.channel),normalMapUv:Me&&d(_.normalMap.channel),displacementMapUv:Xe&&d(_.displacementMap.channel),emissiveMapUv:Ne&&d(_.emissiveMap.channel),metalnessMapUv:et&&d(_.metalnessMap.channel),roughnessMapUv:tt&&d(_.roughnessMap.channel),anisotropyMapUv:Ve&&d(_.anisotropyMap.channel),clearcoatMapUv:E&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(_.sheenRoughnessMap.channel),specularMapUv:J&&d(_.specularMap.channel),specularColorMapUv:pe&&d(_.specularColorMap.channel),specularIntensityMapUv:P&&d(_.specularIntensityMap.channel),transmissionMapUv:Z&&d(_.transmissionMap.channel),thicknessMapUv:Y&&d(_.thicknessMap.channel),alphaMapUv:le&&d(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Me||at),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(we||le),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:oe,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ie,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:we&&_.map.isVideoTexture===!0&&Qe.getTransfer(_.map.colorSpace)===ot,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(_.emissiveMap.colorSpace)===ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Qt,flipSided:_.side===Ot,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$e&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&_.extensions.multiDraw===!0||Ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function v(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)b.push(D),b.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let b=u[_.type],D;if(b){let C=Cn[b];D=Jn.clone(C.uniforms)}else D=_.uniforms;return D}function T(_,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new Q0(i,b,_,s),c.push(D),h.set(b,D)),D}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:S,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:w}}function n_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function i_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ad(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,v,m,p){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},i[e]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=g,S.materialVariant=a(u),S.groupOrder=v,S.renderOrder=u.renderOrder,S.z=m,S.group=p),e++,S}function l(u,d,g,v,m,p,S){S.reversedDepth===!0&&(m=-m);let T=o(u,d,g,v,m,p);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(u,d,g,v,m,p){let S=o(u,d,g,v,m,p);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,d){t.length>1&&t.sort(u||i_),n.length>1&&n.sort(d||rd),s.length>1&&s.sort(d||rd)}function f(){for(let u=e,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function s_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ad,i.set(n,[a])):s>=r.length?(a=new ad,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function r_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ue};break;case"SpotLight":t={position:new L,direction:new L,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function a_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var o_=0;function l_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function c_(i){let e=new r_,t=a_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new ct,a=new ct;function o(c){let h=0,f=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,S=0,T=0,M=0,A=0,w=0,_=0,b=0,D=0,C=0;c.sort(l_);for(let F=0,V=c.length;F<V;F++){let I=c[F],O=I.color,q=I.intensity,H=I.distance,ne=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===hi?ne=I.shadow.map.texture:ne=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*q,f+=O.g*q,u+=O.b*q;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],q);C++}else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,ee=t.get(I);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=ne;let ie=K.getViewportCount();for(let ye=0;ye<ie;ye++)n.sunShadowMatrix[v+ye]=K.getMatrix(ye),n.sunShadowCascade[v+ye]=K._cascadeData[ye];v+=ie,g++}n.sun[d]=X,d++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,ee=t.get(I);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=I.shadow.matrix,A++}n.directional[m]=X,m++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(O).multiplyScalar(q),X.distance=H,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[S]=X;let K=I.shadow;if(I.map&&(n.spotLightMap[b]=I.map,b++,K.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[S]=K.matrix,I.castShadow){let ee=t.get(I);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,n.spotShadow[S]=ee,n.spotShadowMap[S]=ne,_++}S++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(O).multiplyScalar(q),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=X,T++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let K=I.shadow,ee=t.get(I);ee.shadowIntensity=K.intensity,ee.shadowBias=K.bias,ee.shadowNormalBias=K.normalBias,ee.shadowRadius=K.radius,ee.shadowMapSize=K.mapSize,ee.shadowCameraNear=K.camera.near,ee.shadowCameraFar=K.camera.far,n.pointShadow[p]=ee,n.pointShadowMap[p]=ne,n.pointShadowMatrix[p]=I.shadow.matrix,w++}n.point[p]=X,p++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(q),X.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[M]=X,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==S||R.rectAreaLength!==T||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==w||R.numSpotShadows!==_||R.numSpotMaps!==b||R.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=m,n.spot.length=S,n.rectArea.length=T,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,R.sunLength=d,R.directionalLength=m,R.pointLength=p,R.spotLength=S,R.rectAreaLength=T,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=w,R.numSpotShadows=_,R.numSpotMaps=b,R.numLightProbes=C,n.version=o_++)}function l(c,h){let f=0,u=0,d=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let M=c[S];if(M.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),f++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function od(i){let e=new c_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function h_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new od(i),e.set(s,[o])):r>=a.length?(o=new od(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`,f_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],p_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],ld=new ct,Hr=new L,Dc=new L;function m_(i,e,t){let n=new ii,s=new te,r=new te,a=new mt,o=new to,l=new no,c={},h=t.maxTextureSize,f={[ci]:Ot,[Ot]:ci,[Qt]:Qt},u=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:u_,fragmentShader:d_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new yt;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new He(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let p=this.type;this.render=function(w,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Kh&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Wn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=p!==this.type;V&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=w.length;I<O;I++){let q=w[I],H=q.shadow;if(H===void 0){ze("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ne=H.getFrameExtents();s.multiply(ne),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||V===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===_s){if(q.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Mt(s.x,s.y,{format:hi,type:At,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new Vn(s.x,s.y,cn),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=Gn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Et,H.map.depthTexture.magFilter=Et}else q.isPointLight?(H.map=new Xr(s.x),H.map.depthTexture=new cr(s.x,gn)):(H.map=new Mt(s.x,s.y),H.map.depthTexture=new Vn(s.x,s.y,gn)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=Gn,this.type===Rr?(H.map.depthTexture.compareFunction=X?yc:vc,H.map.depthTexture.minFilter=Jt,H.map.depthTexture.magFilter=Jt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Et,H.map.depthTexture.magFilter=Et);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let K=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,b);let ee=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let ie=0;ie<K;ie++){let ye=H.getCamera(ie);if(q.isPointLight){let k=H.camera,re=H.matrix,de=q.distance||k.far;de!==k.far&&(k.far=de,k.updateProjectionMatrix()),Hr.setFromMatrixPosition(q.matrixWorld),k.position.copy(Hr),Dc.copy(k.position),Dc.add(f_[ie]),k.up.copy(p_[ie]),k.lookAt(Dc),k.updateMatrixWorld(),re.makeTranslation(-Hr.x,-Hr.y,-Hr.z),ld.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ld,k.coordinateSystem,k.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(H.map),i.clear());let k=H.getViewport(ie);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),F.viewport(a)}n=H.getFrustum(ie),M(_,b,ye,q,ee,this.type)}H.isPointLightShadow!==!0&&this.type===_s&&S(H,b),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,C,R)};function S(w,_){let b=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Mt(s.x,s.y,{format:hi,type:At}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,b,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,b,d,v,null)}function T(w,_,b,D){let C=null,R=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)C=R;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=C.uuid,V=_.uuid,I=c[F];I===void 0&&(I={},c[F]=I);let O=I[V];O===void 0&&(O=C.clone(),I[V]=O,_.addEventListener("dispose",A)),C=O}if(C.visible=_.visible,C.wireframe=_.wireframe,D===_s?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:f[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=b}return C}function M(w,_,b,D,C,R){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===_s)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let I=e.update(w),O=w.material;if(Array.isArray(O)){let q=I.groups;for(let H=0,ne=q.length;H<ne;H++){let X=q[H],K=O[X.materialIndex];if(K&&K.visible){let ee=T(w,K,D,R);w.onBeforeShadow(i,w,_,b,I,ee,X),i.renderBufferDirect(b,null,I,ee,w,X),w.onAfterShadow(i,w,_,b,I,ee,X)}}}else if(O.visible){let q=T(w,O,D,R);w.onBeforeShadow(i,w,_,b,I,q,null),i.renderBufferDirect(b,null,I,q,w,null),w.onAfterShadow(i,w,_,b,I,q,null)}}let V=w.children;for(let I=0,O=V.length;I<O;I++)M(V[I],_,b,D,C,R)}function A(w){w.target.removeEventListener("dispose",A);for(let b in c){let D=c[b],C=w.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function g_(i,e){function t(){let P=!1,Z=new mt,Y=null,me=new mt(0,0,0,0);return{setMask:function(le){Y!==le&&!P&&(i.colorMask(le,le,le,le),Y=le)},setLocked:function(le){P=le},setClear:function(le,ue,De,$e,ae){ae===!0&&(le*=$e,ue*=$e,De*=$e),Z.set(le,ue,De,$e),me.equals(Z)===!1&&(i.clearColor(le,ue,De,$e),me.copy(Z))},reset:function(){P=!1,Y=null,me.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,Y=null,me=null,le=null;return{setReversed:function(ue){if(Z!==ue){let De=e.get("EXT_clip_control");ue?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Z=ue;let $e=le;le=null,this.setClear($e)}},getReversed:function(){return Z},setTest:function(ue){ue?oe(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(ue){Y!==ue&&!P&&(i.depthMask(ue),Y=ue)},setFunc:function(ue){if(Z&&(ue=Iu[ue]),me!==ue){switch(ue){case La:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=ue}},setLocked:function(ue){P=ue},setClear:function(ue){le!==ue&&(le=ue,Z&&(ue=1-ue),i.clearDepth(ue))},reset:function(){P=!1,Y=null,me=null,le=null,Z=!1}}}function s(){let P=!1,Z=null,Y=null,me=null,le=null,ue=null,De=null,$e=null,ae=null;return{setTest:function(Fe){P||(Fe?oe(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Fe){Z!==Fe&&!P&&(i.stencilMask(Fe),Z=Fe)},setFunc:function(Fe,Ye,Se){(Y!==Fe||me!==Ye||le!==Se)&&(i.stencilFunc(Fe,Ye,Se),Y=Fe,me=Ye,le=Se)},setOp:function(Fe,Ye,Se){(ue!==Fe||De!==Ye||$e!==Se)&&(i.stencilOp(Fe,Ye,Se),ue=Fe,De=Ye,$e=Se)},setLocked:function(Fe){P=Fe},setClear:function(Fe){ae!==Fe&&(i.clearStencil(Fe),ae=Fe)},reset:function(){P=!1,Z=null,Y=null,me=null,le=null,ue=null,De=null,$e=null,ae=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],v=null,m=!1,p=null,S=null,T=null,M=null,A=null,w=null,_=null,b=new Ue(0,0,0),D=0,C=!1,R=null,F=null,V=null,I=null,O=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ne=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=ne>=1):X.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=ne>=2);let K=null,ee={},ie=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),k=new mt().fromArray(ie),re=new mt().fromArray(ye);function de(P,Z,Y,me){let le=new Uint8Array(4),ue=i.createTexture();i.bindTexture(P,ue),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<Y;De++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(Z+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ue}let Te={};Te[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(ji),Ae(!1),Me(oc),oe(i.CULL_FACE),fe(Wn);function oe(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Re(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ze(P,Z){return u[P]!==Z?(i.bindFramebuffer(P,Z),u[P]=Z,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Z),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function we(P,Z){let Y=g,me=!1;if(P){Y=d.get(Z),Y===void 0&&(Y=[],d.set(Z,Y));let le=P.textures;if(Y.length!==le.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,De=le.length;ue<De;ue++)Y[ue]=i.COLOR_ATTACHMENT0+ue;Y.length=le.length,me=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,me=!0);me&&i.drawBuffers(Y)}function Oe(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let qe={[Ri]:i.FUNC_ADD,[jh]:i.FUNC_SUBTRACT,[eu]:i.FUNC_REVERSE_SUBTRACT};qe[tu]=i.MIN,qe[nu]=i.MAX;let j={[iu]:i.ZERO,[su]:i.ONE,[ru]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[uu]:i.SRC_ALPHA_SATURATE,[cu]:i.DST_COLOR,[ou]:i.DST_ALPHA,[au]:i.ONE_MINUS_SRC_COLOR,[uc]:i.ONE_MINUS_SRC_ALPHA,[hu]:i.ONE_MINUS_DST_COLOR,[lu]:i.ONE_MINUS_DST_ALPHA,[du]:i.CONSTANT_COLOR,[fu]:i.ONE_MINUS_CONSTANT_COLOR,[pu]:i.CONSTANT_ALPHA,[mu]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(P,Z,Y,me,le,ue,De,$e,ae,Fe){if(P===Wn){m===!0&&(Re(i.BLEND),m=!1);return}if(m===!1&&(oe(i.BLEND),m=!0),P!==Qh){if(P!==p||Fe!==C){if((S!==Ri||A!==Ri)&&(i.blendEquation(i.FUNC_ADD),S=Ri,A=Ri),Fe)switch(P){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xn:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ge("WebGLState: Invalid blending: ",P);break}else switch(P){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lc:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",P);break}T=null,M=null,w=null,_=null,b.set(0,0,0),D=0,p=P,C=Fe}return}le=le||Z,ue=ue||Y,De=De||me,(Z!==S||le!==A)&&(i.blendEquationSeparate(qe[Z],qe[le]),S=Z,A=le),(Y!==T||me!==M||ue!==w||De!==_)&&(i.blendFuncSeparate(j[Y],j[me],j[ue],j[De]),T=Y,M=me,w=ue,_=De),($e.equals(b)===!1||ae!==D)&&(i.blendColor($e.r,$e.g,$e.b,ae),b.copy($e),D=ae),p=P,C=!1}function ce(P,Z){P.side===Qt?Re(i.CULL_FACE):oe(i.CULL_FACE);let Y=P.side===Ot;Z&&(Y=!Y),Ae(Y),P.blending===xs&&P.transparent===!1?fe(Wn):fe(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let me=P.stencilWrite;o.setTest(me),me&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ne(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(P){R!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),R=P)}function Me(P){P!==Jh?(oe(i.CULL_FACE),P!==F&&(P===oc?i.cullFace(i.BACK):P===Zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),F=P}function Xe(P){P!==V&&(H&&i.lineWidth(P),V=P)}function Ne(P,Z,Y){P?(oe(i.POLYGON_OFFSET_FILL),(I!==Z||O!==Y)&&(I=Z,O=Y,a.getReversed()&&(Z=-Z,Y=-Y),i.polygonOffset(Z,Y))):Re(i.POLYGON_OFFSET_FILL)}function et(P){P?oe(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function tt(P){P===void 0&&(P=i.TEXTURE0+q-1),K!==P&&(i.activeTexture(P),K=P)}function at(P,Z,Y){Y===void 0&&(K===null?Y=i.TEXTURE0+q-1:Y=K);let me=ee[Y];me===void 0&&(me={type:void 0,texture:void 0},ee[Y]=me),(me.type!==P||me.texture!==Z)&&(K!==Y&&(i.activeTexture(Y),K=Y),i.bindTexture(P,Z||Te[P]),me.type=P,me.texture=Z)}function U(){let P=ee[K];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function St(){try{i.compressedTexImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function Ke(){try{i.compressedTexImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function ut(){try{i.texSubImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function _e(){try{i.texSubImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function Ve(){try{i.texStorage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function E(){try{i.texStorage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function x(){try{i.texImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function z(){try{i.texImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function se(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function Q(P,Z){f[P]!==Z&&(i.pixelStorei(P,Z),f[P]=Z)}function he(P){k.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),k.copy(P))}function xe(P){re.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),re.copy(P))}function $(P,Z){let Y=c.get(Z);Y===void 0&&(Y=new WeakMap,c.set(Z,Y));let me=Y.get(P);me===void 0&&(me=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,me,me),Y.set(P,me))}function J(P,Z,Y){let le=c.get(Z).get(P);l[le]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,Y),l[le]=Y)}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,ee={},u={},l={},d=new WeakMap,g=[],v=null,m=!1,p=null,S=null,T=null,M=null,A=null,w=null,_=null,b=new Ue(0,0,0),D=0,C=!1,R=null,F=null,V=null,I=null,O=null,k.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Re,bindFramebuffer:Ze,drawBuffers:we,useProgram:Oe,setBlending:fe,setMaterial:ce,setFlipSided:Ae,setCullFace:Me,setLineWidth:Xe,setPolygonOffset:Ne,setScissorTest:et,activeTexture:tt,bindTexture:at,unbindTexture:U,compressedTexImage2D:St,compressedTexImage3D:Ke,texImage2D:x,texImage3D:z,pixelStorei:Q,getParameter:se,updateUBOMapping:$,uniformBlockBinding:J,texStorage2D:Ve,texStorage3D:E,texSubImage2D:ut,texSubImage3D:_e,compressedTexSubImage2D:vt,compressedTexSubImage3D:Be,scissor:he,viewport:xe,reset:pe}}function __(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,v=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,x){return m?new OffscreenCanvas(E,x):ns("canvas")}function S(E,x,z){let se=1,Q=Ve(E);if((Q.width>z||Q.height>z)&&(se=z/Math.max(Q.width,Q.height)),se<1)if(typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&E instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&E instanceof ImageBitmap||typeof VideoFrame!="undefined"&&E instanceof VideoFrame){let he=Math.floor(se*Q.width),xe=Math.floor(se*Q.height);u===void 0&&(u=p(he,xe));let $=x?p(he,xe):u;return $.width=he,$.height=xe,$.getContext("2d").drawImage(E,0,0,he,xe),ze("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+he+"x"+xe+")."),$}else return"data"in E&&ze("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function T(E){return E.generateMipmaps}function M(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,x,z,se,Q,he=!1){if(E!==null){if(i[E]!==void 0)return i[E];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let xe;se&&(xe=e.get("EXT_texture_norm16"),xe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=x;if(x===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8),z===i.UNSIGNED_SHORT&&xe&&($=xe.R16_EXT),z===i.SHORT&&xe&&($=xe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),x===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8),z===i.UNSIGNED_SHORT&&xe&&($=xe.RG16_EXT),z===i.SHORT&&xe&&($=xe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),x===i.RGB&&(z===i.UNSIGNED_SHORT&&xe&&($=xe.RGB16_EXT),z===i.SHORT&&xe&&($=xe.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),x===i.RGBA){let J=he?Ys:Qe.getTransfer(Q);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=J===ot?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&xe&&($=xe.RGBA16_EXT),z===i.SHORT&&xe&&($=xe.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(E,x){let z;return E?x===null||x===gn||x===Pi?z=i.DEPTH24_STENCIL8:x===cn?z=i.DEPTH32F_STENCIL8:x===ys&&(z=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===gn||x===Pi?z=i.DEPTH_COMPONENT24:x===cn?z=i.DEPTH_COMPONENT32F:x===ys&&(z=i.DEPTH_COMPONENT16),z}function b(E,x){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Et&&E.minFilter!==Jt?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function D(E){let x=new WeakRef(E);n.get(E).__ref=x,g.add(x),v.register(E,x,x)}function C(E){let x=n.get(E).__ref;x!==void 0&&(g.delete(x),v.unregister(x))}function R(E){V(E.target)}function F(E){I(E.target)}function V(E){E.removeEventListener("dispose",R),C(E),q(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function I(E){E.removeEventListener("dispose",F),C(E),ne(E)}function O(){for(let E of g){let x=E.deref();x!==void 0&&(x.isRenderTarget===!0?I(x):V(x))}g.clear(),f.clear()}function q(E){let x=n.get(E);if(x.__webglInit===void 0)return;let z=E.source,se=d.get(z);if(se){let Q=se[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(E),Object.keys(se).length===0&&d.delete(z)}n.remove(E)}function H(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let z=E.source,se=d.get(z);delete se[x.__cacheKey],a.memory.textures--}function ne(E){let x=n.get(E);x.__depthDisposeCallback&&x.__depthDisposeCallback();let z=E.depthTexture;if(z&&z.renderTarget===E&&V(z),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let he=0;he<x.__webglFramebuffer[Q].length;he++)i.deleteFramebuffer(x.__webglFramebuffer[Q][he]);else i.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[Q]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let se=E.textures;for(let Q=0,he=se.length;Q<he;Q++){let xe=n.get(se[Q]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(se[Q])}n.remove(E)}let X=0;function K(){X=0}function ee(){return X}function ie(E){X=E}function ye(){let E=X;return E>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,E}function k(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function re(E,x){let z=n.get(E);if(E.isVideoTexture&&vt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let se=E.image;if(se===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(z,E,x);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function de(E,x){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){ce(z,E,x);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function Te(E,x){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){ce(z,E,x);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function oe(E,x){let z=n.get(E);if(E.version>0&&z.__version!==E.version){Ae(z,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}let Re={[es]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},Ze={[Et]:i.NEAREST,[xu]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},we={[Su]:i.NEVER,[Mc]:i.ALWAYS,[bu]:i.LESS,[vc]:i.LEQUAL,[Tu]:i.EQUAL,[yc]:i.GEQUAL,[Eu]:i.GREATER,[Au]:i.NOTEQUAL};function Oe(E,x){if(x.type===cn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Jt||x.magFilter===vo||x.magFilter===Dr||x.magFilter===qn||x.minFilter===Jt||x.minFilter===vo||x.minFilter===Dr||x.minFilter===qn)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Re[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Re[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Re[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Ze[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Ze[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,we[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Et||x.minFilter!==Dr&&x.minFilter!==qn||x.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function qe(E,x){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",R),D(x));let se=x.source,Q=d.get(se);Q===void 0&&(Q={},d.set(se,Q));let he=k(x);if(he!==E.__cacheKey){Q[he]===void 0&&(Q[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[he].usedTimes++;let xe=Q[E.__cacheKey];xe!==void 0&&(Q[E.__cacheKey].usedTimes--,xe.usedTimes===0&&H(x)),E.__cacheKey=he,E.__webglTexture=Q[he].texture}return z}function j(E,x,z){return Math.floor(Math.floor(E/z)/x)}function fe(E,x,z,se){let he=E.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,z,se,x.data);else{he.sort((P,Z)=>P.start-Z.start);let xe=0;for(let P=1;P<he.length;P++){let Z=he[xe],Y=he[P],me=Z.start+Z.count,le=j(Y.start,x.width,4),ue=j(Z.start,x.width,4);Y.start<=me+1&&le===ue&&j(Y.start+Y.count-1,x.width,4)===le?Z.count=Math.max(Z.count,Y.start+Y.count-Z.start):(++xe,he[xe]=Y)}he.length=xe+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let P=0,Z=he.length;P<Z;P++){let Y=he[P],me=Math.floor(Y.start/4),le=Math.ceil(Y.count/4),ue=me%x.width,De=Math.floor(me/x.width),$e=le,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,ue,De,$e,ae,z,se,x.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function ce(E,x,z){let se=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(se=i.TEXTURE_3D);let Q=qe(E,x),he=x.source;t.bindTexture(se,E.__webglTexture,i.TEXTURE0+z);let xe=n.get(he);if(he.version!==xe.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap!="undefined"&&x.image instanceof ImageBitmap)===!1){let ae=Qe.getPrimaries(Qe.workingColorSpace),Fe=x.colorSpace===$n?null:Qe.getPrimaries(x.colorSpace),Ye=x.colorSpace===$n||ae===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=S(x.image,!1,s.maxTextureSize);J=Be(x,J);let pe=r.convert(x.format,x.colorSpace),P=r.convert(x.type),Z=w(x.internalFormat,pe,P,x.normalized,x.colorSpace,x.isVideoTexture);Oe(se,x);let Y,me=x.mipmaps,le=x.isVideoTexture!==!0,ue=xe.__version===void 0||Q===!0,De=he.dataReady,$e=b(x,J);if(x.isDepthTexture)Z=_(x.format===Yn,x.type),ue&&(le?t.texStorage2D(i.TEXTURE_2D,1,Z,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,Z,J.width,J.height,0,pe,P,null));else if(x.isDataTexture)if(me.length>0){le&&ue&&t.texStorage2D(i.TEXTURE_2D,$e,Z,me[0].width,me[0].height);for(let ae=0,Fe=me.length;ae<Fe;ae++)Y=me[ae],le?De&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,pe,P,Y.data):t.texImage2D(i.TEXTURE_2D,ae,Z,Y.width,Y.height,0,pe,P,Y.data);x.generateMipmaps=!1}else le?(ue&&t.texStorage2D(i.TEXTURE_2D,$e,Z,J.width,J.height),De&&fe(x,J,pe,P)):t.texImage2D(i.TEXTURE_2D,0,Z,J.width,J.height,0,pe,P,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){le&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,Z,me[0].width,me[0].height,J.depth);for(let ae=0,Fe=me.length;ae<Fe;ae++)if(Y=me[ae],x.format!==_n)if(pe!==null)if(le){if(De)if(x.layerUpdates.size>0){let Ye=Rc(Y.width,Y.height,x.format,x.type);for(let Se of x.layerUpdates){let ht=Y.data.subarray(Se*Ye/Y.data.BYTES_PER_ELEMENT,(Se+1)*Ye/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Se,Y.width,Y.height,1,pe,ht)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,J.depth,pe,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Z,Y.width,Y.height,J.depth,0,Y.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Y.width,Y.height,J.depth,pe,P,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Z,Y.width,Y.height,J.depth,0,pe,P,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{le&&ue&&t.texStorage2D(i.TEXTURE_2D,$e,Z,me[0].width,me[0].height);for(let ae=0,Fe=me.length;ae<Fe;ae++)Y=me[ae],x.format!==_n?pe!==null?le?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,pe,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Z,Y.width,Y.height,0,Y.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?De&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Y.width,Y.height,pe,P,Y.data):t.texImage2D(i.TEXTURE_2D,ae,Z,Y.width,Y.height,0,pe,P,Y.data)}else if(x.isDataArrayTexture)if(le){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,Z,J.width,J.height,J.depth),De)if(x.layerUpdates.size>0){let ae=Rc(J.width,J.height,x.format,x.type);for(let Fe of x.layerUpdates){let Ye=J.data.subarray(Fe*ae/J.data.BYTES_PER_ELEMENT,(Fe+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,J.width,J.height,1,pe,P,Ye)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pe,P,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,J.width,J.height,J.depth,0,pe,P,J.data);else if(x.isData3DTexture)le?(ue&&t.texStorage3D(i.TEXTURE_3D,$e,Z,J.width,J.height,J.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pe,P,J.data)):t.texImage3D(i.TEXTURE_3D,0,Z,J.width,J.height,J.depth,0,pe,P,J.data);else if(x.isFramebufferTexture){if(ue)if(le)t.texStorage2D(i.TEXTURE_2D,$e,Z,J.width,J.height);else{let ae=J.width,Fe=J.height;for(let Ye=0;Ye<$e;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,Z,ae,Fe,0,pe,P,null),ae>>=1,Fe>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),J.parentNode!==ae){ae.appendChild(J),f.add(x),ae.onpaint=Fe=>{let Ye=Fe.changedElements;for(let Se of f)Ye.includes(Se.image)&&(Se.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let Ye=i.RGBA,Se=i.RGBA,ht=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ye,Se,ht,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(le&&ue){let ae=Ve(me[0]);t.texStorage2D(i.TEXTURE_2D,$e,Z,ae.width,ae.height)}for(let ae=0,Fe=me.length;ae<Fe;ae++)Y=me[ae],le?De&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,pe,P,Y):t.texImage2D(i.TEXTURE_2D,ae,Z,pe,P,Y);x.generateMipmaps=!1}else if(le){if(ue){let ae=Ve(J);t.texStorage2D(i.TEXTURE_2D,$e,Z,ae.width,ae.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,P,J)}else t.texImage2D(i.TEXTURE_2D,0,Z,pe,P,J);T(x)&&x.mipmapsAutoUpdate===!0&&M(se),xe.__version=he.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Ae(E,x,z){if(x.image.length!==6)return;let se=qe(E,x),Q=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let he=n.get(Q);if(Q.version!==he.__version||se===!0){t.activeTexture(i.TEXTURE0+z);let xe=Qe.getPrimaries(Qe.workingColorSpace),$=x.colorSpace===$n?null:Qe.getPrimaries(x.colorSpace),J=x.colorSpace===$n||xe===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let pe=x.isCompressedTexture||x.image[0].isCompressedTexture,P=x.image[0]&&x.image[0].isDataTexture,Z=[];for(let Se=0;Se<6;Se++)!pe&&!P?Z[Se]=S(x.image[Se],!0,s.maxCubemapSize):Z[Se]=P?x.image[Se].image:x.image[Se],Z[Se]=Be(x,Z[Se]);let Y=Z[0],me=r.convert(x.format,x.colorSpace),le=r.convert(x.type),ue=w(x.internalFormat,me,le,x.normalized,x.colorSpace),De=x.isVideoTexture!==!0,$e=he.__version===void 0||se===!0,ae=Q.dataReady,Fe=b(x,Y);Oe(i.TEXTURE_CUBE_MAP,x);let Ye;if(x.isDepthTexture){if(ue=_(x.format===Yn,x.type),$e)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,Y.width,Y.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ue,Y.width,Y.height,0,me,le,null)}else if(pe){De&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ue,Y.width,Y.height);for(let Se=0;Se<6;Se++){Ye=Z[Se].mipmaps;for(let ht=0;ht<Ye.length;ht++){let Ct=Ye[ht];x.format!==_n?me!==null?De?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,0,0,Ct.width,Ct.height,me,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,ue,Ct.width,Ct.height,0,Ct.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,0,0,Ct.width,Ct.height,me,le,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht,ue,Ct.width,Ct.height,0,me,le,Ct.data)}}}else{if(Ye=x.mipmaps,De&&$e){Ye.length>0&&Fe++;let Se=Ve(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ue,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(P){De?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Z[Se].width,Z[Se].height,me,le,Z[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ue,Z[Se].width,Z[Se].height,0,me,le,Z[Se].data);for(let ht=0;ht<Ye.length;ht++){let Zn=Ye[ht].image[Se].image;De?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,0,0,Zn.width,Zn.height,me,le,Zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,ue,Zn.width,Zn.height,0,me,le,Zn.data)}}else{De?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,me,le,Z[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ue,me,le,Z[Se]);for(let ht=0;ht<Ye.length;ht++){let Ct=Ye[ht];De?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,0,0,me,le,Ct.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ht+1,ue,me,le,Ct.image[Se])}}}T(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),he.__version=Q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Me(E,x,z,se,Q,he){let xe=r.convert(z.format,z.colorSpace),$=r.convert(z.type),J=w(z.internalFormat,xe,$,z.normalized,z.colorSpace),pe=n.get(x),P=n.get(z);if(P.__renderTarget=x,!pe.__hasExternalTextures){let Z=Math.max(1,x.width>>he),Y=Math.max(1,x.height>>he);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,he,J,Z,Y,x.depth,0,xe,$,null):t.texImage2D(Q,he,J,Z,Y,0,xe,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),_e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Q,P.__webglTexture,0,ut(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,Q,P.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(E,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let se=x.depthTexture,Q=se&&se.isDepthTexture?se.type:null,he=_(x.stencilBuffer,Q),xe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(x),he,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(x),he,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,he,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,E)}else{let se=x.textures;for(let Q=0;Q<se.length;Q++){let he=se[Q],xe=r.convert(he.format,he.colorSpace),$=r.convert(he.type),J=w(he.internalFormat,xe,$,he.normalized,he.colorSpace);_e(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(x),J,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(E,x,z){let se=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(x.depthTexture);Q.__renderTarget=x;let he=se?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||he.width!==x.width||he.height!==x.height)&&(he.width=x.width,he.height=x.height,x.depthTexture.needsUpdate=!0),se?oe(x.depthTexture,0):re(x.depthTexture,0);let xe=Q.__webglTexture,$=ut(x),J=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,pe=x.depthTexture.format===Yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Gn)_e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,J,xe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,pe,J,xe,0);else if(x.depthTexture.format===Yn)_e(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,J,xe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,pe,J,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(E){let x=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let se=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),se){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,se.removeEventListener("dispose",Q)};se.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=se}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let se=0;se<6;se++)Ne(x.__webglFramebuffer[se],E,se);else E.texture.mipmaps.length>0?Ne(x.__webglFramebuffer[0],E,0):Ne(x.__webglFramebuffer,E,0);else if(z){x.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[se]),x.__webglDepthbuffer[se]===void 0)x.__webglDepthbuffer[se]=i.createRenderbuffer(),Xe(x.__webglDepthbuffer[se],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,he)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Xe(x.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(E,x,z){let se=n.get(E);x!==void 0&&Me(se.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&et(E)}function at(E){let x=E.texture,z=n.get(E),se=n.get(x);E.addEventListener("dispose",F),D(E);let Q=E.textures,he=E.isWebGLCubeRenderTarget===!0,xe=Q.length>1;if(xe||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=x.version,a.memory.textures++),he){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(x.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let J=0;J<x.mipmaps.length;J++)z.__webglFramebuffer[$][J]=i.createFramebuffer()}else z.__webglFramebuffer[$]=i.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<x.mipmaps.length;$++)z.__webglFramebuffer[$]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(xe)for(let $=0,J=Q.length;$<J;$++){let pe=n.get(Q[$]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&_e(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){let J=Q[$];z.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let pe=r.convert(J.format,J.colorSpace),P=r.convert(J.type),Z=w(J.internalFormat,pe,P,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),Y=ut(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,Z,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,z.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,x);for(let $=0;$<6;$++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)Me(z.__webglFramebuffer[$][J],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else Me(z.__webglFramebuffer[$],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);T(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let $=0,J=Q.length;$<J;$++){let pe=Q[$],P=n.get(pe),Z=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,P.__webglTexture),Oe(Z,pe),Me(z.__webglFramebuffer,E,pe,i.COLOR_ATTACHMENT0+$,Z,0),T(pe)&&M(Z)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,se.__webglTexture),Oe($,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)Me(z.__webglFramebuffer[J],E,x,i.COLOR_ATTACHMENT0,$,J);else Me(z.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,$,0);T(x)?M($):x.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&et(E)}function U(E){let x=E.textures;for(let z=0,se=x.length;z<se;z++){let Q=x[z];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let he=A(E),xe=n.get(Q).__webglTexture;t.bindTexture(he,xe),M(he),t.unbindTexture()}}}let St=[];function Ke(E){if(E.samples>0){if(_e(E)===!1){let x=E.textures,z=E.width,se=E.height,Q=i.COLOR_BUFFER_BIT,he=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(E),$=x.length>1;if($)for(let pe=0;pe<x.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let pe=0;pe<x.length;pe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let P=n.get(x[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,z,se,0,0,z,se,Q,i.NEAREST),l===!0&&(St.length=0,St.push(i.COLOR_ATTACHMENT0+pe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&St.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let pe=0;pe<x.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,xe.__webglColorRenderbuffer[pe]);let P=n.get(x[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ut(E){return Math.min(s.maxSamples,E.samples)}function _e(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function vt(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function Be(E,x){let z=E.colorSpace,se=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==qs&&z!==$n&&(Qe.getTransfer(z)===ot?(se!==_n||Q!==jt)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ge("WebGLTextures: Unsupported texture color space:",z)),x}function Ve(E){return typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame!="undefined"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ye,this.resetTextureUnits=K,this.getTextureUnits=ee,this.setTextureUnits=ie,this.setTexture2D=re,this.setTexture2DArray=de,this.setTexture3D=Te,this.setTextureCube=oe,this.rebindTextures=tt,this.setupRenderTarget=at,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=_e,this.dispose=O}function x_(i,e){function t(n,s=$n){let r,a=Qe.getTransfer(s);if(n===jt)return i.UNSIGNED_BYTE;if(n===Mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===So)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fc)return i.BYTE;if(n===pc)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===yo)return i.INT;if(n===gn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===At)return i.HALF_FLOAT;if(n===_c)return i.ALPHA;if(n===xc)return i.RGB;if(n===_n)return i.RGBA;if(n===Gn)return i.DEPTH_COMPONENT;if(n===Yn)return i.DEPTH_STENCIL;if(n===bo)return i.RED;if(n===To)return i.RED_INTEGER;if(n===hi)return i.RG;if(n===Eo)return i.RG_INTEGER;if(n===Ao)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===zr)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===Ro||n===Co||n===Io)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Lo||n===No||n===Uo||n===Do||n===Gr||n===Fo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Po||n===Lo)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===No)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uo)return r.COMPRESSED_R11_EAC;if(n===Do)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gr)return r.COMPRESSED_RG11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oo||n===Bo||n===zo||n===Go||n===Vo||n===ko||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===Jo||n===Zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ho)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===Qo||n===jo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ko)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===el||n===tl||n===Vr||n===nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===el)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var v_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:v_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hc=class extends yn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,v=typeof XRWebGLBinding!="undefined",m=new kc,p={},S=t.getContextAttributes(),T=null,M=null,A=[],w=[],_=new te,b=null,D=null,C=new Dt;C.viewport=new mt;let R=new Dt;R.viewport=new mt;let F=[C,R],V=new po,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let re=A[k];return re===void 0&&(re=new rs,A[k]=re),re.getTargetRaySpace()},this.getControllerGrip=function(k){let re=A[k];return re===void 0&&(re=new rs,A[k]=re),re.getGripSpace()},this.getHand=function(k){let re=A[k];return re===void 0&&(re=new rs,A[k]=re),re.getHandSpace()};function q(k){let re=w.indexOf(k.inputSource);if(re===-1)return;let de=A[re];de!==void 0&&(de.update(k.inputSource,k.frame,c||a),de.dispatchEvent({type:k.type,data:k.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ne);for(let k=0;k<A.length;k++){let re=w[k];re!==null&&(w[k]=null,A[k].disconnect(re))}I=null,O=null,m.reset();for(let k in p)delete p[k];if(e.setRenderTarget(T),d=null,u=null,f=null,s=null,M=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),D!==null){let k=D.camera;k.fov=D.fov,k.zoom=D.zoom,k.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ne),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Te=null,oe=null;S.depth&&(oe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=S.stencil?Yn:Gn,Te=S.stencil?Pi:gn);let Re={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Re),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Mt(u.textureWidth,u.textureHeight,{format:_n,type:jt,depthTexture:new Vn(u.textureWidth,u.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let de={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Mt(d.framebufferWidth,d.framebufferHeight,{format:_n,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ye.setContext(s),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(k){for(let re=0;re<k.removed.length;re++){let de=k.removed[re],Te=w.indexOf(de);Te>=0&&(w[Te]=null,A[Te].disconnect(de))}for(let re=0;re<k.added.length;re++){let de=k.added[re],Te=w.indexOf(de);if(Te===-1){for(let Re=0;Re<A.length;Re++)if(Re>=w.length){w.push(de),Te=Re;break}else if(w[Re]===null){w[Re]=de,Te=Re;break}if(Te===-1)break}let oe=A[Te];oe&&oe.connect(de)}}function X(k,re){re===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(re.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let re=k.near,de=k.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(de=m.depthFar)),V.near=R.near=C.near=re,V.far=R.far=C.far=de,(I!==V.near||O!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),I=V.near,O=V.far),V.layers.mask=k.layers.mask|6,C.layers.mask=V.layers.mask&-5,R.layers.mask=V.layers.mask&-3;let Te=k.parent,oe=V.cameras;X(V,Te);for(let Re=0;Re<oe.length;Re++)X(oe[Re],Te);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&k.isPerspectiveCamera&&(D={camera:k,fov:k.fov,zoom:k.zoom}),K(k,V,Te)};function K(k,re,de){de===null?k.matrix.copy(re.matrixWorld):(k.matrix.copy(de.matrixWorld),k.matrix.invert(),k.matrix.multiply(re.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(re.projectionMatrix),k.projectionMatrixInverse.copy(re.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Js*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(k){return p[k]};let ee=null;function ie(k,re){if(h=re.getViewerPose(c||a),g=re,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Te=!1;de.length!==V.cameras.length&&(V.cameras.length=0,Te=!0);for(let we=0;we<de.length;we++){let Oe=de[we],qe=null;if(d!==null)qe=d.getViewport(Oe);else{let fe=f.getViewSubImage(u,Oe);qe=fe.viewport,we===0&&(e.setRenderTargetTextures(M,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(M))}let j=F[we];j===void 0&&(j=new Dt,j.layers.enable(we),j.viewport=new mt,F[we]=j),j.matrix.fromArray(Oe.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Oe.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(qe.x,qe.y,qe.width,qe.height),we===0&&(V.matrix.copy(j.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Te===!0&&V.cameras.push(j)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let we=f.getDepthInformation(de[0]);we&&we.isValid&&we.texture&&m.init(we,s.renderState)}if(oe&&oe.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let we=0;we<de.length;we++){let Oe=de[we].camera;if(Oe){let qe=p[Oe];qe||(qe=new hr,p[Oe]=qe);let j=f.getCameraImage(Oe);qe.sourceTexture=j}}}}for(let de=0;de<A.length;de++){let Te=w[de],oe=A[de];Te!==null&&oe!==void 0&&oe.update(Te,re,c||a)}ee&&ee(k,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let ye=new cd;ye.setAnimationLoop(ie),this.setAnimationLoop=function(k){ee=k},this.dispose=function(){}}},M_=new ct,vd=new ke;vd.set(-1,0,0,0,1,0,0,0,1);function S_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ec(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,T,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ot&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ot&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),T=S.envMap,M=S.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(M_.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ot&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function b_(i,e,t,n){let s={},r={};function a(S,T){let M=T.program;n.uniformBlockBinding(S,M,s[S.id])}function o(S,T){let M=s[S.id];M===void 0&&(g(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",m));let A=T.program;n.updateUBOMapping(S,A);let w=e.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let T=i.createBuffer(),M=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],M=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,_=M.length;w<_;w++){let b=M[w];if(Array.isArray(b))for(let D=0,C=b.length;D<C;D++)h(b[D],w,D,A);else h(b,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,T,M,A){if(u(S,T,M,A)===!0){let w=S.__offset,_=S.value;if(Array.isArray(_)){let b=0;for(let D=0;D<_.length;D++){let C=_[D],R=v(C,!0);f(C,S.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function f(S,T,M){typeof S=="number"||typeof S=="boolean"?T[M]=S:S.isMatrix3?(T[M]=S.elements[0],T[M+1]=S.elements[1],T[M+2]=S.elements[2],T[M+3]=0,T[M+4]=S.elements[3],T[M+5]=S.elements[4],T[M+6]=S.elements[5],T[M+7]=0,T[M+8]=S.elements[6],T[M+9]=S.elements[7],T[M+10]=S.elements[8],T[M+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-M),M):S.toArray(T,M)}function u(S,T,M,A){let w=S.value,_=T+"_"+M;if(Array.isArray(w)){A[_]===void 0&&(A[_]=[]);let b=A[_],D=!1;for(let C=0;C<w.length;C++)d(w[C],b,C)===!0&&(D=!0);return D}return d(w,A,_)}function d(S,T,M){if(T[M]===void 0)return typeof S=="number"||typeof S=="boolean"?T[M]=S:ArrayBuffer.isView(S)?T[M]=S.slice():T[M]=S.clone(),!0;{let A=T[M];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function g(S){let T=S.uniforms,M=0,A=16;for(let _=0,b=T.length;_<b;_++){let D=Array.isArray(T[_])?T[_]:[T[_]];for(let C=0,R=D.length;C<R;C++){let F=D[C],V=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(T[_])||Array.isArray(F.value),O=M;for(let H=0,ne=V.length;H<ne;H++){let X=V[H],K=v(X,I),ee=M%A,ie=ee%K.boundary,ye=ee+ie;M+=ie,ye!==0&&A-ye<K.storage&&(M+=A-ye),H===0&&(O=M),M+=K.storage}let q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new q((M-O)/Float32Array.BYTES_PER_ELEMENT),F.__offset=O}}let w=M%A;return w>0&&(M+=A-w),S.__size=M,S.__cache={},this}function v(S,T){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(S){let T=S.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var T_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rn=null;function E_(){return Rn===null&&(Rn=new nr(T_,16,16,hi,At),Rn.name="DFG_LUT",Rn.minFilter=Jt,Rn.magFilter=Jt,Rn.wrapS=vn,Rn.wrapT=vn,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}var al=class{constructor(e={}){let{canvas:t=wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=jt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=d,m=new Set([Ao,Eo,To]),p=new Set([jt,gn,ys,Pi,Mo,So]),S=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,w=null,_=[],b=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,R=!1,F=null,V=null,I=null,O=null;this._outputColorSpace=Lt;let q=0,H=0,ne=null,X=-1,K=null,ee=new mt,ie=new mt,ye=null,k=new Ue(0),re=0,de=t.width,Te=t.height,oe=1,Re=null,Ze=null,we=new mt(0,0,de,Te),Oe=new mt(0,0,de,Te),qe=!1,j=new ii,fe=new Xa,ce=!1,Ae=!1,Me=new ct,Xe=new L,Ne=new mt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function at(){return ne===null?oe:1}let U=n;function St(y,N){return t.getContext(y,N)}let Ke,ut,_e,vt,Be,Ve,E,x,z,se,Q,he,xe,$,J,pe,P,Z,Y,me,le,ue,De;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Se,!1),U===null){let N="webgl2";if(U=St(N,y),U===null)throw St(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(y){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ge("WebGLRenderer: "+y.message),y}function $e(){Ke=new Fg(U),Ke.init(),le=new x_(U,Ke),ut=new Eg(U,Ke,e,le),_e=new g_(U,Ke),ut.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),V=U.createFramebuffer(),I=U.createFramebuffer(),O=U.createFramebuffer(),vt=new zg(U),Be=new n_,Ve=new __(U,Ke,_e,Be,ut,le,vt),E=new Dg(C),x=new Vf(U),ue=new bg(U,x),z=new Og(U,x,vt,ue),se=new Vg(U,z,x,ue,vt),Z=new Gg(U,ut,Ve),J=new Ag(Be),Q=new t_(C,E,Ke,ut,ue,J),he=new S_(C,Be),xe=new s_,$=new h_(Ke),P=new Sg(C,E,_e,se,g,l),pe=new m_(C,se,ut),De=new b_(U,vt,ut,_e),Y=new Tg(U,Ke,vt),me=new Bg(U,Ke,vt),vt.programs=Q.programs,C.capabilities=ut,C.extensions=Ke,C.properties=Be,C.renderLists=xe,C.shadowMap=pe,C.state=_e,C.info=vt}v!==jt&&(D=new Hg(v,t.width,t.height,o,s,r));let ae=new Hc(C,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let y=Ke.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ke.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(y){y!==void 0&&(oe=y,this.setSize(de,Te,!1))},this.getSize=function(y){return y.set(de,Te)},this.setSize=function(y,N,W=!0){if(ae.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}de=y,Te=N,t.width=Math.floor(y*oe),t.height=Math.floor(N*oe),W===!0&&(t.style.width=y+"px",t.style.height=N+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(de*oe,Te*oe).floor()},this.setDrawingBufferSize=function(y,N,W){de=y,Te=N,oe=W,t.width=Math.floor(y*W),t.height=Math.floor(N*W),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(v===jt){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ee)},this.getViewport=function(y){return y.copy(we)},this.setViewport=function(y,N,W,B){y.isVector4?we.set(y.x,y.y,y.z,y.w):we.set(y,N,W,B),_e.viewport(ee.copy(we).multiplyScalar(at()).round())},this.getScissor=function(y){return y.copy(Oe)},this.setScissor=function(y,N,W,B){y.isVector4?Oe.set(y.x,y.y,y.z,y.w):Oe.set(y,N,W,B),_e.scissor(ie.copy(Oe).multiplyScalar(at()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(y){_e.setScissorTest(qe=y)},this.setOpaqueSort=function(y){Re=y},this.setTransparentSort=function(y){Ze=y},this.getClearColor=function(y){return y.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,W=!0){let B=0;if(y){let G=!1;if(ne!==null){let ve=ne.texture.format;G=m.has(ve)}if(G){let ve=ne.texture.type,Ce=p.has(ve),ge=P.getClearColor(),Ee=P.getClearAlpha(),Le=ge.r,We=ge.g,nt=ge.b;Ce?(S[0]=Le,S[1]=We,S[2]=nt,S[3]=Ee,U.clearBufferuiv(U.COLOR,0,S)):(T[0]=Le,T[1]=We,T[2]=nt,T[3]=Ee,U.clearBufferiv(U.COLOR,0,T))}else B|=U.COLOR_BUFFER_BIT}N&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),P.dispose(),xe.dispose(),$.dispose(),Ve.dispose(),Be.dispose(),E.dispose(),se.dispose(),z.dispose(),ue.dispose(),De.dispose(),Q.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Qc),ae.removeEventListener("sessionend",jc),fi.stop()};function Fe(y){y.preventDefault(),$s("WebGLRenderer: Context Lost."),R=!0}function Ye(){$s("WebGLRenderer: Context Restored."),R=!1;let y=vt.autoReset,N=pe.enabled,W=pe.autoUpdate,B=pe.needsUpdate,G=pe.type;$e(),vt.autoReset=y,pe.enabled=N,pe.autoUpdate=W,pe.needsUpdate=B,pe.type=G}function Se(y){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ht(y){let N=y.target;N.removeEventListener("dispose",ht),Ct(N)}function Ct(y){Zn(y),Be.remove(y)}function Zn(y){let N=Be.get(y).programs;N!==void 0&&(N.forEach(function(W){Q.releaseProgram(W)}),y.isShaderMaterial&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,W,B,G,ve){N===null&&(N=et);let Ce=G.isMesh&&G.matrixWorld.determinantAffine()<0,ge=wd(y,N,W,B,G);_e.setMaterial(B,Ce);let Ee=W.index,Le=1;if(B.wireframe===!0){if(Ee=z.getWireframeAttribute(W),Ee===void 0)return;Le=2}let We=W.drawRange,nt=W.attributes.position,Ie=We.start*Le,it=(We.start+We.count)*Le;ve!==null&&(Ie=Math.max(Ie,ve.start*Le),it=Math.min(it,(ve.start+ve.count)*Le)),Ee!==null?(Ie=Math.max(Ie,0),it=Math.min(it,Ee.count)):nt!=null&&(Ie=Math.max(Ie,0),it=Math.min(it,nt.count));let bt=it-Ie;if(bt<0||bt===1/0)return;ue.setup(G,B,ge,W,Ee);let ft,dt=Y;if(Ee!==null&&(ft=x.get(Ee),dt=me,dt.setIndex(ft)),G.isMesh)B.wireframe===!0?(_e.setLineWidth(B.wireframeLinewidth*at()),dt.setMode(U.LINES)):dt.setMode(U.TRIANGLES);else if(G.isLine){let Bt=B.linewidth;Bt===void 0&&(Bt=1),_e.setLineWidth(Bt*at()),G.isLineSegments?dt.setMode(U.LINES):G.isLineLoop?dt.setMode(U.LINE_LOOP):dt.setMode(U.LINE_STRIP)}else G.isPoints?dt.setMode(U.POINTS):G.isSprite&&dt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))dt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Bt=G._multiDrawStarts,Pe=G._multiDrawCounts,qt=G._multiDrawCount,lt=Ee?x.get(Ee).bytesPerElement:1,pi=Be.get(B).currentProgram.getUniforms();for(let zt=0;zt<qt;zt++)pi.setValue(U,"_gl_DrawID",zt),dt.render(Bt[zt]/lt,Pe[zt])}else if(G.isInstancedMesh)dt.renderInstances(Ie,bt,G.count);else if(W.isInstancedBufferGeometry){let Bt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pe=Math.min(W.instanceCount,Bt);dt.renderInstances(Ie,bt,Pe)}else dt.render(Ie,bt)};function Kc(y,N,W,B){F!==null&&y.isNodeMaterial&&F.setObject(B,y),ce===!0&&J.setState(y,W,!1),y.transparent===!0&&y.side===Qt&&y.forceSinglePass===!1?(y.side=Ot,y.needsUpdate=!0,Ps(y,N,B),y.side=ci,y.needsUpdate=!0,Ps(y,N,B),y.side=Qt):Ps(y,N,B)}this.compile=function(y,N,W=null){W===null&&(W=y),F!==null&&F.renderStart(y,N,W),w=$.get(W),w.init(N),b.push(w),W.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),y!==W&&y.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Ae=this.localClippingEnabled,ce=J.init(this.clippingPlanes,Ae),ce===!0&&J.setGlobalState(this.clippingPlanes,N),F!==null&&pe.render(w.state.shadowsArray,W,N);let B=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ve=G.material;if(ve)if(Array.isArray(ve))for(let Ce=0;Ce<ve.length;Ce++){let ge=ve[Ce];Kc(ge,W,N,G),B.add(ge)}else Kc(ve,W,N,G),B.add(ve)}),w=b.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(y,N,W=null){let B=this.compile(y,N,W);return new Promise(G=>{function ve(){if(B.forEach(function(Ce){let Ee=Be.get(Ce).currentProgram;(Ee===void 0||Ee.isReady())&&B.delete(Ce)}),B.size===0){G(y);return}setTimeout(ve,10)}Ke.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let xl=null;function Ed(y){xl&&xl(y)}function Qc(){fi.stop()}function jc(){fi.start()}let fi=new cd;fi.setAnimationLoop(Ed),typeof self!="undefined"&&fi.setContext(self),this.setAnimationLoop=function(y){xl=y,ae.setAnimationLoop(y),y===null?fi.stop():fi.start()},ae.addEventListener("sessionstart",Qc),ae.addEventListener("sessionend",jc),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;F!==null&&F.renderStart(y,N);let W=ae.enabled===!0&&ae.isPresenting===!0,B=D!==null&&(ne===null||W)&&D.begin(C,ne);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(N),N=ae.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,N,ne),w=$.get(y,b.length),w.init(N),w.state.textureUnits=Ve.getTextureUnits(),b.push(w),Me.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?fe.setFromArrayCamera(N):j.setFromProjectionMatrix(Me,on,N.reversedDepth),Ae=this.localClippingEnabled,ce=J.init(this.clippingPlanes,Ae),A=xe.get(y,_.length),A.init(),_.push(A),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ce=C.xr.getDepthSensingMesh();Ce!==null&&vl(Ce,N,-1/0,C.sortObjects)}vl(y,N,0,C.sortObjects),A.finish(),F!==null&&F.updateLights(w.state.lightsArray),C.sortObjects===!0&&A.sort(Re,Ze),tt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,tt&&P.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),ce===!0&&J.beginShadows();let G=w.state.shadowsArray;if(pe.render(G,y,N),ce===!0&&J.endShadows(),(B&&D.hasRenderPass())===!1){let Ce=A.opaque,ge=A.transmissive;if(w.setupLights(),N.isArrayCamera){let Ee=N.cameras;if(ge.length>0)for(let Le=0,We=Ee.length;Le<We;Le++){let nt=Ee[Le];th(Ce,ge,y,nt)}tt&&P.render(y);for(let Le=0,We=Ee.length;Le<We;Le++){let nt=Ee[Le];eh(A,y,nt,nt.viewport)}}else ge.length>0&&th(Ce,ge,y,N),tt&&P.render(y),eh(A,y,N)}ne!==null&&H===0&&(Ve.updateMultisampleRenderTarget(ne),Ve.updateRenderTargetMipmap(ne)),B&&D.end(C),y.isScene===!0&&y.onAfterRender(C,y,N),ue.resetDefaultState(),X=-1,K=null,b.pop(),b.length>0?(w=b[b.length-1],Ve.setTextureUnits(w.state.textureUnits),ce===!0&&J.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,F!==null&&F.renderEnd()};function vl(y,N,W,B){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let Ce=N.isArrayCamera?fe:j;if(!y.frustumCulled||y.intersectsFrustum(Ce)){B&&Ne.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Me);let ge=se.update(y),Ee=y.material;Ee.visible&&A.push(y,ge,Ee,W,Ne.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let Ce=N.isArrayCamera?fe:j;if(!y.frustumCulled||y.intersectsFrustum(Ce)){let ge=se.update(y),Ee=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ne.copy(y.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ne.copy(ge.boundingSphere.center)),Ne.applyMatrix4(y.matrixWorld).applyMatrix4(Me)),Array.isArray(Ee)){let Le=ge.groups;for(let We=0,nt=Le.length;We<nt;We++){let Ie=Le[We],it=Ee[Ie.materialIndex];it&&it.visible&&A.push(y,ge,it,W,Ne.z,Ie,N)}}else Ee.visible&&A.push(y,ge,Ee,W,Ne.z,null,N)}}}let ve=y.children;for(let Ce=0,ge=ve.length;Ce<ge;Ce++)vl(ve[Ce],N,W,B)}function eh(y,N,W,B){let{opaque:G,transmissive:ve,transparent:Ce}=y;w.setupLightsView(W),ce===!0&&J.setGlobalState(C.clippingPlanes,W),B&&_e.viewport(ee.copy(B)),G.length>0&&Kr(G,N,W),ve.length>0&&Kr(ve,N,W),Ce.length>0&&Kr(Ce,N,W),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function th(y,N,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Ie=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new Mt(1,1,{generateMipmaps:!0,type:Ie?At:jt,minFilter:qn,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let ve=w.state.transmissionRenderTarget[B.id],Ce=B.viewport||ee;ve.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);let ge=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Le=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(k),re=C.getClearAlpha(),re<1&&C.setClearColor(16777215,.5),C.clear(),tt&&P.render(W);let We=C.toneMapping;C.toneMapping=wn;let nt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),ce===!0&&J.setGlobalState(C.clippingPlanes,B),Kr(y,W,B),Ve.updateMultisampleRenderTarget(ve),Ve.updateRenderTargetMipmap(ve),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let it=0,bt=N.length;it<bt;it++){let ft=N[it],{object:dt,geometry:Bt,material:Pe,group:qt}=ft;if(Pe.side===Qt&&dt.layers.test(B.layers)){let lt=Pe.side;Pe.side=Ot,Pe.needsUpdate=!0,nh(dt,W,B,Bt,Pe,qt),Pe.side=lt,Pe.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ve.updateMultisampleRenderTarget(ve),Ve.updateRenderTargetMipmap(ve))}C.setRenderTarget(ge,Ee,Le),C.setClearColor(k,re),nt!==void 0&&(B.viewport=nt),C.toneMapping=We}function Kr(y,N,W){let B=N.isScene===!0?N.overrideMaterial:null;for(let G=0,ve=y.length;G<ve;G++){let Ce=y[G],{object:ge,geometry:Ee,group:Le}=Ce,We=Ce.material;We.allowOverride===!0&&B!==null&&(We=B),ge.layers.test(W.layers)&&nh(ge,N,W,Ee,We,Le)}}function nh(y,N,W,B,G,ve){F!==null&&G.isNodeMaterial&&F.setObject(y,G),y.onBeforeRender(C,N,W,B,G,ve),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(C,N,W,B,y,ve),G.transparent===!0&&G.side===Qt&&G.forceSinglePass===!1?(G.side=Ot,G.needsUpdate=!0,C.renderBufferDirect(W,N,B,G,y,ve),G.side=ci,G.needsUpdate=!0,C.renderBufferDirect(W,N,B,G,y,ve),G.side=Qt):C.renderBufferDirect(W,N,B,G,y,ve),y.onAfterRender(C,N,W,B,G,ve)}function ih(y){let N=0;for(let W of y)W.texture!==null&&N++;return N}function Ps(y,N,W){N.isScene!==!0&&(N=et);let B=Be.get(y),G=w.state.lights,ve=w.state.shadowsArray,Ce=G.state.version,ge=Q.getParameters(y,G.state,ve,N,W,w.state.lightProbeGridArray),Ee=Q.getProgramCacheKey(ge),Le=B.programs;B.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,B.fog=N.fog;let We=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;B.envMap=E.get(y.envMap||B.environment,We),B.envMapRotation=B.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Le===void 0&&(y.addEventListener("dispose",ht),Le=new Map,B.programs=Le,B.programVariants=new Map);let nt=Le.get(Ee);if(nt!==void 0){if(B.currentProgram===nt&&B.lightsStateVersion===Ce)return rh(y,ge),nt}else ge.uniforms=Q.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,W,ge),y.onBeforeCompile(ge,C),nt=Q.acquireProgram(ge,Ee),Le.set(Ee,nt),B.uniforms=ge.uniforms;let Ie=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ie.clippingPlanes=J.uniform),rh(y,ge),B.needsLights=Cd(y),B.lightsStateVersion=Ce,B.needsLights&&(Ie.ambientLightColor.value=G.state.ambient,Ie.lightProbe.value=G.state.probe,Ie.sunLights.value=G.state.sun,Ie.sunLightShadows.value=G.state.sunShadow,Ie.directionalLights.value=G.state.directional,Ie.directionalLightShadows.value=G.state.directionalShadow,Ie.spotLights.value=G.state.spot,Ie.spotLightShadows.value=G.state.spotShadow,Ie.rectAreaLights.value=G.state.rectArea,Ie.ltc_1.value=G.state.rectAreaLTC1,Ie.ltc_2.value=G.state.rectAreaLTC2,Ie.pointLights.value=G.state.point,Ie.pointLightShadows.value=G.state.pointShadow,Ie.hemisphereLights.value=G.state.hemi,Ie.sunShadowMatrix.value=G.state.sunShadowMatrix,Ie.sunShadowCascade.value=G.state.sunShadowCascade,Ie.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ie.spotLightMatrix.value=G.state.spotLightMatrix,Ie.spotLightMap.value=G.state.spotLightMap,Ie.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=ih(w.state.lightProbeGridArray),B.currentProgram=nt,B.uniformsList=null,nt}function Ad(y,N,W,B,G){let ve=Be.get(y),Ce=ve.currentProgram.id+","+B+","+G,ge=ve.programVariants.get(Ce);return ge===void 0?(ge=Ps(y,N,W),ve.programVariants.set(Ce,ge)):(ve.currentProgram=ge,ve.uniformsList=null,ve.outputColorSpace=B,ve.toneMapping=G),ge}function sh(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=Ms.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function rh(y,N){let W=Be.get(y);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function wd(y,N,W,B,G){N.isScene!==!0&&(N=et),Ve.resetTextureUnits();let ve=N.fog,Ce=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,ge=ne===null?C.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Qe.workingColorSpace,Ee=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Le=E.get(B.envMap||Ce,Ee),We=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,nt=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ie=!!W.morphAttributes.position,it=!!W.morphAttributes.normal,bt=!!W.morphAttributes.color,ft=wn;B.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ft=C.toneMapping);let dt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Bt=dt!==void 0?dt.length:0,Pe=Be.get(B),qt=w.state.lights;if(ce===!0&&(Ae===!0||y!==K)){let gt=y===K&&B.id===X;J.setState(B,y,gt)}let lt=!1,pi=!1;B.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==qt.state.version||G.isBatchedMesh&&Pe.batching===!1||!G.isBatchedMesh&&Pe.batching===!0||G.isBatchedMesh&&Pe.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Pe.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Pe.instancing===!1||!G.isInstancedMesh&&Pe.instancing===!0||G.isSkinnedMesh&&Pe.skinning===!1||!G.isSkinnedMesh&&Pe.skinning===!0||G.isInstancedMesh&&Pe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pe.instancingMorph===!1&&G.morphTexture!==null||Pe.envMap!==Le||B.fog===!0&&Pe.fog!==ve||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==J.numPlanes||Pe.numIntersection!==J.numIntersection)||Pe.vertexAlphas!==We||Pe.vertexTangents!==nt||Pe.morphTargets!==Ie||Pe.morphNormals!==it||Pe.morphColors!==bt||Pe.morphTargetsCount!==Bt||Pe.numLightProbeGrids!==ih(w.state.lightProbeGridArray)?lt=!0:(Pe.outputColorSpace!==ge||Pe.toneMapping!==ft)&&(pi=!0):(lt=!0,Pe.__version=B.version);let zt=Pe.currentProgram;(lt===!0||pi===!0)&&(zt=pi===!0?Ad(B,N,G,ge,ft):Ps(B,N,G),F&&B.isNodeMaterial&&F.onUpdateProgram(B,zt,Pe));let Qr=!1,Kn=!1,mi=!1,st=zt.getUniforms(),Ut=Pe.uniforms;if(_e.useProgram(zt.program)&&(Qr=!0,Kn=!0,mi=!0),B.id!==X&&(X=B.id,Kn=!0),Qr||K!==y){_e.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),st.setValue(U,"projectionMatrix",y.projectionMatrix),st.setValue(U,"viewMatrix",y.matrixWorldInverse);let It=st.map.cameraPosition;It!==void 0&&It.setValue(U,Xe.setFromMatrixPosition(y.matrixWorld)),ut.logarithmicDepthBuffer&&st.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&st.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),K!==y&&(K=y,Kn=!0,mi=!0)}if(Pe.needsLights&&(qt.state.sunShadowMap.length>0&&st.setValue(U,"sunShadowMap",qt.state.sunShadowMap,Ve),qt.state.directionalShadowMap.length>0&&st.setValue(U,"directionalShadowMap",qt.state.directionalShadowMap,Ve),qt.state.spotShadowMap.length>0&&st.setValue(U,"spotShadowMap",qt.state.spotShadowMap,Ve),qt.state.pointShadowMap.length>0&&st.setValue(U,"pointShadowMap",qt.state.pointShadowMap,Ve)),G.isSkinnedMesh){st.setOptional(U,G,"bindMatrix"),st.setOptional(U,G,"bindMatrixInverse");let gt=G.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),st.setValue(U,"boneTexture",gt.boneTexture,Ve))}G.isBatchedMesh&&(st.setOptional(U,G,"batchingTexture"),st.setValue(U,"batchingTexture",G._matricesTexture,Ve),st.setOptional(U,G,"batchingIdTexture"),st.setValue(U,"batchingIdTexture",G._indirectTexture,Ve),st.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&st.setValue(U,"batchingColorTexture",G._colorsTexture,Ve));let un=W.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Z.update(G,W,zt),(Kn||Pe.receiveShadow!==G.receiveShadow)&&(Pe.receiveShadow=G.receiveShadow,st.setValue(U,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&N.environment!==null&&(Ut.envMapIntensity.value=N.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=E_()),Kn){if(st.setValue(U,"toneMappingExposure",C.toneMappingExposure),Pe.needsLights&&Rd(Ut,mi),ve&&B.fog===!0&&he.refreshFogUniforms(Ut,ve),he.refreshMaterialUniforms(Ut,B,oe,Te,w.state.transmissionRenderTarget[y.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let gt=M,It=0;for(let Ln of w.state.lightProbeGridArray)Ln.texture!==null&&(gt.textures[It]=Ln.texture,gt.min[It]=Ln.boundingBox.min,gt.max[It]=Ln.boundingBox.max,gt.resolution[It]=Ln.resolution,It++);for(let Ln in gt)gt[Ln].length=It;Ut.probesSH.value=gt.textures,Ut.probesMin.value=gt.min,Ut.probesMax.value=gt.max,Ut.probesResolution.value=gt.resolution}Ms.upload(U,sh(Pe),Ut,Ve)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ms.upload(U,sh(Pe),Ut,Ve),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&st.setValue(U,"center",G.center),st.setValue(U,"modelViewMatrix",G.modelViewMatrix),st.setValue(U,"normalMatrix",G.normalMatrix),st.setValue(U,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let gt=B.uniformsGroups;for(let It=0,Ln=gt.length;It<Ln;It++){let oh=gt[It];De.update(oh,zt),De.bind(oh,zt)}}return zt}function Rd(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Cd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(y,N,W){let B=Be.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Be.get(y.texture).__webglTexture=N,Be.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let W=Be.get(y);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,W=0){ne=y,q=N,H=W;let B=null,G=!1,ve=!1;if(y){let ge=Be.get(y);if(ge.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(U.FRAMEBUFFER,ge.__webglFramebuffer),ee.copy(y.viewport),ie.copy(y.scissor),ye=y.scissorTest,_e.viewport(ee),_e.scissor(ie),_e.setScissorTest(ye),X=-1;return}else if(ge.__webglFramebuffer===void 0)Ve.setupRenderTarget(y);else if(ge.__hasExternalTextures)Ve.rebindTextures(y,Be.get(y.texture).__webglTexture,Be.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let We=y.depthTexture;if(ge.__boundDepthTexture!==We){if(We!==null&&Be.has(We)&&(y.width!==We.image.width||y.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(y)}}let Ee=y.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);let Le=Be.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Le[N])?B=Le[N][W]:B=Le[N],G=!0):y.samples>0&&Ve.useMultisampledRTT(y)===!1?B=Be.get(y).__webglMultisampledFramebuffer:Array.isArray(Le)?B=Le[W]:B=Le,ee.copy(y.viewport),ie.copy(y.scissor),ye=y.scissorTest}else ee.copy(we).multiplyScalar(oe).floor(),ie.copy(Oe).multiplyScalar(oe).floor(),ye=qe;if(W!==0&&(B=V),_e.bindFramebuffer(U.FRAMEBUFFER,B)&&_e.drawBuffers(y,B),_e.viewport(ee),_e.scissor(ie),_e.setScissorTest(ye),G){let ge=Be.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge.__webglTexture,W)}else if(ve){let ge=N;for(let Ee=0;Ee<y.textures.length;Ee++){let Le=Be.get(y.textures[Ee]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ee,Le.__webglTexture,W,ge)}}else if(y!==null&&W!==0){let ge=Be.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ge.__webglTexture,W)}X=-1};function ah(y){let N=Be.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=ut.textureFormatReadable(y.format),N.__typeReadable=ut.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,W,B,G,ve,Ce,ge=0){if(!(y&&y.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Be.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){_e.bindFramebuffer(U.FRAMEBUFFER,Ee);try{let Le=y.textures[ge],We=Le.format,nt=Le.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ge);let Ie=ah(Le);if(Ie.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-B&&W>=0&&W<=y.height-G&&U.readPixels(N,W,B,G,le.convert(We),le.convert(nt),ve)}finally{let Le=ne!==null?Be.get(ne).__webglFramebuffer:null;_e.bindFramebuffer(U.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(y,N,W,B,G,ve,Ce,ge=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Be.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(N>=0&&N<=y.width-B&&W>=0&&W<=y.height-G){_e.bindFramebuffer(U.FRAMEBUFFER,Ee);let Le=y.textures[ge],We=Le.format,nt=Le.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ge);let Ie=ah(Le);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,it),U.bufferData(U.PIXEL_PACK_BUFFER,ve.byteLength,U.STREAM_READ),U.readPixels(N,W,B,G,le.convert(We),le.convert(nt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let bt=ne!==null?Be.get(ne).__webglFramebuffer:null;_e.bindFramebuffer(U.FRAMEBUFFER,bt);let ft=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Cu(U,ft,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,it),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ve),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(it),U.deleteSync(ft),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,W=0){let B=Math.pow(2,-W),G=Math.floor(y.image.width*B),ve=Math.floor(y.image.height*B),Ce=N!==null?N.x:0,ge=N!==null?N.y:0;Ve.setTexture2D(y,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Ce,ge,G,ve),_e.unbindTexture()},this.copyTextureToTexture=function(y,N,W=null,B=null,G=0,ve=0){let Ce,ge,Ee,Le,We,nt,Ie,it,bt,ft=y.isCompressedTexture?y.mipmaps[ve]:y.image;if(W!==null)Ce=W.max.x-W.min.x,ge=W.max.y-W.min.y,Ee=W.isBox3?W.max.z-W.min.z:1,Le=W.min.x,We=W.min.y,nt=W.isBox3?W.min.z:0;else{let st=Math.pow(2,-G);Ce=Math.floor(ft.width*st),ge=Math.floor(ft.height*st),y.isDataArrayTexture?Ee=ft.depth:y.isData3DTexture?Ee=Math.floor(ft.depth*st):Ee=1,Le=0,We=0,nt=0}B!==null?(Ie=B.x,it=B.y,bt=B.z):(Ie=0,it=0,bt=0);let dt=le.convert(N.format),Bt=le.convert(N.type),Pe;N.isData3DTexture?(Ve.setTexture3D(N,0),Pe=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ve.setTexture2DArray(N,0),Pe=U.TEXTURE_2D_ARRAY):(Ve.setTexture2D(N,0),Pe=U.TEXTURE_2D),_e.activeTexture(U.TEXTURE0),_e.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),_e.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),_e.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let qt=_e.getParameter(U.UNPACK_ROW_LENGTH),lt=_e.getParameter(U.UNPACK_IMAGE_HEIGHT),pi=_e.getParameter(U.UNPACK_SKIP_PIXELS),zt=_e.getParameter(U.UNPACK_SKIP_ROWS),Qr=_e.getParameter(U.UNPACK_SKIP_IMAGES);_e.pixelStorei(U.UNPACK_ROW_LENGTH,ft.width),_e.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ft.height),_e.pixelStorei(U.UNPACK_SKIP_PIXELS,Le),_e.pixelStorei(U.UNPACK_SKIP_ROWS,We),_e.pixelStorei(U.UNPACK_SKIP_IMAGES,nt);let Kn=y.isDataArrayTexture||y.isData3DTexture,mi=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let st=Be.get(y),Ut=Be.get(N),un=Be.get(st.__renderTarget),gt=Be.get(Ut.__renderTarget);_e.bindFramebuffer(U.READ_FRAMEBUFFER,un.__webglFramebuffer),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let It=0;It<Ee;It++)Kn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(y).__webglTexture,G,nt+It),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(N).__webglTexture,ve,bt+It)),U.blitFramebuffer(Le,We,Le+Ce,We+ge,Ie,it,Ie+Ce,it+ge,U.DEPTH_BUFFER_BIT,U.NEAREST);_e.bindFramebuffer(U.READ_FRAMEBUFFER,null),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||Be.has(y)){let st=Be.get(y),Ut=Be.get(N);_e.bindFramebuffer(U.READ_FRAMEBUFFER,I),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,O);for(let un=0;un<Ee;un++)Kn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,st.__webglTexture,G,nt+un):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,st.__webglTexture,G),mi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.__webglTexture,ve,bt+un):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ut.__webglTexture,ve),G!==0?U.blitFramebuffer(Le,We,Le+Ce,We+ge,Ie,it,Ie+Ce,it+ge,U.COLOR_BUFFER_BIT,U.NEAREST):mi?U.copyTexSubImage3D(Pe,ve,Ie,it,bt+un,Le,We,Ce,ge):U.copyTexSubImage2D(Pe,ve,Ie,it,Le,We,Ce,ge);_e.bindFramebuffer(U.READ_FRAMEBUFFER,null),_e.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else mi?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(Pe,ve,Ie,it,bt,Ce,ge,Ee,dt,Bt,ft.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Pe,ve,Ie,it,bt,Ce,ge,Ee,dt,ft.data):U.texSubImage3D(Pe,ve,Ie,it,bt,Ce,ge,Ee,dt,Bt,ft):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ve,Ie,it,Ce,ge,dt,Bt,ft.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ve,Ie,it,ft.width,ft.height,dt,ft.data):U.texSubImage2D(U.TEXTURE_2D,ve,Ie,it,Ce,ge,dt,Bt,ft);_e.pixelStorei(U.UNPACK_ROW_LENGTH,qt),_e.pixelStorei(U.UNPACK_IMAGE_HEIGHT,lt),_e.pixelStorei(U.UNPACK_SKIP_PIXELS,pi),_e.pixelStorei(U.UNPACK_SKIP_ROWS,zt),_e.pixelStorei(U.UNPACK_SKIP_IMAGES,Qr),ve===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Pe),_e.unbindTexture()},this.initRenderTarget=function(y){Be.get(y).__webglFramebuffer===void 0&&Ve.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ve.setTextureCube(y,0):y.isData3DTexture?Ve.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ve.setTexture2DArray(y,0):Ve.setTexture2D(y,0),_e.unbindTexture()},this.resetState=function(){q=0,H=0,ne=null,_e.reset(),ue.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var cl=class extends Si{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ft;e.deleteAttribute("uv");let t=new Zt({side:Ot}),n=new Zt,s=new Hn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new He(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new sr(e,n,6),o=new xt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new He(e,Ts(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new He(e,Ts(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new He(e,Ts(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new He(e,Ts(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new He(e,Ts(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new He(e,Ts(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ts(i){return new Mr({color:0,emissive:16777215,emissiveIntensity:i})}var Yr=new L;function hn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Yr.copy(e),Yr[n]=0,Yr.normalize();let c=.5*a/(a+o),h=1-Yr.angleTo(i)/l;return Math.sign(Yr[t])===1?h*c:o/(a+o)+c+c*(1-h)}var $r=class i extends Ft{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,v=new L,m=.5/a;for(let p=0,S=0;p<f.length;p+=3,S+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),d[S+0]=hn(v,c,"z","y",r,n),d[S+1]=1-hn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[S+0]=1-hn(v,c,"z","y",r,n),d[S+1]=1-hn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[S+0]=1-hn(v,c,"x","z",r,e),d[S+1]=hn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[S+0]=1-hn(v,c,"x","z",r,e),d[S+1]=1-hn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[S+0]=1-hn(v,c,"x","y",r,e),d[S+1]=1-hn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[S+0]=hn(v,c,"x","y",r,e),d[S+1]=1-hn(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Es={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},w_=new wi(-1,1,1,-1,0,1),Wc=class extends yt{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}},R_=new Wc,di=class{constructor(e){this._mesh=new He(R_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,w_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var hl=class extends rn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Jn.clone(e.uniforms),this.material=new Nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new di(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Jr=class extends rn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ul=class extends rn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var dl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new te);this._width=n.width,this._height=n.height,t=new Mt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:At}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hl(Es),this.copyPass.material.blending=Wn,this.timer=new Ar}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Jr!==void 0&&(a instanceof Jr?n=!0:a instanceof ul&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var fl=class extends rn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ue}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var yd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var As=class i extends rn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new te(e.x,e.y):new te(256,256),this.clearColor=new Ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Mt(r,a,{type:At,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Mt(r,a,{type:At,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Mt(r,a,{type:At,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=yd;this.highPassUniforms=Jn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Nt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new te(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Jn.clone(Es.uniforms),this.blendMaterial=new Nt({uniforms:this.copyUniforms,vertexShader:Es.vertexShader,fragmentShader:Es.fragmentShader,premultipliedAlpha:!0,blending:Xn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ue,this._oldClearAlpha=1,this._basic=new Kt,this._fsQuad=new di(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new te(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Nt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new te(.5,.5)},direction:{value:new te(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Nt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};As.BlurDirectionX=new te(1,0);As.BlurDirectionY=new te(0,1);var Zr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var pl=class extends rn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Jn.clone(Zr.uniforms),this.material=new ds({name:Zr.name,uniforms:this.uniforms,vertexShader:Zr.vertexShader,fragmentShader:Zr.fragmentShader}),this._fsQuad=new di(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qe.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Cr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ir?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ci?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ur?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Lr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Md="data:image/jpeg;base64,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";var Is=14747136,gl=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Rs=window.matchMedia("(max-width: 900px)").matches,In='"Unbounded", "Arial Black", Arial, sans-serif',Td='"Manrope", "Segoe UI", Arial, sans-serif';function Jc(i,{fov:e=35,maxDpr:t=2,bloom:n=null,clear:s=0}={}){let r=document.createElement("canvas");r.setAttribute("aria-hidden","true");let a;try{a=new al({canvas:r,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return null}if(!a.getContext())return null;a.setPixelRatio(Math.min(window.devicePixelRatio||1,Rs?1.5:t)),a.toneMapping=Ci,a.toneMappingExposure=1.05,a.outputColorSpace=Lt;let o=new Si,l=new Ss(a);o.environment=l.fromScene(new cl,.04).texture;let c=new Dt(e,1,.1,200);i.appendChild(r);let h=null;if(n&&!Rs){a.setClearColor(s,1);let R=new Mt(4,4,{type:At,samples:4});h=new dl(a,R),h.addPass(new fl(o,c)),h.addPass(new As(new te(256,256),n.strength,n.radius,n.threshold)),h.addPass(new pl)}let f={x:0,y:0,tx:0,ty:0};window.addEventListener("pointermove",R=>{let F=i.getBoundingClientRect();R.clientY<F.top||R.clientY>F.bottom||(f.tx=Math.max(-1,Math.min(1,(R.clientX-F.left)/F.width*2-1)),f.ty=Math.max(-1,Math.min(1,(R.clientY-F.top)/F.height*2-1)))},{passive:!0});let u=null;function d(){let R=r.clientWidth,F=r.clientHeight;!R||!F||(a.setSize(R,F,!1),h&&(h.setPixelRatio(a.getPixelRatio()),h.setSize(R,F)),c.aspect=R/F,u?u(R,F):c.updateProjectionMatrix(),C())}new ResizeObserver(d).observe(r);let g=!1,v=!1,m=0,p=a.getContext();function S(){let R=p.drawingBufferWidth,F=p.drawingBufferHeight;if(R<8||F<8)return;m++;let V=new Uint8Array(R*F*4);try{p.readPixels(0,0,R,F,p.RGBA,p.UNSIGNED_BYTE,V)}catch{return T()}let I=0;for(let O=3;O<V.length;O+=28)V[O]>8&&V[O-3]+V[O-2]+V[O-1]>45&&I++;if(I>R*F/7*.02){g=!0,i.classList.add("is-3d");return}m>=40&&T()}function T(){v=!0,M=!1,A&&cancelAnimationFrame(A),i.classList.remove("is-3d"),r.remove();try{a.dispose()}catch{}}r.addEventListener("webglcontextlost",R=>{R.preventDefault(),T()});let M=!0,A=0,w=null,_=performance.now(),b=0;function D(R){if(A=0,v)return;let F=Math.max(0,Math.min((R-_)/1e3,.05));_=R,b+=F,f.x+=(f.tx-f.x)*.05,f.y+=(f.ty-f.y)*.05,w&&w(b,F,f),h?h.render(F):a.render(o,c),g||S(),!v&&(M&&!gl||!g&&m<40)&&(A=requestAnimationFrame(D))}function C(){!A&&!v&&(_=performance.now(),A=requestAnimationFrame(D))}return new IntersectionObserver(R=>{M=R[0].isIntersecting,M&&C()}).observe(i),document.addEventListener("visibilitychange",()=>{!document.hidden&&M&&C()}),d(),C(),{scene:o,camera:c,renderer:a,host:i,canvas:r,set onTick(R){w=R},set onResize(R){u=R,d()},kick(){C()},settle(R){gl&&w&&(w(R,R,f),C())}}}var I_=()=>new An({color:Is,metalness:.7,roughness:.25,clearcoat:1,clearcoatRoughness:.12,emissive:2752512}),P_=()=>new An({color:16777215,metalness:1,roughness:.12,clearcoat:1}),L_=()=>new Zt({color:723726,metalness:.35,roughness:.55,envMapIntensity:.3}),ws=()=>new An({color:986898,metalness:.85,roughness:.3,clearcoat:1,clearcoatRoughness:.25}),Xc=Rs?1:2;function Pn(i,e,t,n,s=1){let r=document.createElement("canvas");r.width=i*s,r.height=e*s;let a=r.getContext("2d");a.scale(s,s),t(a,i,e);let o=new lr(r);return o.colorSpace=Lt,o.anisotropy=8,n&&(o.wrapS=o.wrapT=es),o}function qc(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function ml(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.lineTo(e+n,t),i.lineTo(e+n-r,t+s),i.lineTo(e,t+s),i.closePath()}function Yc(i,e,t){let n=i.createLinearGradient(0,e,0,t);return n.addColorStop(0,"#fff"),n.addColorStop(.4,"#d6d6dc"),n.addColorStop(.5,"#85858e"),n.addColorStop(.62,"#f2f2f5"),n.addColorStop(1,"#a9a9b1"),n}var Xt={};function Zc(){return Xt.banner||(Xt.banner=Pn(512,512,(i,e,t)=>{let n=i.createLinearGradient(0,0,e,t);n.addColorStop(0,"#ff2a1a"),n.addColorStop(1,"#5c0200"),i.fillStyle=n,i.fillRect(0,0,e,t),i.strokeStyle="rgba(255,255,255,.12)",i.lineWidth=6;for(let s=0;s<14;s++)i.beginPath(),i.moveTo(-40+s*50,t),i.lineTo(200+s*50,0),i.stroke();i.fillStyle="#fff",i.font=`800 40px ${In}`,i.fillText("\u0421\u041A\u0418\u0414\u041A\u0410",40,96),i.save(),i.transform(1,0,-.14,1,20,0),i.fillStyle=Yc(i,140,300),i.font=`900 150px ${In}`,i.fillText("-30%",26,290),i.restore(),i.fillStyle="rgba(255,255,255,.85)",i.font=`700 28px ${Td}`,i.fillText("\u043D\u0430 \u0432\u0441\u044E \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E",42,346),i.fillStyle="#fff",ml(i,40,386,250,70,16),i.fill(),i.fillStyle="#e10600",i.font=`800 30px ${In}`,i.fillText("\u041A\u0423\u041F\u0418\u0422\u042C",82,433);for(let s=0;s<16;s++)i.fillStyle=s%2?"#fff":"#e10600",i.fillRect(s*32,t-16,32,16)},!1,Xc),Xt.card=Pn(384,512,(i,e,t)=>{i.fillStyle="#0c0c0f",i.fillRect(0,0,e,t),i.strokeStyle="rgba(255,255,255,.035)",i.lineWidth=3;for(let a=-30;a<40;a++)i.beginPath(),i.moveTo(a*12,0),i.lineTo(a*12+300,t),i.stroke();let n=i.createRadialGradient(e/2,250,10,e/2,250,200);n.addColorStop(0,"rgba(225,6,0,.55)"),n.addColorStop(1,"rgba(225,6,0,0)"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=150,r=i.createLinearGradient(s,0,s+84,0);r.addColorStop(0,"#8f0400"),r.addColorStop(.45,"#ff3b30"),r.addColorStop(1,"#7a0300"),i.fillStyle=Yc(i,112,152),qc(i,s+22,112,40,42,6),i.fill(),i.fillStyle=r,qc(i,s,150,84,178,22),i.fill(),i.fillStyle="#fff",qc(i,s+14,206,56,64,6),i.fill(),i.fillStyle="#e10600",i.font=`900 26px ${In}`,i.textAlign="center",i.fillText("W",s+42,248),i.textAlign="left",i.fillStyle="#e10600",ml(i,20,24,96,38,10),i.fill(),i.fillStyle="#fff",i.font=`800 18px ${In}`,i.fillText("\u0425\u0418\u0422",44,50),[176,232,288].forEach(a=>{i.fillStyle="#e10600",ml(i,268,a-14,28,28,6),i.fill(),i.strokeStyle="#fff",i.lineWidth=4,i.beginPath(),i.moveTo(275,a),i.lineTo(281,a+6),i.lineTo(291,a-6),i.stroke(),i.fillStyle="rgba(255,255,255,.6)",i.fillRect(304,a-5,56,10)}),i.fillStyle="#fff",i.font=`800 28px ${In}`,i.fillText("\u041D\u0410\u0417\u0412\u0410\u041D\u0418\u0415",20,392),i.fillStyle="rgba(255,255,255,.45)",i.fillRect(20,410,230,10),i.fillStyle="#e10600",ml(i,20,438,190,50,14),i.fill(),i.fillStyle="#fff",i.font=`800 26px ${In}`,i.fillText("1 990 \u20BD",44,473)},!1,Xc),Xt.video=Pn(640,360,(i,e,t)=>{i.fillStyle="#060607",i.fillRect(0,0,e,t);let n=i.createRadialGradient(e/2,t/2,10,e/2,t/2,330);n.addColorStop(0,"rgba(225,6,0,.5)"),n.addColorStop(1,"rgba(225,6,0,0)"),i.fillStyle=n,i.fillRect(0,0,e,t),i.strokeStyle="rgba(255,255,255,.1)",i.lineWidth=2;for(let s=0;s<9;s++)i.beginPath(),i.moveTo(0,40+s*30),i.lineTo(e,20+s*30),i.stroke();i.save(),i.transform(1,0,-.14,1,24,0),i.fillStyle=Yc(i,90,170),i.font=`900 78px ${In}`,i.textAlign="center",i.fillText("MOTION",e/2,168),i.restore(),i.fillStyle="rgba(255,255,255,.18)",i.fillRect(40,300,e-80,8),i.fillStyle="#e10600",i.fillRect(40,300,260,8),[120,210,300,430,520].forEach((s,r)=>{i.fillStyle=r%2?"#fff":"#e10600",i.save(),i.translate(s,268),i.rotate(Math.PI/4),i.fillRect(-7,-7,14,14),i.restore()})},!1,Xc),Xt.logo=new br().load(Md),Xt.logo.colorSpace=Lt,Xt.logo.anisotropy=8,Xt.kerb=Pn(128,16,(i,e,t)=>{i.fillStyle="#e10600",i.fillRect(0,0,64,t),i.fillStyle="#f2f2f4",i.fillRect(64,0,64,t)},!0),Xt.kerbV=Pn(16,128,(i,e,t)=>{i.fillStyle="#d40500",i.fillRect(0,0,e,64),i.fillStyle="#cfcfd4",i.fillRect(0,64,e,64)},!0),Xt.road=Pn(128,256,(i,e,t)=>{i.fillStyle="#18181c",i.fillRect(0,0,e,t);for(let n=0;n<1400;n++){let s=20+Math.random()*30;i.fillStyle=`rgba(${s},${s},${s+4},.6)`,i.fillRect(Math.random()*e,Math.random()*t,1.5,1.5)}i.fillStyle="#e10600",i.fillRect(4,0,4,t),i.fillRect(e-8,0,4,t),i.fillStyle="#f4f4f6",i.fillRect(e/2-3,0,6,t*.45)},!0),Xt.glow=Pn(128,256,(i,e,t)=>{i.fillStyle="#000",i.fillRect(0,0,e,t),i.fillStyle="#ff1a0a",i.fillRect(4,0,4,t),i.fillRect(e-8,0,4,t),i.fillStyle="#555",i.fillRect(e/2-3,0,6,t*.45)},!0),Xt.glow.colorSpace=Lt,Xt.check=Pn(64,16,i=>{for(let e=0;e<8;e++)for(let t=0;t<2;t++)i.fillStyle=(e+t)%2?"#111":"#f4f4f6",i.fillRect(e*8,t*8,8,8)},!0),Xt.check.magFilter=Et),Xt}function _l(i,e="rgba(225,6,0,1)",t=.5){let n=Pn(128,128,r=>{let a=r.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,e),a.addColorStop(.35,e.replace(/[\d.]+\)$/,".35)")),a.addColorStop(1,e.replace(/[\d.]+\)$/,"0)")),r.fillStyle=a,r.fillRect(0,0,128,128)}),s=new as(new bi({map:n,transparent:!0,opacity:t,depthWrite:!1,blending:Xn}));return s.scale.set(i,i,1),s}function $c(i,e,t,n=.08,s=.55){let r=new $t;r.add(new He(new $r(e+.1,t+.1,n,4,.035),ws()));let a=new An({map:i,emissiveMap:i,emissive:16777215,emissiveIntensity:s,roughness:.5,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:.25}),o=new He(new kn(e,t),a);o.position.z=n/2+.002,r.add(o);let l=new He(new kn(e,t),a);l.rotation.y=Math.PI,l.position.z=-n/2-.002,r.add(l);let c=new He(new Ft(e+.12,.03,n+.02),new Kt({color:Is}));return c.position.y=-(t+.1)/2,r.add(c),r.userData.face=a,r}function N_(i,e,t=.04,n=16724770){let s=new yt,r=new Float32Array(i*3),a=new Float32Array(i);for(let l=0;l<i;l++)r[l*3]=(Math.random()-.5)*e,r[l*3+1]=Math.random()*e*.4,r[l*3+2]=(Math.random()-.5)*e,a[l]=.1+Math.random()*.3;s.setAttribute("position",new kt(r,3));let o=new ar(s,new ls({color:n,size:t,transparent:!0,opacity:.75,depthWrite:!1,blending:Xn}));return o.userData.update=l=>{for(let c=0;c<i;c++)r[c*3+1]+=a[c]*l,r[c*3+1]>e*.4&&(r[c*3+1]=0);s.attributes.position.needsUpdate=!0},o}function Cs(i,e,t,n,{segs:s=600,y:r=0,vScale:a=1}={}){let o=i.getLength(),l=[],c=[],h=[],f=new L(0,1,0);for(let d=0;d<=s;d++){let g=d/s,v=i.getPointAt(g%1),m=i.getTangentAt(g%1),p=new L().crossVectors(m,f).normalize(),S=v.clone().addScaledVector(p,t-e/2),T=v.clone().addScaledVector(p,t+e/2);l.push(S.x,S.y+r,S.z,T.x,T.y+r,T.z);let M=g*o*a;if(c.push(0,M,1,M),d<s){let A=d*2;h.push(A,A+1,A+2,A+1,A+3,A+2)}}let u=new yt;return u.setAttribute("position",new rt(l,3)),u.setAttribute("uv",new rt(c,2)),u.setIndex(h),u.computeVertexNormals(),new He(u,n)}function U_(i){let e=Jc(i,{fov:34,maxDpr:1.75,bloom:{strength:.7,radius:.25,threshold:1.45},clear:197380});if(!e)return;let{scene:t,camera:n}=e,s=Zc();t.fog=new Qs(197380,20,48),t.add(new Ai(16777215,2228224,.25));let r=new ms(16777215,1.1);r.position.set(6,10,6),t.add(r);let a=new Hn(Is,90,26);a.position.set(-4,3,2),t.add(a);let o=[[-6.5,0],[-5.6,-3.4],[-2.2,-4.6],[1.4,-3.4],[4.4,-4.6],[7.2,-2.4],[7,1.6],[3.8,2.8],[1,1.4],[-2,3.8],[-5.4,3.2]].map(([ie,ye],k)=>new L(ie,Math.sin(k*1.7)*.25,ye)),l=new si(o,!0,"catmullrom",.5),c=new Zt({map:s.road,roughness:.9,metalness:0,envMapIntensity:.12,emissive:16777215,emissiveMap:s.glow,emissiveIntensity:Rs?1.1:3.2}),h=Cs(l,1.15,0,c,{vScale:.6});t.add(h);let f=new Zt({map:s.kerbV,roughness:.8,envMapIntensity:.15,emissive:16777215,emissiveMap:s.kerbV,emissiveIntensity:.05});t.add(Cs(l,.16,-.66,f,{y:.012,vScale:2.2})),t.add(Cs(l,.16,.66,f,{y:.012,vScale:2.2}));let u=new He(new ur(40,64),new Zt({color:460554,roughness:.9}));u.rotation.x=-Math.PI/2,u.position.y=-.45,t.add(u);let d=new wr(60,60,3801088,1703936);d.position.y=-.44,t.add(d);let g=new $t,v=l.getPointAt(.33),m=l.getTangentAt(.33);g.position.copy(v),g.lookAt(v.clone().add(m)),[-1,1].forEach(ie=>{let ye=new He(new Ft(.16,1.7,.16),ws());ye.position.set(ie*1.05,.85,0),g.add(ye)});let p=new He(new Ft(2.4,.5,.18),ws());p.position.y=1.75,g.add(p);let S=new He(new kn(2.3,.14),new Kt({map:s.check,side:Qt}));s.check.repeat.set(6,1),S.position.set(0,1.46,.1),g.add(S);let T=$c(s.logo,.9,.9,.08,.7);T.position.set(0,2.5,0),g.add(T);let M=new He(new Ft(2.3,.06,.2),new Kt({color:16722458}));M.position.set(0,2.02,0),g.add(M),t.add(g);let A=[[s.banner,1.5,1.5,.16,1],[s.card,1.2,1.6,.5,-1],[s.video,2.1,1.18,.72,1]],w=new L(.6,0,-.6),_=1.3,b=14,D=new L(w.x+Math.sin(_)*b,0,w.z+Math.cos(_)*b);A.forEach(([ie,ye,k,re,de])=>{let Te=l.getPointAt(re),oe=l.getTangentAt(re),Re=new L().crossVectors(oe,new L(0,1,0)).normalize().multiplyScalar(de*1.6),Ze=new $t,we=$c(ie,ye,k);we.position.y=.9+k/2,Ze.add(we);let Oe=new He(new En(.04,.05,.9+.05,12),ws());Oe.position.y=.45,Ze.add(Oe),Ze.position.copy(Te).add(Re),Ze.lookAt(D.x,Ze.position.y,D.z),t.add(Ze)});let C=[],R=46;for(let ie=0;ie<8;ie++){let ye=ie%2===0,k=new yt,re=new Float32Array((R+1)*2*3),de=new Float32Array((R+1)*2*3),Te=[];for(let we=0;we<R;we++){let Oe=we*2;Te.push(Oe,Oe+1,Oe+2,Oe+1,Oe+3,Oe+2)}k.setAttribute("position",new kt(re,3)),k.setAttribute("color",new kt(de,3)),k.setIndex(Te);let oe=new Ue(ye?16777215:16718346).multiplyScalar(Rs?1:2.6);for(let we=0;we<=R;we++){let Oe=Math.pow(1-we/R,1.6);for(let qe=0;qe<2;qe++)de.set([oe.r*Oe,oe.g*Oe,oe.b*Oe],(we*2+qe)*3)}let Re=new He(k,new Kt({vertexColors:!0,transparent:!0,blending:Xn,depthWrite:!1,side:Qt}));Re.frustumCulled=!1,t.add(Re);let Ze=_l(.55,ye?"rgba(255,255,255,1)":"rgba(255,40,20,1)",.9);t.add(Ze),C.push({mesh:Re,pos:re,spark:Ze,s:ie/8,v:.045+ie%3*.012,lane:ie%2?.27:-.27,len:.085})}let F=new L(0,1,0),V=new L,I=new L,O=new L;function q(ie){for(let ye=0;ye<=R;ye++){let k=ie.s-ye/R*ie.len;k-=Math.floor(k),l.getPointAt(k,V),l.getTangentAt(k,I),O.crossVectors(I,F).normalize();let re=.05*(1-ye/R)+.008,de=V.x+O.x*ie.lane,Te=V.z+O.z*ie.lane,oe=V.y+.06;ie.pos.set([de-O.x*re,oe,Te-O.z*re,de+O.x*re,oe,Te+O.z*re],ye*6),ye===0&&ie.spark.position.set(de,oe+.03,Te)}ie.mesh.geometry.attributes.position.needsUpdate=!0}let H=new Kt({color:new Ue(16774118).multiplyScalar(Rs?1:4)}),ne=[];[.06,.27,.41,.6,.86,.95].forEach((ie,ye)=>{let k=l.getPointAt(ie),re=l.getTangentAt(ie),de=new L().crossVectors(re,new L(0,1,0)).normalize().multiplyScalar(ye%2?1.05:-1.05),Te=new $t;Te.position.copy(k).add(de);let oe=new He(new En(.025,.035,1.35,8),ws());oe.position.y=.67,Te.add(oe);let Re=new He(new Ft(.34,.04,.04),ws());Re.position.set(0,1.33,0),Te.add(Re);let Ze=new He(new Ft(.16,.05,.1),H);Ze.position.set(0,1.3,0),Te.add(Ze),Te.lookAt(k.x,Te.position.y,k.z),Re.position.z=0,Re.rotation.y=Math.PI/2,Ze.position.z=.15,Re.position.z=.08;let we=_l(.9,"rgba(255,236,214,1)",.55);we.position.set(0,1.28,.15),Te.add(we),ne.push(we),t.add(Te)});let X=N_(160,22,.05);t.add(X);let K=new L,ee={x:0,y:0};e.onResize=(ie,ye)=>{let k=ie/ye<1.05;n.fov=k?48:34,ee=k?{x:0,y:ye*.2}:{x:-ie*.19,y:ye*.04},n.setViewOffset(ie,ye,ee.x,ee.y,ie,ye),n.updateProjectionMatrix()},e.onTick=(ie,ye,k)=>{let re=_+Math.sin(ie*.08)*.3+k.x*.22;n.position.set(w.x+Math.sin(re)*b,6.6-k.y*1.1,w.z+Math.cos(re)*b),n.lookAt(w.x,-.2,w.z),C.forEach(de=>{de.s=(de.s+de.v*ye)%1,q(de)}),M.material.color.setRGB(2.6+Math.sin(ie*6)*.5,.12,.05),T.getWorldPosition(K),T.lookAt(n.position.x,K.y,n.position.z),a.intensity=80+Math.sin(ie*2)*15,ne.forEach((de,Te)=>{de.material.opacity=.5+Math.sin(ie*3+Te*2)*.05}),X.userData.update(ye)},e.settle(3)}function D_(i){let e=Jc(i,{fov:32});if(!e)return;let{scene:t,camera:n}=e,s=Zc();n.position.set(0,2.4,8.6),n.lookAt(0,1.15,0),t.add(new Ai(16777215,2097152,.35));let r=new Er(16777215,70,20,.5,.6);r.position.set(0,7,4),r.target.position.set(0,1,0),t.add(r,r.target);let a=new Hn(Is,60,14);a.position.set(-3,1,2),t.add(a);let o=_l(7,"rgba(225,6,0,1)",.45);o.position.set(0,.2,-.5),t.add(o);let l=new $t;t.add(l);let c=new He(new En(2.7,2.85,.32,96),L_());c.position.y=.16,l.add(c);let h=new He(new yr(2.72,.035,12,160),new Kt({color:16722458}));h.rotation.x=Math.PI/2,h.position.y=.33,l.add(h);let f=new He(new En(2.86,2.86,.1,96,1,!0),new Zt({map:s.kerb,roughness:.8,envMapIntensity:.2,emissive:16777215,emissiveMap:s.kerb,emissiveIntensity:.15,side:Qt}));s.kerb.repeat.set(24,1),f.position.y=.06,f.visible=!1;let u=new $t;u.position.y=.33,l.add(u);let d=[[s.banner,1.55,1.55],[s.card,1.25,1.67],[s.video,2.05,1.15]],g=[];d.forEach(([D,C,R],F)=>{let V=F/3*Math.PI*2,I=$c(D,C,R);I.position.set(Math.sin(V)*1.25,R/2+.12,Math.cos(V)*1.25),I.rotation.y=V,u.add(I),g.push(I)});let v=0,m=0,p=0,S=-99,T=0,M=null,A=0,w=D=>{A=1,p=(D%3+3)%3;let C=-Math.PI*2/3,R=Math.round((m-p*C)/(Math.PI*2));v=p*C+R*Math.PI*2,e.kick()};document.addEventListener("ww:format",D=>{S=T,w(D.detail.index)}),i.addEventListener("pointerdown",D=>{M={x:D.clientX,c:m},i.setPointerCapture(D.pointerId),S=T}),i.addEventListener("pointermove",D=>{M&&(m=v=M.c+(D.clientX-M.x)*.01,e.kick())});let _=()=>{if(!M)return;M=null,S=T;let D=-Math.PI*2/3,C=Math.round(m/D);w(C),document.dispatchEvent(new CustomEvent("ww:format-scene",{detail:{index:p}}))};i.addEventListener("pointerup",_),i.addEventListener("pointercancel",_),i.style.cursor="grab",i.style.touchAction="pan-y";let b=5;e.onTick=(D,C,R)=>{T=D,!M&&!gl&&D-S>9&&D>b&&(b=D+5,w(p+1),document.dispatchEvent(new CustomEvent("ww:format-scene",{detail:{index:p}}))),M||(m+=(v-m)*Math.min(1,C*4)),u.rotation.y=m,l.rotation.y=R.x*.12,A*=Math.exp(-C*1.6),n.position.y=2.4-R.y*.3,n.position.z=8.6-Math.sin(Math.min(A,1)*Math.PI)*.45,r.position.x=Math.sin(D*.5)*2.2,g.forEach((F,V)=>{let I=F.userData.face;I.emissiveIntensity+=((V===p?.85:.3)-I.emissiveIntensity)*Math.min(1,C*4)}),n.lookAt(0,1.15,0),h.material.color.setHSL(0,1,.48+Math.sin(D*3)*.06)},e.settle(1)}function F_(i){let e=new hs;if(i==="0"){Sd(e,-.75,-1.1,1.5,2.2,.7);let t=new ri;Sd(t,-.32,-.62,.64,1.24,.3,!0),e.holes.push(t)}else{e.moveTo(.15,1.1),e.lineTo(.62,1.1),e.lineTo(.62,-.08),e.lineTo(.85,-.08),e.lineTo(.85,-.5),e.lineTo(.62,-.5),e.lineTo(.62,-1.1),e.lineTo(.12,-1.1),e.lineTo(.12,-.5),e.lineTo(-.85,-.5),e.lineTo(-.85,-.12),e.closePath();let t=new ri;t.moveTo(.12,-.08),t.lineTo(.12,.55),t.lineTo(-.36,-.08),t.closePath(),e.holes.push(t)}return e}function Sd(i,e,t,n,s,r,a){a?(i.moveTo(e+r,t),i.quadraticCurveTo(e,t,e,t+r),i.lineTo(e,t+s-r),i.quadraticCurveTo(e,t+s,e+r,t+s),i.lineTo(e+n-r,t+s),i.quadraticCurveTo(e+n,t+s,e+n,t+s-r),i.lineTo(e+n,t+r),i.quadraticCurveTo(e+n,t,e+n-r,t),i.lineTo(e+r,t)):(i.moveTo(e+r,t),i.lineTo(e+n-r,t),i.quadraticCurveTo(e+n,t,e+n,t+r),i.lineTo(e+n,t+s-r),i.quadraticCurveTo(e+n,t+s,e+n-r,t+s),i.lineTo(e+r,t+s),i.quadraticCurveTo(e,t+s,e,t+s-r),i.lineTo(e,t+r),i.quadraticCurveTo(e,t,e+r,t))}function O_(){let i=new $t,e=new An({color:Is,roughness:.4,clearcoat:.6}),t=new An({color:16053494,roughness:.4}),n=new He(new En(.05,.28,.8,32,1,!0),e);n.position.y=.45,i.add(n),[.3,.55].forEach(r=>{let a=.28-(r-.05)*.29,o=new He(new En(a-.035,a+.005,.1,32,1,!0),t);o.position.y=r,i.add(o)});let s=new He(new $r(.7,.07,.7,3,.03),e);return s.position.y=.035,i.add(s),i}function B_(i){let e=Jc(i,{fov:30});if(!e)return;let{scene:t,camera:n}=e,s=Zc();t.add(new Ai(16777215,2228224,.7));let r=new ms(16777215,1.8);r.position.set(4,8,6),t.add(r);let a=new Hn(Is,70,16);a.position.set(-3,2,3),t.add(a);let o=new si([new L(-9,0,2),new L(-3,0,.6),new L(3,0,-.6),new L(9,0,-2)]),l=Cs(o,1.6,0,new Zt({map:s.road,roughness:.9,envMapIntensity:.12,emissive:16777215,emissiveMap:s.glow,emissiveIntensity:1}),{segs:80,vScale:.5});l.position.set(0,-1.3,.8),t.add(l);let c=new Zt({map:s.kerbV,roughness:.8,envMapIntensity:.15,emissive:16777215,emissiveMap:s.kerbV,emissiveIntensity:.05});[-.9,.9].forEach(p=>{let S=Cs(o,.2,p,c,{segs:80,y:.01,vScale:2});S.position.copy(l.position),t.add(S)});let h=new Kt({color:0,transparent:!0,opacity:.75}),f=new si([new L(-6,0,1.2),new L(-3,0,.9),new L(-.8,0,1.6),new L(.6,0,2.8)]);[-.18,.18].forEach(p=>{let S=Cs(f,.12,p,h,{segs:60,y:.02});S.position.copy(l.position),t.add(S)});let u=["4","0","4"].map((p,S)=>{let T=new vr(F_(p),{depth:.55,bevelEnabled:!0,bevelThickness:.07,bevelSize:.05,bevelSegments:4,curveSegments:24});T.center();let M=new He(T,S===1?P_():I_());return M.position.set((S-1)*2.05,.2,0),t.add(M),M}),d=[[-3.4,-1.3,1.6,0],[3.3,-1.3,1.2,0],[1.3,-1.12,2.6,1]].map(([p,S,T,M])=>{let A=O_();return A.position.set(p,S,T),M&&(A.rotation.set(0,.7,Math.PI/2.1),A.position.y=-1),A.scale.setScalar(.9),t.add(A),A}),g=Pn(128,128,p=>{let S=p.createRadialGradient(64,64,0,64,64,64);S.addColorStop(0,"rgba(200,200,210,.55)"),S.addColorStop(1,"rgba(200,200,210,0)"),p.fillStyle=S,p.fillRect(0,0,128,128)}),v=Array.from({length:7},(p,S)=>{let T=new as(new bi({map:g,transparent:!0,depthWrite:!1,opacity:0}));return T.userData.o=S/7,t.add(T),T});t.add(_l(5.5,"rgba(225,6,0,1)",.35));let m=0;e.onTick=(p,S,T)=>{n.position.set(Math.sin(p*.2)*1.2+T.x*1.4,1.6-T.y*.6,10),n.lookAt(0,-.3,0),!gl&&Math.random()<.006&&(m=.16),m=Math.max(m-S,0),u.forEach((M,A)=>{M.position.y=.2+Math.sin(p*1.3+A*1.2)*.15,M.rotation.y=Math.sin(p*.7+A)*.3,M.rotation.z=A===2?-.12+Math.sin(p)*.03:0,M.position.x=(A-1)*2.05+(m?(Math.random()-.5)*.25:0)}),d[2].rotation.y=.7+Math.sin(p*.9)*.05,v.forEach(M=>{let A=(p*.22+M.userData.o)%1;M.position.set(1.3+A*.6+Math.sin(A*6+M.userData.o*9)*.15,-1+A*1.6,2.4),M.scale.setScalar(.4+A*1.3),M.material.opacity=Math.sin(A*Math.PI)*.35})},e.settle(1)}var z_={track:U_,showroom:D_,crash:B_};function G_(){if(!document.fonts||!document.fonts.load)return Promise.resolve();let i=Promise.all([document.fonts.load(`800 40px ${In}`),document.fonts.load(`900 40px ${In}`),document.fonts.load(`700 28px ${Td}`)]).catch(()=>{});return Promise.race([i,new Promise(e=>setTimeout(e,1500))])}function bd(){G_().then(()=>{document.querySelectorAll("[data-scene]").forEach(i=>{let e=z_[i.dataset.scene];if(e)try{e(i)}catch(t){console.warn("3D scene failed",t),i.classList.remove("is-3d");let n=i.querySelector("canvas");n&&n.remove()}})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",bd):bd();})();
