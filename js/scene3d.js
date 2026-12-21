/*! WIWENTRACK 3D. Включает three.js — MIT License, (c) 2010-2025 three.js authors, https://threejs.org */
(()=>{var du=0,xc=1,fu=2;var Oi=1,pu=2,As=3,xi=0,Ge=1,ke=2,$n=0,Rs=1,Jn=2,yc=3,vc=4,mu=5;var Bi=100,gu=101,_u=102,xu=103,yu=104,vu=200,Mu=201,Su=202,bu=203,Mc=204,Sc=205,Tu=206,Eu=207,wu=208,Au=209,Ru=210,Cu=211,Iu=212,Pu=213,Lu=214,Ha=0,Wa=1,Xa=2,hs=3,qa=4,Qa=5,Ya=6,$a=7,wo=0,Nu=1,Uu=2,un=0,zr=1,Gr=2,kr=3,zi=4,Vr=5,Hr=6,Wr=7;var bc=300,Gi=301,Cs=302,Ao=303,Ro=304,hi=1e3,cn=1001,us=1002,we=1003,Du=1004;var Xr=1005;var Ke=1006,Co=1007;var Zn=1008;var je=1009,Tc=1010,Ec=1011,Is=1012,Io=1013,vn=1014,dn=1015,Ae=1016,Po=1017,Lo=1018,ki=1020,wc=35902,Ac=35899,Rc=1021,Cc=1022,Mn=1023,Xn=1026,Kn=1027,No=1028,Uo=1029,yi=1030,Do=1031;var Fo=1033,qr=33776,Qr=33777,Yr=33778,$r=33779,Oo=35840,Bo=35841,zo=35842,Go=35843,ko=36196,Vo=37492,Ho=37496,Wo=37488,Xo=37489,Jr=37490,qo=37491,Qo=37808,Yo=37809,$o=37810,Jo=37811,Zo=37812,Ko=37813,jo=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,Zr=36285,dl=36286;var nr=2300,Ja=2301,ka=2302,ic=2303,sc=2400,rc=2401,ac=2402;var Fu=3200;var Kr=0,Ou=1,jn="",Ee="srgb",ir="srgb-linear",sr="linear",ce="srgb";var Va=7680;var Bu=519,zu=512,Gu=513,ku=514,Ic=515,Vu=516,Hu=517,Pc=518,Lc=519,Nc=35044;var Uc="300 es",hn=2e3,ds=2001;function Qd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wu(){let i=fs("canvas");return i.style.display="block",i}var bh={},ps=null;function rr(...i){let t="THREE."+i.shift();ps?ps("log",t,...i):console.log(t,...i)}function Xu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=Xu(i);let t="THREE."+i.shift();if(ps)ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=Xu(i);let t="THREE."+i.shift();if(ps)ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ri(...i){let t=i.join(" ");t in bh||(bh[t]=!0,Xt(...i))}function qu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Qu={[Ha]:Ha,[Xa]:Ya,[qa]:qa,[hs]:Qa,[Wa]:Wa,[Ya]:Xa,[$a]:$a,[Qa]:hs},Tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Th=1234567,Ks=Math.PI/180,Ci=180/Math.PI;function ti(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Dc(i,t){return(i%t+t)%t}function $d(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Jd(i,t,e){return i!==t?(e-i)/(t-i):0}function js(i,t,e){return(1-e)*i+e*t}function Zd(i,t,e,n){return js(i,t,1-Math.exp(-e*n))}function Kd(i,t=1){return t-Math.abs(Dc(i,t*2)-t)}function jd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function tf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ef(i,t){return i+Math.floor(Math.random()*(t-i+1))}function nf(i,t){return i+Math.random()*(t-i)}function sf(i){return i*(.5-Math.random())}function rf(i){i!==void 0&&(Th=i);let t=Th+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function af(i){return i*Ks}function of(i){return i*Ci}function lf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function cf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Oc(i,t){if(t.constructor===Float32Array)return i;let e=fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bc(i,t){if(t.constructor===Float32Array)return i;let e=fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zc={DEG2RAD:Ks,RAD2DEG:Ci,generateUUID:ti,clamp:ne,euclideanModulo:Dc,mapLinear:$d,inverseLerp:Jd,lerp:js,damp:Zd,pingpong:Kd,smoothstep:jd,smootherstep:tf,randInt:ef,randFloat:nf,randFloatSpread:sf,seededRandom:rf,degToRad:af,radToDeg:of,isPowerOfTwo:lf,ceilPowerOfTwo:cf,floorPowerOfTwo:Fc,setQuaternionFromProperEuler:hf,normalize:Bc,denormalize:Oc},Xc=class Xc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xc.prototype.isVector2=!0;var ct=Xc,En=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*x;m<0&&(u=-u,f=-f,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);p=Math.sin(p*M)/T,o=Math.sin(o*M)/T,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+x*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qc=class qc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qc.prototype.isVector3=!0;var U=qc,Ll=new U,Eh=new En,Qc=class Qc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],T=s[4],y=s[7],E=s[2],w=s[5],_=s[8];return r[0]=a*x+o*M+l*E,r[3]=a*m+o*T+l*w,r[6]=a*p+o*y+l*_,r[1]=c*x+h*M+d*E,r[4]=c*m+h*T+d*w,r[7]=c*p+h*y+d*_,r[2]=u*x+f*M+g*E,r[5]=u*m+f*T+g*w,r[8]=u*p+f*y+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(t,e)),this}rotate(t){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-t)),this}translate(t,e){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qc.prototype.isMatrix3=!0;var Wt=Qc,Nl=new Wt,wh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uf(){let i={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ir]:{primaries:t,whitePoint:n,transfer:sr,toXYZ:wh,fromXYZ:Ah,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:wh,fromXYZ:Ah,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),i}var se=uf();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hi,Za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hi===void 0&&(Hi=fs("canvas")),Hi.width=t.width,Hi.height=t.height;let s=Hi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},df=0,ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ul(s[a].image)):r.push(Ul(s[a]))}else r=Ul(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var ff=0,Dl=new U,Qe=class i extends Tn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=cn,s=cn,r=Ke,a=Zn,o=Mn,l=je,c=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=ti(),this.name="",this.source=new ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hi:t.x=t.x-Math.floor(t.x);break;case cn:t.x=t.x<0?0:1;break;case us:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hi:t.y=t.y-Math.floor(t.y);break;case cn:t.y=t.y<0?0:1;break;case us:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=bc;Qe.DEFAULT_ANISOTROPY=1;var Yc=class Yc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,y=(f+1)/2,E=(p+1)/2,w=(h+u)/4,_=(d+x)/4,S=(g+m)/4;return T>y&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=_/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yc.prototype.isVector4=!0;var _e=Yc,Ka=class extends Tn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Se=class extends Ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ar=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Eo=class Eo{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Eo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),a=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pf,t,mf)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ri.crossVectors(n,tn),ri.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ri.crossVectors(n,tn)),ri.normalize(),ua.crossVectors(tn,ri),s[0]=ri.x,s[4]=ua.x,s[8]=tn.x,s[1]=ri.y,s[5]=ua.y,s[9]=tn.y,s[2]=ri.z,s[6]=ua.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],T=n[7],y=n[11],E=n[15],w=s[0],_=s[4],S=s[8],B=s[12],L=s[1],D=s[5],N=s[9],Q=s[13],P=s[2],J=s[6],st=s[10],q=s[14],$=s[3],it=s[7],rt=s[11],pt=s[15];return r[0]=a*w+o*L+l*P+c*$,r[4]=a*_+o*D+l*J+c*it,r[8]=a*S+o*N+l*st+c*rt,r[12]=a*B+o*Q+l*q+c*pt,r[1]=h*w+d*L+u*P+f*$,r[5]=h*_+d*D+u*J+f*it,r[9]=h*S+d*N+u*st+f*rt,r[13]=h*B+d*Q+u*q+f*pt,r[2]=g*w+x*L+m*P+p*$,r[6]=g*_+x*D+m*J+p*it,r[10]=g*S+x*N+m*st+p*rt,r[14]=g*B+x*Q+m*q+p*pt,r[3]=M*w+T*L+y*P+E*$,r[7]=M*_+T*D+y*J+E*it,r[11]=M*S+T*N+y*st+E*rt,r[15]=M*B+T*Q+y*q+E*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15],M=l*f-c*u,T=o*f-c*d,y=o*u-l*d,E=a*f-c*h,w=a*u-l*h,_=a*d-o*h;return e*(x*M-m*T+p*y)-n*(g*M-m*E+p*w)+s*(g*T-x*E+p*_)-r*(g*y-x*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=e*o-n*a,T=e*l-s*a,y=e*c-r*a,E=n*l-s*o,w=n*c-r*o,_=s*c-r*l,S=h*x-d*g,B=h*m-u*g,L=h*p-f*g,D=d*m-u*x,N=d*p-f*x,Q=u*p-f*m,P=M*Q-T*N+y*D+E*L-w*B+_*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/P;return t[0]=(o*Q-l*N+c*D)*J,t[1]=(s*N-n*Q-r*D)*J,t[2]=(x*_-m*w+p*E)*J,t[3]=(u*w-d*_-f*E)*J,t[4]=(l*L-a*Q-c*B)*J,t[5]=(e*Q-s*L+r*B)*J,t[6]=(m*y-g*_-p*T)*J,t[7]=(h*_-u*y+f*T)*J,t[8]=(a*N-o*L+c*S)*J,t[9]=(n*L-e*N-r*S)*J,t[10]=(g*w-x*y+p*M)*J,t[11]=(d*y-h*w-f*M)*J,t[12]=(o*B-a*D-l*S)*J,t[13]=(e*D-n*B+s*S)*J,t[14]=(x*T-g*E-m*M)*J,t[15]=(h*E-d*T+u*M)*J,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,x=a*h,m=a*d,p=o*d,M=l*c,T=l*h,y=l*d,E=n.x,w=n.y,_=n.z;return s[0]=(1-(x+p))*E,s[1]=(f+y)*E,s[2]=(g-T)*E,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(u+p))*w,s[6]=(m+M)*w,s[7]=0,s[8]=(g+T)*_,s[9]=(m-M)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Wi.set(s[0],s[1],s[2]).length(),o=Wi.set(s[4],s[5],s[6]).length(),l=Wi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mn.copy(this);let c=1/a,h=1/o,d=1/l;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,e.setFromRotationMatrix(mn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=hn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===hn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ds)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===hn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===ds)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Eo.prototype.isMatrix4=!0;var de=Eo,Wi=new U,mn=new de,pf=new U(0,0,0),mf=new U(1,1,1),ri=new U,ua=new U,tn=new U,Rh=new de,Ch=new En,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gf=0,Ih=new U,Xi=new En,On=new de,da=new U,ks=new U,_f=new U,xf=new En,Ph=new U(1,0,0),Lh=new U(0,1,0),Nh=new U(0,0,1),Uh={type:"added"},yf={type:"removed"},qi={type:"childadded",child:null},Fl={type:"childremoved",child:null},Me=class i extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new wn,n=new En,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Wt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(Ph,t)}rotateY(t){return this.rotateOnAxis(Lh,t)}rotateZ(t){return this.rotateOnAxis(Nh,t)}translateOnAxis(t,e){return Ih.copy(t).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ph,t)}translateY(t){return this.translateOnAxis(Lh,t)}translateZ(t){return this.translateOnAxis(Nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?da.copy(t):da.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(ks,da,this.up):On.lookAt(da,ks,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(On),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uh),qi.child=t,this.dispatchEvent(qi),qi.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yf),Fl.child=t,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uh),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,_f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Me.DEFAULT_UP=new U(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fe=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},vf={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},fa={h:0,s:0,l:0};function Ol(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=Dc(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ol(a,r,t+1/3),this.g=Ol(a,r,t),this.b=Ol(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=Yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return se.workingToColorSpace(Xe.copy(this),t),Math.round(ne(Xe.r*255,0,255))*65536+Math.round(ne(Xe.g*255,0,255))*256+Math.round(ne(Xe.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Ee){se.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(fa);let n=js(ai.h,fa.h,e),s=js(ai.s,fa.s,e),r=js(ai.l,fa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Gt;Gt.NAMES=Yu;var lr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ii=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gn=new U,Bn=new U,Bl=new U,zn=new U,Qi=new U,Yi=new U,Dh=new U,zl=new U,Gl=new U,kl=new U,Vl=new _e,Hl=new _e,Wl=new _e,Hn=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Bn.subVectors(n,e),Bl.subVectors(t,e);let a=gn.dot(gn),o=gn.dot(Bn),l=gn.dot(Bl),c=Bn.dot(Bn),h=Bn.dot(Bl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Vl.setScalar(0),Hl.setScalar(0),Wl.setScalar(0),Vl.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,n),Wl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vl,r.x),a.addScaledVector(Hl,r.y),a.addScaledVector(Wl,r.z),a}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Bn.subVectors(t,e),gn.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),gn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Qi.subVectors(s,n),Yi.subVectors(r,n),zl.subVectors(t,n);let l=Qi.dot(zl),c=Yi.dot(zl);if(l<=0&&c<=0)return e.copy(n);Gl.subVectors(t,s);let h=Qi.dot(Gl),d=Yi.dot(Gl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Qi,a);kl.subVectors(t,r);let f=Qi.dot(kl),g=Yi.dot(kl);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Yi,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Dh.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Dh,o);let p=1/(m+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(Qi,a).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},An=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vs),ma.subVectors(this.max,Vs),$i.subVectors(t.a,Vs),Ji.subVectors(t.b,Vs),Zi.subVectors(t.c,Vs),oi.subVectors(Ji,$i),li.subVectors(Zi,Ji),Ti.subVectors($i,Zi);let e=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ti.z,Ti.y,oi.z,0,-oi.x,li.z,0,-li.x,Ti.z,0,-Ti.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ti.y,Ti.x,0];return!Xl(e,$i,Ji,Zi,ma)||(e=[1,0,0,0,1,0,0,0,1],!Xl(e,$i,Ji,Zi,ma))?!1:(ga.crossVectors(oi,li),e=[ga.x,ga.y,ga.z],Xl(e,$i,Ji,Zi,ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gn=[new U,new U,new U,new U,new U,new U,new U,new U],_n=new U,pa=new An,$i=new U,Ji=new U,Zi=new U,oi=new U,li=new U,Ti=new U,Vs=new U,ma=new U,ga=new U,Ei=new U;function Xl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Te=new U,_a=new ct,Mf=0,qe=class extends Tn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?fl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Oc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bc(t,this.array)}};var cr=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hr=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sf=new An,Hs=new U,ql=new U,Rn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(ql)),this.expandByPoint(Hs.copy(t.center).sub(ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bf=0,ln=new de,Ql=new Me,Ki=new U,en=new An,Ws=new An,Le=new U,xe=class i extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qd(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(en.min,Ws.min),en.expandByPoint(Le),Le.addVectors(en.max,Ws.max),en.expandByPoint(Le)):(en.expandByPoint(Ws.min),en.expandByPoint(Ws.max))}en.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Le.fromBufferAttribute(o,c),l&&(Ki.fromBufferAttribute(t,c),Le.add(Ki)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new U,l[B]=new U;let h=new U,d=new U,u=new U,f=new ct,g=new ct,x=new ct,m=new U,p=new U;function M(B,L,D){c[B]=c[L]=c[D]=1,h.fromBufferAttribute(n,B),d.fromBufferAttribute(n,L),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,B),g.fromBufferAttribute(r,L),x.fromBufferAttribute(r,D),d.sub(h),u.sub(h),g.sub(f),x.sub(f);let N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(N),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(N),o[B].add(m),o[L].add(m),o[D].add(m),l[B].add(p),l[L].add(p),l[D].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let B=0,L=T.length;B<L;++B){let D=T[B],N=D.start,Q=D.count;for(let P=N,J=N+Q;P<J;P+=3)M(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new U,E=new U,w=new U,_=new U;function S(B){w.fromBufferAttribute(s,B),_.copy(w);let L=o[B];y.copy(L),y.sub(w.multiplyScalar(w.dot(L))).normalize(),E.crossVectors(_,L);let N=E.dot(l[B])<0?-1:1;a.setXYZW(B,y.x,y.y,y.z,N)}for(let B=0,L=n.count;B<L;++B)c[B]&&S(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new qe(u,h,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},to=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nc,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ze=new U,ur=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?fl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){rr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){rr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Oc(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bc(t,this.data.array)}},Yl=new U,Tf=new U,Ef=new Wt,xn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yl.subVectors(n,e).cross(Tf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ef.getNormalMatrix(t),s=this.coplanarPoint(Yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wf=0,nn=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Rs,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Sc,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pi=class extends nn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ji,Xs=new U,ts=new U,es=new U,ns=new ct,qs=new ct,$u=new de,xa=new U,Qs=new U,ya=new U,Oh=new ct,$l=new ct,Bh=new ct,_s=class extends Me{constructor(t=new Pi){if(super(),this.isSprite=!0,this.type="Sprite",ji===void 0){ji=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new to(e,5);ji.setIndex([0,1,2,0,2,3]),ji.setAttribute("position",new ur(n,3,0,!1)),ji.setAttribute("uv",new ur(n,2,3,!1))}this.geometry=ji,this.material=t,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),$u.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-es.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;va(xa.set(-.5,-.5,0),es,a,ts,s,r),va(Qs.set(.5,-.5,0),es,a,ts,s,r),va(ya.set(.5,.5,0),es,a,ts,s,r),Oh.set(0,0),$l.set(1,0),Bh.set(1,1);let o=t.ray.intersectTriangle(xa,Qs,ya,!1,Xs);if(o===null&&(va(Qs.set(-.5,.5,0),es,a,ts,s,r),$l.set(0,1),o=t.ray.intersectTriangle(xa,ya,Qs,!1,Xs),o===null))return;let l=t.ray.origin.distanceTo(Xs);l<t.near||l>t.far||e.push({distance:l,point:Xs.clone(),uv:Hn.getInterpolation(Xs,xa,Qs,ya,Oh,$l,Bh,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function va(i,t,e,n,s,r){ns.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qs.x=r*ns.x-s*ns.y,qs.y=s*ns.x+r*ns.y):qs.copy(ns),i.copy(t),i.x+=qs.x,i.y+=qs.y,i.applyMatrix4($u)}var kn=new U,Jl=new U,Ma=new U,Sa=new U,xs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jl.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),Sa.copy(this.origin).sub(Jl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ma),o=Sa.dot(this.direction),l=-Sa.dot(Ma),c=Sa.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Jl).addScaledVector(Ma,u),f}intersectSphere(t,e){if(t.radius<0)return null;kn.subVectors(t.center,this.origin);let n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,x=e.y-a.y,m=e.z-a.z,p=n.x-a.x,M=n.y-a.y,T=n.z-a.z,y=Math.abs(l),E=Math.abs(c),w=Math.abs(h),_,S,B,L,D,N,Q,P,J,st,q,$;if(y>=E&&y>=w?(B=l,N=d,J=g,$=p,l>=0?(_=c,S=h,L=u,D=f,Q=x,P=m,st=M,q=T):(_=h,S=c,L=f,D=u,Q=m,P=x,st=T,q=M)):E>=w?(B=c,N=u,J=x,$=M,c>=0?(_=h,S=l,L=f,D=d,Q=m,P=g,st=T,q=p):(_=l,S=h,L=d,D=f,Q=g,P=m,st=p,q=T)):(B=h,N=f,J=m,$=T,h>=0?(_=l,S=c,L=d,D=u,Q=g,P=x,st=p,q=M):(_=c,S=l,L=u,D=d,Q=x,P=g,st=M,q=p)),B===0)return null;let it=_/B,rt=S/B,pt=1/B,yt=L-it*N,Et=D-rt*N,j=Q-it*J,vt=P-rt*J,Tt=st-it*$,Y=q-rt*$,O=Tt*vt-Y*j,I=yt*Y-Et*Tt,C=j*Et-vt*yt;if(s){if(O<0||I<0||C<0)return null}else if((O<0||I<0||C<0)&&(O>0||I>0||C>0))return null;let G=O+I+C;if(G===0)return null;let ot=pt*(O*N+I*J+C*$);return(G>0?ot<0:ot>0)?null:this.at(ot/G,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class extends nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zh=new de,wi=new xs,ba=new Rn,Gh=new U,Ta=new U,Ea=new U,wa=new U,Zl=new U,Aa=new U,kh=new U,Ra=new U,$t=class extends Me{constructor(t=new xe,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Zl.fromBufferAttribute(d,t),a?Aa.addScaledVector(Zl,h):Aa.addScaledVector(Zl.sub(e),h))}e.add(Aa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),wi.copy(t.ray).recast(t.near),!(ba.containsPoint(wi.origin)===!1&&(wi.intersectSphere(ba,Gh)===null||wi.origin.distanceToSquared(Gh)>(t.far-t.near)**2))&&(zh.copy(r).invert(),wi.copy(t.ray).applyMatrix4(zh),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,E=T;y<E;y+=3){let w=o.getX(y),_=o.getX(y+1),S=o.getX(y+2);s=Ca(this,p,t,n,c,h,d,w,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=o.getX(m),T=o.getX(m+1),y=o.getX(m+2);s=Ca(this,a,t,n,c,h,d,M,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,E=T;y<E;y+=3){let w=y,_=y+1,S=y+2;s=Ca(this,p,t,n,c,h,d,w,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,T=m+1,y=m+2;s=Ca(this,a,t,n,c,h,d,M,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Af(i,t,e,n,s,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===xi,o),l===null)return null;Ra.copy(o),Ra.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ra);return c<e.near||c>e.far?null:{distance:c,point:Ra.clone(),object:i}}function Ca(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ta),i.getVertexPosition(l,Ea),i.getVertexPosition(c,wa);let h=Af(i,t,e,n,Ta,Ea,wa,kh);if(h){let d=new U;Hn.getBarycoord(kh,Ta,Ea,wa,d),s&&(h.uv=Hn.getInterpolatedAttribute(s,o,l,c,d,new ct)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,o,l,c,d,new ct)),a&&(h.normal=Hn.getInterpolatedAttribute(a,o,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Hn.getNormal(Ta,Ea,wa,u.normal),h.face=u,h.barycoord=d}return h}var dr=class extends Qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=we,h=we,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=class extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},is=new de,Vh=new de,Ia=[],Hh=new An,Rf=new de,Ys=new $t,$s=new Rn,pr=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new An),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),Hh.copy(t.boundingBox).applyMatrix4(is),this.boundingBox.union(Hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),$s.copy(t.boundingSphere).applyMatrix4(is),this.boundingSphere.union($s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),t.ray.intersectsSphere($s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,is),Vh.multiplyMatrices(n,is),Ys.matrixWorld=Vh,Ys.raycast(t,Ia);for(let a=0,o=Ia.length;a<o;a++){let l=Ia[a];l.instanceId=r,l.object=this,e.push(l)}Ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,No,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ai=new Rn,Cf=new ct(.5,.5),Pa=new U,ui=class{constructor(t=new xn,e=new xn,n=new xn,s=new xn,r=new xn,a=new xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],T=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,p-g,E-M).normalize(),s[1].setComponents(c+a,f+h,p+g,E+M).normalize(),s[2].setComponents(c+o,f+d,p+x,E+T).normalize(),s[3].setComponents(c-o,f-d,p-x,E-T).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,f-u,p-m,E-y).normalize();else if(s[4].setComponents(c-l,f-u,p-m,E-y).normalize(),e===hn)s[5].setComponents(c+l,f+u,p+m,E+y).normalize();else if(e===ds)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);let e=Cf.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Pa.x=s.normal.x>0?t.max.x:t.min.x,Pa.y=s.normal.y>0?t.max.y:t.min.y,Pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wh=new de,eo=class i{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ui),n[s].setFromProjectionMatrix(Wh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var mr=class extends nn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},no=new U,io=new U,Xh=new de,Js=new xs,La=new Rn,Kl=new U,qh=new U,so=class extends Me{constructor(t=new xe,e=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)no.fromBufferAttribute(e,s-1),io.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=no.distanceTo(io);t.setAttribute("lineDistance",new re(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;Xh.copy(s).invert(),Js.copy(t.ray).applyMatrix4(Xh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),M=h.getX(x+1),T=Na(this,t,Js,l,p,M,x);T&&e.push(T)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Na(this,t,Js,l,x,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=Na(this,t,Js,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Na(this,t,Js,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Na(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(no.fromBufferAttribute(o,s),io.fromBufferAttribute(o,r),e.distanceSqToSegment(no,io,Kl,qh)>n)return;Kl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Kl);if(!(c<t.near||c>t.far))return{distance:c,point:qh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Qh=new U,Yh=new U,ro=class extends so{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Qh.fromBufferAttribute(e,s),Yh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qh.distanceTo(Yh);t.setAttribute("lineDistance",new re(n,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ys=class extends nn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$h=new de,oc=new xs,Ua=new Rn,Da=new U,gr=class extends Me{constructor(t=new xe,e=new ys){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;$h.copy(s).invert(),oc.copy(t.ray).applyMatrix4($h);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,x=f;g<x;g++){let m=c.getX(g);Da.fromBufferAttribute(d,m),Jh(Da,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,x=f;g<x;g++)Da.fromBufferAttribute(d,g),Jh(Da,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jh(i,t,e,n,s,r,a){let o=oc.distanceSqToPoint(i);if(o<e){let l=new U;oc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var _r=class extends Qe{constructor(t=[],e=Gi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Li=class extends Qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qn=class extends Qe{constructor(t,e,n=vn,s,r,a,o=we,l=we,c,h=Xn,d=1){if(h!==Xn&&h!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xr=class extends qn{constructor(t,e=vn,n=Gi,s,r,a=we,o=we,l,c=Xn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yr=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Be=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2));function g(x,m,p,M,T,y,E,w,_,S,B){let L=y/_,D=E/S,N=y/2,Q=E/2,P=w/2,J=_+1,st=S+1,q=0,$=0,it=new U;for(let rt=0;rt<st;rt++){let pt=rt*D-Q;for(let yt=0;yt<J;yt++){let Et=yt*L-N;it[x]=Et*M,it[m]=pt*T,it[p]=P,c.push(it.x,it.y,it.z),it[x]=0,it[m]=0,it[p]=w>0?1:-1,h.push(it.x,it.y,it.z),d.push(yt/_),d.push(1-rt/S),q+=1}}for(let rt=0;rt<S;rt++)for(let pt=0;pt<_;pt++){let yt=u+pt+J*rt,Et=u+pt+J*(rt+1),j=u+(pt+1)+J*(rt+1),vt=u+(pt+1)+J*rt;l.push(yt,Et,vt),l.push(Et,j,vt),$+=6}o.addGroup(f,$,B),f+=$,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vr=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cn=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],m=n/2,p=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function M(){let y=new U,E=new U,w=0,_=(e-t)/n;for(let S=0;S<=r;S++){let B=[],L=S/r,D=L*(e-t)+t;for(let N=0;N<=s;N++){let Q=N/s,P=Q*l+o,J=Math.sin(P),st=Math.cos(P);E.x=D*J,E.y=-L*n+m,E.z=D*st,d.push(E.x,E.y,E.z),y.set(J,_,st).normalize(),u.push(y.x,y.y,y.z),f.push(Q,1-L),B.push(g++)}x.push(B)}for(let S=0;S<s;S++)for(let B=0;B<r;B++){let L=x[B][S],D=x[B+1][S],N=x[B+1][S+1],Q=x[B][S+1];(t>0||B!==0)&&(h.push(L,D,Q),w+=3),(e>0||B!==r-1)&&(h.push(D,N,Q),w+=3)}c.addGroup(p,w,0),p+=w}function T(y){let E=g,w=new ct,_=new U,S=0,B=y===!0?t:e,L=y===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*L,0),u.push(0,L,0),f.push(.5,.5),g++;let D=g;for(let N=0;N<=s;N++){let P=N/s*l+o,J=Math.cos(P),st=Math.sin(P);_.x=B*st,_.y=m*L,_.z=B*J,d.push(_.x,_.y,_.z),u.push(0,L,0),w.x=J*.5+.5,w.y=st*.5*L+.5,f.push(w.x,w.y),g++}for(let N=0;N<s;N++){let Q=E+N,P=D+N;y===!0?h.push(P,P+1,Q):h.push(P+1,P,Q),S+=3}c.addGroup(p,S,y===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new de;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},vs=class extends sn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ao=class extends vs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Gc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Zh=new U,Kh=new U,jl=new Gc,tc=new Gc,ec=new Gc,di=class extends sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Kh.subVectors(s[0],s[1]).add(s[0]),c=Kh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Zh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),jl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,m),tc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,m),ec.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),tc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ec.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(jl.calc(l),tc.calc(l),ec.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function If(i,t){let e=1-i;return e*e*t}function Pf(i,t){return 2*(1-i)*i*t}function Lf(i,t){return i*i*t}function tr(i,t,e,n){return If(i,t)+Pf(i,e)+Lf(i,n)}function Nf(i,t){let e=1-i;return e*e*e*t}function Uf(i,t){let e=1-i;return 3*e*e*i*t}function Df(i,t){return 3*(1-i)*i*i*t}function Ff(i,t){return i*i*i*t}function er(i,t,e,n,s){return Nf(i,t)+Uf(i,e)+Df(i,n)+Ff(i,s)}var Mr=class extends sn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(t,s.x,r.x,a.x,o.x),er(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends sn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(er(t,s.x,r.x,a.x,o.x),er(t,s.y,r.y,a.y,o.y),er(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sr=class extends sn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends sn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends sn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(tr(t,s.x,r.x,a.x),tr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends sn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(tr(t,s.x,r.x,a.x),tr(t,s.y,r.y,a.y),tr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(jh(o,l.x,c.x,h.x,d.x),jh(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},lc=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:di,CubicBezierCurve:Mr,CubicBezierCurve3:oo,EllipseCurve:vs,LineCurve:Sr,LineCurve3:lo,QuadraticBezierCurve:br,QuadraticBezierCurve3:co,SplineCurve:Tr}),ho=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new lc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},rn=class extends ho{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Sr(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new br(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Mr(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Tr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new vs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ni=class extends rn{constructor(t){super(t),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new rn().fromJSON(s))}return this}};function Of(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ju(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Vf(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Er(r,a,e,o,l,c,0),a}function Ju(i,t,e,n,s){let r;if(s===jf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=tu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=tu(a/n|0,i[a],i[a+1],r);return r&&Ms(r,r.next)&&(Ar(r),r=r.next),r}function Ui(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ms(e,e.next)||ve(e.prev,e,e.next)===0)){if(Ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Er(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Qf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?zf(i,n,s,r):Bf(i)){t.push(l.i,i.i,c.i),Ar(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Gf(Ui(i),t),Er(i,t,e,n,s,r,2)):a===2&&kf(i,t,e,n,s,r):Er(Ui(i),t,e,n,s,r,1);break}}}function Bf(i){let t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Zs(s,o,r,l,a,c,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zf(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ve(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),x=Math.max(o,l,c),m=Math.max(h,d,u),p=cc(f,g,t,e,n),M=cc(x,m,t,e,n),T=i.prevZ,y=i.nextZ;for(;T&&T.z>=p&&y&&y.z<=M;){if(T.x>=f&&T.x<=x&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Zs(o,h,l,d,c,u,T.x,T.y)&&ve(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Zs(o,h,l,d,c,u,y.x,y.y)&&ve(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=p;){if(T.x>=f&&T.x<=x&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Zs(o,h,l,d,c,u,T.x,T.y)&&ve(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Zs(o,h,l,d,c,u,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Gf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ms(n,s)&&Ku(n,e,e.next,s)&&wr(n,s)&&wr(s,n)&&(t.push(n.i,e.i,s.i),Ar(e),Ar(e.next),e=i=s),e=e.next}while(e!==i);return Ui(e)}function kf(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jf(a,o)){let l=ju(a,o);a=Ui(a,a.next),l=Ui(l,l.next),Er(a,t,e,n,s,r,0),Er(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Vf(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ju(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push($f(c))}s.sort(Hf);for(let r=0;r<s.length;r++)e=Wf(s[r],e);return e}function Hf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Wf(i,t){let e=Xf(i,t);if(!e)return t;let n=ju(e,i);return Ui(n,n.next),Ui(e,e.next)}function Xf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ms(i,e))return e;do{if(Ms(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Zu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);wr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&qf(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function qf(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function Qf(i,t,e,n){let s=i;do s.z===0&&(s.z=cc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yf(s)}function Yf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function cc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $f(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Zu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Zs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Zu(i,t,e,n,s,r,a,o)}function Jf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zf(i,t)&&(wr(i,t)&&wr(t,i)&&Kf(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||Ms(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ms(i,t){return i.x===t.x&&i.y===t.y}function Ku(i,t,e,n){let s=Oa(ve(i,t,e)),r=Oa(ve(i,t,n)),a=Oa(ve(e,n,i)),o=Oa(ve(e,n,t));return!!(s!==r&&a!==o||s===0&&Fa(i,e,t)||r===0&&Fa(i,n,t)||a===0&&Fa(e,i,n)||o===0&&Fa(e,t,n))}function Fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oa(i){return i>0?1:i<0?-1:0}function Zf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ku(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wr(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function Kf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ju(i,t){let e=hc(i.i,i.x,i.y),n=hc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function tu(i,t,e,n){let s=hc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var uc=class{static triangulate(t,e,n=2){return Of(t,e,n)}},bn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];eu(t),nu(n,t);let a=t.length;e.forEach(eu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,nu(n,e[l]);let o=uc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function eu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ss=class i extends xe{constructor(t=new Ni([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:tp,T,y=!1,E,w,_,S;if(p){T=p.getSpacedPoints(h),y=!0,u=!1;let A=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(h,A),w=new U,_=new U,S=new U}u||(m=0,f=0,g=0,x=0);let B=o.extractPoints(c),L=B.shape,D=B.holes;if(!bn.isClockWise(L)){L=L.reverse();for(let A=0,X=D.length;A<X;A++){let F=D[A];bn.isClockWise(F)&&(D[A]=F.reverse())}}function Q(A){let F=10000000000000001e-36,et=A[0];for(let Z=1;Z<=A.length;Z++){let ht=Z%A.length,ut=A[ht],V=ut.x-et.x,W=ut.y-et.y,xt=V*V+W*W,k=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(et.x),Math.abs(et.y)),Kt=F*k*k;if(xt<=Kt){A.splice(ht,1),Z--;continue}et=ut}}Q(L),D.forEach(Q);let P=D.length,J=L;for(let A=0;A<P;A++){let X=D[A];L=L.concat(X)}function st(A,X,F){return X||Yt("ExtrudeGeometry: vec does not exist"),A.clone().addScaledVector(X,F)}let q=L.length;function $(A,X,F){let et,Z,ht,ut=A.x-X.x,V=A.y-X.y,W=F.x-A.x,xt=F.y-A.y,k=ut*ut+V*V,Kt=ut*xt-V*W;if(Math.abs(Kt)>Number.EPSILON){let Zt=Math.sqrt(k),ie=Math.sqrt(W*W+xt*xt),Mt=X.x-V/Zt,he=X.y+ut/Zt,Vt=F.x-xt/ie,Qt=F.y+W/ie,R=((Vt-Mt)*xt-(Qt-he)*W)/(ut*xt-V*W);et=Mt+ut*R-A.x,Z=he+V*R-A.y;let v=et*et+Z*Z;if(v<=2)return new ct(et,Z);ht=Math.sqrt(v/2)}else{let Zt=!1;ut>Number.EPSILON?W>Number.EPSILON&&(Zt=!0):ut<-Number.EPSILON?W<-Number.EPSILON&&(Zt=!0):Math.sign(V)===Math.sign(xt)&&(Zt=!0),Zt?(et=-V,Z=ut,ht=Math.sqrt(k)):(et=ut,Z=V,ht=Math.sqrt(k/2))}return new ct(et/ht,Z/ht)}let it=[];for(let A=0,X=J.length,F=X-1,et=A+1;A<X;A++,F++,et++)F===X&&(F=0),et===X&&(et=0),it[A]=$(J[A],J[F],J[et]);let rt=[],pt,yt=it.concat();for(let A=0,X=P;A<X;A++){let F=D[A];pt=[];for(let et=0,Z=F.length,ht=Z-1,ut=et+1;et<Z;et++,ht++,ut++)ht===Z&&(ht=0),ut===Z&&(ut=0),pt[et]=$(F[et],F[ht],F[ut]);rt.push(pt),yt=yt.concat(pt)}let Et;if(m===0)Et=bn.triangulateShape(J,D);else{let A=[],X=[];for(let F=0;F<m;F++){let et=F/m,Z=f*Math.cos(et*Math.PI/2),ht=g*Math.sin(et*Math.PI/2)+x;for(let ut=0,V=J.length;ut<V;ut++){let W=st(J[ut],it[ut],ht);I(W.x,W.y,-Z),et===0&&A.push(W)}for(let ut=0,V=P;ut<V;ut++){let W=D[ut];pt=rt[ut];let xt=[];for(let k=0,Kt=W.length;k<Kt;k++){let Zt=st(W[k],pt[k],ht);I(Zt.x,Zt.y,-Z),et===0&&xt.push(Zt)}et===0&&X.push(xt)}}Et=bn.triangulateShape(A,X)}let j=Et.length,vt=g+x;for(let A=0;A<q;A++){let X=u?st(L[A],yt[A],vt):L[A];y?(_.copy(E.normals[0]).multiplyScalar(X.x),w.copy(E.binormals[0]).multiplyScalar(X.y),S.copy(T[0]).add(_).add(w),I(S.x,S.y,S.z)):I(X.x,X.y,0)}for(let A=1;A<=h;A++)for(let X=0;X<q;X++){let F=u?st(L[X],yt[X],vt):L[X];y?(_.copy(E.normals[A]).multiplyScalar(F.x),w.copy(E.binormals[A]).multiplyScalar(F.y),S.copy(T[A]).add(_).add(w),I(S.x,S.y,S.z)):I(F.x,F.y,d/h*A)}for(let A=m-1;A>=0;A--){let X=A/m,F=f*Math.cos(X*Math.PI/2),et=g*Math.sin(X*Math.PI/2)+x;for(let Z=0,ht=J.length;Z<ht;Z++){let ut=st(J[Z],it[Z],et);I(ut.x,ut.y,d+F)}for(let Z=0,ht=D.length;Z<ht;Z++){let ut=D[Z];pt=rt[Z];for(let V=0,W=ut.length;V<W;V++){let xt=st(ut[V],pt[V],et);y?I(xt.x,xt.y+T[h-1].y,T[h-1].x+F):I(xt.x,xt.y,d+F)}}}Tt(),Y();function Tt(){let A=s.length/3;if(u){let X=0,F=q*X;for(let et=0;et<j;et++){let Z=Et[et];C(Z[2]+F,Z[1]+F,Z[0]+F)}X=h+m*2,F=q*X;for(let et=0;et<j;et++){let Z=Et[et];C(Z[0]+F,Z[1]+F,Z[2]+F)}}else{for(let X=0;X<j;X++){let F=Et[X];C(F[2],F[1],F[0])}for(let X=0;X<j;X++){let F=Et[X];C(F[0]+q*h,F[1]+q*h,F[2]+q*h)}}n.addGroup(A,s.length/3-A,0)}function Y(){let A=s.length/3,X=0;O(J,X),X+=J.length;for(let F=0,et=D.length;F<et;F++){let Z=D[F];O(Z,X),X+=Z.length}n.addGroup(A,s.length/3-A,1)}function O(A,X){let F=A.length;for(;--F>=0;){let et=F,Z=F-1;Z<0&&(Z=A.length-1);for(let ht=0,ut=h+m*2;ht<ut;ht++){let V=q*ht,W=q*(ht+1),xt=X+et+V,k=X+Z+V,Kt=X+Z+W,Zt=X+et+W;G(xt,k,Kt,Zt)}}}function I(A,X,F){l.push(A),l.push(X),l.push(F)}function C(A,X,F){ot(A),ot(X),ot(F);let et=s.length/3,Z=M.generateTopUV(n,s,et-3,et-2,et-1);ft(Z[0]),ft(Z[1]),ft(Z[2])}function G(A,X,F,et){ot(A),ot(X),ot(et),ot(X),ot(F),ot(et);let Z=s.length/3,ht=M.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);ft(ht[0]),ft(ht[1]),ft(ht[3]),ft(ht[1]),ft(ht[2]),ft(ht[3])}function ot(A){s.push(l[A*3+0]),s.push(l[A*3+1]),s.push(l[A*3+2])}function ft(A){r.push(A.x),r.push(A.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ep(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new lc[s.type]().fromJSON(s)),new i(n,t.options)}},tp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-d),new ct(u,1-g),new ct(x,1-p)]:[new ct(o,1-l),new ct(h,1-d),new ct(f,1-g),new ct(m,1-p)]}};function ep(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var In=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*u-a;for(let T=0;T<c;T++){let y=T*d-r;g.push(y,-M,0),x.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let T=M+c*p,y=M+c*(p+1),E=M+1+c*(p+1),w=M+1+c*p;f.push(T,y,w),f.push(y,E,w)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Rr=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new U,f=new U,g=new U;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let p=0;p<=s;p++){let M=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,M=(s+1)*(x-1)+m-1,T=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(p,M,y),l.push(M,T,y)}this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Cr=class extends nn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Gt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Vi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(iu(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(iu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=Vi(i[e]);for(let s in n)t[s]=n[s]}return t}function iu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function np(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var ei={clone:Vi,merge:Ye},ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vi(t.uniforms),this.uniformsGroups=np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bs=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ze=class extends nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pn=class extends ze{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ir=class extends nn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=wo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},uo=class extends nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fo=class extends nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ss(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},po=class extends fi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case rc:r=t,o=2*e-n;break;case ac:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rc:a=t,l=2*n-e;break;case ac:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,T=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+M*a[c+E]+T*a[l+E]+y*a[d+E];return r}},mo=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},go=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_o=class extends fi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),x=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],p=f*u+g*2,M=d[p],T=d[p+1],y=t*u+g*2,E=h[y],w=h[y+1],_=ap(n,e,M,E,s);r[g]=td(_,x,T,w,m)}return r}};function td(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function rp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ap(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=td(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=rp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var an=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ss(e,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ss(t.times,Array),values:ss(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ba(t.settings)&&(n.settings={inTangents:ss(t.settings.inTangents,Array),outTangents:ss(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _o(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case nr:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case ic:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ba(this.settings)&&(su(this.settings.inTangents,t),su(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ba(this.settings)&&(ru(this.settings.inTangents,t),ru(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Yd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function su(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Ja;var pi=class extends an{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=nr;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="color";var yo=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="number";var vo=class extends fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pr=class extends an{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends an{constructor(t,e,n){super(t,e,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=nr;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="vector";var cs={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(au(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!au(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function au(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var So=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ed=new So,Qn=class{constructor(t){this.manager=t!==void 0?t:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vn={},dc=class extends Error{constructor(t,e){super(t),this.response=e}},Lr=class extends Qn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=cs.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Vn[t]!==void 0){Vn[t].push({onLoad:e,onProgress:n,onError:s});return}Vn[t]=[],Vn[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xt("FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=Vn[t],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0,x=0,m=new ReadableStream({start(p){M();function M(){d.read().then(({done:T,value:y})=>{if(T)p.close();else{x+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,_=h.length;w<_;w++){let S=h[w];S.onProgress&&S.onProgress(E)}p.enqueue(y),M()}},T=>{p.error(T)})}}});return new Response(m)}else throw new dc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{cs.add(`file:${t}`,c);let h=Vn[t];delete Vn[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Vn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Vn[t];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var rs=new WeakMap,bo=class extends Qn{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=cs.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=rs.get(a);d===void 0&&(d=[],rs.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=fs("img");function l(){h(),e&&e(this);let d=rs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}rs.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),cs.remove(`image:${t}`);let u=rs.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}rs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),cs.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Nr=class extends Qn{constructor(t){super(t)}load(t,e,n,s){let r=new Qe,a=new bo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},gi=class extends Me{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Di=class extends gi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},nc=new de,ou=new U,lu=new U,Ts=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=je,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ui,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(ou),lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ds||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},za=new U,Ga=new En,Sn=new U,Ur=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,Ga,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ga,Sn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(za,Ga,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ga,Sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ci=new U,cu=new ct,hu=new ct,De=class extends Ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ci*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ci*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,cu,hu),e.subVectors(hu,cu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fc=class extends Ts{constructor(){super(new De(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ci*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Dr=class extends gi{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new fc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},pc=class extends Ts{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0}},Yn=class extends gi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Fi=class extends Ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mc=class extends Ts{constructor(){super(new Fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_i=class extends gi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Fr=class extends gi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var as=-90,os=1,Es=class extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(as,os,t,e);s.layers=this.layers,this.add(s);let r=new De(as,os,t,e);r.layers=this.layers,this.add(r);let a=new De(as,os,t,e);a.layers=this.layers,this.add(a);let o=new De(as,os,t,e);o.layers=this.layers,this.add(o);let l=new De(as,os,t,e);l.layers=this.layers,this.add(l);let c=new De(as,os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},To=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Or=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=op.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function op(){this._document.hidden===!1&&this.reset()}var Vc="\\[\\]\\.:\\/",lp=new RegExp("["+Vc+"]","g"),Hc="[^"+Vc+"]",cp="[^"+Vc.replace("\\.","")+"]",hp=/((?:WC+[\/:])*)/.source.replace("WC",Hc),up=/(WCOD+)?/.source.replace("WCOD",cp),dp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),pp=new RegExp("^"+hp+up+dp+fp+"$"),mp=["material","materials","bones","map"],gc=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lp,"")}static parseTrackName(t){let e=pp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=gc;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bx=new Float32Array(1);var $c=class $c{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};$c.prototype.isMatrix2=!0;var _c=$c,uu=new ct,ws=class{constructor(t=new ct(1/0,1/0),e=new ct(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=uu.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,uu).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Br=class extends ro{constructor(t=10,e=10,n=4473924,s=8947848){n=new Gt(n),s=new Gt(s);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let u=0,f=0,g=-o;u<=e;u++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);let x=u===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let h=new xe;h.setAttribute("position",new re(l,3)),h.setAttribute("color",new re(c,3));let d=new mr({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var yn=class{constructor(){this.type="ShapePath",this.color=new Gt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new rn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let g=c[u],x=c[f];g.y>l.y!=x.y>l.y&&l.x<(x.x-g.x)*(l.y-g.y)/(x.y-g.y)+g.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new ct);if(t(h,l))return h;let d=h.y,u=[],f=l.length;for(let g=0;g<f;g++){let x=l[g],m=l[(g+1)%f];if(x.y>d!=m.y>d){let p=x.x+(d-x.y)*(m.x-x.x)/(m.y-x.y);u.push(p)}}return u.length>1&&(u.sort((g,x)=>g-x),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Xt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=bn.area(c);if(h===0)continue;let d=new ws;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ni;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new rn;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function Wc(i,t,e,n){let s=gp(n);switch(e){case Rc:return i*t;case No:return i*t/s.components*s.byteLength;case Uo:return i*t/s.components*s.byteLength;case yi:return i*t*2/s.components*s.byteLength;case Do:return i*t*2/s.components*s.byteLength;case Cc:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case Fo:return i*t*4/s.components*s.byteLength;case qr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:case Go:return Math.max(i,16)*Math.max(t,8)/4;case Oo:case zo:return Math.max(i,8)*Math.max(t,8)/2;case ko:case Vo:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Jr:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zr:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gp(i){switch(i){case je:case Tc:return{byteLength:1,components:1};case Is:case Ec:case Ae:return{byteLength:2,components:1};case Po:case Lo:return{byteLength:2,components:4};case vn:case Io:case dn:return{byteLength:4,components:1};case wc:case Ac:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vp=`#define PI 3.141592653589793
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
} // validated`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`uniform sampler2D dfgLUT;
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
}`,_m=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y0=`uniform sampler2D t2D;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform float backgroundBlurriness;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`#include <common>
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
}`,E0=`#if DEPTH_PACKING == 3200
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
}`,w0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,D0=`#define LAMBERT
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
}`,F0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,B0=`#define NORMAL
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
}`,z0=`#define NORMAL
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
}`,G0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,V0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,$0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:yp,alphahash_pars_fragment:vp,alphamap_fragment:Mp,alphamap_pars_fragment:Sp,alphatest_fragment:bp,alphatest_pars_fragment:Tp,aomap_fragment:Ep,aomap_pars_fragment:wp,batching_pars_vertex:Ap,batching_vertex:Rp,begin_vertex:Cp,beginnormal_vertex:Ip,bsdfs:Pp,iridescence_fragment:Lp,bumpmap_pars_fragment:Np,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Op,color_fragment:Bp,color_pars_fragment:zp,color_pars_vertex:Gp,color_vertex:kp,common:Vp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:Qp,colorspace_fragment:Yp,colorspace_pars_fragment:$p,envmap_fragment:Jp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Kp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:hm,envmap_vertex:tm,fog_vertex:em,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:am,lights_lambert_fragment:om,lights_lambert_pars_fragment:lm,lights_pars_begin:cm,lights_toon_fragment:um,lights_toon_pars_fragment:dm,lights_phong_fragment:fm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:_m,lights_fragment_maps:xm,lights_fragment_end:ym,lightprobes_pars_fragment:vm,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Tm,map_fragment:Em,map_pars_fragment:wm,map_particle_fragment:Am,map_particle_pars_fragment:Rm,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Im,morphinstance_vertex:Pm,morphcolor_vertex:Lm,morphnormal_vertex:Nm,morphtarget_pars_vertex:Um,morphtarget_vertex:Dm,normal_fragment_begin:Fm,normal_fragment_maps:Om,normal_pars_fragment:Bm,normal_pars_vertex:zm,normal_vertex:Gm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:Xm,opaque_fragment:qm,packing:Qm,premultiplied_alpha_fragment:Ym,project_vertex:$m,dithering_fragment:Jm,dithering_pars_fragment:Zm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:a0,skinnormal_vertex:o0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:d0,transmission_pars_fragment:f0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:_0,background_vert:x0,background_frag:y0,backgroundCube_vert:v0,backgroundCube_frag:M0,cube_vert:S0,cube_frag:b0,depth_vert:T0,depth_frag:E0,distance_vert:w0,distance_frag:A0,equirect_vert:R0,equirect_frag:C0,linedashed_vert:I0,linedashed_frag:P0,meshbasic_vert:L0,meshbasic_frag:N0,meshlambert_vert:U0,meshlambert_frag:D0,meshmatcap_vert:F0,meshmatcap_frag:O0,meshnormal_vert:B0,meshnormal_frag:z0,meshphong_vert:G0,meshphong_frag:k0,meshphysical_vert:V0,meshphysical_frag:H0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:Q0,shadow_vert:Y0,shadow_frag:$0,sprite_vert:J0,sprite_frag:Z0},Dt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Nn={basic:{uniforms:Ye([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Ye([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Ye([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Ye([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Ye([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Ye([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Ye([Dt.points,Dt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Ye([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Ye([Dt.common,Dt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Ye([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Ye([Dt.sprite,Dt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Ye([Dt.common,Dt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Ye([Dt.lights,Dt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Nn.physical={uniforms:Ye([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var pl={r:0,b:0,g:0},K0=new de,Td=new Wt;Td.set(-1,0,0,0,1,0,0,0,1);function j0(i,t,e,n,s,r){let a=new Gt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let y=M.backgroundBlurriness>0;T=t.get(T,y)}return T}function g(M){let T=!1,y=f(M);y===null?m(a,o):y&&y.isColor&&(m(y,1),T=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,T){let y=f(T);y&&y.isCubeTexture?(c===void 0&&(c=new $t(new Be(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Vi(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(K0.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Td),c.material.toneMapped=se.getTransfer(y.colorSpace)!==ce,(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new $t(new In(2,2),new Ne({name:"BackgroundMaterial",uniforms:Vi(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=se.getTransfer(y.colorSpace)!==ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,T){M.getRGB(pl,kc(i)),e.buffers.color.setClear(pl.r,pl.g,pl.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:x,dispose:p}}function tg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,N,Q,P,J){let st=!1,q=d(D,P,Q,N);r!==q&&(r=q,c(r.object)),st=f(D,P,Q,J),st&&g(D,P,Q,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(st||a)&&(a=!1,y(D,N,Q,P),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,N,Q,P){let J=P.wireframe===!0,st=n[N.id];st===void 0&&(st={},n[N.id]=st);let q=D.isInstancedMesh===!0?D.id:0,$=st[q];$===void 0&&($={},st[q]=$);let it=$[Q.id];it===void 0&&(it={},$[Q.id]=it);let rt=it[J];return rt===void 0&&(rt=u(l()),it[J]=rt),rt}function u(D){let N=[],Q=[],P=[];for(let J=0;J<e;J++)N[J]=0,Q[J]=0,P[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:Q,attributeDivisors:P,object:D,attributes:{},index:null}}function f(D,N,Q,P){let J=r.attributes,st=N.attributes,q=0,$=Q.getAttributes();for(let it in $)if($[it].location>=0){let pt=J[it],yt=st[it];if(yt===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor)),pt===void 0||pt.attribute!==yt||yt&&pt.data!==yt.data)return!0;q++}return r.attributesNum!==q||r.index!==P}function g(D,N,Q,P){let J={},st=N.attributes,q=0,$=Q.getAttributes();for(let it in $)if($[it].location>=0){let pt=st[it];pt===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&(pt=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&(pt=D.instanceColor));let yt={};yt.attribute=pt,pt&&pt.data&&(yt.data=pt.data),J[it]=yt,q++}r.attributes=J,r.attributesNum=q,r.index=P}function x(){let D=r.newAttributes;for(let N=0,Q=D.length;N<Q;N++)D[N]=0}function m(D){p(D,0)}function p(D,N){let Q=r.newAttributes,P=r.enabledAttributes,J=r.attributeDivisors;Q[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),J[D]!==N&&(i.vertexAttribDivisor(D,N),J[D]=N)}function M(){let D=r.newAttributes,N=r.enabledAttributes;for(let Q=0,P=N.length;Q<P;Q++)N[Q]!==D[Q]&&(i.disableVertexAttribArray(Q),N[Q]=0)}function T(D,N,Q,P,J,st,q){q===!0?i.vertexAttribIPointer(D,N,Q,J,st):i.vertexAttribPointer(D,N,Q,P,J,st)}function y(D,N,Q,P){x();let J=P.attributes,st=Q.getAttributes(),q=N.defaultAttributeValues;for(let $ in st){let it=st[$];if(it.location>=0){let rt=J[$];if(rt===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor)),rt!==void 0){let pt=rt.normalized,yt=rt.itemSize,Et=t.get(rt);if(Et===void 0)continue;let j=Et.buffer,vt=Et.type,Tt=Et.bytesPerElement,Y=vt===i.INT||vt===i.UNSIGNED_INT||rt.gpuType===Io;if(rt.isInterleavedBufferAttribute){let O=rt.data,I=O.isInterleavedBuffer===!0?O.stride:O.itemSize,C=rt.offset;if(O.isInstancedInterleavedBuffer||O.isInstancedBufferAttribute){for(let G=0;G<it.locationSize;G++)p(it.location+G,O.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let G=0;G<it.locationSize;G++)m(it.location+G);i.bindBuffer(i.ARRAY_BUFFER,j);for(let G=0;G<it.locationSize;G++)T(it.location+G,yt/it.locationSize,vt,pt,I*Tt,(C+yt/it.locationSize*G)*Tt,Y)}else{if(rt.isInstancedBufferAttribute){for(let O=0;O<it.locationSize;O++)p(it.location+O,rt.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let O=0;O<it.locationSize;O++)m(it.location+O);i.bindBuffer(i.ARRAY_BUFFER,j);for(let O=0;O<it.locationSize;O++)T(it.location+O,yt/it.locationSize,vt,pt,yt*Tt,yt/it.locationSize*O*Tt,Y)}}else if(q!==void 0){let pt=q[$];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(it.location,pt);break;case 3:i.vertexAttrib3fv(it.location,pt);break;case 4:i.vertexAttrib4fv(it.location,pt);break;default:i.vertexAttrib1fv(it.location,pt)}}}}M()}function E(){B();for(let D in n){let N=n[D];for(let Q in N){let P=N[Q];for(let J in P){let st=P[J];for(let q in st)h(st[q].object),delete st[q];delete P[J]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let N=n[D.id];for(let Q in N){let P=N[Q];for(let J in P){let st=P[J];for(let q in st)h(st[q].object),delete st[q];delete P[J]}}delete n[D.id]}function _(D){for(let N in n){let Q=n[N];for(let P in Q){let J=Q[P];if(J[D.id]===void 0)continue;let st=J[D.id];for(let q in st)h(st[q].object),delete st[q];delete J[D.id]}}}function S(D){for(let N in n){let Q=n[N],P=D.isInstancedMesh===!0?D.id:0,J=Q[P];if(J!==void 0){for(let st in J){let q=J[st];for(let $ in q)h(q[$].object),delete q[$];delete J[st]}delete Q[P],Object.keys(Q).length===0&&delete n[N]}}}function B(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function eg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ng(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Mn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Ae&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==je&&_!==dn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:y,maxSamples:E,samples:w}}function ig(i){let t=this,e=null,n=0,s=!1,r=!1,a=new xn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,T=M*4,y=p.clippingState||null;l.value=y,y=h(g,u,T,f);for(let E=0;E!==T;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,y=f;T!==x;++T,y+=4)a.copy(d[T]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ea=class extends Se{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:$n});r.uniforms.tEquirect.value=e;let a=new $t(s,r),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=Ke),new Es(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},nd=256,sg=3,rg=20,Ed=256,wd=16,ag=3,og=new U,lg=new Gt,Ls=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Es(1,10,null),this._boxMesh=new $t(new Be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=og}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(lg));let m=new Es(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nd,Fc(t))}_fromTexture(t,e){t.mapping===Gi||t.mapping===Cs?this._setSize(t.image.length===0?nd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=id(t,!1,!1),n=Math.log2(t)-sg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=id(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Gi||t.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cg(),this._integrationMaterial=hg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ag)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ed*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ug());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function id(i,t,e){return new ea(i,{minFilter:Zn,generateMipmaps:t,type:Ae,colorSpace:ir,depthBuffer:e})}function na(i,t,e){return new Ne({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:Ge,blending:$n,depthTest:!1,depthWrite:!1})}function cg(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ed}u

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
	`)}function hg(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wd}},`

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
	`)}function ug(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rg}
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
	`)}function sd(){return na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rd(){return na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ao||f===Ro)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new ea(g.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Ao||f===Ro,x=f===Gi||f===Cs;if(g||x){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ls(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return g&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Ls(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Ao?u.mapping=Gi:f===Ro&&(u.mapping=Cs),u}function l(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function fg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ri("WebGLRenderer: "+n+" extension not supported."),s}}}function pg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let M=x!==null?x.array.length:m.array.length/3-1,T=m.count>=65535?hr:cr,y=new T(Math.ceil(M/3)*6,1),E=y.array;if(x!==null){let _=x.array;p=x.version;for(let S=0,B=0;S<M;S+=3){let L=_[S+0],D=_[S+1],N=_[S+2];E[B++]=L,E[B++]=D,E[B++]=D,E[B++]=N,E[B++]=N,E[B++]=L}}else{p=m.version;for(let _=0,S=0;_<M;_+=3){let B=_+0,L=_+1,D=_+2;E[S++]=B,E[S++]=L,E[S++]=L,E[S++]=D,E[S++]=D,E[S++]=B}}y.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,y)}function u(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function mg(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _g(i,t,e){let n=new WeakMap,s=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let B=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let y=o.attributes.position.count*T,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*E*4*d),_=new ar(w,y,E,d);_.type=dn,_.needsUpdate=!0;let S=T*4;for(let L=0;L<d;L++){let D=m[L],N=p[L],Q=M[L],P=y*E*4*L;for(let J=0;J<D.count;J++){let st=J*S;f===!0&&(s.fromBufferAttribute(D,J),w[P+st+0]=s.x,w[P+st+1]=s.y,w[P+st+2]=s.z,w[P+st+3]=0),g===!0&&(s.fromBufferAttribute(N,J),w[P+st+4]=s.x,w[P+st+5]=s.y,w[P+st+6]=s.z,w[P+st+7]=0),x===!0&&(s.fromBufferAttribute(Q,J),w[P+st+8]=s.x,w[P+st+9]=s.y,w[P+st+10]=s.z,w[P+st+11]=Q.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new ct(y,E)},n.set(o,u),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function xg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var yg={[zr]:"LINEAR_TONE_MAPPING",[Gr]:"REINHARD_TONE_MAPPING",[kr]:"CINEON_TONE_MAPPING",[zi]:"ACES_FILMIC_TONE_MAPPING",[Hr]:"AGX_TONE_MAPPING",[Wr]:"NEUTRAL_TONE_MAPPING",[Vr]:"CUSTOM_TONE_MAPPING"};function vg(i,t,e,n,s,r){let a=new Se(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new xe;h.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new re([0,2,0,0,2,0],2));let d=new bs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new $t(h,d),f=new Fi(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,M=null,T=[],y=!1;this.setSize=function(E,w){a.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let _=0;_<T.length;_++){let S=T[_];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){T=E,y=T.length>0&&T[0].isRenderPass===!0;let w=a.width,_=a.height;T.length>0&&o===null&&(o=new Se(w,_,{type:Ae,depthBuffer:!1,stencilBuffer:!1}),l=new Se(w,_,{type:Ae,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&T.some(B=>B.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new qn(w,_),r===!0&&(c.format=Kn,c.type=ki)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let B=0;B<T.length;B++){let L=T[B];L.setSize&&L.setSize(w,_),S&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(E,w){if(m||E.toneMapping===un&&T.length===0)return!1;if(M=w,w!==null){let _=w.width,S=w.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return y===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=un,!0},this.hasRenderPass=function(){return y},this.end=function(E,w){E.toneMapping=p,m=!0;let _=a,S=o;for(let B=0;B<T.length;B++){let L=T[B];L.enabled!==!1&&(L.render(E,S,_,w),L.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,d.defines={},se.getTransfer(g)===ce&&(d.defines.SRGB_TRANSFER="");let B=yg[x];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(M),E.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Ad=new Qe,Rd=new qn(1,1),Cd=new xr(1),Id=new ar,Pd=new ja,Ld=new _r,ad=[],od=[],ld=new Float32Array(16),cd=new Float32Array(9),hd=new Float32Array(4);function Ns(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ad[s];if(r===void 0&&(r=new Float32Array(s),ad[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _l(i,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;hd.set(n),i.uniformMatrix2fv(this.addr,!1,hd),Ce(e,n)}}function wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;cd.set(n),i.uniformMatrix3fv(this.addr,!1,cd),Ce(e,n)}}function Ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;ld.set(n),i.uniformMatrix4fv(this.addr,!1,ld),Ce(e,n)}}function Rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function xl(i){return i.version===0&&(i.compareFunction=Lc,i.needsUpdate=!0),i}function Fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=xl(Rd):r=Ad,e.setTexture2D(t||r,s)}function Og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pd,s)}function Bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=xl(Cd):r=Ld,e.setTextureCube(t||r,s)}function zg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Id,s)}function Gg(i){switch(i){case 5126:return Mg;case 35664:return Sg;case 35665:return bg;case 35666:return Tg;case 35674:return Eg;case 35675:return wg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Ig;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Ng;case 36295:return Ug;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return zg}}function kg(i,t){i.uniform1fv(this.addr,t)}function Vg(i,t){let e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function Hg(i,t){let e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function Wg(i,t){let e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function Xg(i,t){let e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qg(i,t){let e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qg(i,t){let e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yg(i,t){i.uniform1iv(this.addr,t)}function $g(i,t){i.uniform2iv(this.addr,t)}function Jg(i,t){i.uniform3iv(this.addr,t)}function Zg(i,t){i.uniform4iv(this.addr,t)}function Kg(i,t){i.uniform1uiv(this.addr,t)}function jg(i,t){i.uniform2uiv(this.addr,t)}function t_(i,t){i.uniform3uiv(this.addr,t)}function e_(i,t){i.uniform4uiv(this.addr,t)}function n_(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=xl(Rd):a=Ad;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function i_(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Pd,r[a])}function s_(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=xl(Cd):a=Ld;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function r_(i,t,e){let n=this.cache,s=t.length,r=_l(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Id,r[a])}function a_(i){switch(i){case 5126:return kg;case 35664:return Vg;case 35665:return Hg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Qg;case 5124:case 35670:return Yg;case 35667:case 35671:return $g;case 35668:case 35672:return Jg;case 35669:case 35673:return Zg;case 5125:return Kg;case 36294:return jg;case 36295:return t_;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}var Kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gg(e.type)}},jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a_(e.type)}},th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Jc=/(\w+)(\])?(\[|\.)?/g;function ud(i,t){i.seq.push(t),i.map[t.id]=t}function o_(i,t,e){let n=i.name,s=n.length;for(Jc.lastIndex=0;;){let r=Jc.exec(n),a=Jc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ud(e,c===void 0?new Kc(o,i,t):new jc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new th(o),ud(e,d)),e=d}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);o_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function dd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var l_=37297,c_=0;function h_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var fd=new Wt;function u_(i){se._getMatrix(fd,se.workingColorSpace,i);let t=`mat3( ${fd.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case sr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+h_(i.getShaderSource(t),o)}else return r}function d_(i,t){let e=u_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var f_={[zr]:"Linear",[Gr]:"Reinhard",[kr]:"Cineon",[zi]:"ACESFilmic",[Hr]:"AgX",[Wr]:"Neutral",[Vr]:"Custom"};function p_(i,t){let e=f_[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ml=new U;function m_(){se.getLuminanceCoefficients(ml);let i=ml.x.toFixed(4),t=ml.y.toFixed(4),e=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function __(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function x_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ta(i){return i!==""}function md(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(i){return i.replace(y_,v_)}function v_(i,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return eh(e)}var M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(i){return i.replace(M_,S_)}function S_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var b_={[Oi]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function T_(i){return b_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E_={[Cs]:"ENVMAP_MODE_REFRACTION"};function w_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":E_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var A_={[wo]:"ENVMAP_BLENDING_MULTIPLY",[Nu]:"ENVMAP_BLENDING_MIX",[Uu]:"ENVMAP_BLENDING_ADD"};function R_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":A_[i.combine]||"ENVMAP_BLENDING_NONE"}function C_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=T_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=w_(e),d=R_(e),u=g_(e),f=__(r),g=s.createProgram(),x,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ta).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ta).join(`
`),m.length>0&&(m+=`
`)):(x=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),m=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==un?"#define TONE_MAPPING":"",e.toneMapping!==un?ee.tonemapping_pars_fragment:"",e.toneMapping!==un?p_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,d_("linearToOutputTexel",e.outputColorSpace),m_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ta).join(`
`)),a=eh(a),a=md(a,e),a=gd(a,e),o=eh(o),o=md(o,e),o=gd(o,e),a=_d(a),o=_d(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+x+a,T=p+m+o,y=dd(s,s.VERTEX_SHADER,M),E=dd(s,s.FRAGMENT_SHADER,T);s.attachShader(g,y),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(L){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(y)||"",Q=s.getShaderInfoLog(E)||"",P=D.trim(),J=N.trim(),st=Q.trim(),q=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,E);else{let it=pd(s,y,"vertex"),rt=pd(s,E,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+it+`
`+rt)}else P!==""?Xt("WebGLProgram: Program Info Log:",P):(J===""||st==="")&&($=!1);$&&(L.diagnostics={runnable:q,programLog:P,vertexShader:{log:J,prefix:x},fragmentShader:{log:st,prefix:m}})}s.deleteShader(y),s.deleteShader(E),_=new Ps(s,g),S=x_(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(g,l_)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=c_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var I_=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ih(t),e.set(t,n)),n}},ih=class{constructor(t){this.id=I_++,this.code=t,this.usedTimes=0}};function P_(i){return i===yi||i===Jr||i===Zr}function L_(i,t,e,n,s,r){let a=new or,o=new nh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,B,L,D,N){let Q=L.fog,P=D.geometry,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,st=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=t.get(_.envMap||J,st),$=u[_.type],it=n.precision;_.precision!==null&&(it=n.getMaxPrecision(_.precision),it!==_.precision&&Xt("WebGLProgram.getParameters:",_.precision,"not supported, using",it,"instead."));let rt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,pt=rt!==void 0?rt.length:0,yt=0;P.morphAttributes.position!==void 0&&(yt=1),P.morphAttributes.normal!==void 0&&(yt=2),P.morphAttributes.color!==void 0&&(yt=3);let Et,j,vt,Tt;if($){let Ut=Nn[$];Et=Ut.vertexShader,j=Ut.fragmentShader}else{Et=_.vertexShader,j=_.fragmentShader;let Ut=o.getVertexShaderStage(_),fe=o.getFragmentShaderStage(_);o.update(_,Ut,fe),vt=Ut.id,Tt=fe.id}let Y=i.getRenderTarget(),O=i.state.buffers.depth.getReversed(),I=D.isInstancedMesh===!0,C=D.isBatchedMesh===!0,G=!!_.map,ot=!!_.matcap,ft=!!q,A=ft&&q.isPMREMTexture===!0,X=!!_.aoMap,F=!!_.lightMap,et=!!_.bumpMap&&_.wireframe===!1,Z=!!_.normalMap,ht=!!_.displacementMap,ut=!!_.emissiveMap,V=!!_.metalnessMap,W=!!_.roughnessMap,xt=_.anisotropy>0,k=_.clearcoat>0,Kt=_.diffuseRoughness>0,Zt=_.dispersion>0,ie=_.retroreflectivity>0,Mt=_.iridescence>0,he=_.sheen>0,Vt=_.transmission>0,Qt=xt&&!!_.anisotropyMap,R=k&&!!_.clearcoatMap,v=k&&!!_.clearcoatNormalMap,K=k&&!!_.clearcoatRoughnessMap,St=Kt&&!!_.diffuseRoughnessMap,_t=Mt&&!!_.iridescenceMap,At=Mt&&!!_.iridescenceThicknessMap,Ct=he&&!!_.sheenColorMap,dt=he&&!!_.sheenRoughnessMap,mt=!!_.specularMap,It=!!_.specularColorMap,z=!!_.specularIntensityMap,gt=Vt&&!!_.transmissionMap,lt=Vt&&!!_.thicknessMap,Pt=!!_.gradientMap,wt=!!_.alphaMap,Rt=_.alphaTest>0,Ht=!!_.alphaHash,te=!!_.extensions,bt=un;_.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(bt=i.toneMapping);let qt=A?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,jt={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Et,fragmentShader:j,defines:_.defines,customVertexShaderID:vt,customFragmentShaderID:Tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:it,batching:C,batchingColor:C&&D._colorsTexture!==null,instancing:I,instancingColor:I&&D.instanceColor!==null,instancingMorph:I&&D.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:G,matcap:ot,envMap:ft,envMapMode:ft&&q.mapping,envMapPMREM:A,envMapMaxLod:A?qt.length-1:null,envMapSize:A?qt[0].width:null,aoMap:X,lightMap:F,bumpMap:et,normalMap:Z,displacementMap:ht,emissiveMap:ut,normalMapObjectSpace:Z&&_.normalMapType===Ou,normalMapTangentSpace:Z&&_.normalMapType===Kr,packedNormalMap:Z&&_.normalMapType===Kr&&P_(_.normalMap.format),metalnessMap:V,roughnessMap:W,anisotropy:xt,anisotropyMap:Qt,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:K,diffuseRoughness:Kt,diffuseRoughnessMap:St,dispersion:Zt,retroreflection:ie,iridescence:Mt,iridescenceMap:_t,iridescenceThicknessMap:At,sheen:he,sheenColorMap:Ct,sheenRoughnessMap:dt,specularMap:mt,specularColorMap:It,specularIntensityMap:z,transmission:Vt,transmissionMap:gt,thicknessMap:lt,gradientMap:Pt,opaque:_.transparent===!1&&_.blending===Rs&&_.alphaToCoverage===!1,alphaMap:wt,alphaTest:Rt,alphaHash:Ht,combine:_.combine,mapUv:G&&f(_.map.channel),aoMapUv:X&&f(_.aoMap.channel),lightMapUv:F&&f(_.lightMap.channel),bumpMapUv:et&&f(_.bumpMap.channel),normalMapUv:Z&&f(_.normalMap.channel),displacementMapUv:ht&&f(_.displacementMap.channel),emissiveMapUv:ut&&f(_.emissiveMap.channel),metalnessMapUv:V&&f(_.metalnessMap.channel),roughnessMapUv:W&&f(_.roughnessMap.channel),anisotropyMapUv:Qt&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:At&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:dt&&f(_.sheenRoughnessMap.channel),specularMapUv:mt&&f(_.specularMap.channel),specularColorMapUv:It&&f(_.specularColorMap.channel),specularIntensityMapUv:z&&f(_.specularIntensityMap.channel),transmissionMapUv:gt&&f(_.transmissionMap.channel),thicknessMapUv:lt&&f(_.thicknessMap.channel),alphaMapUv:wt&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Z||xt),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(G||wt),fog:!!Q,useFog:_.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Z===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:O,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:yt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:G&&_.map.isVideoTexture===!0&&se.getTransfer(_.map.colorSpace)===ce,decodeVideoTextureEmissive:ut&&_.emissiveMap.isVideoTexture===!0&&se.getTransfer(_.emissiveMap.colorSpace)===ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ke,flipSided:_.side===Ge,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:te&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&_.extensions.multiDraw===!0||C)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let B in _.defines)S.push(B),S.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(m(S,_),p(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function p(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let S=u[_.type],B;if(S){let L=Nn[S];B=ei.clone(L.uniforms)}else B=_.uniforms;return B}function T(_,S){let B=h.get(S);return B!==void 0?++B.usedTimes:(B=new C_(i,S,_,s),c.push(B),h.set(S,B)),B}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:M,acquireProgram:T,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:w}}function N_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function U_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function yd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,x,m,p){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:p},i[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=m,M.group=p),t++,M}function l(u,f,g,x,m,p,M){M.reversedDepth===!0&&(m=-m);let T=o(u,f,g,x,m,p);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(u,f,g,x,m,p){let M=o(u,f,g,x,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||U_),n.length>1&&n.sort(f||yd),s.length>1&&s.sort(f||yd)}function d(){for(let u=t,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function D_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new vd,i.set(n,[a])):s>=r.length?(a=new vd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function F_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Gt};break;case"SpotLight":e={position:new U,direction:new U,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function O_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var B_=0;function z_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G_(i){let t=new F_,e=O_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new de,a=new de;function o(c){let h=0,d=0,u=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,T=0,y=0,E=0,w=0,_=0,S=0,B=0,L=0;c.sort(z_);for(let N=0,Q=c.length;N<Q;N++){let P=c[N],J=P.color,st=P.intensity,q=P.distance,$=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===yi?$=P.shadow.map.texture:$=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=J.r*st,d+=J.g*st,u+=J.b*st;else if(P.isLightProbe){for(let it=0;it<9;it++)n.probe[it].addScaledVector(P.sh.coefficients[it],st);L++}else if(P.isSunLight){let it=t.get(P);if(it.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let rt=P.shadow,pt=e.get(P);pt.shadowIntensity=rt.intensity,pt.shadowBias=rt.bias,pt.shadowNormalBias=rt.normalBias,pt.shadowRadius=rt.radius,pt.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),n.sunShadow[g]=pt,n.sunShadowMap[g]=$;let yt=rt.getViewportCount();for(let Et=0;Et<yt;Et++)n.sunShadowMatrix[x+Et]=rt.getMatrix(Et),n.sunShadowCascade[x+Et]=rt._cascadeData[Et];x+=yt,g++}n.sun[f]=it,f++}else if(P.isDirectionalLight){let it=t.get(P);if(it.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let rt=P.shadow,pt=e.get(P);pt.shadowIntensity=rt.intensity,pt.shadowBias=rt.bias,pt.shadowNormalBias=rt.normalBias,pt.shadowRadius=rt.radius,pt.shadowMapSize=rt.mapSize,n.directionalShadow[m]=pt,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=it,m++}else if(P.isSpotLight){let it=t.get(P);it.position.setFromMatrixPosition(P.matrixWorld),it.color.copy(J).multiplyScalar(st),it.distance=q,it.coneCos=Math.cos(P.angle),it.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),it.decay=P.decay,n.spot[M]=it;let rt=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,rt.updateMatrices(P),P.castShadow&&B++),n.spotLightMatrix[M]=rt.matrix,P.castShadow){let pt=e.get(P);pt.shadowIntensity=rt.intensity,pt.shadowBias=rt.bias,pt.shadowNormalBias=rt.normalBias,pt.shadowRadius=rt.radius,pt.shadowMapSize=rt.mapSize,n.spotShadow[M]=pt,n.spotShadowMap[M]=$,_++}M++}else if(P.isRectAreaLight){let it=t.get(P);it.color.copy(J).multiplyScalar(st),it.halfWidth.set(P.width*.5,0,0),it.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=it,T++}else if(P.isPointLight){let it=t.get(P);if(it.color.copy(P.color).multiplyScalar(P.intensity),it.distance=P.distance,it.decay=P.decay,P.castShadow){let rt=P.shadow,pt=e.get(P);pt.shadowIntensity=rt.intensity,pt.shadowBias=rt.bias,pt.shadowNormalBias=rt.normalBias,pt.shadowRadius=rt.radius,pt.shadowMapSize=rt.mapSize,pt.shadowCameraNear=rt.camera.near,pt.shadowCameraFar=rt.camera.far,n.pointShadow[p]=pt,n.pointShadowMap[p]=$,n.pointShadowMatrix[p]=P.shadow.matrix,w++}n.point[p]=it,p++}else if(P.isHemisphereLight){let it=t.get(P);it.skyColor.copy(P.color).multiplyScalar(st),it.groundColor.copy(P.groundColor).multiplyScalar(st),n.hemi[y]=it,y++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==M||D.rectAreaLength!==T||D.hemiLength!==y||D.numSunShadows!==g||D.numDirectionalShadows!==E||D.numPointShadows!==w||D.numSpotShadows!==_||D.numSpotMaps!==S||D.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-B,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=B,n.numLightProbes=L,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=M,D.rectAreaLength=T,D.hemiLength=y,D.numSunShadows=g,D.numDirectionalShadows=E,D.numPointShadows=w,D.numSpotShadows=_,D.numSpotMaps=S,D.numLightProbes=L,n.version=B_++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let y=c[M];if(y.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(y.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Md(i){let t=new G_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function k_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Md(i),t.set(s,[o])):r>=a.length?(o=new Md(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var V_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`,W_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],X_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Sd=new de,jr=new U,Zc=new U;function q_(i,t,e){let n=new ui,s=new ct,r=new ct,a=new _e,o=new uo,l=new fo,c={},h=e.maxTextureSize,d={[xi]:Ge,[Ge]:xi,[ke]:ke},u=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:V_,fragmentShader:H_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oi;let p=this.type;this.render=function(w,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===pu&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oi);let B=i.getRenderTarget(),L=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending($n),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let Q=p!==this.type;Q&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(J=>J.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,J=w.length;P<J;P++){let st=w[P],q=st.shadow;if(q===void 0){Xt("WebGLShadowMap:",st,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let $=q.getFrameExtents();s.multiply($),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,q.mapSize.y=r.y));let it=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=it,q.map===null||Q===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===As){if(st.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Se(s.x,s.y,{format:yi,type:Ae,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),q.map.texture.name=st.name+".shadowMap",q.map.depthTexture=new qn(s.x,s.y,dn),q.map.depthTexture.name=st.name+".shadowMapDepth",q.map.depthTexture.format=Xn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=we,q.map.depthTexture.magFilter=we}else st.isPointLight?(q.map=new ea(s.x),q.map.depthTexture=new xr(s.x,vn)):(q.map=new Se(s.x,s.y),q.map.depthTexture=new qn(s.x,s.y,vn)),q.map.depthTexture.name=st.name+".shadowMap",q.map.depthTexture.format=Xn,this.type===Oi?(q.map.depthTexture.compareFunction=it?Pc:Ic,q.map.depthTexture.minFilter=Ke,q.map.depthTexture.magFilter=Ke):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=we,q.map.depthTexture.magFilter=we);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let rt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();st.isPointLight!==!0&&q.updateMatrices(st,S);let pt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:S.layers;for(let yt=0;yt<rt;yt++){let Et=q.getCamera(yt);if(st.isPointLight){let j=q.camera,vt=q.matrix,Tt=st.distance||j.far;Tt!==j.far&&(j.far=Tt,j.updateProjectionMatrix()),jr.setFromMatrixPosition(st.matrixWorld),j.position.copy(jr),Zc.copy(j.position),Zc.add(W_[yt]),j.up.copy(X_[yt]),j.lookAt(Zc),j.updateMatrixWorld(),vt.makeTranslation(-jr.x,-jr.y,-jr.z),Sd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Sd,j.coordinateSystem,j.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(q.map),i.clear());let j=q.getViewport(yt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),N.viewport(a)}n=q.getFrustum(yt),y(_,S,Et,st,pt,this.type)}q.isPointLightShadow!==!0&&this.type===As&&M(q,S),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(B,L,D)};function M(w,_){let S=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Se(s.x,s.y,{format:yi,type:Ae}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,S,f,x,null)}function T(w,_,S,B){let L=null,D=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)L=D;else if(L=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=L.uuid,Q=_.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let J=P[Q];J===void 0&&(J=L.clone(),P[Q]=J,_.addEventListener("dispose",E)),L=J}if(L.visible=_.visible,L.wireframe=_.wireframe,B===As?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:d[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let N=i.properties.get(L);N.light=S}return L}function y(w,_,S,B,L,D){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===As)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let P=t.update(w),J=w.material;if(Array.isArray(J)){let st=P.groups;for(let q=0,$=st.length;q<$;q++){let it=st[q],rt=J[it.materialIndex];if(rt&&rt.visible){let pt=T(w,rt,B,D);w.onBeforeShadow(i,w,_,S,P,pt,it),i.renderBufferDirect(S,null,P,pt,w,it),w.onAfterShadow(i,w,_,S,P,pt,it)}}}else if(J.visible){let st=T(w,J,B,D);w.onBeforeShadow(i,w,_,S,P,st,null),i.renderBufferDirect(S,null,P,st,w,null),w.onAfterShadow(i,w,_,S,P,st,null)}}let Q=w.children;for(let P=0,J=Q.length;P<J;P++)y(Q[P],_,S,B,L,D)}function E(w){w.target.removeEventListener("dispose",E);for(let S in c){let B=c[S],L=w.target.uuid;L in B&&(B[L].dispose(),delete B[L])}}}function Q_(i,t){function e(){let z=!1,gt=new _e,lt=null,Pt=new _e(0,0,0,0);return{setMask:function(wt){lt!==wt&&!z&&(i.colorMask(wt,wt,wt,wt),lt=wt)},setLocked:function(wt){z=wt},setClear:function(wt,Rt,Ht,te,bt){bt===!0&&(wt*=te,Rt*=te,Ht*=te),gt.set(wt,Rt,Ht,te),Pt.equals(gt)===!1&&(i.clearColor(wt,Rt,Ht,te),Pt.copy(gt))},reset:function(){z=!1,lt=null,Pt.set(-1,0,0,0)}}}function n(){let z=!1,gt=!1,lt=null,Pt=null,wt=null;return{setReversed:function(Rt){if(gt!==Rt){let Ht=t.get("EXT_clip_control");Rt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),gt=Rt;let te=wt;wt=null,this.setClear(te)}},getReversed:function(){return gt},setTest:function(Rt){Rt?O(i.DEPTH_TEST):I(i.DEPTH_TEST)},setMask:function(Rt){lt!==Rt&&!z&&(i.depthMask(Rt),lt=Rt)},setFunc:function(Rt){if(gt&&(Rt=Qu[Rt]),Pt!==Rt){switch(Rt){case Ha:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=Rt}},setLocked:function(Rt){z=Rt},setClear:function(Rt){wt!==Rt&&(wt=Rt,gt&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){z=!1,lt=null,Pt=null,wt=null,gt=!1}}}function s(){let z=!1,gt=null,lt=null,Pt=null,wt=null,Rt=null,Ht=null,te=null,bt=null;return{setTest:function(qt){z||(qt?O(i.STENCIL_TEST):I(i.STENCIL_TEST))},setMask:function(qt){gt!==qt&&!z&&(i.stencilMask(qt),gt=qt)},setFunc:function(qt,jt,Ut){(lt!==qt||Pt!==jt||wt!==Ut)&&(i.stencilFunc(qt,jt,Ut),lt=qt,Pt=jt,wt=Ut)},setOp:function(qt,jt,Ut){(Rt!==qt||Ht!==jt||te!==Ut)&&(i.stencilOp(qt,jt,Ut),Rt=qt,Ht=jt,te=Ut)},setLocked:function(qt){z=qt},setClear:function(qt){bt!==qt&&(i.clearStencil(qt),bt=qt)},reset:function(){z=!1,gt=null,lt=null,Pt=null,wt=null,Rt=null,Ht=null,te=null,bt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],x=null,m=!1,p=null,M=null,T=null,y=null,E=null,w=null,_=null,S=new Gt(0,0,0),B=0,L=!1,D=null,N=null,Q=null,P=null,J=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,$=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(it)[1]),q=$>=1):it.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),q=$>=2);let rt=null,pt={},yt=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),j=new _e().fromArray(yt),vt=new _e().fromArray(Et);function Tt(z,gt,lt,Pt){let wt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(z,Rt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<lt;Ht++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(gt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Rt}let Y={};Y[i.TEXTURE_2D]=Tt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),O(i.DEPTH_TEST),a.setFunc(hs),et(!1),Z(xc),O(i.CULL_FACE),X($n);function O(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function I(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function C(z,gt){return u[z]!==gt?(i.bindFramebuffer(z,gt),u[z]=gt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function G(z,gt){let lt=g,Pt=!1;if(z){lt=f.get(gt),lt===void 0&&(lt=[],f.set(gt,lt));let wt=z.textures;if(lt.length!==wt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Ht=wt.length;Rt<Ht;Rt++)lt[Rt]=i.COLOR_ATTACHMENT0+Rt;lt.length=wt.length,Pt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(lt)}function ot(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let ft={[Bi]:i.FUNC_ADD,[gu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};ft[xu]=i.MIN,ft[yu]=i.MAX;let A={[vu]:i.ZERO,[Mu]:i.ONE,[Su]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[Ru]:i.SRC_ALPHA_SATURATE,[wu]:i.DST_COLOR,[Tu]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[Au]:i.ONE_MINUS_DST_COLOR,[Eu]:i.ONE_MINUS_DST_ALPHA,[Cu]:i.CONSTANT_COLOR,[Iu]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Lu]:i.ONE_MINUS_CONSTANT_ALPHA};function X(z,gt,lt,Pt,wt,Rt,Ht,te,bt,qt){if(z===$n){m===!0&&(I(i.BLEND),m=!1);return}if(m===!1&&(O(i.BLEND),m=!0),z!==mu){if(z!==p||qt!==L){if((M!==Bi||E!==Bi)&&(i.blendEquation(i.FUNC_ADD),M=Bi,E=Bi),qt)switch(z){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",z);break}else switch(z){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yc:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",z);break}T=null,y=null,w=null,_=null,S.set(0,0,0),B=0,p=z,L=qt}return}wt=wt||gt,Rt=Rt||lt,Ht=Ht||Pt,(gt!==M||wt!==E)&&(i.blendEquationSeparate(ft[gt],ft[wt]),M=gt,E=wt),(lt!==T||Pt!==y||Rt!==w||Ht!==_)&&(i.blendFuncSeparate(A[lt],A[Pt],A[Rt],A[Ht]),T=lt,y=Pt,w=Rt,_=Ht),(te.equals(S)===!1||bt!==B)&&(i.blendColor(te.r,te.g,te.b,bt),S.copy(te),B=bt),p=z,L=!1}function F(z,gt){z.side===ke?I(i.CULL_FACE):O(i.CULL_FACE);let lt=z.side===Ge;gt&&(lt=!lt),et(lt),z.blending===Rs&&z.transparent===!1?X($n):X(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Pt=z.stencilWrite;o.setTest(Pt),Pt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ut(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):I(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(z){D!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),D=z)}function Z(z){z!==du?(O(i.CULL_FACE),z!==N&&(z===xc?i.cullFace(i.BACK):z===fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):I(i.CULL_FACE),N=z}function ht(z){z!==Q&&(q&&i.lineWidth(z),Q=z)}function ut(z,gt,lt){z?(O(i.POLYGON_OFFSET_FILL),(P!==gt||J!==lt)&&(P=gt,J=lt,a.getReversed()&&(gt=-gt,lt=-lt),i.polygonOffset(gt,lt))):I(i.POLYGON_OFFSET_FILL)}function V(z){z?O(i.SCISSOR_TEST):I(i.SCISSOR_TEST)}function W(z){z===void 0&&(z=i.TEXTURE0+st-1),rt!==z&&(i.activeTexture(z),rt=z)}function xt(z,gt,lt){lt===void 0&&(rt===null?lt=i.TEXTURE0+st-1:lt=rt);let Pt=pt[lt];Pt===void 0&&(Pt={type:void 0,texture:void 0},pt[lt]=Pt),(Pt.type!==z||Pt.texture!==gt)&&(rt!==lt&&(i.activeTexture(lt),rt=lt),i.bindTexture(z,gt||Y[z]),Pt.type=z,Pt.texture=gt)}function k(){let z=pt[rt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Kt(){try{i.compressedTexImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function Zt(){try{i.compressedTexImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function ie(){try{i.texSubImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function he(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function Qt(){try{i.texStorage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function R(){try{i.texStorage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function v(){try{i.texImage2D(...arguments)}catch(z){Yt("WebGLState:",z)}}function K(){try{i.texImage3D(...arguments)}catch(z){Yt("WebGLState:",z)}}function St(z){return d[z]!==void 0?d[z]:i.getParameter(z)}function _t(z,gt){d[z]!==gt&&(i.pixelStorei(z,gt),d[z]=gt)}function At(z){j.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),j.copy(z))}function Ct(z){vt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),vt.copy(z))}function dt(z,gt){let lt=c.get(gt);lt===void 0&&(lt=new WeakMap,c.set(gt,lt));let Pt=lt.get(z);Pt===void 0&&(Pt=i.getUniformBlockIndex(gt,z.name),i.uniformBlockBinding(gt,Pt,Pt),lt.set(z,Pt))}function mt(z,gt,lt){let wt=c.get(gt).get(z);l[wt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,lt),l[wt]=lt)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},rt=null,pt={},u={},l={},f=new WeakMap,g=[],x=null,m=!1,p=null,M=null,T=null,y=null,E=null,w=null,_=null,S=new Gt(0,0,0),B=0,L=!1,D=null,N=null,Q=null,P=null,J=null,j.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:O,disable:I,bindFramebuffer:C,drawBuffers:G,useProgram:ot,setBlending:X,setMaterial:F,setFlipSided:et,setCullFace:Z,setLineWidth:ht,setPolygonOffset:ut,setScissorTest:V,activeTexture:W,bindTexture:xt,unbindTexture:k,compressedTexImage2D:Kt,compressedTexImage3D:Zt,texImage2D:v,texImage3D:K,pixelStorei:_t,getParameter:St,updateUBOMapping:dt,uniformBlockBinding:mt,texStorage2D:Qt,texStorage3D:R,texSubImage2D:ie,texSubImage3D:Mt,compressedTexSubImage2D:he,compressedTexSubImage3D:Vt,scissor:At,viewport:Ct,reset:It}}function Y_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,v){return m?new OffscreenCanvas(R,v):fs("canvas")}function M(R,v,K){let St=1,_t=Qt(R);if((_t.width>K||_t.height>K)&&(St=K/Math.max(_t.width,_t.height)),St<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let At=Math.floor(St*_t.width),Ct=Math.floor(St*_t.height);u===void 0&&(u=p(At,Ct));let dt=v?p(At,Ct):u;return dt.width=At,dt.height=Ct,dt.getContext("2d").drawImage(R,0,0,At,Ct),Xt("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+At+"x"+Ct+")."),dt}else return"data"in R&&Xt("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),R;return R}function T(R){return R.generateMipmaps}function y(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,v,K,St,_t,At=!1){if(R!==null){if(i[R]!==void 0)return i[R];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ct;St&&(Ct=t.get("EXT_texture_norm16"),Ct||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=v;if(v===i.RED&&(K===i.FLOAT&&(dt=i.R32F),K===i.HALF_FLOAT&&(dt=i.R16F),K===i.UNSIGNED_BYTE&&(dt=i.R8),K===i.UNSIGNED_SHORT&&Ct&&(dt=Ct.R16_EXT),K===i.SHORT&&Ct&&(dt=Ct.R16_SNORM_EXT)),v===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(dt=i.R8UI),K===i.UNSIGNED_SHORT&&(dt=i.R16UI),K===i.UNSIGNED_INT&&(dt=i.R32UI),K===i.BYTE&&(dt=i.R8I),K===i.SHORT&&(dt=i.R16I),K===i.INT&&(dt=i.R32I)),v===i.RG&&(K===i.FLOAT&&(dt=i.RG32F),K===i.HALF_FLOAT&&(dt=i.RG16F),K===i.UNSIGNED_BYTE&&(dt=i.RG8),K===i.UNSIGNED_SHORT&&Ct&&(dt=Ct.RG16_EXT),K===i.SHORT&&Ct&&(dt=Ct.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(dt=i.RG8UI),K===i.UNSIGNED_SHORT&&(dt=i.RG16UI),K===i.UNSIGNED_INT&&(dt=i.RG32UI),K===i.BYTE&&(dt=i.RG8I),K===i.SHORT&&(dt=i.RG16I),K===i.INT&&(dt=i.RG32I)),v===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),K===i.UNSIGNED_INT&&(dt=i.RGB32UI),K===i.BYTE&&(dt=i.RGB8I),K===i.SHORT&&(dt=i.RGB16I),K===i.INT&&(dt=i.RGB32I)),v===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),K===i.UNSIGNED_INT&&(dt=i.RGBA32UI),K===i.BYTE&&(dt=i.RGBA8I),K===i.SHORT&&(dt=i.RGBA16I),K===i.INT&&(dt=i.RGBA32I)),v===i.RGB&&(K===i.UNSIGNED_SHORT&&Ct&&(dt=Ct.RGB16_EXT),K===i.SHORT&&Ct&&(dt=Ct.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),v===i.RGBA){let mt=At?sr:se.getTransfer(_t);K===i.FLOAT&&(dt=i.RGBA32F),K===i.HALF_FLOAT&&(dt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(dt=mt===ce?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Ct&&(dt=Ct.RGBA16_EXT),K===i.SHORT&&Ct&&(dt=Ct.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function _(R,v){let K;return R?v===null||v===vn||v===ki?K=i.DEPTH24_STENCIL8:v===dn?K=i.DEPTH32F_STENCIL8:v===Is&&(K=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===vn||v===ki?K=i.DEPTH_COMPONENT24:v===dn?K=i.DEPTH_COMPONENT32F:v===Is&&(K=i.DEPTH_COMPONENT16),K}function S(R,v){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==we&&R.minFilter!==Ke?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function B(R){let v=new WeakRef(R);n.get(R).__ref=v,g.add(v),x.register(R,v,v)}function L(R){let v=n.get(R).__ref;v!==void 0&&(g.delete(v),x.unregister(v))}function D(R){Q(R.target)}function N(R){P(R.target)}function Q(R){R.removeEventListener("dispose",D),L(R),st(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function P(R){R.removeEventListener("dispose",N),L(R),$(R)}function J(){for(let R of g){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):Q(v))}g.clear(),d.clear()}function st(R){let v=n.get(R);if(v.__webglInit===void 0)return;let K=R.source,St=f.get(K);if(St){let _t=St[v.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&q(R),Object.keys(St).length===0&&f.delete(K)}n.remove(R)}function q(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let K=R.source,St=f.get(K);delete St[v.__cacheKey],a.memory.textures--}function $(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let K=R.depthTexture;if(K&&K.renderTarget===R&&Q(K),R.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(v.__webglFramebuffer[_t]))for(let At=0;At<v.__webglFramebuffer[_t].length;At++)i.deleteFramebuffer(v.__webglFramebuffer[_t][At]);else i.deleteFramebuffer(v.__webglFramebuffer[_t]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[_t])}else{if(Array.isArray(v.__webglFramebuffer))for(let _t=0;_t<v.__webglFramebuffer.length;_t++)i.deleteFramebuffer(v.__webglFramebuffer[_t]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let _t=0;_t<v.__webglColorRenderbuffer.length;_t++)v.__webglColorRenderbuffer[_t]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[_t]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let St=R.textures;for(let _t=0,At=St.length;_t<At;_t++){let Ct=n.get(St[_t]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),a.memory.textures--),n.remove(St[_t])}n.remove(R)}let it=0;function rt(){it=0}function pt(){return it}function yt(R){it=R}function Et(){let R=it;return R>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),it+=1,R}function j(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function vt(R,v){let K=n.get(R);if(R.isVideoTexture&&he(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){let St=R.image;if(St===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{F(K,R,v);return}}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+v)}function Tt(R,v){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){F(K,R,v);return}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+v)}function Y(R,v){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){F(K,R,v);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+v)}function O(R,v){let K=n.get(R);if(R.version>0&&K.__version!==R.version){et(K,R,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+v)}let I={[hi]:i.REPEAT,[cn]:i.CLAMP_TO_EDGE,[us]:i.MIRRORED_REPEAT},C={[we]:i.NEAREST,[Du]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[Co]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},G={[zu]:i.NEVER,[Lc]:i.ALWAYS,[Gu]:i.LESS,[Ic]:i.LEQUAL,[ku]:i.EQUAL,[Pc]:i.GEQUAL,[Vu]:i.GREATER,[Hu]:i.NOTEQUAL};function ot(R,v){if(v.type===dn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Ke||v.magFilter===Co||v.magFilter===Xr||v.magFilter===Zn||v.minFilter===Ke||v.minFilter===Co||v.minFilter===Xr||v.minFilter===Zn)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,I[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,I[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,I[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,C[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,C[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,G[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===we||v.minFilter!==Xr&&v.minFilter!==Zn||v.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ft(R,v){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",D),B(v));let St=v.source,_t=f.get(St);_t===void 0&&(_t={},f.set(St,_t));let At=j(v);if(At!==R.__cacheKey){_t[At]===void 0&&(_t[At]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),_t[At].usedTimes++;let Ct=_t[R.__cacheKey];Ct!==void 0&&(_t[R.__cacheKey].usedTimes--,Ct.usedTimes===0&&q(v)),R.__cacheKey=At,R.__webglTexture=_t[At].texture}return K}function A(R,v,K){return Math.floor(Math.floor(R/K)/v)}function X(R,v,K,St){let At=R.updateRanges;if(At.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,K,St,v.data);else{At.sort((z,gt)=>z.start-gt.start);let Ct=0;for(let z=1;z<At.length;z++){let gt=At[Ct],lt=At[z],Pt=gt.start+gt.count,wt=A(lt.start,v.width,4),Rt=A(gt.start,v.width,4);lt.start<=Pt+1&&wt===Rt&&A(lt.start+lt.count-1,v.width,4)===wt?gt.count=Math.max(gt.count,lt.start+lt.count-gt.start):(++Ct,At[Ct]=lt)}At.length=Ct+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let z=0,gt=At.length;z<gt;z++){let lt=At[z],Pt=Math.floor(lt.start/4),wt=Math.ceil(lt.count/4),Rt=Pt%v.width,Ht=Math.floor(Pt/v.width),te=wt,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ht),e.texSubImage2D(i.TEXTURE_2D,0,Rt,Ht,te,bt,K,St,v.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function F(R,v,K){let St=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(St=i.TEXTURE_3D);let _t=ft(R,v),At=v.source;e.bindTexture(St,R.__webglTexture,i.TEXTURE0+K);let Ct=n.get(At);if(At.version!==Ct.__version||_t===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let bt=se.getPrimaries(se.workingColorSpace),qt=v.colorSpace===jn?null:se.getPrimaries(v.colorSpace),jt=v.colorSpace===jn||bt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let mt=M(v.image,!1,s.maxTextureSize);mt=Vt(v,mt);let It=r.convert(v.format,v.colorSpace),z=r.convert(v.type),gt=w(v.internalFormat,It,z,v.normalized,v.colorSpace,v.isVideoTexture);ot(St,v);let lt,Pt=v.mipmaps,wt=v.isVideoTexture!==!0,Rt=Ct.__version===void 0||_t===!0,Ht=At.dataReady,te=S(v,mt);if(v.isDepthTexture)gt=_(v.format===Kn,v.type),Rt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,gt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,gt,mt.width,mt.height,0,It,z,null));else if(v.isDataTexture)if(Pt.length>0){wt&&Rt&&e.texStorage2D(i.TEXTURE_2D,te,gt,Pt[0].width,Pt[0].height);for(let bt=0,qt=Pt.length;bt<qt;bt++)lt=Pt[bt],wt?Ht&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,lt.width,lt.height,It,z,lt.data):e.texImage2D(i.TEXTURE_2D,bt,gt,lt.width,lt.height,0,It,z,lt.data);v.generateMipmaps=!1}else wt?(Rt&&e.texStorage2D(i.TEXTURE_2D,te,gt,mt.width,mt.height),Ht&&X(v,mt,It,z)):e.texImage2D(i.TEXTURE_2D,0,gt,mt.width,mt.height,0,It,z,mt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){wt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,gt,Pt[0].width,Pt[0].height,mt.depth);for(let bt=0,qt=Pt.length;bt<qt;bt++)if(lt=Pt[bt],v.format!==Mn)if(It!==null)if(wt){if(Ht)if(v.layerUpdates.size>0){let jt=Wc(lt.width,lt.height,v.format,v.type);for(let Ut of v.layerUpdates){let fe=lt.data.subarray(Ut*jt/lt.data.BYTES_PER_ELEMENT,(Ut+1)*jt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Ut,lt.width,lt.height,1,It,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,lt.width,lt.height,mt.depth,It,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,gt,lt.width,lt.height,mt.depth,0,lt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,lt.width,lt.height,mt.depth,It,z,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,gt,lt.width,lt.height,mt.depth,0,It,z,lt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{wt&&Rt&&e.texStorage2D(i.TEXTURE_2D,te,gt,Pt[0].width,Pt[0].height);for(let bt=0,qt=Pt.length;bt<qt;bt++)lt=Pt[bt],v.format!==Mn?It!==null?wt?Ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,lt.width,lt.height,It,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,gt,lt.width,lt.height,0,lt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Ht&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,lt.width,lt.height,It,z,lt.data):e.texImage2D(i.TEXTURE_2D,bt,gt,lt.width,lt.height,0,It,z,lt.data)}else if(v.isDataArrayTexture)if(wt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,gt,mt.width,mt.height,mt.depth),Ht)if(v.layerUpdates.size>0){let bt=Wc(mt.width,mt.height,v.format,v.type);for(let qt of v.layerUpdates){let jt=mt.data.subarray(qt*bt/mt.data.BYTES_PER_ELEMENT,(qt+1)*bt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,mt.width,mt.height,1,It,z,jt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,It,z,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,mt.width,mt.height,mt.depth,0,It,z,mt.data);else if(v.isData3DTexture)wt?(Rt&&e.texStorage3D(i.TEXTURE_3D,te,gt,mt.width,mt.height,mt.depth),Ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,It,z,mt.data)):e.texImage3D(i.TEXTURE_3D,0,gt,mt.width,mt.height,mt.depth,0,It,z,mt.data);else if(v.isFramebufferTexture){if(Rt)if(wt)e.texStorage2D(i.TEXTURE_2D,te,gt,mt.width,mt.height);else{let bt=mt.width,qt=mt.height;for(let jt=0;jt<te;jt++)e.texImage2D(i.TEXTURE_2D,jt,gt,bt,qt,0,It,z,null),bt>>=1,qt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let bt=i.canvas;if(bt.hasAttribute("layoutsubtree")||bt.setAttribute("layoutsubtree","true"),mt.parentNode!==bt){bt.appendChild(mt),d.add(v),bt.onpaint=qt=>{let jt=qt.changedElements;for(let Ut of d)jt.includes(Ut.image)&&(Ut.needsUpdate=!0)},bt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,mt);else{let jt=i.RGBA,Ut=i.RGBA,fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,jt,Ut,fe,mt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Pt.length>0){if(wt&&Rt){let bt=Qt(Pt[0]);e.texStorage2D(i.TEXTURE_2D,te,gt,bt.width,bt.height)}for(let bt=0,qt=Pt.length;bt<qt;bt++)lt=Pt[bt],wt?Ht&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,It,z,lt):e.texImage2D(i.TEXTURE_2D,bt,gt,It,z,lt);v.generateMipmaps=!1}else if(wt){if(Rt){let bt=Qt(mt);e.texStorage2D(i.TEXTURE_2D,te,gt,bt.width,bt.height)}Ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,z,mt)}else e.texImage2D(i.TEXTURE_2D,0,gt,It,z,mt);T(v)&&v.mipmapsAutoUpdate===!0&&y(St),Ct.__version=At.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function et(R,v,K){if(v.image.length!==6)return;let St=ft(R,v),_t=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+K);let At=n.get(_t);if(_t.version!==At.__version||St===!0){e.activeTexture(i.TEXTURE0+K);let Ct=se.getPrimaries(se.workingColorSpace),dt=v.colorSpace===jn?null:se.getPrimaries(v.colorSpace),mt=v.colorSpace===jn||Ct===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let It=v.isCompressedTexture||v.image[0].isCompressedTexture,z=v.image[0]&&v.image[0].isDataTexture,gt=[];for(let Ut=0;Ut<6;Ut++)!It&&!z?gt[Ut]=M(v.image[Ut],!0,s.maxCubemapSize):gt[Ut]=z?v.image[Ut].image:v.image[Ut],gt[Ut]=Vt(v,gt[Ut]);let lt=gt[0],Pt=r.convert(v.format,v.colorSpace),wt=r.convert(v.type),Rt=w(v.internalFormat,Pt,wt,v.normalized,v.colorSpace),Ht=v.isVideoTexture!==!0,te=At.__version===void 0||St===!0,bt=_t.dataReady,qt=S(v,lt);ot(i.TEXTURE_CUBE_MAP,v);let jt;if(v.isDepthTexture){if(Rt=_(v.format===Kn,v.type),te)if(Ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,lt.width,lt.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Rt,lt.width,lt.height,0,Pt,wt,null)}else if(It){Ht&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,Rt,lt.width,lt.height);for(let Ut=0;Ut<6;Ut++){jt=gt[Ut].mipmaps;for(let fe=0;fe<jt.length;fe++){let Ie=jt[fe];v.format!==Mn?Pt!==null?Ht?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe,0,0,Ie.width,Ie.height,Pt,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe,Rt,Ie.width,Ie.height,0,Ie.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe,0,0,Ie.width,Ie.height,Pt,wt,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe,Rt,Ie.width,Ie.height,0,Pt,wt,Ie.data)}}}else{if(jt=v.mipmaps,Ht&&te){jt.length>0&&qt++;let Ut=Qt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,Rt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(z){Ht?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,gt[Ut].width,gt[Ut].height,Pt,wt,gt[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Rt,gt[Ut].width,gt[Ut].height,0,Pt,wt,gt[Ut].data);for(let fe=0;fe<jt.length;fe++){let ii=jt[fe].image[Ut].image;Ht?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe+1,0,0,ii.width,ii.height,Pt,wt,ii.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe+1,Rt,ii.width,ii.height,0,Pt,wt,ii.data)}}else{Ht?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,Pt,wt,gt[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Rt,Pt,wt,gt[Ut]);for(let fe=0;fe<jt.length;fe++){let Ie=jt[fe];Ht?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe+1,0,0,Pt,wt,Ie.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe+1,Rt,Pt,wt,Ie.image[Ut])}}}T(v)&&v.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),At.__version=_t.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Z(R,v,K,St,_t,At){let Ct=r.convert(K.format,K.colorSpace),dt=r.convert(K.type),mt=w(K.internalFormat,Ct,dt,K.normalized,K.colorSpace),It=n.get(v),z=n.get(K);if(z.__renderTarget=v,!It.__hasExternalTextures){let gt=Math.max(1,v.width>>At),lt=Math.max(1,v.height>>At);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,At,mt,gt,lt,v.depth,0,Ct,dt,null):e.texImage2D(_t,At,mt,gt,lt,0,Ct,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Mt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,_t,z.__webglTexture,0,ie(v)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,_t,z.__webglTexture,At),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(R,v,K){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let St=v.depthTexture,_t=St&&St.isDepthTexture?St.type:null,At=_(v.stencilBuffer,_t),Ct=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(v),At,v.width,v.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(v),At,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,At,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,R)}else{let St=v.textures;for(let _t=0;_t<St.length;_t++){let At=St[_t],Ct=r.convert(At.format,At.colorSpace),dt=r.convert(At.type),mt=w(At.internalFormat,Ct,dt,At.normalized,At.colorSpace);Mt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(v),mt,v.width,v.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(v),mt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,mt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(R,v,K){let St=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _t=n.get(v.depthTexture);_t.__renderTarget=v;let At=St?v.depthTexture.image[0]:v.depthTexture.image;(!_t.__webglTexture||At.width!==v.width||At.height!==v.height)&&(At.width=v.width,At.height=v.height,v.depthTexture.needsUpdate=!0),St?O(v.depthTexture,0):vt(v.depthTexture,0);let Ct=_t.__webglTexture,dt=ie(v),mt=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,It=v.depthTexture.format===Kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Xn)Mt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,mt,Ct,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,It,mt,Ct,0);else if(v.depthTexture.format===Kn)Mt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,mt,Ct,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,It,mt,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function V(R){let v=n.get(R),K=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let St=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),St){let _t=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,St.removeEventListener("dispose",_t)};St.addEventListener("dispose",_t),v.__depthDisposeCallback=_t}v.__boundDepthTexture=St}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(K)for(let St=0;St<6;St++)ut(v.__webglFramebuffer[St],R,St);else R.texture.mipmaps.length>0?ut(v.__webglFramebuffer[0],R,0):ut(v.__webglFramebuffer,R,0);else if(K){v.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[St]),v.__webglDepthbuffer[St]===void 0)v.__webglDepthbuffer[St]=i.createRenderbuffer(),ht(v.__webglDepthbuffer[St],R,!1);else{let _t=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=v.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,At)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ht(v.__webglDepthbuffer,R,!1);else{let _t=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function W(R,v,K){let St=n.get(R);v!==void 0&&Z(St.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&V(R)}function xt(R){let v=R.texture,K=n.get(R),St=n.get(v);R.addEventListener("dispose",N),B(R);let _t=R.textures,At=R.isWebGLCubeRenderTarget===!0,Ct=_t.length>1;if(Ct||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=v.version,a.memory.textures++),At){K.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(v.mipmaps.length>0){K.__webglFramebuffer[dt]=[];for(let mt=0;mt<v.mipmaps.length;mt++)K.__webglFramebuffer[dt][mt]=i.createFramebuffer()}else K.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(v.mipmaps.length>0){K.__webglFramebuffer=[];for(let dt=0;dt<v.mipmaps.length;dt++)K.__webglFramebuffer[dt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let dt=0,mt=_t.length;dt<mt;dt++){let It=n.get(_t[dt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Mt(R)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let dt=0;dt<_t.length;dt++){let mt=_t[dt];K.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[dt]);let It=r.convert(mt.format,mt.colorSpace),z=r.convert(mt.type),gt=w(mt.internalFormat,It,z,mt.normalized,mt.colorSpace,R.isXRRenderTarget===!0),lt=ie(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,gt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,K.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(K.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(At){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),ot(i.TEXTURE_CUBE_MAP,v);for(let dt=0;dt<6;dt++)if(v.mipmaps.length>0)for(let mt=0;mt<v.mipmaps.length;mt++)Z(K.__webglFramebuffer[dt][mt],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt);else Z(K.__webglFramebuffer[dt],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);T(v)?y(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let dt=0,mt=_t.length;dt<mt;dt++){let It=_t[dt],z=n.get(It),gt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(gt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,z.__webglTexture),ot(gt,It),Z(K.__webglFramebuffer,R,It,i.COLOR_ATTACHMENT0+dt,gt,0),T(It)&&y(gt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(dt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,St.__webglTexture),ot(dt,v),v.mipmaps.length>0)for(let mt=0;mt<v.mipmaps.length;mt++)Z(K.__webglFramebuffer[mt],R,v,i.COLOR_ATTACHMENT0,dt,mt);else Z(K.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,dt,0);T(v)?y(dt):v.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&V(R)}function k(R){let v=R.textures;for(let K=0,St=v.length;K<St;K++){let _t=v[K];if(T(_t)&&_t.mipmapsAutoUpdate===!0){let At=E(R),Ct=n.get(_t).__webglTexture;e.bindTexture(At,Ct),y(At),e.unbindTexture()}}}let Kt=[];function Zt(R){if(R.samples>0){if(Mt(R)===!1){let v=R.textures,K=R.width,St=R.height,_t=i.COLOR_BUFFER_BIT,At=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(R),dt=v.length>1;if(dt)for(let It=0;It<v.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let It=0;It<v.length;It++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[It]);let z=n.get(v[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,K,St,0,0,K,St,_t,i.NEAREST),l===!0&&(Kt.length=0,Kt.push(i.COLOR_ATTACHMENT0+It),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Kt.push(At),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let It=0;It<v.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[It]);let z=n.get(v[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,z,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ie(R){return Math.min(s.maxSamples,R.samples)}function Mt(R){let v=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function he(R){let v=a.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function Vt(R,v){let K=R.colorSpace,St=R.format,_t=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==ir&&K!==jn&&(se.getTransfer(K)===ce?(St!==Mn||_t!==je)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",K)),v}function Qt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=rt,this.getTextureUnits=pt,this.setTextureUnits=yt,this.setTexture2D=vt,this.setTexture2DArray=Tt,this.setTexture3D=Y,this.setTextureCube=O,this.rebindTextures=W,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Mt,this.dispose=J}function $_(i,t){function e(n,s=jn){let r,a=se.getTransfer(s);if(n===je)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tc)return i.BYTE;if(n===Ec)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===vn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Ae)return i.HALF_FLOAT;if(n===Rc)return i.ALPHA;if(n===Cc)return i.RGB;if(n===Mn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Kn)return i.DEPTH_STENCIL;if(n===No)return i.RED;if(n===Uo)return i.RED_INTEGER;if(n===yi)return i.RG;if(n===Do)return i.RG_INTEGER;if(n===Fo)return i.RGBA_INTEGER;if(n===qr||n===Qr||n===Yr||n===$r)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oo||n===Bo||n===zo||n===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ko||n===Vo||n===Ho||n===Wo||n===Xo||n===Jr||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ko||n===Vo)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ho)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jr)return r.COMPRESSED_RG11_EAC;if(n===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qo||n===Yo||n===$o||n===Jo||n===Zo||n===Ko||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ko)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===Zr||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var J_=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:J_,fragmentShader:Z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rh=class extends Tn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding!="undefined",m=new sh,p={},M=e.getContextAttributes(),T=null,y=null,E=[],w=[],_=new ct,S=null,B=null,L=new De;L.viewport=new _e;let D=new De;D.viewport=new _e;let N=[L,D],Q=new To,P=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let vt=E[j];return vt===void 0&&(vt=new gs,E[j]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(j){let vt=E[j];return vt===void 0&&(vt=new gs,E[j]=vt),vt.getGripSpace()},this.getHand=function(j){let vt=E[j];return vt===void 0&&(vt=new gs,E[j]=vt),vt.getHandSpace()};function st(j){let vt=w.indexOf(j.inputSource);if(vt===-1)return;let Tt=E[vt];Tt!==void 0&&(Tt.update(j.inputSource,j.frame,c||a),Tt.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",$);for(let j=0;j<E.length;j++){let vt=w[j];vt!==null&&(w[j]=null,E[j].disconnect(vt))}P=null,J=null,m.reset();for(let j in p)delete p[j];if(t.setRenderTarget(T),f=null,u=null,d=null,s=null,y=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),B!==null){let j=B.camera;j.fov=B.fov,j.zoom=B.zoom,j.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",q),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Y=null,O=null;M.depth&&(O=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=M.stencil?Kn:Xn,Y=M.stencil?ki:vn);let I={colorFormat:e.RGBA8,depthFormat:O,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(I),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Se(u.textureWidth,u.textureHeight,{format:Mn,type:je,depthTexture:new qn(u.textureWidth,u.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Tt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Se(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:je,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(j){for(let vt=0;vt<j.removed.length;vt++){let Tt=j.removed[vt],Y=w.indexOf(Tt);Y>=0&&(w[Y]=null,E[Y].disconnect(Tt))}for(let vt=0;vt<j.added.length;vt++){let Tt=j.added[vt],Y=w.indexOf(Tt);if(Y===-1){for(let I=0;I<E.length;I++)if(I>=w.length){w.push(Tt),Y=I;break}else if(w[I]===null){w[I]=Tt,Y=I;break}if(Y===-1)break}let O=E[Y];O&&O.connect(Tt)}}function it(j,vt){vt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(vt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let vt=j.near,Tt=j.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),Q.near=D.near=L.near=vt,Q.far=D.far=L.far=Tt,(P!==Q.near||J!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),P=Q.near,J=Q.far),Q.layers.mask=j.layers.mask|6,L.layers.mask=Q.layers.mask&-5,D.layers.mask=Q.layers.mask&-3;let Y=j.parent,O=Q.cameras;it(Q,Y);for(let I=0;I<O.length;I++)it(O[I],Y);Q.projectionMatrix.copy(L.projectionMatrix),Q.projectionMatrixInverse.copy(L.projectionMatrixInverse),B===null&&j.isPerspectiveCamera&&(B={camera:j,fov:j.fov,zoom:j.zoom}),rt(j,Q,Y)};function rt(j,vt,Tt){Tt===null?j.matrix.copy(vt.matrixWorld):(j.matrix.copy(Tt.matrixWorld),j.matrix.invert(),j.matrix.multiply(vt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(vt.projectionMatrix),j.projectionMatrixInverse.copy(vt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ci*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Q)},this.getCameraTexture=function(j){return p[j]};let pt=null;function yt(j,vt){if(h=vt.getViewerPose(c||a),g=vt,h!==null){let Tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Y=!1;Tt.length!==Q.cameras.length&&(Q.cameras.length=0,Y=!0);for(let G=0;G<Tt.length;G++){let ot=Tt[G],ft=null;if(f!==null)ft=f.getViewport(ot);else{let X=d.getViewSubImage(u,ot);ft=X.viewport,G===0&&(t.setRenderTargetTextures(y,X.colorTexture,X.depthStencilTexture),t.setRenderTarget(y))}let A=N[G];A===void 0&&(A=new De,A.layers.enable(G),A.viewport=new _e,N[G]=A),A.matrix.fromArray(ot.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.projectionMatrix.fromArray(ot.projectionMatrix),A.projectionMatrixInverse.copy(A.projectionMatrix).invert(),A.viewport.set(ft.x,ft.y,ft.width,ft.height),G===0&&(Q.matrix.copy(A.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Y===!0&&Q.cameras.push(A)}let O=s.enabledFeatures;if(O&&O.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let G=d.getDepthInformation(Tt[0]);G&&G.isValid&&G.texture&&m.init(G,s.renderState)}if(O&&O.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let G=0;G<Tt.length;G++){let ot=Tt[G].camera;if(ot){let ft=p[ot];ft||(ft=new yr,p[ot]=ft);let A=d.getCameraImage(ot);ft.sourceTexture=A}}}}for(let Tt=0;Tt<E.length;Tt++){let Y=w[Tt],O=E[Tt];Y!==null&&O!==void 0&&O.update(Y,vt,c||a)}pt&&pt(j,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}let Et=new bd;Et.setAnimationLoop(yt),this.setAnimationLoop=function(j){pt=j},this.dispose=function(){}}},K_=new de,Nd=new Wt;Nd.set(-1,0,0,0,1,0,0,0,1);function j_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,kc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,T,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),T=M.envMap,y=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(K_.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Nd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tx(i,t,e,n){let s={},r={};function a(M,T){let y=T.program;n.uniformBlockBinding(M,y,s[M.id])}function o(M,T){let y=s[M.id];y===void 0&&(g(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",m));let E=T.program;n.updateUBOMapping(M,E);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let T=i.createBuffer(),y=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],y=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,_=y.length;w<_;w++){let S=y[w];if(Array.isArray(S))for(let B=0,L=S.length;B<L;B++)h(S[B],w,B,E);else h(S,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,T,y,E){if(u(M,T,y,E)===!0){let w=M.__offset,_=M.value;if(Array.isArray(_)){let S=0;for(let B=0;B<_.length;B++){let L=_[B],D=x(L,!0);d(L,M.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function d(M,T,y){typeof M=="number"||typeof M=="boolean"?T[y]=M:M.isMatrix3?(T[y]=M.elements[0],T[y+1]=M.elements[1],T[y+2]=M.elements[2],T[y+3]=0,T[y+4]=M.elements[3],T[y+5]=M.elements[4],T[y+6]=M.elements[5],T[y+7]=0,T[y+8]=M.elements[6],T[y+9]=M.elements[7],T[y+10]=M.elements[8],T[y+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-y),y):M.toArray(T,y)}function u(M,T,y,E){let w=M.value,_=T+"_"+y;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);let S=E[_],B=!1;for(let L=0;L<w.length;L++)f(w[L],S,L)===!0&&(B=!0);return B}return f(w,E,_)}function f(M,T,y){if(T[y]===void 0)return typeof M=="number"||typeof M=="boolean"?T[y]=M:ArrayBuffer.isView(M)?T[y]=M.slice():T[y]=M.clone(),!0;{let E=T[y];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return T[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function g(M){let T=M.uniforms,y=0,E=16;for(let _=0,S=T.length;_<S;_++){let B=Array.isArray(T[_])?T[_]:[T[_]];for(let L=0,D=B.length;L<D;L++){let N=B[L],Q=Array.isArray(N.value)?N.value:[N.value],P=Array.isArray(T[_])||Array.isArray(N.value),J=y;for(let q=0,$=Q.length;q<$;q++){let it=Q[q],rt=x(it,P),pt=y%E,yt=pt%rt.boundary,Et=pt+yt;y+=yt,Et!==0&&E-Et<rt.storage&&(y+=E-Et),q===0&&(J=y),y+=rt.storage}let st=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new st((y-J)/Float32Array.BYTES_PER_ELEMENT),N.__offset=J}}let w=y%E;return w>0&&(y+=E-w),M.__size=y,M.__cache={},this}function x(M,T){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){let T=M.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ln=null;function nx(){return Ln===null&&(Ln=new dr(ex,16,16,yi,Ae),Ln.name="DFG_LUT",Ln.minFilter=Ke,Ln.magFilter=Ke,Ln.wrapS=cn,Ln.wrapT=cn,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}var gl=class{constructor(t={}){let{canvas:e=Wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=je}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,m=new Set([Fo,Do,Uo]),p=new Set([je,vn,Is,ki,Po,Lo]),M=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,w=null,_=[],S=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,D=!1,N=null,Q=null,P=null,J=null;this._outputColorSpace=Ee;let st=0,q=0,$=null,it=-1,rt=null,pt=new _e,yt=new _e,Et=null,j=new Gt(0),vt=0,Tt=e.width,Y=e.height,O=1,I=null,C=null,G=new _e(0,0,Tt,Y),ot=new _e(0,0,Tt,Y),ft=!1,A=new ui,X=new eo,F=!1,et=!1,Z=new de,ht=new U,ut=new _e,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function xt(){return $===null?O:1}let k=n;function Kt(b,H){return e.getContext(b,H)}let Zt,ie,Mt,he,Vt,Qt,R,v,K,St,_t,At,Ct,dt,mt,It,z,gt,lt,Pt,wt,Rt,Ht;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),k===null){let H="webgl2";if(k=Kt(H,b),k===null)throw Kt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(b){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),Yt("WebGLRenderer: "+b.message),b}function te(){Zt=new fg(k),Zt.init(),wt=new $_(k,Zt),ie=new ng(k,Zt,t,wt),Mt=new Q_(k,Zt),ie.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),Q=k.createFramebuffer(),P=k.createFramebuffer(),J=k.createFramebuffer(),he=new gg(k),Vt=new N_,Qt=new Y_(k,Zt,Mt,Vt,ie,wt,he),R=new dg(L),v=new xp(k),Rt=new tg(k,v),K=new pg(k,v,he,Rt),St=new xg(k,K,v,Rt,he),gt=new _g(k,ie,Qt),mt=new ig(Vt),_t=new L_(L,R,Zt,ie,Rt,mt),At=new j_(L,Vt),Ct=new D_,dt=new k_(Zt),z=new j0(L,R,Mt,St,g,l),It=new q_(L,St,ie),Ht=new tx(k,he,ie,Mt),lt=new eg(k,Zt,he),Pt=new mg(k,Zt,he),he.programs=_t.programs,L.capabilities=ie,L.extensions=Zt,L.properties=Vt,L.renderLists=Ct,L.shadowMap=It,L.state=Mt,L.info=he}x!==je&&(B=new vg(x,e.width,e.height,o,s,r));let bt=new rh(L,k);this.xr=bt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let b=Zt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Zt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(b){b!==void 0&&(O=b,this.setSize(Tt,Y,!1))},this.getSize=function(b){return b.set(Tt,Y)},this.setSize=function(b,H,at=!0){if(bt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=b,Y=H,e.width=Math.floor(b*O),e.height=Math.floor(H*O),at===!0&&(e.style.width=b+"px",e.style.height=H+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,b,H)},this.getDrawingBufferSize=function(b){return b.set(Tt*O,Y*O).floor()},this.setDrawingBufferSize=function(b,H,at){Tt=b,Y=H,O=at,e.width=Math.floor(b*at),e.height=Math.floor(H*at),this.setViewport(0,0,b,H)},this.setEffects=function(b){if(x===je){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let H=0;H<b.length;H++)if(b[H].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(pt)},this.getViewport=function(b){return b.copy(G)},this.setViewport=function(b,H,at,tt){b.isVector4?G.set(b.x,b.y,b.z,b.w):G.set(b,H,at,tt),Mt.viewport(pt.copy(G).multiplyScalar(xt()).round())},this.getScissor=function(b){return b.copy(ot)},this.setScissor=function(b,H,at,tt){b.isVector4?ot.set(b.x,b.y,b.z,b.w):ot.set(b,H,at,tt),Mt.scissor(yt.copy(ot).multiplyScalar(xt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(b){Mt.setScissorTest(ft=b)},this.setOpaqueSort=function(b){I=b},this.setTransparentSort=function(b){C=b},this.getClearColor=function(b){return b.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(b=!0,H=!0,at=!0){let tt=0;if(b){let nt=!1;if($!==null){let Nt=$.texture.format;nt=m.has(Nt)}if(nt){let Nt=$.texture.type,Ot=p.has(Nt),Lt=z.getClearColor(),Ft=z.getClearAlpha(),kt=Lt.r,Jt=Lt.g,ae=Lt.b;Ot?(M[0]=kt,M[1]=Jt,M[2]=ae,M[3]=Ft,k.clearBufferuiv(k.COLOR,0,M)):(T[0]=kt,T[1]=Jt,T[2]=ae,T[3]=Ft,k.clearBufferiv(k.COLOR,0,T))}else tt|=k.COLOR_BUFFER_BIT}H&&(tt|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(tt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&k.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),z.dispose(),Ct.dispose(),dt.dispose(),Qt.dispose(),Vt.dispose(),R.dispose(),St.dispose(),K.dispose(),Rt.dispose(),Ht.dispose(),_t.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",fh),bt.removeEventListener("sessionend",ph),Mi.stop()};function qt(b){b.preventDefault(),rr("WebGLRenderer: Context Lost."),D=!0}function jt(){rr("WebGLRenderer: Context Restored."),D=!1;let b=he.autoReset,H=It.enabled,at=It.autoUpdate,tt=It.needsUpdate,nt=It.type;te(),he.autoReset=b,It.enabled=H,It.autoUpdate=at,It.needsUpdate=tt,It.type=nt}function Ut(b){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function fe(b){let H=b.target;H.removeEventListener("dispose",fe),Ie(H)}function Ie(b){ii(b),Vt.remove(b)}function ii(b){let H=Vt.get(b).programs;H!==void 0&&(H.forEach(function(at){_t.releaseProgram(at)}),b.isShaderMaterial&&_t.releaseShaderCache(b))}this.renderBufferDirect=function(b,H,at,tt,nt,Nt){H===null&&(H=V);let Ot=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Lt=Wd(b,H,at,tt,nt);Mt.setMaterial(tt,Ot);let Ft=at.index,kt=1;if(tt.wireframe===!0){if(Ft=K.getWireframeAttribute(at),Ft===void 0)return;kt=2}let Jt=at.drawRange,ae=at.attributes.position,Bt=Jt.start*kt,oe=(Jt.start+Jt.count)*kt;Nt!==null&&(Bt=Math.max(Bt,Nt.start*kt),oe=Math.min(oe,(Nt.start+Nt.count)*kt)),Ft!==null?(Bt=Math.max(Bt,0),oe=Math.min(oe,Ft.count)):ae!=null&&(Bt=Math.max(Bt,0),oe=Math.min(oe,ae.count));let be=oe-Bt;if(be<0||be===1/0)return;Rt.setup(nt,tt,Lt,at,Ft);let me,pe=lt;if(Ft!==null&&(me=v.get(Ft),pe=Pt,pe.setIndex(me)),nt.isMesh)tt.wireframe===!0?(Mt.setLineWidth(tt.wireframeLinewidth*xt()),pe.setMode(k.LINES)):pe.setMode(k.TRIANGLES);else if(nt.isLine){let Ve=tt.linewidth;Ve===void 0&&(Ve=1),Mt.setLineWidth(Ve*xt()),nt.isLineSegments?pe.setMode(k.LINES):nt.isLineLoop?pe.setMode(k.LINE_LOOP):pe.setMode(k.LINE_STRIP)}else nt.isPoints?pe.setMode(k.POINTS):nt.isSprite&&pe.setMode(k.TRIANGLES);if(nt.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))pe.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Ve=nt._multiDrawStarts,zt=nt._multiDrawCounts,Je=nt._multiDrawCount,ue=Ft?v.get(Ft).bytesPerElement:1,Si=Vt.get(tt).currentProgram.getUniforms();for(let He=0;He<Je;He++)Si.setValue(k,"_gl_DrawID",He),pe.render(Ve[He]/ue,zt[He])}else if(nt.isInstancedMesh)pe.renderInstances(Bt,be,nt.count);else if(at.isInstancedBufferGeometry){let Ve=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,zt=Math.min(at.instanceCount,Ve);pe.renderInstances(Bt,be,zt)}else pe.render(Bt,be)};function dh(b,H,at,tt){N!==null&&b.isNodeMaterial&&N.setObject(tt,b),F===!0&&mt.setState(b,at,!1),b.transparent===!0&&b.side===ke&&b.forceSinglePass===!1?(b.side=Ge,b.needsUpdate=!0,Gs(b,H,tt),b.side=xi,b.needsUpdate=!0,Gs(b,H,tt),b.side=ke):Gs(b,H,tt)}this.compile=function(b,H,at=null){at===null&&(at=b),N!==null&&N.renderStart(b,H,at),w=dt.get(at),w.init(H),S.push(w),at.traverseVisible(function(nt){nt.isLight&&nt.layers.test(H.layers)&&(w.pushLight(nt),nt.castShadow&&w.pushShadow(nt))}),b!==at&&b.traverseVisible(function(nt){nt.isLight&&nt.layers.test(H.layers)&&(w.pushLight(nt),nt.castShadow&&w.pushShadow(nt))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),et=this.localClippingEnabled,F=mt.init(this.clippingPlanes,et),F===!0&&mt.setGlobalState(this.clippingPlanes,H),N!==null&&It.render(w.state.shadowsArray,at,H);let tt=new Set;return b.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Nt=nt.material;if(Nt)if(Array.isArray(Nt))for(let Ot=0;Ot<Nt.length;Ot++){let Lt=Nt[Ot];dh(Lt,at,H,nt),tt.add(Lt)}else dh(Nt,at,H,nt),tt.add(Nt)}),w=S.pop(),N!==null&&N.renderEnd(),tt},this.compileAsync=function(b,H,at=null){let tt=this.compile(b,H,at);return new Promise(nt=>{function Nt(){if(tt.forEach(function(Ot){let Ft=Vt.get(Ot).currentProgram;(Ft===void 0||Ft.isReady())&&tt.delete(Ot)}),tt.size===0){nt(b);return}setTimeout(Nt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Il=null;function Vd(b){Il&&Il(b)}function fh(){Mi.stop()}function ph(){Mi.start()}let Mi=new bd;Mi.setAnimationLoop(Vd),typeof self!="undefined"&&Mi.setContext(self),this.setAnimationLoop=function(b){Il=b,bt.setAnimationLoop(b),b===null?Mi.stop():Mi.start()},bt.addEventListener("sessionstart",fh),bt.addEventListener("sessionend",ph),this.render=function(b,H){if(H!==void 0&&H.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(b,H);let at=bt.enabled===!0&&bt.isPresenting===!0,tt=B!==null&&($===null||at)&&B.begin(L,$);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(H),H=bt.getCamera()),b.isScene===!0&&b.onBeforeRender(L,b,H,$),w=dt.get(b,S.length),w.init(H),w.state.textureUnits=Qt.getTextureUnits(),S.push(w),Z.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?X.setFromArrayCamera(H):A.setFromProjectionMatrix(Z,hn,H.reversedDepth),et=this.localClippingEnabled,F=mt.init(this.clippingPlanes,et),E=Ct.get(b,_.length),E.init(),_.push(E),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Ot=L.xr.getDepthSensingMesh();Ot!==null&&Pl(Ot,H,-1/0,L.sortObjects)}Pl(b,H,0,L.sortObjects),E.finish(),N!==null&&N.updateLights(w.state.lightsArray),L.sortObjects===!0&&E.sort(I,C),W=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,W&&z.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),F===!0&&mt.beginShadows();let nt=w.state.shadowsArray;if(It.render(nt,b,H),F===!0&&mt.endShadows(),(tt&&B.hasRenderPass())===!1){let Ot=E.opaque,Lt=E.transmissive;if(w.setupLights(),H.isArrayCamera){let Ft=H.cameras;if(Lt.length>0)for(let kt=0,Jt=Ft.length;kt<Jt;kt++){let ae=Ft[kt];gh(Ot,Lt,b,ae)}W&&z.render(b);for(let kt=0,Jt=Ft.length;kt<Jt;kt++){let ae=Ft[kt];mh(E,b,ae,ae.viewport)}}else Lt.length>0&&gh(Ot,Lt,b,H),W&&z.render(b),mh(E,b,H)}$!==null&&q===0&&(Qt.updateMultisampleRenderTarget($),Qt.updateRenderTargetMipmap($)),tt&&B.end(L),b.isScene===!0&&b.onAfterRender(L,b,H),Rt.resetDefaultState(),it=-1,rt=null,S.pop(),S.length>0?(w=S[S.length-1],Qt.setTextureUnits(w.state.textureUnits),F===!0&&mt.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,N!==null&&N.renderEnd()};function Pl(b,H,at,tt){if(b.visible===!1)return;if(b.layers.test(H.layers)){if(b.isGroup)at=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(H);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let Ot=H.isArrayCamera?X:A;if(!b.frustumCulled||b.intersectsFrustum(Ot)){tt&&ut.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Z);let Lt=St.update(b),Ft=b.material;Ft.visible&&E.push(b,Lt,Ft,at,ut.z,null,H)}}else if(b.isMesh||b.isLine||b.isPoints){let Ot=H.isArrayCamera?X:A;if(!b.frustumCulled||b.intersectsFrustum(Ot)){let Lt=St.update(b),Ft=b.material;if(tt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ut.copy(b.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),ut.copy(Lt.boundingSphere.center)),ut.applyMatrix4(b.matrixWorld).applyMatrix4(Z)),Array.isArray(Ft)){let kt=Lt.groups;for(let Jt=0,ae=kt.length;Jt<ae;Jt++){let Bt=kt[Jt],oe=Ft[Bt.materialIndex];oe&&oe.visible&&E.push(b,Lt,oe,at,ut.z,Bt,H)}}else Ft.visible&&E.push(b,Lt,Ft,at,ut.z,null,H)}}}let Nt=b.children;for(let Ot=0,Lt=Nt.length;Ot<Lt;Ot++)Pl(Nt[Ot],H,at,tt)}function mh(b,H,at,tt){let{opaque:nt,transmissive:Nt,transparent:Ot}=b;w.setupLightsView(at),F===!0&&mt.setGlobalState(L.clippingPlanes,at),tt&&Mt.viewport(pt.copy(tt)),nt.length>0&&ca(nt,H,at),Nt.length>0&&ca(Nt,H,at),Ot.length>0&&ca(Ot,H,at),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function gh(b,H,at,tt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[tt.id]===void 0){let Bt=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[tt.id]=new Se(1,1,{generateMipmaps:!0,type:Bt?Ae:je,minFilter:Zn,samples:Math.max(4,ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let Nt=w.state.transmissionRenderTarget[tt.id],Ot=tt.viewport||pt;Nt.setSize(Ot.z*L.transmissionResolutionScale,Ot.w*L.transmissionResolutionScale);let Lt=L.getRenderTarget(),Ft=L.getActiveCubeFace(),kt=L.getActiveMipmapLevel();L.setRenderTarget(Nt),L.getClearColor(j),vt=L.getClearAlpha(),vt<1&&L.setClearColor(16777215,.5),L.clear(),W&&z.render(at);let Jt=L.toneMapping;L.toneMapping=un;let ae=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),w.setupLightsView(tt),F===!0&&mt.setGlobalState(L.clippingPlanes,tt),ca(b,at,tt),Qt.updateMultisampleRenderTarget(Nt),Qt.updateRenderTargetMipmap(Nt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let oe=0,be=H.length;oe<be;oe++){let me=H[oe],{object:pe,geometry:Ve,material:zt,group:Je}=me;if(zt.side===ke&&pe.layers.test(tt.layers)){let ue=zt.side;zt.side=Ge,zt.needsUpdate=!0,_h(pe,at,tt,Ve,zt,Je),zt.side=ue,zt.needsUpdate=!0,Bt=!0}}Bt===!0&&(Qt.updateMultisampleRenderTarget(Nt),Qt.updateRenderTargetMipmap(Nt))}L.setRenderTarget(Lt,Ft,kt),L.setClearColor(j,vt),ae!==void 0&&(tt.viewport=ae),L.toneMapping=Jt}function ca(b,H,at){let tt=H.isScene===!0?H.overrideMaterial:null;for(let nt=0,Nt=b.length;nt<Nt;nt++){let Ot=b[nt],{object:Lt,geometry:Ft,group:kt}=Ot,Jt=Ot.material;Jt.allowOverride===!0&&tt!==null&&(Jt=tt),Lt.layers.test(at.layers)&&_h(Lt,H,at,Ft,Jt,kt)}}function _h(b,H,at,tt,nt,Nt){N!==null&&nt.isNodeMaterial&&N.setObject(b,nt),b.onBeforeRender(L,H,at,tt,nt,Nt),b.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),nt.onBeforeRender(L,H,at,tt,b,Nt),nt.transparent===!0&&nt.side===ke&&nt.forceSinglePass===!1?(nt.side=Ge,nt.needsUpdate=!0,L.renderBufferDirect(at,H,tt,nt,b,Nt),nt.side=xi,nt.needsUpdate=!0,L.renderBufferDirect(at,H,tt,nt,b,Nt),nt.side=ke):L.renderBufferDirect(at,H,tt,nt,b,Nt),b.onAfterRender(L,H,at,tt,nt,Nt)}function xh(b){let H=0;for(let at of b)at.texture!==null&&H++;return H}function Gs(b,H,at){H.isScene!==!0&&(H=V);let tt=Vt.get(b),nt=w.state.lights,Nt=w.state.shadowsArray,Ot=nt.state.version,Lt=_t.getParameters(b,nt.state,Nt,H,at,w.state.lightProbeGridArray),Ft=_t.getProgramCacheKey(Lt),kt=tt.programs;tt.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?H.environment:null,tt.fog=H.fog;let Jt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;tt.envMap=R.get(b.envMap||tt.environment,Jt),tt.envMapRotation=tt.environment!==null&&b.envMap===null?H.environmentRotation:b.envMapRotation,kt===void 0&&(b.addEventListener("dispose",fe),kt=new Map,tt.programs=kt,tt.programVariants=new Map);let ae=kt.get(Ft);if(ae!==void 0){if(tt.currentProgram===ae&&tt.lightsStateVersion===Ot)return vh(b,Lt),ae}else Lt.uniforms=_t.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,at,Lt),b.onBeforeCompile(Lt,L),ae=_t.acquireProgram(Lt,Ft),kt.set(Ft,ae),tt.uniforms=Lt.uniforms;let Bt=tt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Bt.clippingPlanes=mt.uniform),vh(b,Lt),tt.needsLights=qd(b),tt.lightsStateVersion=Ot,tt.needsLights&&(Bt.ambientLightColor.value=nt.state.ambient,Bt.lightProbe.value=nt.state.probe,Bt.sunLights.value=nt.state.sun,Bt.sunLightShadows.value=nt.state.sunShadow,Bt.directionalLights.value=nt.state.directional,Bt.directionalLightShadows.value=nt.state.directionalShadow,Bt.spotLights.value=nt.state.spot,Bt.spotLightShadows.value=nt.state.spotShadow,Bt.rectAreaLights.value=nt.state.rectArea,Bt.ltc_1.value=nt.state.rectAreaLTC1,Bt.ltc_2.value=nt.state.rectAreaLTC2,Bt.pointLights.value=nt.state.point,Bt.pointLightShadows.value=nt.state.pointShadow,Bt.hemisphereLights.value=nt.state.hemi,Bt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Bt.sunShadowCascade.value=nt.state.sunShadowCascade,Bt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Bt.spotLightMatrix.value=nt.state.spotLightMatrix,Bt.spotLightMap.value=nt.state.spotLightMap,Bt.pointShadowMatrix.value=nt.state.pointShadowMatrix),tt.numLightProbeGrids=xh(w.state.lightProbeGridArray),tt.currentProgram=ae,tt.uniformsList=null,ae}function Hd(b,H,at,tt,nt){let Nt=Vt.get(b),Ot=Nt.currentProgram.id+","+tt+","+nt,Lt=Nt.programVariants.get(Ot);return Lt===void 0?(Lt=Gs(b,H,at),Nt.programVariants.set(Ot,Lt)):(Nt.currentProgram=Lt,Nt.uniformsList=null,Nt.outputColorSpace=tt,Nt.toneMapping=nt),Lt}function yh(b){if(b.uniformsList===null){let H=b.currentProgram.getUniforms();b.uniformsList=Ps.seqWithValue(H.seq,b.uniforms)}return b.uniformsList}function vh(b,H){let at=Vt.get(b);at.outputColorSpace=H.outputColorSpace,at.batching=H.batching,at.batchingColor=H.batchingColor,at.instancing=H.instancing,at.instancingColor=H.instancingColor,at.instancingMorph=H.instancingMorph,at.skinning=H.skinning,at.morphTargets=H.morphTargets,at.morphNormals=H.morphNormals,at.morphColors=H.morphColors,at.morphTargetsCount=H.morphTargetsCount,at.numClippingPlanes=H.numClippingPlanes,at.numIntersection=H.numClipIntersection,at.vertexAlphas=H.vertexAlphas,at.vertexTangents=H.vertexTangents,at.toneMapping=H.toneMapping}function Wd(b,H,at,tt,nt){H.isScene!==!0&&(H=V),Qt.resetTextureUnits();let Nt=H.fog,Ot=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?H.environment:null,Lt=$===null?L.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:se.workingColorSpace,Ft=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,kt=R.get(tt.envMap||Ot,Ft),Jt=tt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ae=!!at.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Bt=!!at.morphAttributes.position,oe=!!at.morphAttributes.normal,be=!!at.morphAttributes.color,me=un;tt.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(me=L.toneMapping);let pe=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Ve=pe!==void 0?pe.length:0,zt=Vt.get(tt),Je=w.state.lights;if(F===!0&&(et===!0||b!==rt)){let ye=b===rt&&tt.id===it;mt.setState(tt,b,ye)}let ue=!1,Si=!1;tt.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Je.state.version||nt.isBatchedMesh&&zt.batching===!1||!nt.isBatchedMesh&&zt.batching===!0||nt.isBatchedMesh&&zt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&zt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&zt.instancing===!1||!nt.isInstancedMesh&&zt.instancing===!0||nt.isSkinnedMesh&&zt.skinning===!1||!nt.isSkinnedMesh&&zt.skinning===!0||nt.isInstancedMesh&&zt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&zt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&zt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&zt.instancingMorph===!1&&nt.morphTexture!==null||zt.envMap!==kt||tt.fog===!0&&zt.fog!==Nt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==mt.numPlanes||zt.numIntersection!==mt.numIntersection)||zt.vertexAlphas!==Jt||zt.vertexTangents!==ae||zt.morphTargets!==Bt||zt.morphNormals!==oe||zt.morphColors!==be||zt.morphTargetsCount!==Ve||zt.numLightProbeGrids!==xh(w.state.lightProbeGridArray)?ue=!0:(zt.outputColorSpace!==Lt||zt.toneMapping!==me)&&(Si=!0):(ue=!0,zt.__version=tt.version);let He=zt.currentProgram;(ue===!0||Si===!0)&&(He=Si===!0?Hd(tt,H,nt,Lt,me):Gs(tt,H,nt),N&&tt.isNodeMaterial&&N.onUpdateProgram(tt,He,zt));let ha=!1,si=!1,bi=!1,le=He.getUniforms(),Ue=zt.uniforms;if(Mt.useProgram(He.program)&&(ha=!0,si=!0,bi=!0),tt.id!==it&&(it=tt.id,si=!0),ha||rt!==b){Mt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),le.setValue(k,"projectionMatrix",b.projectionMatrix),le.setValue(k,"viewMatrix",b.matrixWorldInverse);let Pe=le.map.cameraPosition;Pe!==void 0&&Pe.setValue(k,ht.setFromMatrixPosition(b.matrixWorld)),ie.logarithmicDepthBuffer&&le.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&le.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),rt!==b&&(rt=b,si=!0,bi=!0)}if(zt.needsLights&&(Je.state.sunShadowMap.length>0&&le.setValue(k,"sunShadowMap",Je.state.sunShadowMap,Qt),Je.state.directionalShadowMap.length>0&&le.setValue(k,"directionalShadowMap",Je.state.directionalShadowMap,Qt),Je.state.spotShadowMap.length>0&&le.setValue(k,"spotShadowMap",Je.state.spotShadowMap,Qt),Je.state.pointShadowMap.length>0&&le.setValue(k,"pointShadowMap",Je.state.pointShadowMap,Qt)),nt.isSkinnedMesh){le.setOptional(k,nt,"bindMatrix"),le.setOptional(k,nt,"bindMatrixInverse");let ye=nt.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),le.setValue(k,"boneTexture",ye.boneTexture,Qt))}nt.isBatchedMesh&&(le.setOptional(k,nt,"batchingTexture"),le.setValue(k,"batchingTexture",nt._matricesTexture,Qt),le.setOptional(k,nt,"batchingIdTexture"),le.setValue(k,"batchingIdTexture",nt._indirectTexture,Qt),le.setOptional(k,nt,"batchingColorTexture"),nt._colorsTexture!==null&&le.setValue(k,"batchingColorTexture",nt._colorsTexture,Qt));let pn=at.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&gt.update(nt,at,He),(si||zt.receiveShadow!==nt.receiveShadow)&&(zt.receiveShadow=nt.receiveShadow,le.setValue(k,"receiveShadow",nt.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&H.environment!==null&&(Ue.envMapIntensity.value=H.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=nx()),si){if(le.setValue(k,"toneMappingExposure",L.toneMappingExposure),zt.needsLights&&Xd(Ue,bi),Nt&&tt.fog===!0&&At.refreshFogUniforms(Ue,Nt),At.refreshMaterialUniforms(Ue,tt,O,Y,w.state.transmissionRenderTarget[b.id]),zt.needsLights&&zt.numLightProbeGrids>0){let ye=y,Pe=0;for(let Fn of w.state.lightProbeGridArray)Fn.texture!==null&&(ye.textures[Pe]=Fn.texture,ye.min[Pe]=Fn.boundingBox.min,ye.max[Pe]=Fn.boundingBox.max,ye.resolution[Pe]=Fn.resolution,Pe++);for(let Fn in ye)ye[Fn].length=Pe;Ue.probesSH.value=ye.textures,Ue.probesMin.value=ye.min,Ue.probesMax.value=ye.max,Ue.probesResolution.value=ye.resolution}Ps.upload(k,yh(zt),Ue,Qt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ps.upload(k,yh(zt),Ue,Qt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&le.setValue(k,"center",nt.center),le.setValue(k,"modelViewMatrix",nt.modelViewMatrix),le.setValue(k,"normalMatrix",nt.normalMatrix),le.setValue(k,"modelMatrix",nt.matrixWorld),tt.uniformsGroups!==void 0){let ye=tt.uniformsGroups;for(let Pe=0,Fn=ye.length;Pe<Fn;Pe++){let Sh=ye[Pe];Ht.update(Sh,He),Ht.bind(Sh,He)}}return He}function Xd(b,H){b.ambientLightColor.needsUpdate=H,b.lightProbe.needsUpdate=H,b.sunLights.needsUpdate=H,b.sunLightShadows.needsUpdate=H,b.directionalLights.needsUpdate=H,b.directionalLightShadows.needsUpdate=H,b.pointLights.needsUpdate=H,b.pointLightShadows.needsUpdate=H,b.spotLights.needsUpdate=H,b.spotLightShadows.needsUpdate=H,b.rectAreaLights.needsUpdate=H,b.hemisphereLights.needsUpdate=H}function qd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(b,H,at){let tt=Vt.get(b);tt.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Vt.get(b.texture).__webglTexture=H,Vt.get(b.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:at,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,H){let at=Vt.get(b);at.__webglFramebuffer=H,at.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(b,H=0,at=0){$=b,st=H,q=at;let tt=null,nt=!1,Nt=!1;if(b){let Lt=Vt.get(b);if(Lt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(k.FRAMEBUFFER,Lt.__webglFramebuffer),pt.copy(b.viewport),yt.copy(b.scissor),Et=b.scissorTest,Mt.viewport(pt),Mt.scissor(yt),Mt.setScissorTest(Et),it=-1;return}else if(Lt.__webglFramebuffer===void 0)Qt.setupRenderTarget(b);else if(Lt.__hasExternalTextures)Qt.rebindTextures(b,Vt.get(b.texture).__webglTexture,Vt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Jt=b.depthTexture;if(Lt.__boundDepthTexture!==Jt){if(Jt!==null&&Vt.has(Jt)&&(b.width!==Jt.image.width||b.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(b)}}let Ft=b.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Nt=!0);let kt=Vt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(kt[H])?tt=kt[H][at]:tt=kt[H],nt=!0):b.samples>0&&Qt.useMultisampledRTT(b)===!1?tt=Vt.get(b).__webglMultisampledFramebuffer:Array.isArray(kt)?tt=kt[at]:tt=kt,pt.copy(b.viewport),yt.copy(b.scissor),Et=b.scissorTest}else pt.copy(G).multiplyScalar(O).floor(),yt.copy(ot).multiplyScalar(O).floor(),Et=ft;if(at!==0&&(tt=Q),Mt.bindFramebuffer(k.FRAMEBUFFER,tt)&&Mt.drawBuffers(b,tt),Mt.viewport(pt),Mt.scissor(yt),Mt.setScissorTest(Et),nt){let Lt=Vt.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,Lt.__webglTexture,at)}else if(Nt){let Lt=H;for(let Ft=0;Ft<b.textures.length;Ft++){let kt=Vt.get(b.textures[Ft]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ft,kt.__webglTexture,at,Lt)}}else if(b!==null&&at!==0){let Lt=Vt.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Lt.__webglTexture,at)}it=-1};function Mh(b){let H=Vt.get(b);return(H.__readFormat!==b.format||H.__readType!==b.type)&&(H.__readFormat=b.format,H.__readType=b.type,H.__formatReadable=ie.textureFormatReadable(b.format),H.__typeReadable=ie.textureTypeReadable(b.type)),H}this.readRenderTargetPixels=function(b,H,at,tt,nt,Nt,Ot,Lt=0){if(!(b&&b.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Vt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ft=Ft[Ot],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){Mt.bindFramebuffer(k.FRAMEBUFFER,Ft);try{let kt=b.textures[Lt],Jt=kt.format,ae=kt.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Lt);let Bt=Mh(kt);if(Bt.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=b.width-tt&&at>=0&&at<=b.height-nt&&k.readPixels(H,at,tt,nt,wt.convert(Jt),wt.convert(ae),Nt)}finally{let kt=$!==null?Vt.get($).__webglFramebuffer:null;Mt.bindFramebuffer(k.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(b,H,at,tt,nt,Nt,Ot,Lt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Vt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ot!==void 0&&(Ft=Ft[Ot],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(H>=0&&H<=b.width-tt&&at>=0&&at<=b.height-nt){Mt.bindFramebuffer(k.FRAMEBUFFER,Ft);let kt=b.textures[Lt],Jt=kt.format,ae=kt.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Lt);let Bt=Mh(kt);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,oe),k.bufferData(k.PIXEL_PACK_BUFFER,Nt.byteLength,k.STREAM_READ),k.readPixels(H,at,tt,nt,wt.convert(Jt),wt.convert(ae),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let be=$!==null?Vt.get($).__webglFramebuffer:null;Mt.bindFramebuffer(k.FRAMEBUFFER,be);let me=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await qu(k,me,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,oe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Nt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(oe),k.deleteSync(me),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,H=null,at=0){let tt=Math.pow(2,-at),nt=Math.floor(b.image.width*tt),Nt=Math.floor(b.image.height*tt),Ot=H!==null?H.x:0,Lt=H!==null?H.y:0;Qt.setTexture2D(b,0),k.copyTexSubImage2D(k.TEXTURE_2D,at,0,0,Ot,Lt,nt,Nt),Mt.unbindTexture()},this.copyTextureToTexture=function(b,H,at=null,tt=null,nt=0,Nt=0){let Ot,Lt,Ft,kt,Jt,ae,Bt,oe,be,me=b.isCompressedTexture?b.mipmaps[Nt]:b.image;if(at!==null)Ot=at.max.x-at.min.x,Lt=at.max.y-at.min.y,Ft=at.isBox3?at.max.z-at.min.z:1,kt=at.min.x,Jt=at.min.y,ae=at.isBox3?at.min.z:0;else{let le=Math.pow(2,-nt);Ot=Math.floor(me.width*le),Lt=Math.floor(me.height*le),b.isDataArrayTexture?Ft=me.depth:b.isData3DTexture?Ft=Math.floor(me.depth*le):Ft=1,kt=0,Jt=0,ae=0}tt!==null?(Bt=tt.x,oe=tt.y,be=tt.z):(Bt=0,oe=0,be=0);let pe=wt.convert(H.format),Ve=wt.convert(H.type),zt;H.isData3DTexture?(Qt.setTexture3D(H,0),zt=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Qt.setTexture2DArray(H,0),zt=k.TEXTURE_2D_ARRAY):(Qt.setTexture2D(H,0),zt=k.TEXTURE_2D),Mt.activeTexture(k.TEXTURE0),Mt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),Mt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Mt.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let Je=Mt.getParameter(k.UNPACK_ROW_LENGTH),ue=Mt.getParameter(k.UNPACK_IMAGE_HEIGHT),Si=Mt.getParameter(k.UNPACK_SKIP_PIXELS),He=Mt.getParameter(k.UNPACK_SKIP_ROWS),ha=Mt.getParameter(k.UNPACK_SKIP_IMAGES);Mt.pixelStorei(k.UNPACK_ROW_LENGTH,me.width),Mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,me.height),Mt.pixelStorei(k.UNPACK_SKIP_PIXELS,kt),Mt.pixelStorei(k.UNPACK_SKIP_ROWS,Jt),Mt.pixelStorei(k.UNPACK_SKIP_IMAGES,ae);let si=b.isDataArrayTexture||b.isData3DTexture,bi=H.isDataArrayTexture||H.isData3DTexture;if(b.isDepthTexture){let le=Vt.get(b),Ue=Vt.get(H),pn=Vt.get(le.__renderTarget),ye=Vt.get(Ue.__renderTarget);Mt.bindFramebuffer(k.READ_FRAMEBUFFER,pn.__webglFramebuffer),Mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Pe=0;Pe<Ft;Pe++)si&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vt.get(b).__webglTexture,nt,ae+Pe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vt.get(H).__webglTexture,Nt,be+Pe)),k.blitFramebuffer(kt,Jt,kt+Ot,Jt+Lt,Bt,oe,Bt+Ot,oe+Lt,k.DEPTH_BUFFER_BIT,k.NEAREST);Mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(nt!==0||b.isRenderTargetTexture||Vt.has(b)){let le=Vt.get(b),Ue=Vt.get(H);Mt.bindFramebuffer(k.READ_FRAMEBUFFER,P),Mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,J);for(let pn=0;pn<Ft;pn++)si?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,le.__webglTexture,nt,ae+pn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,le.__webglTexture,nt),bi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.__webglTexture,Nt,be+pn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ue.__webglTexture,Nt),nt!==0?k.blitFramebuffer(kt,Jt,kt+Ot,Jt+Lt,Bt,oe,Bt+Ot,oe+Lt,k.COLOR_BUFFER_BIT,k.NEAREST):bi?k.copyTexSubImage3D(zt,Nt,Bt,oe,be+pn,kt,Jt,Ot,Lt):k.copyTexSubImage2D(zt,Nt,Bt,oe,kt,Jt,Ot,Lt);Mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else bi?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(zt,Nt,Bt,oe,be,Ot,Lt,Ft,pe,Ve,me.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(zt,Nt,Bt,oe,be,Ot,Lt,Ft,pe,me.data):k.texSubImage3D(zt,Nt,Bt,oe,be,Ot,Lt,Ft,pe,Ve,me):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Nt,Bt,oe,Ot,Lt,pe,Ve,me.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Nt,Bt,oe,me.width,me.height,pe,me.data):k.texSubImage2D(k.TEXTURE_2D,Nt,Bt,oe,Ot,Lt,pe,Ve,me);Mt.pixelStorei(k.UNPACK_ROW_LENGTH,Je),Mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ue),Mt.pixelStorei(k.UNPACK_SKIP_PIXELS,Si),Mt.pixelStorei(k.UNPACK_SKIP_ROWS,He),Mt.pixelStorei(k.UNPACK_SKIP_IMAGES,ha),Nt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(zt),Mt.unbindTexture()},this.initRenderTarget=function(b){Vt.get(b).__webglFramebuffer===void 0&&Qt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Qt.setTextureCube(b,0):b.isData3DTexture?Qt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Qt.setTexture2DArray(b,0):Qt.setTexture2D(b,0),Mt.unbindTexture()},this.resetState=function(){st=0,q=0,$=null,Mt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var yl=class extends Ii{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Be;t.deleteAttribute("uv");let e=new ze({side:Ge}),n=new ze,s=new Yn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $t(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new pr(t,n,6),o=new Me;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new $t(t,Us(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new $t(t,Us(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new $t(t,Us(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new $t(t,Us(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new $t(t,Us(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new $t(t,Us(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Us(i){return new Ir({color:0,emissive:16777215,emissiveIntensity:i})}var ia=new U;function fn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ia.copy(t),ia[n]=0,ia.normalize();let c=.5*a/(a+o),h=1-ia.angleTo(i)/l;return Math.sign(ia[e])===1?h*c:o/(a+o)+c+c*(1-h)}var sa=class i extends Be{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,x=new U,m=.5/a;for(let p=0,M=0;p<d.length;p+=3,M+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[M+0]=fn(x,c,"z","y",r,n),f[M+1]=1-fn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[M+0]=1-fn(x,c,"z","y",r,n),f[M+1]=1-fn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[M+0]=1-fn(x,c,"x","z",r,t),f[M+1]=fn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[M+0]=1-fn(x,c,"x","z",r,t),f[M+1]=1-fn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[M+0]=1-fn(x,c,"x","y",r,t),f[M+1]=1-fn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[M+0]=fn(x,c,"x","y",r,t),f[M+1]=1-fn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Ds={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var on=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},sx=new Fi(-1,1,1,-1,0,1),ah=class extends xe{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}},rx=new ah,vi=class{constructor(t){this._mesh=new $t(rx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,sx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var vl=class extends on{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ne?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ei.clone(t.uniforms),this.material=new Ne({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new vi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ra=class extends on{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ml=class extends on{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Sl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ct);this._width=n.width,this._height=n.height,e=new Se(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ae}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vl(Ds),this.copyPass.material.blending=$n,this.timer=new Or}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ra!==void 0&&(a instanceof ra?n=!0:a instanceof Ml&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var bl=class extends on{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Gt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Ud={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Fs=class i extends on{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new Gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Se(r,a,{type:Ae,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Se(r,a,{type:Ae,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Se(r,a,{type:Ae,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Ud;this.highPassUniforms=ei.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ne({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ct(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ei.clone(Ds.uniforms),this.blendMaterial=new Ne({uniforms:this.copyUniforms,vertexShader:Ds.vertexShader,fragmentShader:Ds.fragmentShader,premultipliedAlpha:!0,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Gt,this._oldClearAlpha=1,this._basic=new Oe,this._fsQuad=new vi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ct(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ne({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ne({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Fs.BlurDirectionX=new ct(1,0);Fs.BlurDirectionY=new ct(0,1);var aa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Tl=class extends on{constructor(){super(),this.isOutputPass=!0,this.uniforms=ei.clone(aa.uniforms),this.material=new bs({name:aa.name,uniforms:this.uniforms,vertexShader:aa.vertexShader,fragmentShader:aa.fragmentShader}),this._fsQuad=new vi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===kr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Hr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Vr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var oa=Ee,El=class i extends Qn{constructor(t){super(t),this.defaultDPI=90,this.defaultUnit="px"}load(t,e,n,s){let r=this,a=new Lr(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(t)}},n,s)}parse(t){let e=this;function n(O,I){if(O.nodeType!==1)return;O.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let C=E(O),G=!1,ot=null;switch(O.nodeName){case"svg":I=x(O,I);break;case"style":r(O);break;case"g":I=x(O,I);break;case"path":I=x(O,I),O.hasAttribute("d")&&(ot=s(O));break;case"rect":I=x(O,I),ot=l(O);break;case"polygon":I=x(O,I),ot=c(O);break;case"polyline":I=x(O,I),ot=h(O);break;case"circle":I=x(O,I),ot=d(O);break;case"ellipse":I=x(O,I),ot=u(O);break;case"line":I=x(O,I),ot=f(O);break;case"defs":G=!0;break;case"use":I=x(O,I);let X=(O.getAttributeNS("http://www.w3.org/1999/xlink","href")||O.getAttribute("href")||"").substring(1),F=O.viewportElement.getElementById(X);F?n(F,I):console.warn("SVGLoader: 'use node' references non-existent node id: "+X);break;default:}if(ot){I.fill!==void 0&&I.fill!=="none"&&!I.fill.startsWith("url")&&ot.color.setStyle(I.fill,oa),S(ot,vt),J.push(ot);let A=Object.assign({},I);A.strokeWidth=I.strokeWidth*Q(vt),ot.userData={node:O,style:A,transform:vt.clone(),gradients:q}}let ft=O.childNodes;for(let A=0;A<ft.length;A++){let X=ft[A];G&&X.nodeName!=="style"&&X.nodeName!=="defs"||n(X,I)}C&&($.pop(),$.length>0?vt.copy($[$.length-1]):vt.identity())}function s(O){let I=new yn,C=new ct,G=new ct,ot=new ct,ft=!1,A=O.getAttribute("d");if(A===""||A==="none")return null;let X=A.match(/[a-df-z][^a-df-z]*/ig);for(let F=0,et=X.length;F<et;F++){let Z=X[F],ht=Z.charAt(0),ut=Z.slice(1).trim();ft===!0&&(ht!=="M"&&ht!=="m"&&ht!=="Z"&&ht!=="z"&&I.moveTo(ot.x,ot.y),ft=!1);let V;switch(ht){case"M":V=p(ut);for(let W=0,xt=V.length;W<xt;W+=2)C.x=V[W+0],C.y=V[W+1],G.x=C.x,G.y=C.y,W===0?I.moveTo(C.x,C.y):I.lineTo(C.x,C.y),W===0&&ot.copy(C);break;case"H":V=p(ut);for(let W=0,xt=V.length;W<xt;W++)C.x=V[W],G.x=C.x,G.y=C.y,I.lineTo(C.x,C.y);break;case"V":V=p(ut);for(let W=0,xt=V.length;W<xt;W++)C.y=V[W],G.x=C.x,G.y=C.y,I.lineTo(C.x,C.y);break;case"L":V=p(ut);for(let W=0,xt=V.length;W<xt;W+=2)C.x=V[W+0],C.y=V[W+1],G.x=C.x,G.y=C.y,I.lineTo(C.x,C.y);break;case"C":V=p(ut);for(let W=0,xt=V.length;W<xt;W+=6)I.bezierCurveTo(V[W+0],V[W+1],V[W+2],V[W+3],V[W+4],V[W+5]),G.x=V[W+2],G.y=V[W+3],C.x=V[W+4],C.y=V[W+5];break;case"S":V=p(ut);for(let W=0,xt=V.length;W<xt;W+=4)I.bezierCurveTo(m(C.x,G.x),m(C.y,G.y),V[W+0],V[W+1],V[W+2],V[W+3]),G.x=V[W+0],G.y=V[W+1],C.x=V[W+2],C.y=V[W+3];break;case"Q":V=p(ut);for(let W=0,xt=V.length;W<xt;W+=4)I.quadraticCurveTo(V[W+0],V[W+1],V[W+2],V[W+3]),G.x=V[W+0],G.y=V[W+1],C.x=V[W+2],C.y=V[W+3];break;case"T":V=p(ut);for(let W=0,xt=V.length;W<xt;W+=2){let k=m(C.x,G.x),Kt=m(C.y,G.y);I.quadraticCurveTo(k,Kt,V[W+0],V[W+1]),G.x=k,G.y=Kt,C.x=V[W+0],C.y=V[W+1]}break;case"A":V=p(ut,[3,4],7);for(let W=0,xt=V.length;W<xt;W+=7){if(V[W+5]==C.x&&V[W+6]==C.y)continue;let k=C.clone();C.x=V[W+5],C.y=V[W+6],G.x=C.x,G.y=C.y,a(I,V[W],V[W+1],V[W+2],V[W+3],V[W+4],k,C)}break;case"m":V=p(ut);for(let W=0,xt=V.length;W<xt;W+=2)C.x+=V[W+0],C.y+=V[W+1],G.x=C.x,G.y=C.y,W===0?I.moveTo(C.x,C.y):I.lineTo(C.x,C.y),W===0&&ot.copy(C);break;case"h":V=p(ut);for(let W=0,xt=V.length;W<xt;W++)C.x+=V[W],G.x=C.x,G.y=C.y,I.lineTo(C.x,C.y);break;case"v":V=p(ut);for(let W=0,xt=V.length;W<xt;W++)C.y+=V[W],G.x=C.x,G.y=C.y,I.lineTo(C.x,C.y);break;case"l":V=p(ut);for(let W=0,xt=V.length;W<xt;W+=2)C.x+=V[W+0],C.y+=V[W+1],G.x=C.x,G.y=C.y,I.lineTo(C.x,C.y);break;case"c":V=p(ut);for(let W=0,xt=V.length;W<xt;W+=6)I.bezierCurveTo(C.x+V[W+0],C.y+V[W+1],C.x+V[W+2],C.y+V[W+3],C.x+V[W+4],C.y+V[W+5]),G.x=C.x+V[W+2],G.y=C.y+V[W+3],C.x+=V[W+4],C.y+=V[W+5];break;case"s":V=p(ut);for(let W=0,xt=V.length;W<xt;W+=4)I.bezierCurveTo(m(C.x,G.x),m(C.y,G.y),C.x+V[W+0],C.y+V[W+1],C.x+V[W+2],C.y+V[W+3]),G.x=C.x+V[W+0],G.y=C.y+V[W+1],C.x+=V[W+2],C.y+=V[W+3];break;case"q":V=p(ut);for(let W=0,xt=V.length;W<xt;W+=4)I.quadraticCurveTo(C.x+V[W+0],C.y+V[W+1],C.x+V[W+2],C.y+V[W+3]),G.x=C.x+V[W+0],G.y=C.y+V[W+1],C.x+=V[W+2],C.y+=V[W+3];break;case"t":V=p(ut);for(let W=0,xt=V.length;W<xt;W+=2){let k=m(C.x,G.x),Kt=m(C.y,G.y);I.quadraticCurveTo(k,Kt,C.x+V[W+0],C.y+V[W+1]),G.x=k,G.y=Kt,C.x=C.x+V[W+0],C.y=C.y+V[W+1]}break;case"a":V=p(ut,[3,4],7);for(let W=0,xt=V.length;W<xt;W+=7){if(V[W+5]==0&&V[W+6]==0)continue;let k=C.clone();C.x+=V[W+5],C.y+=V[W+6],G.x=C.x,G.y=C.y,a(I,V[W],V[W+1],V[W+2],V[W+3],V[W+4],k,C)}break;case"Z":case"z":I.currentPath.autoClose=!0,I.currentPath.curves.length>0&&(C.copy(ot),I.currentPath.currentPoint.copy(C),ft=!0);break;default:console.warn(Z)}}return I}function r(O){if(!(!O.sheet||!O.sheet.cssRules||!O.sheet.cssRules.length))for(let I=0;I<O.sheet.cssRules.length;I++){let C=O.sheet.cssRules[I];if(C.type!==1)continue;let G=C.selectorText.split(/,/gm).filter(Boolean).map(ft=>ft.trim()),ot={};for(let ft=0;ft<C.style.length;ft++){let A=C.style[ft];ot[A]=C.style.getPropertyValue(A)}for(let ft=0;ft<G.length;ft++)st[G[ft]]=Object.assign(st[G[ft]]||{},ot)}}function a(O,I,C,G,ot,ft,A,X){if(I==0||C==0){O.lineTo(X.x,X.y);return}G=G*Math.PI/180,I=Math.abs(I),C=Math.abs(C);let F=(A.x-X.x)/2,et=(A.y-X.y)/2,Z=Math.cos(G)*F+Math.sin(G)*et,ht=-Math.sin(G)*F+Math.cos(G)*et,ut=I*I,V=C*C,W=Z*Z,xt=ht*ht,k=W/ut+xt/V;if(k>1){let K=Math.sqrt(k);I=K*I,C=K*C,ut=I*I,V=C*C}let Kt=ut*xt+V*W,Zt=(ut*V-Kt)/Kt,ie=Math.sqrt(Math.max(0,Zt));ot===ft&&(ie=-ie);let Mt=ie*I*ht/C,he=-ie*C*Z/I,Vt=Math.cos(G)*Mt-Math.sin(G)*he+(A.x+X.x)/2,Qt=Math.sin(G)*Mt+Math.cos(G)*he+(A.y+X.y)/2,R=o(1,0,(Z-Mt)/I,(ht-he)/C),v=o((Z-Mt)/I,(ht-he)/C,(-Z-Mt)/I,(-ht-he)/C)%(Math.PI*2);O.currentPath.absellipse(Vt,Qt,I,C,R,R+v,ft===0,G)}function o(O,I,C,G){let ot=O*C+I*G,ft=Math.sqrt(O*O+I*I)*Math.sqrt(C*C+G*G),A=Math.acos(Math.max(-1,Math.min(1,ot/ft)));return O*G-I*C<0&&(A=-A),A}function l(O){let I=y(O.getAttribute("x")||0),C=y(O.getAttribute("y")||0),G=y(O.getAttribute("rx")||O.getAttribute("ry")||0),ot=y(O.getAttribute("ry")||O.getAttribute("rx")||0),ft=y(O.getAttribute("width")),A=y(O.getAttribute("height")),X=1-.551915024494,F=new yn;return F.moveTo(I+G,C),F.lineTo(I+ft-G,C),(G!==0||ot!==0)&&F.bezierCurveTo(I+ft-G*X,C,I+ft,C+ot*X,I+ft,C+ot),F.lineTo(I+ft,C+A-ot),(G!==0||ot!==0)&&F.bezierCurveTo(I+ft,C+A-ot*X,I+ft-G*X,C+A,I+ft-G,C+A),F.lineTo(I+G,C+A),(G!==0||ot!==0)&&F.bezierCurveTo(I+G*X,C+A,I,C+A-ot*X,I,C+A-ot),F.lineTo(I,C+ot),(G!==0||ot!==0)&&F.bezierCurveTo(I,C+ot*X,I+G*X,C,I+G,C),F}function c(O){function I(ft,A,X){let F=y(A),et=y(X);ot===0?G.moveTo(F,et):G.lineTo(F,et),ot++}let C=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:,|\s)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,G=new yn,ot=0;return O.getAttribute("points").replace(C,I),G.currentPath.autoClose=!0,G}function h(O){function I(ft,A,X){let F=y(A),et=y(X);ot===0?G.moveTo(F,et):G.lineTo(F,et),ot++}let C=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:,|\s)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,G=new yn,ot=0;return O.getAttribute("points").replace(C,I),G.currentPath.autoClose=!1,G}function d(O){let I=y(O.getAttribute("cx")||0),C=y(O.getAttribute("cy")||0),G=y(O.getAttribute("r")||0),ot=new rn;ot.absarc(I,C,G,0,Math.PI*2);let ft=new yn;return ft.subPaths.push(ot),ft}function u(O){let I=y(O.getAttribute("cx")||0),C=y(O.getAttribute("cy")||0),G=y(O.getAttribute("rx")||0),ot=y(O.getAttribute("ry")||0),ft=new rn;ft.absellipse(I,C,G,ot,0,Math.PI*2);let A=new yn;return A.subPaths.push(ft),A}function f(O){let I=y(O.getAttribute("x1")||0),C=y(O.getAttribute("y1")||0),G=y(O.getAttribute("x2")||0),ot=y(O.getAttribute("y2")||0),ft=new yn;return ft.moveTo(I,C),ft.lineTo(G,ot),ft.currentPath.autoClose=!1,ft}function g(O){let I="http://www.w3.org/1999/xlink",C=O.querySelectorAll("linearGradient, radialGradient"),G=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],ot={};for(let A of C){let X=A.getAttribute("id");if(!X)continue;let F={type:A.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},et=A.getAttributeNS(I,"href")||A.getAttribute("href")||"";et.startsWith("#")&&(F.href=et.substring(1));for(let ht of G)A.hasAttribute(ht)&&(F.attrs[ht]=A.getAttribute(ht));let Z=A.querySelectorAll("stop");if(Z.length>0){F.stops=[];for(let ht of Z){let ut=ht.getAttribute("stop-color");!ut&&ht.style&&(ut=ht.style["stop-color"]),ut||(ut="#000");let V=ht.getAttribute("stop-opacity");(V===null||V==="")&&ht.style&&(V=ht.style["stop-opacity"]),V=V===null||V===""||V===void 0?1:Math.max(0,Math.min(1,parseFloat(V)));let W=Math.max(0,Math.min(1,parseFloat(ht.getAttribute("offset")||"0")));F.stops.push({offset:W,color:ut,opacity:V})}}ot[X]=F}function ft(A,X){let F=ot[A];if(!F||X.has(A))return F;if(X.add(A),F.href&&ot[F.href]){let et=ft(F.href,X);if(et){F.stops||(F.stops=et.stops);for(let Z in et.attrs)Z in F.attrs||(F.attrs[Z]=et.attrs[Z])}}return F}for(let A in ot)ft(A,new Set);for(let A in ot){let ht=function(ut){return typeof ut!="string"?0:ut.endsWith("%")?parseFloat(ut)/100:y(ut)},X=ot[A],F=X.attrs,et=F.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",Z={type:X.type,gradientUnits:et,spreadMethod:F.spreadMethod==="reflect"||F.spreadMethod==="repeat"?F.spreadMethod:"pad",gradientTransform:null,stops:(X.stops||[]).slice().sort((ut,V)=>ut.offset-V.offset)};if(F.gradientTransform&&(Z.gradientTransform=new Wt,_(F.gradientTransform,Z.gradientTransform)),X.type==="linearGradient")Z.x1=F.x1!==void 0?ht(F.x1):0,Z.y1=F.y1!==void 0?ht(F.y1):0,Z.x2=F.x2!==void 0?ht(F.x2):et==="objectBoundingBox"?1:0,Z.y2=F.y2!==void 0?ht(F.y2):0;else{let ut=et==="objectBoundingBox"?.5:0,V=et==="objectBoundingBox"?.5:0;Z.cx=F.cx!==void 0?ht(F.cx):ut,Z.cy=F.cy!==void 0?ht(F.cy):ut,Z.r=F.r!==void 0?ht(F.r):V,Z.fx=F.fx!==void 0?ht(F.fx):Z.cx,Z.fy=F.fy!==void 0?ht(F.fy):Z.cy}q[A]=Z}}function x(O,I){I=Object.assign({},I);let C={};if(O.hasAttribute("class")){let A=O.getAttribute("class").split(/\s/).filter(Boolean).map(X=>X.trim());for(let X=0;X<A.length;X++)C=Object.assign(C,st["."+A[X]])}O.hasAttribute("id")&&(C=Object.assign(C,st["#"+O.getAttribute("id")]));function G(A,X,F){F===void 0&&(F=function(Z){return Z}),O.hasAttribute(A)&&(I[X]=F(O.getAttribute(A))),C[A]&&(I[X]=F(C[A])),O.style&&O.style[A]!==""&&(I[X]=F(O.style[A]))}function ot(A){return Math.max(0,Math.min(1,y(A)))}function ft(A){return Math.max(0,y(A))}return G("fill","fill"),G("fill-opacity","fillOpacity",ot),G("fill-rule","fillRule"),G("opacity","opacity",ot),G("stroke","stroke"),G("stroke-opacity","strokeOpacity",ot),G("stroke-width","strokeWidth",ft),G("stroke-linejoin","strokeLineJoin"),G("stroke-linecap","strokeLineCap"),G("stroke-miterlimit","strokeMiterLimit",ft),G("visibility","visibility"),I}function m(O,I){return O-(I-O)}function p(O,I,C){if(typeof O!="string")throw new TypeError("Invalid input: "+typeof O);let G={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},ot=0,ft=1,A=2,X=3,F=ot,et=!0,Z="",ht="",ut=[];function V(Kt,Zt,ie){let Mt=new SyntaxError('Unexpected character "'+Kt+'" at index '+Zt+".");throw Mt.partial=ie,Mt}function W(){Z!==""&&(ht===""?ut.push(Number(Z)):ut.push(Number(Z)*Math.pow(10,Number(ht)))),Z="",ht=""}let xt,k=O.length;for(let Kt=0;Kt<k;Kt++){if(xt=O[Kt],Array.isArray(I)&&I.includes(ut.length%C)&&G.FLAGS.test(xt)){F=ft,Z=xt,W();continue}if(F===ot){if(G.WHITESPACE.test(xt))continue;if(G.DIGIT.test(xt)||G.SIGN.test(xt)){F=ft,Z=xt;continue}if(G.POINT.test(xt)){F=A,Z=xt;continue}G.COMMA.test(xt)&&(et&&V(xt,Kt,ut),et=!0)}if(F===ft){if(G.DIGIT.test(xt)){Z+=xt;continue}if(G.POINT.test(xt)){Z+=xt,F=A;continue}if(G.EXP.test(xt)){F=X;continue}G.SIGN.test(xt)&&Z.length===1&&G.SIGN.test(Z[0])&&V(xt,Kt,ut)}if(F===A){if(G.DIGIT.test(xt)){Z+=xt;continue}if(G.EXP.test(xt)){F=X;continue}G.POINT.test(xt)&&Z[Z.length-1]==="."&&V(xt,Kt,ut)}if(F===X){if(G.DIGIT.test(xt)){ht+=xt;continue}if(G.SIGN.test(xt)){if(ht===""){ht+=xt;continue}ht.length===1&&G.SIGN.test(ht)&&V(xt,Kt,ut)}}G.WHITESPACE.test(xt)?(W(),F=ot,et=!1):G.COMMA.test(xt)?(W(),F=ot,et=!0):G.SIGN.test(xt)?(W(),F=ft,Z=xt):G.POINT.test(xt)?(W(),F=A,Z=xt):V(xt,Kt,ut)}return W(),ut}let M=["mm","cm","in","pt","pc","px"],T={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function y(O){let I="px";if(typeof O=="string"||O instanceof String)for(let G=0,ot=M.length;G<ot;G++){let ft=M[G];if(O.endsWith(ft)){I=ft,O=O.substring(0,O.length-ft.length);break}}let C;return I==="px"&&e.defaultUnit!=="px"?C=T.in[e.defaultUnit]/e.defaultDPI:(C=T[I][e.defaultUnit],C<0&&(C=T[I].in*e.defaultDPI)),C*parseFloat(O)}function E(O){if(!(O.hasAttribute("transform")||O.nodeName==="use"&&(O.hasAttribute("x")||O.hasAttribute("y"))))return null;let I=w(O);return $.length>0&&I.premultiply($[$.length-1]),vt.copy(I),$.push(I),I}function w(O){let I=new Wt;if(O.nodeName==="use"&&(O.hasAttribute("x")||O.hasAttribute("y"))){let C=y(O.getAttribute("x")||0),G=y(O.getAttribute("y")||0);I.makeTranslation(C,G)}return O.hasAttribute("transform")&&_(O.getAttribute("transform"),I),I}function _(O,I){let C=it,G=O.split(")");for(let ot=G.length-1;ot>=0;ot--){let ft=G[ot].trim();if(ft==="")continue;let A=ft.indexOf("("),X=ft.length;if(A>0&&A<X){let F=ft.slice(0,A),et=p(ft.slice(A+1));switch(C.identity(),F){case"translate":if(et.length>=1){let Z=et[0],ht=0;et.length>=2&&(ht=et[1]),C.makeTranslation(Z,ht)}break;case"rotate":if(et.length>=1){let Z=0,ht=0,ut=0;Z=et[0]*Math.PI/180,et.length>=3&&(ht=et[1],ut=et[2]),rt.makeTranslation(-ht,-ut),pt.makeRotation(Z),yt.multiplyMatrices(pt,rt),rt.makeTranslation(ht,ut),C.multiplyMatrices(rt,yt)}break;case"scale":if(et.length>=1){let Z=et[0],ht=Z;et.length>=2&&(ht=et[1]),C.makeScale(Z,ht)}break;case"skewX":et.length===1&&C.set(1,Math.tan(et[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":et.length===1&&C.set(1,0,0,Math.tan(et[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":et.length===6&&C.set(et[0],et[2],et[4],et[1],et[3],et[5],0,0,1);break}I.premultiply(C)}}return I}function S(O,I){function C(A){j.set(A.x,A.y,1).applyMatrix3(I),A.set(j.x,j.y)}function G(A){let X=A.xRadius,F=A.yRadius,et=Math.cos(A.aRotation),Z=Math.sin(A.aRotation),ht=new U(X*et,X*Z,0),ut=new U(-F*Z,F*et,0),V=ht.applyMatrix3(I),W=ut.applyMatrix3(I),xt=it.set(V.x,W.x,0,V.y,W.y,0,0,0,1),k=rt.copy(xt).invert(),ie=pt.copy(k).transpose().multiply(k).elements,Mt=P(ie[0],ie[1],ie[4]),he=Math.sqrt(Mt.rt1),Vt=Math.sqrt(Mt.rt2);if(A.xRadius=1/he,A.yRadius=1/Vt,A.aRotation=Math.atan2(Mt.sn,Mt.cs),!((A.aEndAngle-A.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let R=rt.set(he,0,0,0,Vt,0,0,0,1),v=pt.set(Mt.cs,Mt.sn,0,-Mt.sn,Mt.cs,0,0,0,1),K=R.multiply(v).multiply(xt),St=_t=>{let{x:At,y:Ct}=new U(Math.cos(_t),Math.sin(_t),0).applyMatrix3(K);return Math.atan2(Ct,At)};A.aStartAngle=St(A.aStartAngle),A.aEndAngle=St(A.aEndAngle),B(I)&&(A.aClockwise=!A.aClockwise)}}function ot(A){let X=D(I),F=N(I);A.xRadius*=X,A.yRadius*=F;let et=X>Number.EPSILON?Math.atan2(I.elements[1],I.elements[0]):Math.atan2(-I.elements[3],I.elements[4]);A.aRotation+=et,B(I)&&(A.aStartAngle*=-1,A.aEndAngle*=-1,A.aClockwise=!A.aClockwise)}let ft=O.subPaths;for(let A=0,X=ft.length;A<X;A++){let et=ft[A].curves;for(let Z=0;Z<et.length;Z++){let ht=et[Z];ht.isLineCurve?(C(ht.v1),C(ht.v2)):ht.isCubicBezierCurve?(C(ht.v0),C(ht.v1),C(ht.v2),C(ht.v3)):ht.isQuadraticBezierCurve?(C(ht.v0),C(ht.v1),C(ht.v2)):ht.isEllipseCurve&&(Et.set(ht.aX,ht.aY),C(Et),ht.aX=Et.x,ht.aY=Et.y,L(I)?G(ht):ot(ht))}}}function B(O){let I=O.elements;return I[0]*I[4]-I[1]*I[3]<0}function L(O){let I=O.elements,C=I[0]*I[3]+I[1]*I[4];if(C===0)return!1;let G=D(O),ot=N(O);return Math.abs(C/(G*ot))>Number.EPSILON}function D(O){let I=O.elements;return Math.sqrt(I[0]*I[0]+I[1]*I[1])}function N(O){let I=O.elements;return Math.sqrt(I[3]*I[3]+I[4]*I[4])}function Q(O){let I=O.elements,C=I[0]*I[4]-I[1]*I[3];return Math.sqrt(Math.abs(C))}function P(O,I,C){let G,ot,ft,A,X,F=O+C,et=O-C,Z=Math.sqrt(et*et+4*I*I);return F>0?(G=.5*(F+Z),X=1/G,ot=O*X*C-I*X*I):F<0?ot=.5*(F-Z):(G=.5*Z,ot=-.5*Z),et>0?ft=et+Z:ft=et-Z,Math.abs(ft)>2*Math.abs(I)?(X=-2*I/ft,A=1/Math.sqrt(1+X*X),ft=X*A):Math.abs(I)===0?(ft=1,A=0):(X=-.5*ft/I,ft=1/Math.sqrt(1+X*X),A=X*ft),et>0&&(X=ft,ft=-A,A=X),{rt1:G,rt2:ot,cs:ft,sn:A}}let J=[],st={},q={},$=[],it=new Wt,rt=new Wt,pt=new Wt,yt=new Wt,Et=new ct,j=new U,vt=new Wt,Tt=new DOMParser().parseFromString(t,"image/svg+xml");return g(Tt),n(Tt.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:J,gradients:q,xml:Tt.documentElement}}static createFillMaterial(t){let e=t.userData.style;if(e.fill===void 0||e.fill==="none")return null;let n=t.color,s=null,r=Dd.exec(e.fill);if(r){let o=t.userData.gradients&&t.userData.gradients[r[1]];s=ax(o,t)}let a=new Oe({opacity:e.fillOpacity*(e.opacity||1),transparent:!0,side:ke,depthWrite:!1});return s!==null?a.map=s:a.color=n,a}static createStrokeMaterial(t){let e=t.userData.style;return e.stroke===void 0||e.stroke==="none"?null:(Dd.test(e.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new Oe({color:new Gt().setStyle(e.stroke,oa),opacity:e.strokeOpacity*(e.opacity||1),transparent:!0,side:ke,depthWrite:!1}))}static createShapes(t){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),t.toShapes()}static getStrokeStyle(t,e,n,s,r){return t=t!==void 0?t:1,e=e!==void 0?e:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:e,strokeWidth:t,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(t,e,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(t,e,n,s,r,a,o)===0)return null;let l=new xe;return l.setAttribute("position",new re(r,3)),l.setAttribute("normal",new re(a,3)),l.setAttribute("uv",new re(o,2)),l}static pointsToStrokeWithBuffers(t,e,n,s,r,a,o,l){let c=new ct,h=new ct,d=new ct,u=new ct,f=new ct,g=new ct,x=new ct,m=new ct,p=new ct,M=new ct,T=new ct,y=new ct,E=new ct,w=new ct,_=new ct,S=new ct,B=new ct;n=n!==void 0?n:12,s=s!==void 0?s:.001,l=l!==void 0?l:0,t=ft(t);let L=t.length;if(L<2)return 0;let D=t[0].equals(t[L-1]),N,Q=t[0],P,J=e.strokeWidth/2,st=1/(L-1),q=0,$,it,rt,pt,yt=!1,Et=0,j=l*3,vt=l*2;Tt(t[0],t[1],c).multiplyScalar(J),m.copy(t[0]).sub(c),p.copy(t[0]).add(c),M.copy(m),T.copy(p);for(let A=1;A<L;A++){N=t[A],A===L-1?D?P=t[1]:P=void 0:P=t[A+1];let X=c;if(Tt(Q,N,X),d.copy(X).multiplyScalar(J),y.copy(N).sub(d),E.copy(N).add(d),$=q+st,it=!1,P!==void 0){Tt(N,P,h),d.copy(h).multiplyScalar(J),w.copy(N).sub(d),_.copy(N).add(d),rt=!0,d.subVectors(P,Q),X.dot(d)<0&&(rt=!1),A===1&&(yt=rt),d.subVectors(P,N),d.normalize();let F=Math.abs(X.dot(d));if(F>Number.EPSILON){let et=J/F;d.multiplyScalar(-et),u.subVectors(N,Q),f.copy(u).setLength(et).add(d),S.copy(f).negate();let Z=f.length(),ht=u.length();u.divideScalar(ht),g.subVectors(P,N);let ut=g.length();if(g.divideScalar(ut),u.dot(S)<ht&&g.dot(S)<ut&&(it=!0),B.copy(f).add(N),S.add(N),it){let V=rt?p:m,W=(B.x-V.x)*(S.y-V.y)-(B.y-V.y)*(S.x-V.x);(rt&&W<0||!rt&&W>0)&&S.copy(V)}switch(pt=!1,it?rt?(_.copy(S),E.copy(S)):(w.copy(S),y.copy(S)):I(),e.strokeLineJoin){case"bevel":C(rt,it,$);break;case"round":G(rt,it),rt?O(N,y,w,$,0):O(N,_,E,$,1);break;case"miter":case"miter-clip":default:let V=J*e.strokeMiterLimit/Z;if(V<1)if(e.strokeLineJoin!=="miter-clip"){C(rt,it,$);break}else G(rt,it),rt?(g.subVectors(B,y).multiplyScalar(V).add(y),x.subVectors(B,w).multiplyScalar(V).add(w),Y(y,$,0),Y(g,$,0),Y(N,$,.5),Y(N,$,.5),Y(g,$,0),Y(x,$,0),Y(N,$,.5),Y(x,$,0),Y(w,$,0)):(g.subVectors(B,E).multiplyScalar(V).add(E),x.subVectors(B,_).multiplyScalar(V).add(_),Y(E,$,1),Y(g,$,1),Y(N,$,.5),Y(N,$,.5),Y(g,$,1),Y(x,$,1),Y(N,$,.5),Y(x,$,1),Y(_,$,1));else it?(rt?(Y(p,q,1),Y(m,q,0),Y(B,$,0),Y(p,q,1),Y(B,$,0),Y(S,$,1)):(Y(p,q,1),Y(m,q,0),Y(B,$,1),Y(m,q,0),Y(S,$,0),Y(B,$,1)),rt?w.copy(B):_.copy(B)):rt?(Y(y,$,0),Y(B,$,0),Y(N,$,.5),Y(N,$,.5),Y(B,$,0),Y(w,$,0)):(Y(E,$,1),Y(B,$,1),Y(N,$,.5),Y(N,$,.5),Y(B,$,1),Y(_,$,1)),pt=!0;break}}else I()}else I();!D&&A===L-1&&ot(t[0],M,T,rt,!0,q),q=$,Q=N,m.copy(w),p.copy(_)}if(!D)ot(N,y,E,rt,!1,$);else if(it&&r){let A=B,X=S;yt!==rt&&(A=S,X=B),rt?(pt||yt)&&(X.toArray(r,0),X.toArray(r,9),pt&&A.toArray(r,3)):(pt||!yt)&&(X.toArray(r,3),X.toArray(r,9),pt&&A.toArray(r,0))}if(r){let A=[new ct,new ct,new ct],X=l*3;for(let F=X;F<j;F+=9)A[0].set(r[F],r[F+1]),A[1].set(r[F+3],r[F+4]),A[2].set(r[F+6],r[F+7]),bn.area(A)<0&&(r[F+3]=A[0].x,r[F+4]=A[0].y)}return Et;function Tt(A,X,F){return F.subVectors(X,A),F.set(-F.y,F.x).normalize()}function Y(A,X,F){r&&(r[j]=A.x,r[j+1]=A.y,r[j+2]=0,a&&(a[j]=0,a[j+1]=0,a[j+2]=1),j+=3,o&&(o[vt]=X,o[vt+1]=F,vt+=2)),Et+=3}function O(A,X,F,et,Z){c.copy(X).sub(A).normalize(),h.copy(F).sub(A).normalize();let ht=Math.PI,ut=c.dot(h);Math.abs(ut)<1&&(ht=Math.abs(Math.acos(ut))),ht/=n,d.copy(X);for(let V=0,W=n-1;V<W;V++)u.copy(d).rotateAround(A,ht),Y(d,et,Z),Y(u,et,Z),Y(A,et,.5),d.copy(u);Y(d,et,Z),Y(F,et,Z),Y(A,et,.5)}function I(){Y(p,q,1),Y(m,q,0),Y(y,$,0),Y(p,q,1),Y(y,$,0),Y(E,$,1)}function C(A,X,F){X?A?(Y(p,q,1),Y(m,q,0),Y(y,$,0),Y(p,q,1),Y(y,$,0),Y(S,$,1),Y(y,F,0),Y(w,F,0),Y(S,F,.5)):(Y(p,q,1),Y(m,q,0),Y(E,$,1),Y(m,q,0),Y(S,$,0),Y(E,$,1),Y(E,F,1),Y(S,F,0),Y(_,F,1)):A?(Y(y,F,0),Y(w,F,0),Y(N,F,.5)):(Y(E,F,1),Y(_,F,0),Y(N,F,.5))}function G(A,X){X&&(A?(Y(p,q,1),Y(m,q,0),Y(y,$,0),Y(p,q,1),Y(y,$,0),Y(S,$,1),Y(y,q,0),Y(N,$,.5),Y(S,$,1),Y(N,$,.5),Y(w,q,0),Y(S,$,1)):(Y(p,q,1),Y(m,q,0),Y(E,$,1),Y(m,q,0),Y(S,$,0),Y(E,$,1),Y(E,q,1),Y(S,$,0),Y(N,$,.5),Y(N,$,.5),Y(S,$,0),Y(_,q,1)))}function ot(A,X,F,et,Z,ht){switch(e.strokeLineCap){case"round":Z?O(A,F,X,ht,.5):O(A,X,F,ht,.5);break;case"square":if(Z)c.subVectors(X,A),h.set(c.y,-c.x),d.addVectors(c,h).add(A),u.subVectors(h,c).add(A),et?(d.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(d.toArray(r,3),o[7]===1?u.toArray(r,9):d.toArray(r,9),u.toArray(r,0));else{c.subVectors(F,A),h.set(c.y,-c.x),d.addVectors(c,h).add(A),u.subVectors(h,c).add(A);let ut=r.length;et?(d.toArray(r,ut-3),u.toArray(r,ut-6),u.toArray(r,ut-12)):(u.toArray(r,ut-6),d.toArray(r,ut-3),u.toArray(r,ut-12))}break;case"butt":default:break}}function ft(A){let X=!1;for(let et=1,Z=A.length-1;et<Z;et++)if(A[et].distanceTo(A[et+1])<s){X=!0;break}if(!X)return A;let F=[];F.push(A[0]);for(let et=1,Z=A.length-1;et<Z;et++)A[et].distanceTo(A[et+1])>=s&&F.push(A[et]);return F.push(A[A.length-1]),F}}},Dd=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function ax(i,t,e=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=t.userData.transform,s=i.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=ox(t,n),r===null))return null;function a(d,u,f){f.set(d,u,1),i.gradientTransform&&f.applyMatrix3(i.gradientTransform),s&&f.set(r.minX+f.x*r.width,r.minY+f.y*r.height,1),n&&f.applyMatrix3(n)}let o=document.createElement("canvas"),l;if(i.type==="linearGradient"){o.width=e,o.height=1;let d=o.getContext("2d"),u=d.createLinearGradient(0,0,e,0);Fd(u,i.stops),d.fillStyle=u,d.fillRect(0,0,e,1);let f=new U,g=new U;a(i.x1,i.y1,f),a(i.x2,i.y2,g);let x=g.x-f.x,m=g.y-f.y,p=x*x+m*m||1e-20,M=x/p,T=m/p,y=-(M*f.x+T*f.y);l=new Wt().set(M,T,y,0,0,.5,0,0,1)}else{let d=i.cx,u=i.cy,f=i.fx,g=i.fy,x=i.r;if(i.gradientTransform){let S=new U;S.set(d,u,1).applyMatrix3(i.gradientTransform),d=S.x,u=S.y,S.set(f,g,1).applyMatrix3(i.gradientTransform),f=S.x,g=S.y}if(s&&(d=r.minX+d*r.width,u=r.minY+u*r.height,f=r.minX+f*r.width,g=r.minY+g*r.height,x=x*Math.sqrt((r.width*r.width+r.height*r.height)/2)),x<=0)return null;o.width=e,o.height=e;let m=o.getContext("2d"),p=d-x,M=u-x,T=2*x,y=e/T;m.setTransform(y,0,0,y,-p*y,-M*y);let E=m.createRadialGradient(f,g,0,d,u,x);Fd(E,i.stops),m.fillStyle=E,m.fillRect(p,M,T,T);let w=n?n.clone().invert():new Wt;l=new Wt().set(1/T,0,-p/T,0,1/T,-M/T,0,0,1).multiply(w)}let c=new Li(o);c.colorSpace=oa,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=i.spreadMethod==="reflect"?us:i.spreadMethod==="repeat"?hi:cn;return c.wrapS=h,c.wrapT=h,c}function ox(i,t){let e=t?t.clone().invert():null,n=new ct,s=new ws;for(let r of i.subPaths)for(let a of r.getPoints())n.copy(a),e&&n.applyMatrix3(e),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function Fd(i,t){let e=new Gt;for(let n of t){let s=n.color;if(n.opacity<1){e.setStyle(n.color,oa);let r=/rgb\(([^)]+)\)/.exec(e.getStyle(oa));r&&(s=`rgba(${r[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}var la={word:"WIWENTRACK",size:100,advance:669.6,capHeight:70.8,glyphs:["M90.70-70.80L90.70-68.80Q88.80-68.40 86.50-66.55Q84.20-64.70 82.80-60.10L63.90 0.50Q63.70 0.50 63.50 0.50Q63.30 0.50 63.10 0.50Q62.90 0.50 62.70 0.50Q62.50 0.50 62.30 0.50L41.10-62.40Q39.80-66.30 38.20-67.50Q36.60-68.70 35.20-68.80L35.20-70.80Q37-70.70 39.70-70.60Q42.40-70.50 44.90-70.50Q48.80-70.50 52.20-70.60Q55.60-70.70 57.70-70.80L57.70-68.80Q54.70-68.70 52.95-68.20Q51.20-67.70 50.95-66Q50.70-64.30 51.90-60.40L66.80-14.30L65.40-13.10L78.60-54.60Q80.40-60.10 80.25-63.15Q80.10-66.20 78-67.45Q75.90-68.70 71.70-68.80L71.70-70.80Q74.60-70.70 77.60-70.60Q80.60-70.50 83.20-70.50Q85.80-70.50 87.50-70.60Q89.20-70.70 90.70-70.80M20.80-70.80L20.80-68.80Q18.20-68.60 17.05-67.80Q15.90-67 15.95-65.25Q16-63.50 17-60.40L32.50-13.10L30-10.60L44-55.30L45.50-52.90L29 0.50Q28.80 0.50 28.60 0.50Q28.40 0.50 28.20 0.50Q28 0.50 27.80 0.50Q27.60 0.50 27.40 0.50L6.20-62.40Q4.90-66.30 2.90-67.50Q0.90-68.70-0.70-68.80L-0.70-70.80Q1.30-70.70 4.25-70.60Q7.20-70.50 10-70.50Q13.30-70.50 16.15-70.60Q19-70.70 20.80-70.80","M120.20-70.80L120.20-68.80Q116.80-68.70 115.05-68.05Q113.30-67.40 112.70-65.65Q112.10-63.90 112.10-60.20L112.10-10.60Q112.10-7 112.70-5.20Q113.30-3.40 115.05-2.80Q116.80-2.20 120.20-2L120.20 0Q117.90-0.20 114.45-0.25Q111-0.30 107.50-0.30Q103.60-0.30 100.20-0.25Q96.80-0.20 94.70 0L94.70-2Q98.10-2.20 99.85-2.80Q101.60-3.40 102.20-5.20Q102.80-7 102.80-10.60L102.80-60.20Q102.80-63.90 102.20-65.65Q101.60-67.40 99.85-68.05Q98.10-68.70 94.70-68.80L94.70-70.80Q96.80-70.70 100.20-70.60Q103.60-70.50 107.50-70.50Q111-70.50 114.45-70.60Q117.90-70.70 120.20-70.80","M215.10-70.80L215.10-68.80Q213.20-68.40 210.90-66.55Q208.60-64.70 207.20-60.10L188.30 0.50Q188.10 0.50 187.90 0.50Q187.70 0.50 187.50 0.50Q187.30 0.50 187.10 0.50Q186.90 0.50 186.70 0.50L165.50-62.40Q164.20-66.30 162.60-67.50Q161-68.70 159.60-68.80L159.60-70.80Q161.40-70.70 164.10-70.60Q166.80-70.50 169.30-70.50Q173.20-70.50 176.60-70.60Q180-70.70 182.10-70.80L182.10-68.80Q179.10-68.70 177.35-68.20Q175.60-67.70 175.35-66Q175.10-64.30 176.30-60.40L191.20-14.30L189.80-13.10L203-54.60Q204.80-60.10 204.65-63.15Q204.50-66.20 202.40-67.45Q200.30-68.70 196.10-68.80L196.10-70.80Q199-70.70 202-70.60Q205-70.50 207.60-70.50Q210.20-70.50 211.90-70.60Q213.60-70.70 215.10-70.80M145.20-70.80L145.20-68.80Q142.60-68.60 141.45-67.80Q140.30-67 140.35-65.25Q140.40-63.50 141.40-60.40L156.90-13.10L154.40-10.60L168.40-55.30L169.90-52.90L153.40 0.50Q153.20 0.50 153 0.50Q152.80 0.50 152.60 0.50Q152.40 0.50 152.20 0.50Q152 0.50 151.80 0.50L130.60-62.40Q129.30-66.30 127.30-67.50Q125.30-68.70 123.70-68.80L123.70-70.80Q125.70-70.70 128.65-70.60Q131.60-70.50 134.40-70.50Q137.70-70.50 140.55-70.60Q143.40-70.70 145.20-70.80","M269-70.80Q268.60-67.30 268.45-64Q268.30-60.70 268.30-59Q268.30-57.20 268.40-55.55Q268.50-53.90 268.60-52.80L266.30-52.80Q265.70-58.70 264.60-62.15Q263.50-65.60 260.85-67.05Q258.20-68.50 252.90-68.50L244.60-68.50Q241.20-68.50 239.45-67.95Q237.70-67.40 237.10-65.65Q236.50-63.90 236.50-60.20L236.50-10.60Q236.50-7 237.10-5.20Q237.70-3.40 239.45-2.85Q241.20-2.30 244.60-2.30L251.90-2.30Q258.20-2.30 261.45-4Q264.70-5.70 266.15-9.55Q267.60-13.40 268.30-20L270.60-20Q270.30-17.30 270.30-12.80Q270.30-10.90 270.45-7.35Q270.60-3.80 271 0Q265.90-0.20 259.50-0.25Q253.10-0.30 248.10-0.30Q245.90-0.30 242.45-0.30Q239-0.30 235-0.25Q231-0.20 226.90-0.15Q222.80-0.10 219.10 0L219.10-2Q222.50-2.20 224.25-2.80Q226-3.40 226.60-5.20Q227.20-7 227.20-10.60L227.20-60.20Q227.20-63.90 226.60-65.65Q226-67.40 224.25-68.05Q222.50-68.70 219.10-68.80L219.10-70.80Q222.80-70.70 226.90-70.65Q231-70.60 235-70.55Q239-70.50 242.45-70.50Q245.90-70.50 248.10-70.50Q252.70-70.50 258.55-70.55Q264.40-70.60 269-70.80M233.50-36.60L251.80-36.60Q251.80-36.60 251.80-35.60Q251.80-34.60 251.80-34.60L233.50-34.60Q233.50-34.60 233.50-35.60Q233.50-36.60 233.50-36.60M252.40-49.80L254.70-49.80Q254.30-44.10 254.35-41.10Q254.40-38.10 254.40-35.60Q254.40-33.10 254.50-30.10Q254.60-27.10 255-21.40L252.70-21.40Q252.30-24.60 251.75-27.65Q251.20-30.70 249.35-32.65Q247.50-34.60 243.10-34.60L243.10-36.60Q246.40-36.60 248.15-37.95Q249.90-39.30 250.70-41.40Q251.50-43.50 251.80-45.75Q252.10-48 252.40-49.80","M342.80-70.80L342.80-68.80Q339.40-68.70 337.65-67.80Q335.90-66.90 335.30-64.90Q334.70-62.90 334.70-59.20L334.70 0.50Q334.10 0.50 333.55 0.50Q333 0.50 332.40 0.50L290.40-64.40L290.40-11.60Q290.40-8 291.05-5.95Q291.70-3.90 293.65-3.05Q295.60-2.20 299.50-2L299.50 0Q297.70-0.20 294.80-0.25Q291.90-0.30 289.30-0.30Q286.80-0.30 284.25-0.25Q281.70-0.20 280 0L280-2Q283.40-2.20 285.15-3.05Q286.90-3.90 287.50-5.95Q288.10-8 288.10-11.60L288.10-60.20Q288.10-63.90 287.50-65.65Q286.90-67.40 285.15-68.05Q283.40-68.70 280-68.80L280-70.80Q281.70-70.70 284.25-70.60Q286.80-70.50 289.30-70.50Q291.50-70.50 293.50-70.60Q295.50-70.70 297.10-70.80L332.40-16.40L332.40-59.20Q332.40-62.90 331.75-64.90Q331.10-66.90 329.15-67.80Q327.20-68.70 323.30-68.80L323.30-70.80Q325.10-70.70 328.05-70.60Q331-70.50 333.50-70.50Q336.10-70.50 338.65-70.60Q341.20-70.70 342.80-70.80","M405.60-70.80Q405.20-67 405.05-63.45Q404.90-59.90 404.90-58Q404.90-55.60 405-53.50Q405.10-51.40 405.20-49.80L402.90-49.80Q402.20-56.80 401-60.85Q399.80-64.90 396.80-66.70Q393.80-68.50 387.50-68.50L382.10-68.50L382.10-11.60Q382.10-7.60 382.85-5.60Q383.60-3.60 385.80-2.90Q388-2.20 392.20-2L392.20 0Q389.60-0.20 385.60-0.25Q381.60-0.30 377.50-0.30Q373-0.30 369.05-0.25Q365.10-0.20 362.70 0L362.70-2Q366.90-2.20 369.10-2.90Q371.30-3.60 372.05-5.60Q372.80-7.60 372.80-11.60L372.80-68.50L367.40-68.50Q361.20-68.50 358.15-66.70Q355.10-64.90 353.90-60.85Q352.70-56.80 352-49.80L349.70-49.80Q349.90-51.40 349.95-53.50Q350-55.60 350-58Q350-59.90 349.85-63.45Q349.70-67 349.30-70.80Q353.50-70.70 358.45-70.60Q363.40-70.50 368.40-70.50Q373.40-70.50 377.50-70.50Q381.60-70.50 386.55-70.50Q391.50-70.50 396.50-70.60Q401.50-70.70 405.60-70.80","M412.70-68.80L412.70-70.80Q414.80-70.70 418.20-70.60Q421.60-70.50 424.90-70.50Q429.60-70.50 433.90-70.60Q438.20-70.70 440-70.70Q448.10-70.70 453.45-68.40Q458.80-66.10 461.45-62.15Q464.10-58.20 464.10-53.30Q464.10-50.30 462.90-46.90Q461.70-43.50 458.75-40.50Q455.80-37.50 450.70-35.55Q445.60-33.60 437.80-33.60L428.20-33.60L428.20-35.60L436.80-35.60Q443.90-35.60 447.65-37.85Q451.40-40.10 452.75-43.85Q454.10-47.60 454.10-52.20Q454.10-60.10 450.35-64.45Q446.60-68.80 437.50-68.80Q432.90-68.80 431.50-67.10Q430.10-65.40 430.10-60.20L430.10-10.60Q430.10-7 430.70-5.20Q431.30-3.40 433.05-2.80Q434.80-2.20 438.20-2L438.20 0Q435.90-0.20 432.45-0.25Q429-0.30 425.50-0.30Q421.60-0.30 418.20-0.25Q414.80-0.20 412.70 0L412.70-2Q416.10-2.20 417.85-2.80Q419.60-3.40 420.20-5.20Q420.80-7 420.80-10.60L420.80-60.20Q420.80-63.90 420.20-65.65Q419.60-67.40 417.85-68.05Q416.10-68.70 412.70-68.80M428.80-33.60L428.60-35.30Q434-35.10 437.10-34.85Q440.20-34.60 442.15-34.40Q444.10-34.20 445.90-33.90Q452.60-32.80 455.55-29.85Q458.50-26.90 459.90-20.70L462.40-10.50Q463.40-6.10 464.45-4.15Q465.50-2.20 467.70-2.30Q469.40-2.40 470.55-3.40Q471.70-4.40 473-6.10L474.50-5Q472.40-1.90 470.15-0.25Q467.90 1.40 463.80 1.40Q460.10 1.40 457.30-0.80Q454.50-3 453.10-9.40L450.90-19.40Q450-23.70 448.85-26.85Q447.70-30 445.65-31.80Q443.60-33.60 439.60-33.60","M505.60-71.30L530-8.40Q531.50-4.60 533.40-3.35Q535.30-2.10 536.90-2L536.90 0Q534.90-0.20 532-0.25Q529.10-0.30 526.20-0.30Q522.30-0.30 518.90-0.25Q515.50-0.20 513.40 0L513.40-2Q518.50-2.20 519.90-3.75Q521.30-5.30 519.30-10.40L500.70-60.10L502.30-61.40L484.90-16.20Q483.30-12.20 483-9.45Q482.70-6.70 483.55-5.10Q484.40-3.50 486.45-2.80Q488.50-2.10 491.60-2L491.60 0Q488.80-0.20 485.75-0.25Q482.70-0.30 480.10-0.30Q477.60-0.30 475.85-0.25Q474.10-0.20 472.60 0L472.60-2Q474.60-2.50 476.70-4.35Q478.80-6.20 480.50-10.70L504-71.30Q504.40-71.30 504.80-71.30Q505.20-71.30 505.60-71.30M489-28.80L517.80-28.80L517.80-26.80L488-26.80","M572.40-72.20Q579-72.20 583.25-70.25Q587.50-68.30 590.80-65.70Q592.80-64.20 593.85-65.35Q594.90-66.50 595.30-70.80L597.60-70.80Q597.40-67.10 597.30-61.80Q597.20-56.50 597.20-47.80L594.90-47.80Q594.20-52.10 593.60-54.65Q593-57.20 592.15-59Q591.30-60.80 589.90-62.60Q586.80-66.70 582.10-68.55Q577.40-70.40 572.20-70.40Q567.30-70.40 563.35-67.95Q559.40-65.50 556.55-60.90Q553.70-56.30 552.15-49.80Q550.60-43.30 550.60-35.20Q550.60-26.80 552.30-20.35Q554-13.90 557.05-9.50Q560.10-5.10 564.25-2.85Q568.40-0.60 573.20-0.60Q577.70-0.60 582.60-2.40Q587.50-4.20 590.30-8.20Q592.50-11.10 593.35-14.50Q594.20-17.90 594.90-24L597.20-24Q597.20-14.90 597.30-9.35Q597.40-3.80 597.60 0L595.30 0Q594.90-4.30 593.95-5.40Q593-6.50 590.80-5.10Q587.10-2.50 582.95-0.55Q578.80 1.40 572.30 1.40Q562.80 1.40 555.65-2.90Q548.50-7.20 544.55-15.30Q540.60-23.40 540.60-34.80Q540.60-46 544.70-54.40Q548.80-62.80 555.95-67.50Q563.10-72.20 572.40-72.20","M665.60-70.80L665.60-68.80Q662.50-68.40 659.60-66.80Q656.70-65.20 653.80-61.50L634.50-36.80L636.70-41.70L660.70-8.10Q662.40-5.60 664.40-4.20Q666.40-2.80 669.50-2L669.50 0Q667.10-0.20 663.55-0.25Q660-0.30 657.50-0.30Q655.80-0.30 653.35-0.25Q650.90-0.20 647.20 0L647.20-2Q650.60-2.20 651.50-3.20Q652.40-4.20 650.80-6.50L636.20-28.50Q634.20-31.60 632.65-33.15Q631.10-34.70 629.45-35.20Q627.80-35.70 625.30-35.80L625.30-37.80Q629.50-37.90 632.35-39.45Q635.20-41 637.10-43.40L646.70-55.60Q650-59.80 651.20-62.70Q652.40-65.60 651.10-67.15Q649.80-68.70 645.60-68.80L645.60-70.80Q647.50-70.70 649.50-70.65Q651.50-70.60 653.45-70.55Q655.40-70.50 657.10-70.50Q659.70-70.50 661.90-70.60Q664.10-70.70 665.60-70.80M633.80-70.80L633.80-68.80Q630.40-68.70 628.65-68.05Q626.90-67.40 626.30-65.65Q625.70-63.90 625.70-60.20L625.70-10.60Q625.70-7 626.30-5.20Q626.90-3.40 628.65-2.80Q630.40-2.20 633.80-2L633.80 0Q631.50-0.20 628.05-0.25Q624.60-0.30 621.10-0.30Q617.20-0.30 613.80-0.25Q610.40-0.20 608.30 0L608.30-2Q611.70-2.20 613.45-2.80Q615.20-3.40 615.80-5.20Q616.40-7 616.40-10.60L616.40-60.20Q616.40-63.90 615.80-65.65Q615.20-67.40 613.45-68.05Q611.70-68.70 608.30-68.80L608.30-70.80Q610.40-70.70 613.80-70.60Q617.20-70.50 621.10-70.50Q624.60-70.50 628.05-70.60Q631.50-70.70 633.80-70.80"]};var Od="data:image/jpeg;base64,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";var zs=14747136,Al=window.matchMedia("(prefers-reduced-motion: reduce)").matches,ni=window.matchMedia("(max-width: 900px)").matches,Un='"Unbounded", "Arial Black", Arial, sans-serif',kd='"Manrope", "Segoe UI", Arial, sans-serif';function Cl(i,{fov:t=35,maxDpr:e=2,bloom:n=null,clear:s=0,shadows:r=!1}={}){let a=document.createElement("canvas");a.setAttribute("aria-hidden","true");let o;try{o=new gl({canvas:a,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return null}if(!o.getContext())return null;o.setPixelRatio(Math.min(window.devicePixelRatio||1,ni?1.5:e)),o.toneMapping=zi,o.toneMappingExposure=1.05,o.outputColorSpace=Ee,r&&(o.shadowMap.enabled=!0,o.shadowMap.type=Oi);let l=new Ii,c=new Ls(o);l.environment=c.fromScene(new yl,.04).texture;let h=new De(t,1,.1,200);i.appendChild(a);let d=null;if(n&&!ni){o.setClearColor(s,1);let N=new Se(4,4,{type:Ae,samples:4});d=new Sl(o,N),d.addPass(new bl(l,h)),d.addPass(new Fs(new ct(256,256),n.strength,n.radius,n.threshold)),d.addPass(new Tl)}let u={x:0,y:0,tx:0,ty:0};window.addEventListener("pointermove",N=>{let Q=i.getBoundingClientRect();N.clientY<Q.top||N.clientY>Q.bottom||(u.tx=Math.max(-1,Math.min(1,(N.clientX-Q.left)/Q.width*2-1)),u.ty=Math.max(-1,Math.min(1,(N.clientY-Q.top)/Q.height*2-1)))},{passive:!0});let f=null;function g(){let N=a.clientWidth,Q=a.clientHeight;!N||!Q||(o.setSize(N,Q,!1),d&&(d.setPixelRatio(o.getPixelRatio()),d.setSize(N,Q)),h.aspect=N/Q,f?f(N,Q):h.updateProjectionMatrix(),D())}new ResizeObserver(g).observe(a);let x=!1,m=!1,p=0,M=o.getContext();function T(){let N=M.drawingBufferWidth,Q=M.drawingBufferHeight;if(N<8||Q<8)return;p++;let P=new Uint8Array(N*Q*4);try{M.readPixels(0,0,N,Q,M.RGBA,M.UNSIGNED_BYTE,P)}catch{return y()}let J=0;for(let st=3;st<P.length;st+=28)P[st]>8&&P[st-3]+P[st-2]+P[st-1]>45&&J++;if(J>N*Q/7*.02){x=!0,i.classList.add("is-3d");return}p>=40&&y()}function y(){m=!0,E=!1,w&&cancelAnimationFrame(w),i.classList.remove("is-3d"),a.remove();try{o.dispose()}catch{}}a.addEventListener("webglcontextlost",N=>{N.preventDefault(),y()});let E=!0,w=0,_=null,S=performance.now(),B=0;function L(N){if(w=0,m)return;let Q=Math.max(0,Math.min((N-S)/1e3,.05));S=N,B+=Q,u.x+=(u.tx-u.x)*.05,u.y+=(u.ty-u.y)*.05,_&&_(B,Q,u),d?d.render(Q):o.render(l,h),x||T(),!m&&(E&&!Al||!x&&p<40)&&(w=requestAnimationFrame(L))}function D(){!w&&!m&&(S=performance.now(),w=requestAnimationFrame(L))}return new IntersectionObserver(N=>{E=N[0].isIntersecting,E&&D()}).observe(i),document.addEventListener("visibilitychange",()=>{!document.hidden&&E&&D()}),g(),D(),{scene:l,camera:h,renderer:o,host:i,canvas:a,set onTick(N){_=N},set onResize(N){f=N,g()},kick(){D()},settle(N){Al&&_&&(_(N,N,u),D())}}}var hx=()=>new Pn({color:zs,metalness:.7,roughness:.25,clearcoat:1,clearcoatRoughness:.12,emissive:2752512}),ux=()=>new Pn({color:16777215,metalness:1,roughness:.12,clearcoat:1}),dx=()=>new ze({color:723726,metalness:.35,roughness:.55,envMapIntensity:.3}),Os=()=>new Pn({color:986898,metalness:.85,roughness:.3,clearcoat:1,clearcoatRoughness:.25}),oh=ni?1:2;function Dn(i,t,e,n,s=1){let r=document.createElement("canvas");r.width=i*s,r.height=t*s;let a=r.getContext("2d");a.scale(s,s),e(a,i,t);let o=new Li(r);return o.colorSpace=Ee,o.anisotropy=8,n&&(o.wrapS=o.wrapT=hi),o}function lh(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}function wl(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.lineTo(t+n,e),i.lineTo(t+n-r,e+s),i.lineTo(t,e+s),i.closePath()}function ch(i,t,e){let n=i.createLinearGradient(0,t,0,e);return n.addColorStop(0,"#fff"),n.addColorStop(.4,"#d6d6dc"),n.addColorStop(.5,"#85858e"),n.addColorStop(.62,"#f2f2f5"),n.addColorStop(1,"#a9a9b1"),n}var $e={};function uh(){return $e.banner||($e.banner=Dn(512,512,(i,t,e)=>{let n=i.createLinearGradient(0,0,t,e);n.addColorStop(0,"#ff2a1a"),n.addColorStop(1,"#5c0200"),i.fillStyle=n,i.fillRect(0,0,t,e),i.strokeStyle="rgba(255,255,255,.12)",i.lineWidth=6;for(let s=0;s<14;s++)i.beginPath(),i.moveTo(-40+s*50,e),i.lineTo(200+s*50,0),i.stroke();i.fillStyle="#fff",i.font=`800 40px ${Un}`,i.fillText("\u0421\u041A\u0418\u0414\u041A\u0410",40,96),i.save(),i.transform(1,0,-.14,1,20,0),i.fillStyle=ch(i,140,300),i.font=`900 150px ${Un}`,i.fillText("-30%",26,290),i.restore(),i.fillStyle="rgba(255,255,255,.85)",i.font=`700 28px ${kd}`,i.fillText("\u043D\u0430 \u0432\u0441\u044E \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E",42,346),i.fillStyle="#fff",wl(i,40,386,250,70,16),i.fill(),i.fillStyle="#e10600",i.font=`800 30px ${Un}`,i.fillText("\u041A\u0423\u041F\u0418\u0422\u042C",82,433);for(let s=0;s<16;s++)i.fillStyle=s%2?"#fff":"#e10600",i.fillRect(s*32,e-16,32,16)},!1,oh),$e.card=Dn(384,512,(i,t,e)=>{i.fillStyle="#0c0c0f",i.fillRect(0,0,t,e),i.strokeStyle="rgba(255,255,255,.035)",i.lineWidth=3;for(let a=-30;a<40;a++)i.beginPath(),i.moveTo(a*12,0),i.lineTo(a*12+300,e),i.stroke();let n=i.createRadialGradient(t/2,250,10,t/2,250,200);n.addColorStop(0,"rgba(225,6,0,.55)"),n.addColorStop(1,"rgba(225,6,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,e);let s=150,r=i.createLinearGradient(s,0,s+84,0);r.addColorStop(0,"#8f0400"),r.addColorStop(.45,"#ff3b30"),r.addColorStop(1,"#7a0300"),i.fillStyle=ch(i,112,152),lh(i,s+22,112,40,42,6),i.fill(),i.fillStyle=r,lh(i,s,150,84,178,22),i.fill(),i.fillStyle="#fff",lh(i,s+14,206,56,64,6),i.fill(),i.fillStyle="#e10600",i.font=`900 26px ${Un}`,i.textAlign="center",i.fillText("W",s+42,248),i.textAlign="left",i.fillStyle="#e10600",wl(i,20,24,96,38,10),i.fill(),i.fillStyle="#fff",i.font=`800 18px ${Un}`,i.fillText("\u0425\u0418\u0422",44,50),[176,232,288].forEach(a=>{i.fillStyle="#e10600",wl(i,268,a-14,28,28,6),i.fill(),i.strokeStyle="#fff",i.lineWidth=4,i.beginPath(),i.moveTo(275,a),i.lineTo(281,a+6),i.lineTo(291,a-6),i.stroke(),i.fillStyle="rgba(255,255,255,.6)",i.fillRect(304,a-5,56,10)}),i.fillStyle="#fff",i.font=`800 28px ${Un}`,i.fillText("\u041D\u0410\u0417\u0412\u0410\u041D\u0418\u0415",20,392),i.fillStyle="rgba(255,255,255,.45)",i.fillRect(20,410,230,10),i.fillStyle="#e10600",wl(i,20,438,190,50,14),i.fill(),i.fillStyle="#fff",i.font=`800 26px ${Un}`,i.fillText("1 990 \u20BD",44,473)},!1,oh),$e.video=Dn(640,360,(i,t,e)=>{i.fillStyle="#060607",i.fillRect(0,0,t,e);let n=i.createRadialGradient(t/2,e/2,10,t/2,e/2,330);n.addColorStop(0,"rgba(225,6,0,.5)"),n.addColorStop(1,"rgba(225,6,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,e),i.strokeStyle="rgba(255,255,255,.1)",i.lineWidth=2;for(let s=0;s<9;s++)i.beginPath(),i.moveTo(0,40+s*30),i.lineTo(t,20+s*30),i.stroke();i.save(),i.transform(1,0,-.14,1,24,0),i.fillStyle=ch(i,90,170),i.font=`900 78px ${Un}`,i.textAlign="center",i.fillText("MOTION",t/2,168),i.restore(),i.fillStyle="rgba(255,255,255,.18)",i.fillRect(40,300,t-80,8),i.fillStyle="#e10600",i.fillRect(40,300,260,8),[120,210,300,430,520].forEach((s,r)=>{i.fillStyle=r%2?"#fff":"#e10600",i.save(),i.translate(s,268),i.rotate(Math.PI/4),i.fillRect(-7,-7,14,14),i.restore()})},!1,oh),$e.logo=new Nr().load(Od),$e.logo.colorSpace=Ee,$e.logo.anisotropy=8,$e.kerb=Dn(128,16,(i,t,e)=>{i.fillStyle="#e10600",i.fillRect(0,0,64,e),i.fillStyle="#f2f2f4",i.fillRect(64,0,64,e)},!0),$e.kerbV=Dn(16,128,(i,t,e)=>{i.fillStyle="#d40500",i.fillRect(0,0,t,64),i.fillStyle="#cfcfd4",i.fillRect(0,64,t,64)},!0),$e.road=Dn(128,256,(i,t,e)=>{i.fillStyle="#18181c",i.fillRect(0,0,t,e);for(let n=0;n<1400;n++){let s=20+Math.random()*30;i.fillStyle=`rgba(${s},${s},${s+4},.6)`,i.fillRect(Math.random()*t,Math.random()*e,1.5,1.5)}i.fillStyle="#e10600",i.fillRect(4,0,4,e),i.fillRect(t-8,0,4,e),i.fillStyle="#f4f4f6",i.fillRect(t/2-3,0,6,e*.45)},!0),$e.glow=Dn(128,256,(i,t,e)=>{i.fillStyle="#000",i.fillRect(0,0,t,e),i.fillStyle="#ff1a0a",i.fillRect(4,0,4,e),i.fillRect(t-8,0,4,e),i.fillStyle="#555",i.fillRect(t/2-3,0,6,e*.45)},!0),$e.glow.colorSpace=Ee,$e.check=Dn(64,16,i=>{for(let t=0;t<8;t++)for(let e=0;e<2;e++)i.fillStyle=(t+e)%2?"#111":"#f4f4f6",i.fillRect(t*8,e*8,8,8)},!0),$e.check.magFilter=we),$e}function Rl(i,t="rgba(225,6,0,1)",e=.5){let n=Dn(128,128,r=>{let a=r.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,t),a.addColorStop(.35,t.replace(/[\d.]+\)$/,".35)")),a.addColorStop(1,t.replace(/[\d.]+\)$/,"0)")),r.fillStyle=a,r.fillRect(0,0,128,128)}),s=new _s(new Pi({map:n,transparent:!0,opacity:e,depthWrite:!1,blending:Jn}));return s.scale.set(i,i,1),s}function hh(i,t,e,n=.08,s=.55){let r=new Fe;r.add(new $t(new sa(t+.1,e+.1,n,4,.035),Os()));let a=new Pn({map:i,emissiveMap:i,emissive:16777215,emissiveIntensity:s,roughness:.5,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:.25}),o=new $t(new In(t,e),a);o.position.z=n/2+.002,r.add(o);let l=new $t(new In(t,e),a);l.rotation.y=Math.PI,l.position.z=-n/2-.002,r.add(l);let c=new $t(new Be(t+.12,.03,n+.02),new Oe({color:zs}));return c.position.y=-(e+.1)/2,r.add(c),r.userData.face=a,r}function fx(i,t,e=.04,n=16724770){let s=new xe,r=new Float32Array(i*3),a=new Float32Array(i);for(let l=0;l<i;l++)r[l*3]=(Math.random()-.5)*t,r[l*3+1]=Math.random()*t*.4,r[l*3+2]=(Math.random()-.5)*t,a[l]=.1+Math.random()*.3;s.setAttribute("position",new qe(r,3));let o=new gr(s,new ys({color:n,size:e,transparent:!0,opacity:.75,depthWrite:!1,blending:Jn}));return o.userData.update=l=>{for(let c=0;c<i;c++)r[c*3+1]+=a[c]*l,r[c*3+1]>t*.4&&(r[c*3+1]=0);s.attributes.position.needsUpdate=!0},o}function Bs(i,t,e,n,{segs:s=600,y:r=0,vScale:a=1}={}){let o=i.getLength(),l=[],c=[],h=[],d=new U(0,1,0);for(let f=0;f<=s;f++){let g=f/s,x=i.getPointAt(g%1),m=i.getTangentAt(g%1),p=new U().crossVectors(m,d).normalize(),M=x.clone().addScaledVector(p,e-t/2),T=x.clone().addScaledVector(p,e+t/2);l.push(M.x,M.y+r,M.z,T.x,T.y+r,T.z);let y=g*o*a;if(c.push(0,y,1,y),f<s){let E=f*2;h.push(E,E+1,E+2,E+1,E+3,E+2)}}let u=new xe;return u.setAttribute("position",new re(l,3)),u.setAttribute("uv",new re(c,2)),u.setIndex(h),u.computeVertexNormals(),new $t(u,n)}function px(i){let t=Cl(i,{fov:34,maxDpr:1.75,bloom:{strength:.7,radius:.25,threshold:1.45},clear:197380});if(!t)return;let{scene:e,camera:n}=t,s=uh();e.fog=new lr(197380,20,48),e.add(new Di(16777215,2228224,.25));let r=new _i(16777215,1.1);r.position.set(6,10,6),e.add(r);let a=new Yn(zs,90,26);a.position.set(-4,3,2),e.add(a);let o=[[-6.5,0],[-5.6,-3.4],[-2.2,-4.6],[1.4,-3.4],[4.4,-4.6],[7.2,-2.4],[7,1.6],[3.8,2.8],[1,1.4],[-2,3.8],[-5.4,3.2]].map(([yt,Et],j)=>new U(yt,Math.sin(j*1.7)*.25,Et)),l=new di(o,!0,"catmullrom",.5),c=new ze({map:s.road,roughness:.9,metalness:0,envMapIntensity:.12,emissive:16777215,emissiveMap:s.glow,emissiveIntensity:ni?1.1:3.2}),h=Bs(l,1.15,0,c,{vScale:.6});e.add(h);let d=new ze({map:s.kerbV,roughness:.8,envMapIntensity:.15,emissive:16777215,emissiveMap:s.kerbV,emissiveIntensity:.05});e.add(Bs(l,.16,-.66,d,{y:.012,vScale:2.2})),e.add(Bs(l,.16,.66,d,{y:.012,vScale:2.2}));let u=new $t(new vr(40,64),new ze({color:460554,roughness:.9}));u.rotation.x=-Math.PI/2,u.position.y=-.45,e.add(u);let f=new Br(60,60,3801088,1703936);f.position.y=-.44,e.add(f);let g=new Fe,x=l.getPointAt(.33),m=l.getTangentAt(.33);g.position.copy(x),g.lookAt(x.clone().add(m)),[-1,1].forEach(yt=>{let Et=new $t(new Be(.16,1.7,.16),Os());Et.position.set(yt*1.05,.85,0),g.add(Et)});let p=new $t(new Be(2.4,.5,.18),Os());p.position.y=1.75,g.add(p);let M=new $t(new In(2.3,.14),new Oe({map:s.check,side:ke}));s.check.repeat.set(6,1),M.position.set(0,1.46,.1),g.add(M);let T=hh(s.logo,.9,.9,.08,.7);T.position.set(0,2.5,0),g.add(T);let y=new $t(new Be(2.3,.06,.2),new Oe({color:16722458}));y.position.set(0,2.02,0),g.add(y),e.add(g);let E=[[s.banner,1.5,1.5,.16,1],[s.card,1.2,1.6,.5,-1],[s.video,2.1,1.18,.72,1]],w=new U(.6,0,-.6),_=1.3,S=14,B=new U(w.x+Math.sin(_)*S,0,w.z+Math.cos(_)*S);E.forEach(([yt,Et,j,vt,Tt])=>{let Y=l.getPointAt(vt),O=l.getTangentAt(vt),I=new U().crossVectors(O,new U(0,1,0)).normalize().multiplyScalar(Tt*1.6),C=new Fe,G=hh(yt,Et,j);G.position.y=.9+j/2,C.add(G);let ot=new $t(new Cn(.04,.05,.9+.05,12),Os());ot.position.y=.45,C.add(ot),C.position.copy(Y).add(I),C.lookAt(B.x,C.position.y,B.z),e.add(C)});let L=[],D=46;for(let yt=0;yt<8;yt++){let Et=yt%2===0,j=new xe,vt=new Float32Array((D+1)*2*3),Tt=new Float32Array((D+1)*2*3),Y=[];for(let G=0;G<D;G++){let ot=G*2;Y.push(ot,ot+1,ot+2,ot+1,ot+3,ot+2)}j.setAttribute("position",new qe(vt,3)),j.setAttribute("color",new qe(Tt,3)),j.setIndex(Y);let O=new Gt(Et?16777215:16718346).multiplyScalar(ni?1:2.6);for(let G=0;G<=D;G++){let ot=Math.pow(1-G/D,1.6);for(let ft=0;ft<2;ft++)Tt.set([O.r*ot,O.g*ot,O.b*ot],(G*2+ft)*3)}let I=new $t(j,new Oe({vertexColors:!0,transparent:!0,blending:Jn,depthWrite:!1,side:ke}));I.frustumCulled=!1,e.add(I);let C=Rl(.55,Et?"rgba(255,255,255,1)":"rgba(255,40,20,1)",.9);e.add(C),L.push({mesh:I,pos:vt,spark:C,s:yt/8,v:.045+yt%3*.012,lane:yt%2?.27:-.27,len:.085})}let N=new U(0,1,0),Q=new U,P=new U,J=new U;function st(yt){for(let Et=0;Et<=D;Et++){let j=yt.s-Et/D*yt.len;j-=Math.floor(j),l.getPointAt(j,Q),l.getTangentAt(j,P),J.crossVectors(P,N).normalize();let vt=.05*(1-Et/D)+.008,Tt=Q.x+J.x*yt.lane,Y=Q.z+J.z*yt.lane,O=Q.y+.06;yt.pos.set([Tt-J.x*vt,O,Y-J.z*vt,Tt+J.x*vt,O,Y+J.z*vt],Et*6),Et===0&&yt.spark.position.set(Tt,O+.03,Y)}yt.mesh.geometry.attributes.position.needsUpdate=!0}let q=new Oe({color:new Gt(16774118).multiplyScalar(ni?1:4)}),$=[];[.06,.27,.41,.6,.86,.95].forEach((yt,Et)=>{let j=l.getPointAt(yt),vt=l.getTangentAt(yt),Tt=new U().crossVectors(vt,new U(0,1,0)).normalize().multiplyScalar(Et%2?1.05:-1.05),Y=new Fe;Y.position.copy(j).add(Tt);let O=new $t(new Cn(.025,.035,1.35,8),Os());O.position.y=.67,Y.add(O);let I=new $t(new Be(.34,.04,.04),Os());I.position.set(0,1.33,0),Y.add(I);let C=new $t(new Be(.16,.05,.1),q);C.position.set(0,1.3,0),Y.add(C),Y.lookAt(j.x,Y.position.y,j.z),I.position.z=0,I.rotation.y=Math.PI/2,C.position.z=.15,I.position.z=.08;let G=Rl(.9,"rgba(255,236,214,1)",.55);G.position.set(0,1.28,.15),Y.add(G),$.push(G),e.add(Y)});let it=fx(160,22,.05);e.add(it);let rt=new U,pt={x:0,y:0};t.onResize=(yt,Et)=>{let j=yt/Et<1.05;n.fov=j?48:34,pt=j?{x:0,y:Et*.2}:{x:-yt*.19,y:Et*.04},n.setViewOffset(yt,Et,pt.x,pt.y,yt,Et),n.updateProjectionMatrix()},t.onTick=(yt,Et,j)=>{let vt=_+Math.sin(yt*.08)*.3+j.x*.22;n.position.set(w.x+Math.sin(vt)*S,6.6-j.y*1.1,w.z+Math.cos(vt)*S),n.lookAt(w.x,-.2,w.z),L.forEach(Tt=>{Tt.s=(Tt.s+Tt.v*Et)%1,st(Tt)}),y.material.color.setRGB(2.6+Math.sin(yt*6)*.5,.12,.05),T.getWorldPosition(rt),T.lookAt(n.position.x,rt.y,n.position.z),a.intensity=80+Math.sin(yt*2)*15,$.forEach((Tt,Y)=>{Tt.material.opacity=.5+Math.sin(yt*3+Y*2)*.05}),it.userData.update(Et)},t.settle(3)}function mx(i){let t=Cl(i,{fov:32});if(!t)return;let{scene:e,camera:n}=t,s=uh();n.position.set(0,2.4,8.6),n.lookAt(0,1.15,0),e.add(new Di(16777215,2097152,.35));let r=new Dr(16777215,70,20,.5,.6);r.position.set(0,7,4),r.target.position.set(0,1,0),e.add(r,r.target);let a=new Yn(zs,60,14);a.position.set(-3,1,2),e.add(a);let o=Rl(7,"rgba(225,6,0,1)",.45);o.position.set(0,.2,-.5),e.add(o);let l=new Fe;e.add(l);let c=new $t(new Cn(2.7,2.85,.32,96),dx());c.position.y=.16,l.add(c);let h=new $t(new Rr(2.72,.035,12,160),new Oe({color:16722458}));h.rotation.x=Math.PI/2,h.position.y=.33,l.add(h);let d=new $t(new Cn(2.86,2.86,.1,96,1,!0),new ze({map:s.kerb,roughness:.8,envMapIntensity:.2,emissive:16777215,emissiveMap:s.kerb,emissiveIntensity:.15,side:ke}));s.kerb.repeat.set(24,1),d.position.y=.06,d.visible=!1;let u=new Fe;u.position.y=.33,l.add(u);let f=[[s.banner,1.55,1.55],[s.card,1.25,1.67],[s.video,2.05,1.15]],g=[];f.forEach(([B,L,D],N)=>{let Q=N/3*Math.PI*2,P=hh(B,L,D);P.position.set(Math.sin(Q)*1.25,D/2+.12,Math.cos(Q)*1.25),P.rotation.y=Q,u.add(P),g.push(P)});let x=0,m=0,p=0,M=-99,T=0,y=null,E=0,w=B=>{E=1,p=(B%3+3)%3;let L=-Math.PI*2/3,D=Math.round((m-p*L)/(Math.PI*2));x=p*L+D*Math.PI*2,t.kick()};document.addEventListener("ww:format",B=>{M=T,w(B.detail.index)}),i.addEventListener("pointerdown",B=>{y={x:B.clientX,c:m},i.setPointerCapture(B.pointerId),M=T}),i.addEventListener("pointermove",B=>{y&&(m=x=y.c+(B.clientX-y.x)*.01,t.kick())});let _=()=>{if(!y)return;y=null,M=T;let B=-Math.PI*2/3,L=Math.round(m/B);w(L),document.dispatchEvent(new CustomEvent("ww:format-scene",{detail:{index:p}}))};i.addEventListener("pointerup",_),i.addEventListener("pointercancel",_),i.style.cursor="grab",i.style.touchAction="pan-y";let S=5;t.onTick=(B,L,D)=>{T=B,!y&&!Al&&B-M>9&&B>S&&(S=B+5,w(p+1),document.dispatchEvent(new CustomEvent("ww:format-scene",{detail:{index:p}}))),y||(m+=(x-m)*Math.min(1,L*4)),u.rotation.y=m,l.rotation.y=D.x*.12,E*=Math.exp(-L*1.6),n.position.y=2.4-D.y*.3,n.position.z=8.6-Math.sin(Math.min(E,1)*Math.PI)*.45,r.position.x=Math.sin(B*.5)*2.2,g.forEach((N,Q)=>{let P=N.userData.face;P.emissiveIntensity+=((Q===p?.85:.3)-P.emissiveIntensity)*Math.min(1,L*4)}),n.lookAt(0,1.15,0),h.material.color.setHSL(0,1,.48+Math.sin(B*3)*.06)},t.settle(1)}function gx(i){let t=new Ni;if(i==="0"){Bd(t,-.75,-1.1,1.5,2.2,.7);let e=new rn;Bd(e,-.32,-.62,.64,1.24,.3,!0),t.holes.push(e)}else{t.moveTo(.15,1.1),t.lineTo(.62,1.1),t.lineTo(.62,-.08),t.lineTo(.85,-.08),t.lineTo(.85,-.5),t.lineTo(.62,-.5),t.lineTo(.62,-1.1),t.lineTo(.12,-1.1),t.lineTo(.12,-.5),t.lineTo(-.85,-.5),t.lineTo(-.85,-.12),t.closePath();let e=new rn;e.moveTo(.12,-.08),e.lineTo(.12,.55),e.lineTo(-.36,-.08),e.closePath(),t.holes.push(e)}return t}function Bd(i,t,e,n,s,r,a){a?(i.moveTo(t+r,e),i.quadraticCurveTo(t,e,t,e+r),i.lineTo(t,e+s-r),i.quadraticCurveTo(t,e+s,t+r,e+s),i.lineTo(t+n-r,e+s),i.quadraticCurveTo(t+n,e+s,t+n,e+s-r),i.lineTo(t+n,e+r),i.quadraticCurveTo(t+n,e,t+n-r,e),i.lineTo(t+r,e)):(i.moveTo(t+r,e),i.lineTo(t+n-r,e),i.quadraticCurveTo(t+n,e,t+n,e+r),i.lineTo(t+n,e+s-r),i.quadraticCurveTo(t+n,e+s,t+n-r,e+s),i.lineTo(t+r,e+s),i.quadraticCurveTo(t,e+s,t,e+s-r),i.lineTo(t,e+r),i.quadraticCurveTo(t,e,t+r,e))}function _x(){let i=new Fe,t=new Pn({color:zs,roughness:.4,clearcoat:.6}),e=new Pn({color:16053494,roughness:.4}),n=new $t(new Cn(.05,.28,.8,32,1,!0),t);n.position.y=.45,i.add(n),[.3,.55].forEach(r=>{let a=.28-(r-.05)*.29,o=new $t(new Cn(a-.035,a+.005,.1,32,1,!0),e);o.position.y=r,i.add(o)});let s=new $t(new sa(.7,.07,.7,3,.03),t);return s.position.y=.035,i.add(s),i}function xx(i){let t=Cl(i,{fov:30});if(!t)return;let{scene:e,camera:n}=t,s=uh();e.add(new Di(16777215,2228224,.7));let r=new _i(16777215,1.8);r.position.set(4,8,6),e.add(r);let a=new Yn(zs,70,16);a.position.set(-3,2,3),e.add(a);let o=new di([new U(-9,0,2),new U(-3,0,.6),new U(3,0,-.6),new U(9,0,-2)]),l=Bs(o,1.6,0,new ze({map:s.road,roughness:.9,envMapIntensity:.12,emissive:16777215,emissiveMap:s.glow,emissiveIntensity:1}),{segs:80,vScale:.5});l.position.set(0,-1.3,.8),e.add(l);let c=new ze({map:s.kerbV,roughness:.8,envMapIntensity:.15,emissive:16777215,emissiveMap:s.kerbV,emissiveIntensity:.05});[-.9,.9].forEach(p=>{let M=Bs(o,.2,p,c,{segs:80,y:.01,vScale:2});M.position.copy(l.position),e.add(M)});let h=new Oe({color:0,transparent:!0,opacity:.75}),d=new di([new U(-6,0,1.2),new U(-3,0,.9),new U(-.8,0,1.6),new U(.6,0,2.8)]);[-.18,.18].forEach(p=>{let M=Bs(d,.12,p,h,{segs:60,y:.02});M.position.copy(l.position),e.add(M)});let u=["4","0","4"].map((p,M)=>{let T=new Ss(gx(p),{depth:.55,bevelEnabled:!0,bevelThickness:.07,bevelSize:.05,bevelSegments:4,curveSegments:24});T.center();let y=new $t(T,M===1?ux():hx());return y.position.set((M-1)*2.05,.2,0),e.add(y),y}),f=[[-3.4,-1.3,1.6,0],[3.3,-1.3,1.2,0],[1.3,-1.12,2.6,1]].map(([p,M,T,y])=>{let E=_x();return E.position.set(p,M,T),y&&(E.rotation.set(0,.7,Math.PI/2.1),E.position.y=-1),E.scale.setScalar(.9),e.add(E),E}),g=Dn(128,128,p=>{let M=p.createRadialGradient(64,64,0,64,64,64);M.addColorStop(0,"rgba(200,200,210,.55)"),M.addColorStop(1,"rgba(200,200,210,0)"),p.fillStyle=M,p.fillRect(0,0,128,128)}),x=Array.from({length:7},(p,M)=>{let T=new _s(new Pi({map:g,transparent:!0,depthWrite:!1,opacity:0}));return T.userData.o=M/7,e.add(T),T});e.add(Rl(5.5,"rgba(225,6,0,1)",.35));let m=0;t.onTick=(p,M,T)=>{n.position.set(Math.sin(p*.2)*1.2+T.x*1.4,1.6-T.y*.6,10),n.lookAt(0,-.3,0),!Al&&Math.random()<.006&&(m=.16),m=Math.max(m-M,0),u.forEach((y,E)=>{y.position.y=.2+Math.sin(p*1.3+E*1.2)*.15,y.rotation.y=Math.sin(p*.7+E)*.3,y.rotation.z=E===2?-.12+Math.sin(p)*.03:0,y.position.x=(E-1)*2.05+(m?(Math.random()-.5)*.25:0)}),f[2].rotation.y=.7+Math.sin(p*.9)*.05,x.forEach(y=>{let E=(p*.22+y.userData.o)%1;y.position.set(1.3+E*.6+Math.sin(E*6+y.userData.o*9)*.15,-1+E*1.6,2.4),y.scale.setScalar(.4+E*1.3),y.material.opacity=Math.sin(E*Math.PI)*.35})},t.settle(1)}function yx(i,t){let e=new El().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${i}"/></svg>`),n=[];e.paths.forEach(a=>a.toShapes().forEach(o=>n.push(o)));let s=new Ss(n,{depth:t,bevelEnabled:!0,bevelThickness:1.6,bevelSize:1.1,bevelSegments:3,curveSegments:7});s.computeBoundingBox();let r=new U;return s.boundingBox.getCenter(r),s.translate(-r.x,-r.y,-t),{g:s,c:r}}function zd(i,t){return i.onBeforeCompile=e=>{e.uniforms.uTop=t.top,e.uniforms.uZero=t.zero,e.vertexShader=`varying float vWY;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vWY = (modelMatrix * vec4(transformed, 1.0)).y;`),e.fragmentShader=`uniform float uTop;
uniform float uZero;
varying float vWY;
`+e.fragmentShader.replace("#include <alphatest_fragment>",`  diffuseColor.a *= clamp((vWY - uZero) / (uTop - uZero), 0.0, 1.0);
#include <alphatest_fragment>`)},i}function vx(i){let t=i.closest(".poster"),e=t&&t.querySelector(".poster__words");if(!e)return;let n=Cl(i,{fov:22,maxDpr:2,shadows:!ni});if(!n)return;let{scene:s,camera:r,renderer:a}=n;a.toneMapping=un,s.environment=null,s.add(new Fr(16777215,1.7));let o=new _i(16777215,1.6);o.castShadow=!ni,o.shadow.mapSize.set(2048,1024),o.shadow.radius=6,o.shadow.bias=-8e-4,s.add(o,o.target);let l=new _i(16738908,.8);s.add(l);let c=34,h={top:{value:0},zero:{value:-1}},d=new Fe;s.add(d);let u=[0,1].map(M=>{let T=new Fe;d.add(T);let y=la.glyphs.map((E,w)=>{let{g:_,c:S}=yx(E,c),B=new ze({color:M?16762558:16766671,roughness:.55,metalness:0,transparent:!0,opacity:0}),L=new ze({color:9178119,roughness:.7,metalness:0,transparent:!0,opacity:0});M&&(zd(B,h),zd(L,h));let D=new $t(_,[B,L]);return D.position.set(S.x,S.y,0),D.castShadow=M===0&&!ni,D.userData={home:S.clone(),delay:.15+w*.065+M*.18,base:1},T.add(D),D});return{grp:T,meshes:y}}),f=new $t(new In(1,1),new Cr({color:3998466,opacity:.4}));f.receiveShadow=!0,s.add(f);let g=1,x=1;function m(){g=i.clientWidth,x=i.clientHeight;let M=e.offsetWidth/1e3,T=e.offsetTop,y=e.offsetLeft,E=985*M/la.advance,w=172*M/la.size,_=w,S=y+7.5*M-g/2,B=T+150*M,L=T+(168+142*2.05)*M;u[0].grp.position.set(S,x/2-B,0),u[0].grp.scale.set(E,-w,_),u[1].grp.position.set(S,x/2-L,0),u[1].grp.scale.set(E,-w*2.05,_);let D=x/2-(L-la.capHeight*w*2.05),N=x/2-L;h.top.value=D,h.zero.value=D-.85*(D-N);let Q=c*_;f.position.set(0,0,-Q-2),f.scale.set(g*1.6,x*1.6,1),o.position.set(-g*.22,x*.55,900),o.target.position.set(0,0,-Q);let P=o.shadow.camera;P.left=-g,P.right=g,P.top=x,P.bottom=-x,P.near=10,P.far=3e3,P.updateProjectionMatrix(),l.position.set(g*.6,-x*.2,300)}n.onResize=(M,T)=>{let y=T/2/Math.tan(zc.degToRad(r.fov/2));r.position.set(0,0,y),r.near=y*.05,r.far=y*4,r.lookAt(0,0,0),r.updateProjectionMatrix(),m()};let p=M=>1-Math.pow(1-M,3);n.onTick=(M,T,y)=>{u.forEach(E=>E.meshes.forEach(w=>{let _=w.userData,S=p(Math.min(Math.max((M-_.delay)/1.1,0),1));w.position.z=(1-S)*-260,w.rotation.x=(1-S)*.9;let[B,L]=w.material;B.opacity=L.opacity=S*_.base})),d.rotation.y=y.x*.11+Math.sin(M*.25)*.02,d.rotation.x=y.y*.06},n.settle(5)}var Mx={track:px,showroom:mx,crash:xx,word:vx};function Sx(){if(!document.fonts||!document.fonts.load)return Promise.resolve();let i=Promise.all([document.fonts.load(`800 40px ${Un}`),document.fonts.load(`900 40px ${Un}`),document.fonts.load(`700 28px ${kd}`)]).catch(()=>{});return Promise.race([i,new Promise(t=>setTimeout(t,1500))])}function Gd(){Sx().then(()=>{document.querySelectorAll("[data-scene]").forEach(i=>{let t=Mx[i.dataset.scene];if(t)try{t(i)}catch(e){console.warn("3D scene failed",e),i.classList.remove("is-3d");let n=i.querySelector("canvas");n&&n.remove()}})})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Gd):Gd();})();
